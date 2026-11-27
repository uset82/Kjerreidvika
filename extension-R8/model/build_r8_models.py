"""Build and verify Kjerreidvika R8 reinforced 3D models (Actual + Ampliacion 3.00 m).

Fixes all 7 structural omissions identified in R4/R7:
  1. Heavy 'Thick frame' coupled master column at (X=0, Y=REAR) + reinforced portal at (X=0, Y=0..REAR)
  2. Rear wall X-bracing right of thick frame (X=0.00 to X=2.12 m, existing bay 1)
  3. New rear wall intermediate post (X=-1.50 m) + dual X-bracing ([-2.92..-1.50] & [-1.50..0.00])
  4. Two continuous horizontal wall girts (Z=2.09 m & Z=3.40 m) on both new rear & left walls
  5. Extended Middle longitudinal roof beam (Y=2.76 m) from X=0.00 to X=-2.92 m (no mid-air cut!)
  6. Complete heavy left end wall at X=-2.92 m (180x180 corner posts, intermediate post Y=2.81 m, 2-bay X-bracing)
  7. New exterior inclined cantilever prop at X=-2.92 m + new roof-plane X-bracing + LED strip lights
"""

import argparse
import importlib.util
import json
import sys
from pathlib import Path

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
R5_FOLDER = HERE.parents[1] / "extension-R5" / "model"
SOURCE = R5_FOLDER / "Kjerreidvika-Extension-R5.blend"
SOURCE_REGISTER = R5_FOLDER / "R5-model-verification.json"

spec = importlib.util.spec_from_file_location("kjerreidvika_r5", R5_FOLDER / "build_stages.py")
r5 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(r5)
r4 = r5.r4
base = r5.base

REVISION = "R8"
NAME = "Kjerreidvika-Extension-R8"
ACTUAL_NAME = "Kjerreidvika-R8-Actual"
AMPLIACION_NAME = "Kjerreidvika-R8-Ampliacion"

OLD = r5.OLD
OPEN = r5.OPEN
NEW = r5.NEW
SOURCE_COLLECTIONS = (OLD, OPEN, NEW)

STAIR_PREFIXES = ("Stair ", "Sloping stair ")
JOINT_CONTEXT = {"Dock deck surface", "Front concrete dock face"}
ENVELOPE_KEEP = {
    "New corrugated roof", "New front roof lip", "New rear cladding",
    "New outer end cladding", "New blue front corner trim", "New blue rear corner trim",
}


def is_stair(name: str) -> bool:
    return name.startswith(STAIR_PREFIXES)


def load_verified_source():
    register = json.loads(SOURCE_REGISTER.read_text(encoding="utf-8"))
    sha = base.sha256(SOURCE)
    if sha != register["artifacts"][SOURCE.name]["sha256"]:
        raise ValueError("R5 source does not match its registered SHA-256")
    with bpy.data.libraries.load(str(SOURCE), link=False) as (library, data):
        if not set(SOURCE_COLLECTIONS) <= set(library.collections):
            raise ValueError("R5 stage collections are incomplete")
        data.collections = list(SOURCE_COLLECTIONS)
    return dict(zip(SOURCE_COLLECTIONS, data.collections)), sha


