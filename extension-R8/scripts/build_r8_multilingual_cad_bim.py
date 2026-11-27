"""Export localized (NO, EN, ES) granular parametric STEP assemblies (CadQuery, mm, 14 named sub-solids)
and validated IFC4 BIM models (IfcOpenShell, m, 112 translated proxies with EXPRESS pass).
"""

from __future__ import annotations

import hashlib
import json
import math
import shutil
import sys
from pathlib import Path
from uuid import NAMESPACE_URL, uuid5

import cadquery as cq
import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.guid
import ifcopenshell.util.unit
import ifcopenshell.validate
import numpy as np

HERE = Path(__file__).resolve().parent
R8_DIR = HERE.parent
MODEL_DIR = R8_DIR / "model"
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

import r8_i18n_data as i18n

CAD_FILENAMES = {
    "no": ("Kjerreidvika-R8-Utvidelse-NO.step", "Kjerreidvika-R8-Utvidelse-NO.ifc"),
    "en": ("Kjerreidvika-R8-Extension-EN.step", "Kjerreidvika-R8-Extension-EN.ifc"),
    "es": ("Kjerreidvika-R8-Ampliacion-ES.step", "Kjerreidvika-R8-Ampliacion-ES.ifc"),
}

# Clean ASCII-safe STEP AP214 product identifiers for universal CAD import (SolidCraft, Advance Steel, FreeCAD, Inventor)
STEP_LABELS = {
    "no": {
        "root": "Kjerreidvika_R8_Utvidelse_Lasterampe_3m_NO",
        "footing": "01_Stripefundament_Armert_B35_M45",
        "ringmur": "02_Ringmur_U_Form_B35_250mm",
        "drain_bed": "03_Drenslag_Pukk_8_16_200mm",
        "eps": "04_Lettfylling_EPS_S150_650mm",
        "slab": "05_Industrigulv_Armert_B35_M45_200mm",
        "joint": "06_Pansret_Truckfuge_J1_L80x80x8",
        "thick": "07_Hovedsoyle_ThickFrame_HEB240_X0",
        "cols": "08_Stalsoyler_Ny_Gavl_SHS160_X_minus_2910",
        "rafters": "09_Tverrbjelker_og_Utkrager_S355",
        "beams": "10_Fire_Langsgaende_Takbjelker_S355",
        "girts": "11_Veggaser_Horisontale_Z2090_Z3400",
        "braces": "12_Vindkryss_Hjorne_L_SHS80",
        "prop": "13_Utvendig_Skrastiver_X_minus_2910",
        "stair": "14_Flyttet_Staltrapp_X_minus_3000",
        "roof": "15_Selvbaerende_Takplater_TRP130",
    },
    "en": {
        "root": "Kjerreidvika_R8_Dock_Extension_3m_EN",
        "footing": "01_Reinforced_Strip_Footing_B35_M45",
        "ringmur": "02_Perimeter_Ringmur_B35_250mm",
        "drain_bed": "03_Drainage_Leveling_Bed_8_16_200mm",
        "eps": "04_Lightweight_EPS_S150_Geofoam_650mm",
        "slab": "05_Reinforced_Industrial_Slab_B35_200mm",
        "joint": "06_Armored_Forklift_Joint_J1_L80x80x8",
        "thick": "07_Master_Column_ThickFrame_HEB240_X0",
        "cols": "08_New_Gable_Steel_Columns_SHS160",
        "rafters": "09_Transverse_and_Cantilever_Rafters_S355",
        "beams": "10_Four_Longitudinal_Roof_Beams_S355",
        "girts": "11_Horizontal_Wall_Girts_Z2090_Z3400",
        "braces": "12_L_Corner_X_Bracing_SHS80",
        "prop": "13_Exterior_Inclined_Prop_X_minus_2910",
        "stair": "14_Relocated_Steel_Stair_X_minus_3000",
        "roof": "15_Self_Supporting_Roof_Deck_TRP130",
    },
    "es": {
        "root": "Kjerreidvika_R8_Ampliacion_Muelle_3m_ES",
        "footing": "01_Zapata_Corrida_Armada_B35_M45",
        "ringmur": "02_Ringmur_Perimetral_U_B35_250mm",
        "drain_bed": "03_Cama_Granular_Drenante_8_16_200mm",
        "eps": "04_Bloques_EPS_Ingenieria_S150_650mm",
        "slab": "05_Losa_Industrial_Armada_B35_200mm",
        "joint": "06_Junta_Blindada_Montacargas_J1_L80x80x8",
        "thick": "07_Columna_Maestra_ThickFrame_HEB240_X0",
        "cols": "08_Pilares_Acero_Gavl_SHS160_X_menos_2910",
        "rafters": "09_Vigas_Transversales_y_Voladizo_S355",
        "beams": "10_Cuatro_Vigas_Longitudinales_Techo_S355",
        "girts": "11_Correas_Horizontales_Z2090_Z3400",
        "braces": "12_Cruces_Arriostramiento_Esquina_SHS80",
        "prop": "13_Puntal_Inclinado_Exterior_X_menos_2910",
        "stair": "14_Escalera_Reubicada_X_menos_3000",
        "roof": "15_Cubierta_Autoportante_TRP130",
    },
}

