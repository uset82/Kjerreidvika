"""Export finished concept meshes as checked IFC4 coordination proxies in metres."""

import hashlib
import json
import sys
from pathlib import Path
from uuid import NAMESPACE_URL, uuid5

import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.guid
import ifcopenshell.util.unit
import ifcopenshell.validate
import numpy as np


def coord_ifc(parts, output):
    model = ifcopenshell.file(schema="IFC4")

    def entity(ifc_class, identity, **attrs):
        guid = ifcopenshell.guid.compress(uuid5(NAMESPACE_URL, "elinge:kjerreidvika:" + identity).hex)
        return model.create_entity(ifc_class, GlobalId=guid, **attrs)

    axis = model.create_entity("IfcAxis2Placement3D", Location=model.create_entity(
        "IfcCartesianPoint", Coordinates=(0.0, 0.0, 0.0),
    ))
    context = model.create_entity(
        "IfcGeometricRepresentationContext", ContextType="Model", CoordinateSpaceDimension=3,
        Precision=0.00001, WorldCoordinateSystem=axis,
    )
    body = model.create_entity("IfcGeometricRepresentationSubContext", ContextType="Model",
                               ContextIdentifier="Body", ParentContext=context, TargetView="MODEL_VIEW")
    length = model.create_entity("IfcSIUnit", UnitType="LENGTHUNIT", Name="METRE")
    units = model.create_entity("IfcUnitAssignment", Units=[length])
    project = entity("IfcProject", "project", Name="Kjerreidvika R5 · finished Option A",
                     Description="Conceptual coordination. No structural capacities or construction release.",
                     RepresentationContexts=[context], UnitsInContext=units)
    parent, placement = project, None
    for ifc_class, name in (("IfcSite", "Local site datum"), ("IfcBuilding", "Kjerreidvika shelter"),
                            ("IfcBuildingStorey", "Dock envelope")):
        placement = model.create_entity("IfcLocalPlacement", PlacementRelTo=placement, RelativePlacement=axis)
        attrs = {"Elevation": 0.0} if ifc_class == "IfcBuildingStorey" else {}
        child = entity(ifc_class, f"spatial:{ifc_class}", Name=name, CompositionType="ELEMENT",
                       ObjectPlacement=placement, **attrs)
        entity("IfcRelAggregates", f"aggregate:{ifc_class}", RelatingObject=parent, RelatedObjects=[child])
        parent = child

    objects = []
    for part in parts:
        name = part["name"]
        points = model.create_entity("IfcCartesianPointList3D", CoordList=part["vertices_m"])
        triangles = [[index + 1 for index in triangle] for triangle in part["triangles"]]
        faces = model.create_entity("IfcTriangulatedFaceSet", Coordinates=points, CoordIndex=triangles)
        rep = model.create_entity(
            "IfcShapeRepresentation", ContextOfItems=body, RepresentationIdentifier="Body",
            RepresentationType="Tessellation", Items=[faces],
        )
        shape = model.create_entity("IfcProductDefinitionShape", Representations=[rep])
        part_placement = model.create_entity("IfcLocalPlacement", PlacementRelTo=placement, RelativePlacement=axis)
        part_id = part["tag"] or name
        objects.append(entity(
            "IfcBuildingElementProxy", "proxy:" + part_id, Name=name, Tag=part_id,
            Description=part["basis"], ObjectPlacement=part_placement, Representation=shape,
            ObjectType="Conceptual coordination mesh",
        ))
    entity("IfcRelContainedInSpatialStructure", "containment:finished",
           RelatingStructure=parent, RelatedElements=objects)
    model.header.file_name.name = output.name
    model.header.file_description.description = ("ViewDefinition [Coordination geometry]",)
    model.write(str(output))


def total_area(points, faces):
    triangles = points[faces]
    cross = np.cross(triangles[:, 1] - triangles[:, 0], triangles[:, 2] - triangles[:, 0])
    return np.linalg.norm(cross, axis=1).sum() / 2


def validate(parts, output):
    model = ifcopenshell.open(str(output))
    logger = ifcopenshell.validate.json_logger()
    ifcopenshell.validate.validate(model, logger, express_rules=True)
    if logger.statements:
        raise ValueError(f"IFC schema/EXPRESS validation failed: {logger.statements[0]['message']}")
    if model.schema != "IFC4" or ifcopenshell.util.unit.calculate_unit_scale(model) != 1.0:
        raise ValueError("Expected an IFC4 model with metre units")
    objects = {obj.Name: obj for obj in model.by_type("IfcBuildingElementProxy")}
    if len(objects) != len(parts) or objects.keys() != {part["name"] for part in parts}:
        raise ValueError("IFC part identities differ from the Blender source")
    settings = ifcopenshell.geom.settings()
    settings.set("use-world-coords", True)
    maximum_bound_error = 0.0
    maximum_area_error = 0.0
    triangle_count = 0
    for part in parts:
        source_points = np.asarray(part["vertices_m"])
        source_faces = np.asarray(part["triangles"])
        obj = objects[part["name"]]
        if obj.Tag != (part["tag"] or part["name"]) or len(obj.ContainedInStructure) != 1:
            raise ValueError(f"IFC identity or spatial containment differs for {obj.Name}")
        geometry = ifcopenshell.geom.create_shape(settings, obj).geometry
        # Keep the shape alive while copying the OCCT tessellation arrays.
        actual_points = np.array(geometry.verts).reshape(-1, 3)
        actual_faces = np.array(geometry.faces).reshape(-1, 3)
        bounds_error = max(np.max(np.abs(compare(source_points, axis=0) - compare(actual_points, axis=0)))
                           for compare in (np.min, np.max))
        area_error = abs(total_area(source_points, source_faces) - total_area(actual_points, actual_faces))
        if bounds_error > 0.00002 or area_error > 0.0002 or len(source_faces) != len(actual_faces):
            raise ValueError(f"IFC geometry differs for {obj.Name} ({bounds_error:g} m; {area_error:g} m²)")
        maximum_bound_error = max(maximum_bound_error, float(bounds_error))
        maximum_area_error = max(maximum_area_error, float(area_error))
        triangle_count += len(actual_faces)
    return {
        "schema": model.schema, "units": "m", "scope": "Finished Option A coordination proxies and tessellation",
        "parts": len(objects), "triangles": triangle_count, "express_validation": "pass",
        "maximum_bounds_difference_m": maximum_bound_error, "maximum_area_difference_m2": maximum_area_error,
        "sha256": hashlib.sha256(output.read_bytes()).hexdigest(),
    }


if __name__ == "__main__":
    payload, path = map(Path, sys.argv[1:])
    parts = json.loads(payload.read_text(encoding="utf-8"))
    coord_ifc(parts, path)
    print(json.dumps(validate(parts, path)))