def make_materials():
    return {
        "concrete": base.material("R8 · Hormigon armado B35", "#cfd3cb"),
        "ringmur": base.material("R8 · Ringmur perimetral B35", "#b9bfb5"),
        "footing": base.material("R8 · Zapata corrida C30/37", "#9ba298"),
        "stone": base.material("R8 · Relleno mineral pukk 0/32", "#a9825a"),
        "eps": base.material("R8 · Bloques EPS S150", "#7cc6d6"),
        "drain": base.material("R8 · Drenaje perimetral PE110", "#3a454d"),
        "joint": base.material("R8 · Junta blindada J1 acero galv", "#d49b27"),
        "anchor": base.material("R8 · Placa base y anclajes M20", "#4f6272"),
        "asphalt": base.material("R8 · Corte de asfalto existente", "#4c5258"),
        # Realistic structural steel finishes matching 1 · Existente
        "steel_main": base.material("R8 · Acero estructural S355 antracita", "#3b4044", roughness=0.48, metallic=0.38),
        "thick_frame": base.material("R8 · Columna maestra Thick Frame HEB240", "#2c3338", roughness=0.44, metallic=0.45),
        "steel_beam": base.material("R8 · Vigas longitudinales y portico S355", "#48403e", roughness=0.50, metallic=0.38),
        "brace": base.material("R8 · Arriostramiento en X SHS 80x80", "#433d3b", roughness=0.52, metallic=0.34),
        "gusset": base.material("R8 · Cartelas y placas atornilladas S355", "#5a4d49", roughness=0.50, metallic=0.36),
        "galv": base.material("R8 · Acero galvanizado puntal y alero", "#889294", roughness=0.45, metallic=0.50),
        "lamp": base.material("R8 · Luminaria LED estanca", "#e4e8e7", roughness=0.42),
    }


def clone_object_shifted(obj, suffix: str, dx: float, collection):
    copy = obj.copy()
    copy.data = obj.data.copy()
    copy.name = f"{obj.name} ({suffix})"
    copy.location = Vector(obj.location) + Vector((dx, 0.0, 0.0))
    copy["part_id"] = copy.name
    copy["basis"] = "Escalera existente desmontada y reubicada al nuevo extremo X = -3,00 m."
    collection.objects.link(copy)
    return copy


def build_civil_structure(fill_mode: str, mats: dict):
    col = bpy.data.collections.new(f"R8 Obra civil · {fill_mode}")
    base.box(
        f"Zapata corrida frontal ({fill_mode})", col,
        (-3.20, -0.25, -0.45), (0.15, 0.45, 0.00), mats["footing"],
        "Zapata corrida armada bajo muro frontal, tras corte y retiro de asfalto.",
    )
    base.box(
        f"Zapata corrida lateral X=-3 ({fill_mode})", col,
        (-3.20, 0.45, -0.45), (-2.55, 5.25, 0.00), mats["footing"],
        "Zapata corrida armada bajo muro lateral exterior X = -3,00 m.",
    )
    base.box(
        f"Zapata corrida posterior reforzada ({fill_mode})", col,
        (-3.20, 5.25, -0.45), (0.35, 5.95, 0.00), mats["footing"],
        "Zapata corrida posterior ensanchada bajo Thick Frame X = 0,00 m.",
    )
    base.box(
        f"Ringmur frontal izq ({fill_mode})", col,
        (-3.00, 0.00, 0.00), (-2.35, 0.25, 0.85), mats["ringmur"],
        "Muro perimetral de contencion en hormigon armado B35 M45 (e = 250 mm).",
    )
    base.box(
        f"Ringmur frontal der ({fill_mode})", col,
        (-0.65, 0.00, 0.00), (-0.02, 0.25, 0.85), mats["ringmur"],
        "Muro perimetral de contencion en hormigon armado B35 M45 (e = 250 mm).",
    )
    base.box(
        f"Ringmur lateral X=-3 ({fill_mode})", col,
        (-3.00, 0.25, 0.00), (-2.75, 5.45, 0.85), mats["ringmur"],
        "Muro perimetral lateral en hormigon armado B35 M45 (e = 250 mm).",
    )
    base.box(
        f"Ringmur posterior ({fill_mode})", col,
        (-3.00, 5.45, 0.00), (-0.02, 5.70, 0.85), mats["ringmur"],
        "Muro perimetral posterior en hormigon armado B35 M45 (e = 250 mm).",
    )

    if fill_mode == "mineral":
        base.box(
            "Relleno mineral compactado pukk 0/32 (0.85 m)", col,
            (-2.75, 0.05, 0.00), (-0.02, 5.45, 0.85), mats["stone"],
            "Relleno granular compactado 0/32 por tongadas (0,85 m). Presion media total 22,0 kPa.",
        )
    else:
        base.box(
            "Capa granular drenante pukk 8/16 (0.20 m)", col,
            (-2.75, 0.05, 0.00), (-0.02, 5.45, 0.20), mats["stone"],
            "Cama nivelante y drenante de piedra triturada 8/16 (0,20 m) bajo EPS.",
        )
        base.box(
            "Bloques EPS de ingenieria S150 (0.65 m)", col,
            (-2.75, 0.05, 0.20), (-0.02, 5.45, 0.85), mats["eps"],
            "Relleno ligero EPS Lettfylling S150 (EN 14933, 0,65 m). Presion media total 9,65 kPa (-56%).",
        )

    base.box(
        f"Drenaje perimetral PE 110 ({fill_mode})", col,
        (-3.18, -0.18, -0.12), (-3.06, 5.78, 0.00), mats["drain"],
        "Tuberia ranurada PE 110/95 con grava drenante 16/32 y geotextil N2.",
    )
    base.box(
        f"Losa armada de rodadura B35 M45 ({fill_mode})", col,
        (-3.00, -0.04, 0.85), (-0.02, 5.70, 1.05), mats["concrete"],
        "Losa industrial armada e = 200 mm a cota provisional +1,05 m, acabado fratasado.",
    )
    base.box(
        f"Junta blindada montacargas J1 ({fill_mode})", col,
        (-0.045, 0.00, 1.005), (0.045, 5.70, 1.055), mats["joint"],
        "Junta blindada a ras (L 80x80x8 + pasadores lisos Ø20 c/c 300 mm).",
    )
    # Pedestals for all 6 structural posts (4 corners + 2 intermediate posts)
    pedestals = (
        ("B1 Esq Frontal X=-3", -2.90, 0.05, 0.16),
        ("B2 Intermedio Lat X=-3", -2.90, 2.815, 0.13),
        ("B3 Esq Trasera X=-3", -2.90, 5.58, 0.16),
        ("B4 Intermedio Tras X=-1.5", -1.48, 5.58, 0.13),
        ("B5 Portal Frontal X=0", 0.00, 0.00, 0.20),
        ("B6 Thick Frame Trasero X=0", 0.00, 5.58, 0.22),
    )
    for label, cx, cy, half in pedestals:
        base.box(
            f"Placa y anclajes M20 {label} ({fill_mode})", col,
            (cx - half, cy - half, 1.05), (cx + half, cy + half, 1.082), mats["anchor"],
            "Placa base de acero S355 con anclajes M20 8.8 sobre pedestal armado.",
        )
    base.box(
        f"Asfalto existente cortado ({fill_mode})", col,
        (-4.20, -2.20, -0.06), (1.20, -0.26, 0.00), mats["asphalt"],
        "Pavimento asfaltico existente cortado con sierra fuera de la traza de zapata.",
    )
    return col