IFC_META = {
    "no": {
        "project": "Kjerreidvika R8 · Utvidelse av lasterampe (+3,00 m)",
        "proj_desc": "Forprosjekt og 3D-koordineringsmodell (Norsk Bokmål). Ikke arbeidsgrunnlag uten RIB-godkjenning.",
        "site": "Kjerreidvika tomt (Bergen · 60.33935° N, 5.24668° E)",
        "building": "Kjerreidvika overbygd lasterampe (DHL)",
        "storey": "Rampeplan kote +1,05 m (foreløpig)",
        "obj_type": "3D koordineringsobjekt R8",
    },
    "en": {
        "project": "Kjerreidvika R8 · Covered Loading Dock Extension (+3.00 m)",
        "proj_desc": "Preliminary 3D coordination model (English). Not for construction without RIB structural sign-off.",
        "site": "Kjerreidvika Site (Bergen · 60.33935° N, 5.24668° E)",
        "building": "Kjerreidvika Covered Loading Shelter (DHL)",
        "storey": "Dock Level +1.05 m (provisional)",
        "obj_type": "R8 3D coordination proxy",
    },
    "es": {
        "project": "Kjerreidvika R8 · Ampliación de muelle cubierto (+3,00 m)",
        "proj_desc": "Modelo de coordinación 3D de anteproyecto (Español). Requiere aprobación RIB para ejecución.",
        "site": "Parcela Kjerreidvika (Bergen · 60.33935° N, 5.24668° E)",
        "building": "Muelle de carga cubierto Kjerreidvika (DHL)",
        "storey": "Nivel de muelle +1,05 m (provisional)",
        "obj_type": "Elemento de coordinación 3D R8",
    },
}


def make_strut(p1: tuple[float, float, float], p2: tuple[float, float, float], sec: float = 80.0):
    v = np.array(p2, dtype=float) - np.array(p1, dtype=float)
    length = float(np.linalg.norm(v))
    mid = (np.array(p1) + np.array(p2)) / 2.0
    direction = v / length
    z_axis = np.array([0.0, 0.0, 1.0])
    axis = np.cross(z_axis, direction)
    norm_a = float(np.linalg.norm(axis))
    bar = cq.Workplane("XY").box(sec, sec, length)
    if norm_a > 1e-6:
        angle_deg = math.degrees(math.acos(float(np.clip(np.dot(z_axis, direction), -1.0, 1.0))))
        ax_u = tuple((axis / norm_a).tolist())
        bar = bar.rotate((0, 0, 0), ax_u, angle_deg)
    return bar.translate(tuple(mid.tolist()))


