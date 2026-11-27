"""Update Kjerreidvika-R8-Ampliacion.blend directly (standalone, zero R0-R7 dependency):
- Remove existing-wall rear X-brace (X=0..2.12) and unnecessary rear intermediate post (X=-1.48)
- Add single clean rear X-brace inside the new 3.00 m bay (X=-2.91 to X=0.00), matching user's red X
- Re-export all R8 GLBs, renders, R8-finished-meshes.json and verification JSON
"""

import hashlib
import json
from pathlib import Path
import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
BLEND = HERE / "Kjerreidvika-R8-Ampliacion.blend"
NAME = "Kjerreidvika-Extension-R8"


def sha256(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def add_linear_member(name: str, col, start, end, w: float, d: float, mat, basis: str):
    a, b = Vector(start), Vector(end)
    axis = b - a
    length = axis.length
    direction = axis.normalized()
    ref = Vector((0, 0, 1)) if abs(direction.z) < 0.9 else Vector((1, 0, 0))
    u = direction.cross(ref).normalized() * (w / 2)
    v = direction.cross(u).normalized() * (d / 2)
    verts = [
        p + sx * u + sy * v
        for p in (a, b)
        for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))
    ]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(pt) for pt in verts], [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    obj["part_id"] = name
    obj["basis"] = basis
    col.objects.link(obj)
    return obj


def export_glb(scene, path: Path):
    bpy.context.window.scene = scene
    bpy.ops.object.select_all(action="DESELECT")
    for obj in scene.objects:
        if obj.type == "MESH" and not obj.hide_get() and obj.name != "Reference apron":
            obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", use_selection=True,
        use_active_scene=True, export_extras=True,
    )


def extract_meshes(scene):
    deps = bpy.context.evaluated_depsgraph_get()
    payload = []
    meshes = [o for o in scene.objects if o.type == "MESH" and not o.hide_get() and o.name != "Reference apron"]
    for obj in sorted(meshes, key=lambda o: o.name):
        ev = obj.evaluated_get(deps)
        mesh = ev.to_mesh()
        mesh.calc_loop_triangles()
        mat = obj.matrix_world
        verts = [list(mat @ v.co) for v in mesh.vertices]
        tris = [[int(t.vertices[0]), int(t.vertices[1]), int(t.vertices[2])] for t in mesh.loop_triangles]
        ev.to_mesh_clear()
        payload.append({
            "name": obj.name,
            "tag": str(obj.get("part_id", obj.name)),
            "basis": str(obj.get("basis", "Geometria R8")),
            "vertices_m": verts,
            "triangles": tris,
        })
    return payload


def main():
    bpy.ops.wm.open_mainfile(filepath=str(BLEND), load_ui=False)
    bpy.context.preferences.filepaths.save_version = 0

    steel_col = bpy.data.collections["R8 Estructura metalica reforzada S355"]
    brace_mat = bpy.data.materials["R8 · Arriostramiento en X SHS 80x80"]

    # Measure exact coordinates from existing rear corner & new rear-left corner before removing
    ref_thick = bpy.data.objects["Thick Frame · Columna maestra trasera X=0 (HEB 220 acoplada)"]
    ref_left_rear = bpy.data.objects["Pilar esquina trasera nuevo X=-2.91 (SHS 160x160)"]
    bb_t = [ref_thick.matrix_world @ Vector(c) for c in ref_thick.bound_box]
    bb_l = [ref_left_rear.matrix_world @ Vector(c) for c in ref_left_rear.bound_box]
    y_rear = 0.5 * (min(p.y for p in bb_t) + max(p.y for p in bb_t))
    z_top = max(p.z for p in bb_l) - 0.08
    z_low = 1.17
    x_left = max(p.x for p in bb_l) + 0.01
    x_right = min(p.x for p in bb_t) - 0.01

    # 1. Remove old right-side rear X-brace, rear intermediate post, and its civil pedestal
    to_remove = [
        o for o in list(bpy.data.objects)
        if o.name.startswith((
            "Cruz San Andres trasera derecha",
            "Poste intermedio trasero nuevo",
            "Placa y anclajes M20 B4 Intermedio Tras",
            "Cruz San Andres trasera nueva",
        ))
    ]
    for obj in to_remove:
        bpy.data.objects.remove(obj, do_unlink=True)

    # 2. Add the single clean X-brace inside the new 3.00 m rear wall (X=-2.91 to X=0.00)!
    add_linear_member(
        "Cruz San Andres trasera nueva 1 (X=-2.91 a X=0)", steel_col,
        (x_left, y_rear - 0.04, z_low), (x_right, y_rear - 0.04, z_top),
        0.070, 0.070, brace_mat,
        "Unica cruz trasera en el nuevo pano (X=-2,91 a 0,00 m), formando esquina arriostrada simetrica sin tocar el muro existente.",
    )
    add_linear_member(
        "Cruz San Andres trasera nueva 2 (X=-2.91 a X=0)", steel_col,
        (x_left, y_rear - 0.08, z_top), (x_right, y_rear - 0.08, z_low),
        0.070, 0.070, brace_mat,
        "Contradiagonal trasera en el nuevo pano (X=-2,91 a 0,00 m).",
    )

    # 3. Re-export all 5 scenes + renders
    scene_map = {
        "existing": "01 Existente · muelle actual",
        "civil-eps": "02 Civil EPS · cimentacion y piso",
        "civil-mineral": "03 Civil Piedra · cimentacion y piso",
        "steel": "04 Acero reforzado · Thick Frame y cruces",
        "finished": "05 Terminado · paso abierto reforzado",
    }
    for key, sname in scene_map.items():
        scene = bpy.data.scenes[sname]
        bpy.context.window.scene = scene
        bpy.context.view_layer.update()
        export_glb(scene, HERE / f"{NAME}-{key}.glb")

        # Re-render camera views for changed stages
        if key in ("civil-eps", "civil-mineral", "steel", "finished"):
            cam = next((o for o in scene.objects if o.type == "CAMERA" and f"R8 cam {key}" in o.name), scene.camera)
            scene.camera = cam
            scene.render.filepath = str(HERE / f"R8-{key}.png")
            scene.render.resolution_x, scene.render.resolution_y = 1440, 960
            bpy.ops.render.render(write_still=True)

        if key == "finished":
            int_cam = next((o for o in scene.objects if o.type == "CAMERA" and "interior cam finished" in o.name), None)
            if int_cam:
                scene.camera = int_cam
                scene.render.filepath = str(HERE / "R8-finished-interior-framing.png")
                bpy.ops.render.render(write_still=True)
            (HERE / "R8-finished-meshes.json").write_text(json.dumps(extract_meshes(scene)), encoding="utf-8")

    bpy.context.window.scene = bpy.data.scenes[scene_map["finished"]]
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND))
    print("R8 updated cleanly with symmetric corner X-brace inside new 3.00 m bay.")


if __name__ == "__main__":
    main()