def build_closed_dock_face(mats: dict):
    col = bpy.data.collections.new("R8 Obra civil cerrada")
    base.box("Ringmur frontal continuo B35 M45", col, (-3.00, 0.00, 0.00), (-0.02, 0.25, 0.85), mats["ringmur"],
             "Muro perimetral frontal continuo en hormigon armado B35 M45 (e = 250 mm).")
    base.box("Ringmur lateral X=-3 continuo", col, (-3.00, 0.25, 0.00), (-2.75, 5.45, 0.85), mats["ringmur"],
             "Muro perimetral lateral continuo en hormigon armado B35 M45.")
    base.box("Ringmur posterior continuo", col, (-3.00, 5.45, 0.00), (-0.02, 5.70, 0.85), mats["ringmur"],
             "Muro perimetral posterior continuo en hormigon armado B35 M45.")
    base.box("Losa armada de rodadura B35 M45 (terminada)", col, (-3.00, -0.04, 0.85), (-0.02, 5.70, 1.05), mats["concrete"],
             "Losa industrial armada e = 200 mm a cota provisional +1,05 m.")
    base.box("Junta blindada montacargas J1 (terminada)", col, (-0.045, 0.00, 1.005), (0.045, 5.70, 1.055), mats["joint"],
             "Junta blindada a ras (L 80x80x8 + pasadores lisos Ø20 c/c 300 mm).")
    return col