def build_localized_step(lang: str, out_step: Path) -> dict:
    lb = STEP_LABELS[lang]
    assy = cq.Assembly(name=lb["root"])

    # 01 Strip footing
    f_front = cq.Workplane("XY").box(3350, 700, 450).translate((-1525, 100, -225))
    f_left = cq.Workplane("XY").box(650, 4800, 450).translate((-2875, 2850, -225))
    f_rear = cq.Workplane("XY").box(3550, 700, 450).translate((-1425, 5600, -225))
    assy.add(f_front.union(f_left).union(f_rear), name=lb["footing"], color=cq.Color(0.61, 0.65, 0.68))

    # 02 U-shaped Ringmur
    w_front = cq.Workplane("XY").box(2980, 250, 850).translate((-1510, 125, 425))
    w_left = cq.Workplane("XY").box(250, 5200, 850).translate((-2875, 2850, 425))
    w_rear = cq.Workplane("XY").box(2980, 250, 850).translate((-1510, 5575, 425))
    assy.add(w_front.union(w_left).union(w_rear), name=lb["ringmur"], color=cq.Color(0.75, 0.78, 0.80))

    # 03-06 Core fill, Slab & Joint J1
    gran = cq.Workplane("XY").box(2730, 5200, 200).translate((-1385, 2850, 100))
    eps = cq.Workplane("XY").box(2730, 5200, 650).translate((-1385, 2850, 525))
    slab = cq.Workplane("XY").box(2980, 5740, 200).translate((-1510, 2830, 950))
    joint = cq.Workplane("XY").box(90, 5700, 50).translate((0, 2850, 1030))
    assy.add(gran, name=lb["drain_bed"], color=cq.Color(0.66, 0.51, 0.35))
    assy.add(eps, name=lb["eps"], color=cq.Color(0.49, 0.78, 0.84))
    assy.add(slab, name=lb["slab"], color=cq.Color(0.81, 0.84, 0.86))
    assy.add(joint, name=lb["joint"], color=cq.Color(0.83, 0.61, 0.15))

    # 07 Thick Frame X=0
    thick_rear = cq.Workplane("XY").box(280, 260, 4950).translate((0, 5598, 1050 + 2475))
    thick_front = cq.Workplane("XY").box(230, 220, 5140).translate((0, 0, 1050 + 2570))
    assy.add(thick_rear.union(thick_front), name=lb["thick"], color=cq.Color(0.65, 0.19, 0.15))

    # 08 New Left Gable Columns
    col_lf = cq.Workplane("XY").box(180, 180, 5140).translate((-2910, 0, 1050 + 2570))
    col_lm = cq.Workplane("XY").box(140, 140, 5040).translate((-2910, 2815, 1050 + 2520))
    col_lr = cq.Workplane("XY").box(180, 180, 4900).translate((-2910, 5598, 1050 + 2450))
    assy.add(col_lf.union(col_lm).union(col_lr), name=lb["cols"], color=cq.Color(0.10, 0.27, 0.38))

    # 09 Transverse & Cantilever Rafters
    rafter_x0 = cq.Workplane("XY").box(160, 5600, 300).translate((-140, 2800, 6180))
    rafter_out = cq.Workplane("XY").box(164, 9700, 300).translate((-2910, 800, 6220))
    assy.add(rafter_x0.union(rafter_out), name=lb["rafters"], color=cq.Color(0.18, 0.24, 0.29))

    # 10 All 4 Longitudinal Roof Beams (eave, front, middle Y=2760, rear)
    b_eave = cq.Workplane("XY").box(2910, 148, 225).translate((-1455, -4040, 6420))
    b_front = cq.Workplane("XY").box(2910, 148, 276).translate((-1455, 60, 6240))
    b_mid = cq.Workplane("XY").box(2910, 148, 264).translate((-1455, 2760, 6110))
    b_rear = cq.Workplane("XY").box(2910, 148, 208).translate((-1455, 5598, 5990))
    assy.add(b_eave.union(b_front).union(b_mid).union(b_rear), name=lb["beams"], color=cq.Color(0.22, 0.28, 0.34))

    # 11 Continuous Wall Girts
    g_r1 = cq.Workplane("XY").box(2990, 70, 64).translate((-1415, 5560, 2090))
    g_r2 = cq.Workplane("XY").box(2990, 70, 64).translate((-1415, 5560, 3400))
    g_l1 = cq.Workplane("XY").box(70, 5500, 64).translate((-2860, 2800, 2090))
    g_l2 = cq.Workplane("XY").box(70, 5500, 64).translate((-2860, 2800, 3400))
    assy.add(g_r1.union(g_r2).union(g_l1).union(g_l2), name=lb["girts"], color=cq.Color(0.26, 0.35, 0.42))

    # 12 Clean 2-X-Brace Symmetric L-Corner Bracing (1 rear bay + 1 rear-half side bay)
    x_rear_1 = make_strut((-2820, 5560, 1120), (-120, 5560, 5880), 80.0)
    x_rear_2 = make_strut((-2820, 5560, 5880), (-120, 5560, 1120), 80.0)
    x_side_1 = make_strut((-2860, 2890, 1120), (-2860, 5490, 5880), 80.0)
    x_side_2 = make_strut((-2860, 2890, 5880), (-2860, 5490, 1120), 80.0)
    assy.add(x_rear_1.union(x_rear_2).union(x_side_1).union(x_side_2), name=lb["braces"], color=cq.Color(0.72, 0.22, 0.18))

    # 13 New Exterior Inclined Prop
    prop = make_strut((-2910, 0, 1140), (-2910, -1430, 6100), 110.0)
    assy.add(prop, name=lb["prop"], color=cq.Color(0.36, 0.43, 0.48))

    # 14 Relocated Exterior Access Stair (X = -3000 mm)
    st_body = cq.Workplane("XY").box(900, 1650, 200).translate((-3000, -825, 525))
    assy.add(st_body, name=lb["stair"], color=cq.Color(0.45, 0.54, 0.50))

    # 15 TRP 130 Roof Deck
    roof = cq.Workplane("XY").box(3050, 9800, 130).translate((-1525, 800, 6500))
    assy.add(roof, name=lb["roof"], color=cq.Color(0.75, 0.79, 0.82))

    assy.save(str(out_step))
    return {
        "step_file": out_step.name,
        "bytes": out_step.stat().st_size,
        "units": "mm",
        "named_subassemblies": 15,
        "sha256": hashlib.sha256(out_step.read_bytes()).hexdigest(),
    }