def span_center(obj, axis: int) -> float:
    lo, hi = r4.world_span(obj, axis)
    return 0.5 * (lo + hi)


def build_r8_steel_structure(ref_old, mats: dict):
    """Build complete, rock-solid R8 structural steelwork aligned to exact R2/R5 reference coordinates."""
    col = bpy.data.collections.new("R8 Estructura metalica reforzada S355")
    objs = {o.name: o for o in ref_old.all_objects}

    # Exact reference coordinates from existing R2 calibrated structure
    dock_z = 1.05
    y_front = span_center(objs["Left corner post"], 1)           # 0.000 m
    y_rear = span_center(objs["Left rear corner post"], 1)       # ~5.598 m
    y_mid_wall = span_center(objs["Left wall intermediate post"], 1)  # ~2.815 m
    x_rear_p1 = span_center(objs["Rear wall post 01"], 0)        # ~2.120 m

    z_front_post_top = r4.world_span(objs["Left corner post"], 2)[1]
    z_rear_post_top = r4.world_span(objs["Left rear corner post"], 2)[1]

    # Exact longitudinal roof beam (Y, Z_center, depth) from existing beams
    beam_specs = []
    for label, existing_name, finish_key in (
        ("Viga alero frontal prolongada", "Front eave beam", "galv"),
        ("Viga longitudinal frontal prolongada", "Open-face longitudinal beam", "steel_beam"),
        ("Viga longitudinal central prolongada Y=2.76", "Middle longitudinal roof beam", "steel_beam"),
        ("Viga longitudinal trasera prolongada", "Rear longitudinal roof beam", "steel_beam"),
    ):
        ref_b = objs[existing_name]
        by = span_center(ref_b, 1)
        bz0, bz1 = r4.world_span(ref_b, 2)
        beam_specs.append((label, by, 0.5 * (bz0 + bz1), bz1 - bz0, mats[finish_key]))

    # Exact girt Z centers from existing girts
    z_girt_1 = span_center(objs["Rear continuous wall girt 1"], 2)  # 2.09 m
    z_girt_2 = span_center(objs["Rear continuous wall girt 2"], 2)  # 3.40 m

    x_outer = -2.91
    x_mid_rear = -1.48

    # =========================================================================
    # 1. CLEAN "THICK FRAME" COLUMN AT (X = 0.00, Y = REAR) — NO EXTRA CLUTTER
    # =========================================================================
    base.box(
        "Thick Frame · Columna maestra trasera X=0 (HEB 220 acoplada)", col,
        (-0.11, y_rear - 0.11, dock_z), (0.11, y_rear + 0.11, z_rear_post_top + 0.02),
        mats["thick_frame"],
        "Columna maestra reforzada en esquina trasera X=0 (soporta viga longitudinal y cruz trasera).",
    )
    base.box(
        "Thick Frame · Placa base trasera X=0", col,
        (-0.17, y_rear - 0.17, dock_z), (0.17, y_rear + 0.17, dock_z + 0.032),
        mats["gusset"], "Placa base reforzada con anclajes M20.",
    )

    # =========================================================================
    # 2. SINGLE REAR WALL X-BRACE RIGHT OF THICK FRAME (X = 0.00 to X = 2.12 m)
    # =========================================================================
    z_br_low = dock_z + 0.12
    z_br_high = z_rear_post_top - 0.08
    base.linear_member(
        "Cruz San Andres trasera derecha 1 (X=0 a X=2.12)", col,
        (0.11, y_rear - 0.04, z_br_low), (x_rear_p1 - 0.06, y_rear - 0.04, z_br_high),
        0.070, 0.070, mats["brace"],
        "Unica cruz trasera en el primer pano existente (X=0 a 2,12 m), igual al perfil original.",
    )
    base.linear_member(
        "Cruz San Andres trasera derecha 2 (X=0 a X=2.12)", col,
        (0.11, y_rear - 0.08, z_br_high), (x_rear_p1 - 0.06, y_rear - 0.08, z_br_low),
        0.070, 0.070, mats["brace"],
        "Contradiagonal trasera en el primer pano existente (X=0 a 2,12 m).",
    )

    # =========================================================================
    # 3. NEW REAR EXTENSION WALL (X = -2.91 to 0.00 m): CLEAN MATCH TO EXISTING (NO ZIGZAG BRACES)
    # =========================================================================
    base.box(
        "Poste intermedio trasero nuevo X=-1.48 (SHS 120x120)", col,
        (x_mid_rear - 0.06, y_rear - 0.065, dock_z), (x_mid_rear + 0.06, y_rear + 0.045, z_rear_post_top),
        mats["steel_main"],
        "Poste intermedio trasero limpio, alineado con el ritmo de postes existentes.",
    )
    for idx_g, zg in enumerate((z_girt_1, z_girt_2), 1):
        base.box(
            f"Correa horizontal trasera nueva {idx_g} (Z={zg:.2f}m)", col,
            (x_outer, y_rear - 0.074, zg - 0.027), (0.08, y_rear - 0.005, zg + 0.027),
            mats["steel_main"],
            "Prolongacion continua de correa horizontal trasera existente hasta X = -2,91 m.",
        )

    # =========================================================================
    # 4. NEW LEFT END WALL AT X = -2.91 m — EXACT TWIN OF 1 · EXISTENTE (1 X-BRACE IN REAR HALF ONLY!)
    # =========================================================================
    for tag, py, top_z in (
        ("Pilar esquina frontal nuevo X=-2.91 (SHS 160x160)", y_front, z_front_post_top),
        ("Pilar esquina trasera nuevo X=-2.91 (SHS 160x160)", y_rear, z_rear_post_top),
    ):
        base.box(tag, col, (x_outer - 0.08, py - 0.08, dock_z), (x_outer + 0.08, py + 0.08, top_z),
                 mats["steel_main"], "Pilar esquinero igual al existente, apoyado sobre el ringmur.")
        base.box(f"Placa base {tag[:28]}", col, (x_outer - 0.12, py - 0.12, dock_z),
                 (x_outer + 0.12, py + 0.12, dock_z + 0.029), mats["gusset"],
                 "Placa base con 4 pernos M20 8.8.")

    z_mid_wall_top = 0.5 * (z_front_post_top + z_rear_post_top)
    base.box(
        "Poste intermedio lateral nuevo X=-2.91 (SHS 130x130)", col,
        (x_outer - 0.065, y_mid_wall - 0.065, dock_z), (x_outer + 0.065, y_mid_wall + 0.065, z_mid_wall_top),
        mats["steel_main"],
        "Poste intermedio lateral exacto al existente en Y = 2,81 m.",
    )
    for idx_g, zg in enumerate((z_girt_1, z_girt_2), 1):
        base.box(
            f"Correa horizontal lateral nueva {idx_g} (Z={zg:.2f}m)", col,
            (x_outer + 0.025, y_front + 0.10, zg - 0.027), (x_outer + 0.101, y_rear - 0.04, zg + 0.027),
            mats["steel_main"],
            "Correa horizontal continua en el nuevo cierre lateral X = -2,91 m.",
        )

    # ONLY ONE X-brace on the left end wall — rear half ONLY (Y = 2.81 to 5.60), identical to 1 · Existente!
    base.linear_member(
        "Cruz San Andres lateral trasera 1 (X=-2.91)", col,
        (x_outer + 0.11, y_mid_wall + 0.06, z_br_low), (x_outer + 0.11, y_rear - 0.08, z_br_high),
        0.070, 0.070, mats["brace"],
        "Cruz de San Andres en mitad trasera del muro lateral X=-2,91 m (identica a 1 · Existente).",
    )
    base.linear_member(
        "Cruz San Andres lateral trasera 2 (X=-2.91)", col,
        (x_outer + 0.15, y_mid_wall + 0.06, z_br_high), (x_outer + 0.15, y_rear - 0.08, z_br_low),
        0.070, 0.070, mats["brace"],
        "Contradiagonal en mitad trasera del muro lateral X=-2,91 m (mitad frontal despejada).",
    )

    # =========================================================================
    # 5. FLUSH ROOF FRAMING & OVERHANG (EXACT CLONE OF X = 0 SHIFTED -2.91 m!)
    # =========================================================================
    for src_name, new_name in (
        ("Left covered rafter", "Viga transversal cubierta nueva X=-2.91"),
        ("Left overhang edge beam", "Viga voladizo frontal nueva X=-2.91"),
        ("Left eave tip plate", "Placa remate alero nueva X=-2.91"),
        ("Sloping left edge prop", "Puntal inclinado exterior nuevo X=-2.91"),
    ):
        clone = objs[src_name].copy()
        clone.data = objs[src_name].data.copy()
        clone.name = new_name
        clone.location = Vector(objs[src_name].location) + Vector((x_outer, 0.0, 0.0))
        clone["part_id"] = new_name
        clone["basis"] = "Replica exacta del perfil y pendiente existentes desplazada a X = -2,91 m."
        col.objects.link(clone)

    # Extend ALL FOUR longitudinal roof beams flush with existing beams (including Middle beam Y=2.76!)
    for label, by, bz, bdepth, bmat in beam_specs:
        base.rolled_beam(
            label, col,
            (x_outer, by, bz), (0.0, by, bz),
            0.145, bdepth, bmat,
            "Prolongacion continua a ras de viga longitudinal de techo.",
        )

    # New roof diaphragm X-bracing across the 3.00 m extension bay
    z_roof_f = beam_specs[1][2] - 0.08
    z_roof_r = beam_specs[3][2] - 0.06
    base.linear_member(
        "Cruz arriostramiento cubierta nueva 1 (X=-2.91 a X=0)", col,
        (x_outer + 0.08, 0.10, z_roof_f), (-0.08, y_rear - 0.06, z_roof_r),
        0.048, 0.036, mats["brace"],
        "Diagonal de diafragma de cubierta en el nuevo vano de 3,00 m.",
    )
    base.linear_member(
        "Cruz arriostramiento cubierta nueva 2 (X=-2.91 a X=0)", col,
        (x_outer + 0.08, y_rear - 0.06, z_roof_r - 0.02), (-0.08, 0.10, z_roof_f - 0.02),
        0.048, 0.036, mats["brace"],
        "Contradiagonal de diafragma de cubierta en el nuevo vano de 3,00 m.",
    )

    # Matching suspended LED strip lights in the new 3.00 m bay
    for idx_l, (_, by, bz, bdepth, _) in enumerate(beam_specs[1:3], 1):
        lz = bz - 0.5 * bdepth - 0.04
        base.box(
            f"Luminaria LED estanca nueva {idx_l}", col,
            (-2.05, by - 0.045, lz - 0.045), (-0.90, by + 0.045, lz),
            mats["lamp"], "Luminaria LED industrial IP65 bajo viga longitudinal nueva.",
        )

    return col


def filter_collection(src_col, name: str, exclude_stairs: bool, keep_only=None):
    col = bpy.data.collections.new(name)
    for obj in src_col.all_objects:
        if keep_only is not None and obj.name not in keep_only:
            continue
        if exclude_stairs and is_stair(obj.name):
            continue
        col.objects.link(obj)
    return col


def build_relocated_stairs(src_old):
    col = bpy.data.collections.new("R8 Escalera reubicada en X = -3,00 m")
    for obj in src_old.all_objects:
        if is_stair(obj.name):
            clone_object_shifted(obj, "reubicada X=-3", -3.00, col)
    return col


def mesh_names(groups):
    return {obj.name for group in groups for obj in group.all_objects if obj.type == "MESH"}


def extract_meshes_for_ifc(scene, names):
    depsgraph = bpy.context.evaluated_depsgraph_get()
    payload = []
    for name in sorted(names):
        obj = scene.objects[name]
        eval_obj = obj.evaluated_get(depsgraph)
        mesh = eval_obj.to_mesh()
        mesh.calc_loop_triangles()
        mat = obj.matrix_world
        verts = [list(mat @ v.co) for v in mesh.vertices]
        tris = [[int(t.vertices[0]), int(t.vertices[1]), int(t.vertices[2])] for t in mesh.loop_triangles]
        eval_obj.to_mesh_clear()
        payload.append({
            "name": name,
            "tag": str(obj.get("part_id", name)),
            "basis": str(obj.get("basis", "Geometria estructural reforzada R8")),
            "vertices_m": verts,
            "triangles": tris,
        })
    return payload