def total_area(points, faces):
    triangles = points[faces]
    cross = np.cross(triangles[:, 1] - triangles[:, 0], triangles[:, 2] - triangles[:, 0])
    return np.linalg.norm(cross, axis=1).sum() / 2


def build_and_validate_ifc(lang: str, parts: list[dict], out_ifc: Path) -> dict:
    meta = IFC_META[lang]
    model = ifcopenshell.file(schema="IFC4")

    def entity(ifc_class, identity, **attrs):
        guid = ifcopenshell.guid.compress(uuid5(NAMESPACE_URL, f"elinge:kjerreidvika:r8:{lang}:{identity}").hex)
        return model.create_entity(ifc_class, GlobalId=guid, **attrs)

    axis = model.create_entity("IfcAxis2Placement3D", Location=model.create_entity("IfcCartesianPoint", Coordinates=(0.0, 0.0, 0.0)))
    context = model.create_entity("IfcGeometricRepresentationContext", ContextType="Model", CoordinateSpaceDimension=3, Precision=0.00001, WorldCoordinateSystem=axis)
    body = model.create_entity("IfcGeometricRepresentationSubContext", ContextType="Model", ContextIdentifier="Body", ParentContext=context, TargetView="MODEL_VIEW")
    length = model.create_entity("IfcSIUnit", UnitType="LENGTHUNIT", Name="METRE")
    units = model.create_entity("IfcUnitAssignment", Units=[length])

    project = entity("IfcProject", "project", Name=meta["project"], Description=meta["proj_desc"], RepresentationContexts=[context], UnitsInContext=units)
    parent, placement = project, None
    for ifc_class, name in (("IfcSite", meta["site"]), ("IfcBuilding", meta["building"]), ("IfcBuildingStorey", meta["storey"])):
        placement = model.create_entity("IfcLocalPlacement", PlacementRelTo=placement, RelativePlacement=axis)
        attrs = {"Elevation": 0.0} if ifc_class == "IfcBuildingStorey" else {}
        child = entity(ifc_class, f"spatial:{ifc_class}", Name=name, CompositionType="ELEMENT", ObjectPlacement=placement, **attrs)
        entity("IfcRelAggregates", f"aggregate:{ifc_class}", RelatingObject=parent, RelatedObjects=[child])
        parent = child

    localized_names = {}
    objects = []
    for part in parts:
        loc_name = i18n.translate_node_name(part["name"], lang)
        loc_basis = i18n.translate_basis(part.get("basis", ""), lang)
        part_id = part["tag"] or part["name"]
        localized_names[part_id] = loc_name
        points = model.create_entity("IfcCartesianPointList3D", CoordList=part["vertices_m"])
        triangles = [[index + 1 for index in triangle] for triangle in part["triangles"]]
        faces = model.create_entity("IfcTriangulatedFaceSet", Coordinates=points, CoordIndex=triangles)
        rep = model.create_entity("IfcShapeRepresentation", ContextOfItems=body, RepresentationIdentifier="Body", RepresentationType="Tessellation", Items=[faces])
        shape = model.create_entity("IfcProductDefinitionShape", Representations=[rep])
        part_placement = model.create_entity("IfcLocalPlacement", PlacementRelTo=placement, RelativePlacement=axis)
        objects.append(entity(
            "IfcBuildingElementProxy", f"proxy:{part_id}", Name=loc_name, Tag=part_id,
            Description=loc_basis, ObjectPlacement=part_placement, Representation=shape,
            ObjectType=meta["obj_type"],
        ))

    entity("IfcRelContainedInSpatialStructure", "containment:finished", RelatingStructure=parent, RelatedElements=objects)
    model.header.file_name.name = out_ifc.name
    model.header.file_description.description = (f"ViewDefinition [Coordination geometry - {lang.upper()}]",)
    model.write(str(out_ifc))

    # Strict IFC4 EXPRESS + Geometry Validation
    opened = ifcopenshell.open(str(out_ifc))
    logger = ifcopenshell.validate.json_logger()
    ifcopenshell.validate.validate(opened, logger, express_rules=True)
    if logger.statements:
        raise ValueError(f"IFC4 validation failed ({lang}): {logger.statements[0]['message']}")
    if opened.schema != "IFC4" or ifcopenshell.util.unit.calculate_unit_scale(opened) != 1.0:
        raise ValueError("Expected IFC4 model in metres")

    by_tag = {obj.Tag: obj for obj in opened.by_type("IfcBuildingElementProxy")}
    if len(by_tag) != len(parts):
        raise ValueError(f"IFC part count mismatch ({lang}): {len(by_tag)} vs {len(parts)}")

    settings = ifcopenshell.geom.settings()
    settings.set("use-world-coords", True)
    max_bound_err = 0.0
    max_area_err = 0.0
    tri_count = 0
    for part in parts:
        part_id = part["tag"] or part["name"]
        obj = by_tag[part_id]
        src_pts = np.asarray(part["vertices_m"])
        src_fcs = np.asarray(part["triangles"])
        geom = ifcopenshell.geom.create_shape(settings, obj).geometry
        act_pts = np.array(geom.verts).reshape(-1, 3)
        act_fcs = np.array(geom.faces).reshape(-1, 3)
        b_err = max(np.max(np.abs(fn(src_pts, axis=0) - fn(act_pts, axis=0))) for fn in (np.min, np.max))
        a_err = abs(total_area(src_pts, src_fcs) - total_area(act_pts, act_fcs))
        if b_err > 0.00002 or a_err > 0.0002 or len(src_fcs) != len(act_fcs):
            raise ValueError(f"Geometry mismatch for {obj.Name}: {b_err:g} m")
        max_bound_err = max(max_bound_err, float(b_err))
        max_area_err = max(max_area_err, float(a_err))
        tri_count += len(act_fcs)

    return {
        "ifc_file": out_ifc.name,
        "schema": opened.schema,
        "units": "m",
        "parts": len(by_tag),
        "triangles": tri_count,
        "express_validation": "pass",
        "maximum_bounds_difference_m": max_bound_err,
        "maximum_area_difference_m2": max_area_err,
        "sha256": hashlib.sha256(out_ifc.read_bytes()).hexdigest(),
    }


def build_all_cad_bim() -> dict:
    parts = json.loads((MODEL_DIR / "R8-finished-meshes.json").read_text(encoding="utf-8"))
    report = {}
    for lang, (step_name, ifc_name) in CAD_FILENAMES.items():
        step_out = MODEL_DIR / step_name
        ifc_out = MODEL_DIR / ifc_name
        report[lang] = {
            "step": build_localized_step(lang, step_out),
            "ifc4": build_and_validate_ifc(lang, parts, ifc_out),
        }

    # Keep legacy ES alias synchronized
    shutil.copy2(MODEL_DIR / CAD_FILENAMES["es"][0], MODEL_DIR / "Kjerreidvika-R8-Ampliacion.step")
    shutil.copy2(MODEL_DIR / CAD_FILENAMES["es"][1], MODEL_DIR / "Kjerreidvika-R8-Ampliacion.ifc")
    (MODEL_DIR / "R8-cad-exchange-verification.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    return report


if __name__ == "__main__":
    print(json.dumps(build_all_cad_bim(), indent=2))