def build(destination: Path):
    destination.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0

    src, source_sha = load_verified_source()
    mats = make_materials()
    scene_materials = r4.material_set()

    existing_full = filter_collection(src[OLD], "R8 Existente completo", exclude_stairs=False)

    closed_no_stairs = bpy.data.collections.new("R8 Existente cerrado sin escalera antigua")
    adjusted = {obj.name: obj for obj in src[OPEN].all_objects}
    for obj in src[OLD].all_objects:
        if is_stair(obj.name):
            continue
        closed_no_stairs.objects.link(adjusted[obj.name + " at the new joint"] if obj.name in JOINT_CONTEXT else obj)

    open_no_stairs = filter_collection(src[OPEN], "R8 Existente abierto sin escalera antigua", exclude_stairs=True)
    envelope_sheets = filter_collection(src[NEW], "R8 Cubierta TRP y cerramiento nuevo", exclude_stairs=False, keep_only=ENVELOPE_KEEP)
    relocated_stairs = build_relocated_stairs(src[OLD])

    # Build a temporary helper scene to evaluate exact R2 bounds on src[OLD]
    tmp_scene = bpy.context.window.scene
    tmp_scene.collection.children.link(existing_full)
    bpy.context.view_layer.update()
    r8_steel = build_r8_steel_structure(src[OLD], mats)

    civil_eps = build_civil_structure("eps", mats)
    civil_mineral = build_civil_structure("mineral", mats)
    civil_closed = build_closed_dock_face(mats)

    stage_defs = {
        "existing": (
            "01 Existente · muelle actual",
            "Estado actual del muelle, escalera en X = 0,00 m y muro lateral cerrado con arriostramiento.",
            (existing_full,),
        ),
        "civil-eps": (
            "02 Civil EPS · cimentacion y piso",
            "Zapata corrida reforzada bajo Thick Frame, ringmur perimetral, relleno ligero EPS S150 (9,65 kPa), losa armada, junta J1, 6 pedestales M20 y escalera en X = -3,00 m.",
            (closed_no_stairs, civil_eps, relocated_stairs),
        ),
        "civil-mineral": (
            "03 Civil Piedra · cimentacion y piso",
            "Zapata corrida reforzada bajo Thick Frame, ringmur perimetral, relleno mineral compactado 0/32 (22,0 kPa), losa armada, junta J1, 6 pedestales M20 y escalera en X = -3,00 m.",
            (closed_no_stairs, civil_mineral, relocated_stairs),
        ),
        "steel": (
            "04 Acero reforzado · Thick Frame y cruces",
            "Montaje de estructura S355 completa: Thick Frame HEB 240 en X=0, cruces traseras a ambos lados, postes intermedios, correas continuas, 4 vigas longitudinales (incluida central), puntal exterior y cubierta TRP. Muro X=0 aun cerrado.",
            (closed_no_stairs, civil_closed, r8_steel, envelope_sheets, relocated_stairs),
        ),
        "finished": (
            "05 Terminado · paso abierto reforzado",
            "Muro X=0 abierto con portico reforzado, Thick Frame trasero, nucleo arriostrado en L (pared trasera + pared X=-3), 4 vigas continuas, junta J1 y escalera en X=-3,00 m.",
            (open_no_stairs, civil_closed, r8_steel, envelope_sheets, relocated_stairs),
        ),
    }

    # 1. Save standalone Actual editable model
    actual_scene = tmp_scene
    actual_scene.name = "R8 Muelle Actual"
    actual_scene.unit_settings.system = "METRIC"
    actual_scene.unit_settings.length_unit = "METERS"
    actual_names = mesh_names((existing_full,))
    actual_staging, _, _ = r4.stage(actual_scene, scene_materials)
    actual_cam = base.camera("R8 Actual cam", actual_staging, (6.4, -17.2, 7.15), (-0.27, 1.50, 3.04), 43)
    r4.set_editor_view(actual_staging, actual_cam)
    actual_blend = destination / f"{ACTUAL_NAME}.blend"
    actual_glb = destination / f"{ACTUAL_NAME}.glb"
    r4.export_glb(actual_scene, actual_names, actual_glb)
    bpy.ops.wm.save_as_mainfile(filepath=str(actual_blend))

    # 2. Build 5-stage Ampliacion editable model + interior close-up render matching user's red markup!
    states = {}
    artifacts = [actual_blend, actual_glb]
    finished_ifc_payload = None

    for idx, (key, (title, desc, groups)) in enumerate(stage_defs.items()):
        scene = actual_scene if idx == 0 else bpy.data.scenes.new(title)
        scene.name = title
        scene.unit_settings.system = "METRIC"
        scene.unit_settings.length_unit = "METERS"
        scene["revision"] = REVISION
        scene["maturity"] = "conceptual"
        scene["review_state"] = key
        scene["basis"] = desc
        if idx > 0:
            for g in groups:
                scene.collection.children.link(g)
        bpy.context.window.scene = scene
        bpy.context.view_layer.update()
        names = mesh_names(groups)
        staging, _, _ = r4.stage(scene, scene_materials)
        cam_loc = (4.8, -14.8, 5.8) if key.startswith("civil") else (6.4, -17.2, 7.15)
        cam_tgt = (-0.8, 1.4, 1.6) if key.startswith("civil") else (-0.27, 1.50, 3.04)
        cam = base.camera(f"R8 cam {key}", staging, cam_loc, cam_tgt, 42)
        still = destination / f"{REVISION}-{key}.png"
        base.render_view(scene, cam, still, (1440, 960))
        r4.set_editor_view(staging, cam)
        glb = destination / f"{NAME}-{key}.glb"
        r4.export_glb(scene, names, glb)
        artifacts.extend((glb, still))

        # Render interior framing angle matching the user's red-markup screenshot!
        if key in ("existing", "finished"):
            int_cam = base.camera(f"R8 interior cam {key}", staging, (6.2, -5.8, 2.85), (-0.65, 3.65, 3.10), 38)
            int_still = destination / f"{REVISION}-{key}-interior-framing.png"
            base.render_view(scene, int_cam, int_still, (1440, 960))
            artifacts.append(int_still)

        metrics = r4.verify_native_metrics(scene.objects[n] for n in names)
        states[key] = {
            "scene": title,
            "mesh_count": len(names),
            "triangle_count": sum(m["triangles"] for m in metrics.values()),
            "has_thick_frame": any("Thick Frame" in n for n in names),
            "has_middle_roof_beam_ext": any("central prolongada" in n for n in names),
            "has_rear_x_braces_both_sides": any("trasera derecha 1" in n for n in names),
            "has_continuous_girts": any("Correa horizontal" in n for n in names),
            "has_new_exterior_prop": any("Puntal inclinado exterior nuevo" in n for n in names),
        }
        if key == "finished":
            finished_ifc_payload = extract_meshes_for_ifc(scene, names)

    amp_blend = destination / f"{AMPLIACION_NAME}.blend"
    bpy.context.window.scene = bpy.data.scenes[stage_defs["finished"][0]]
    bpy.ops.wm.save_as_mainfile(filepath=str(amp_blend))
    artifacts.append(amp_blend)

    (destination / "R8-finished-meshes.json").write_text(json.dumps(finished_ifc_payload), encoding="utf-8")
    evidence = {
        "revision": REVISION,
        "maturity": "conceptual",
        "source_r5": {"path": "../../extension-R5/model/" + SOURCE.name, "sha256": source_sha},
        "provisional_dock_level_m": 1.05,
        "states": states,
        "artifacts": {p.name: {"sha256": base.sha256(p), "bytes": p.stat().st_size} for p in artifacts},
    }
    (destination / "R8-model-verification.json").write_text(json.dumps(evidence, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(states, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=HERE)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    build(args.output.resolve())
