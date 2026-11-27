"""Export Kjerreidvika R8 reinforced parametric STEP solid (CadQuery, mm) and validated IFC4 (IfcOpenShell, m)."""

import json
import subprocess
import sys
from pathlib import Path
import cadquery as cq

HERE = Path(__file__).resolve().parent
R5_IFC_SCRIPT = HERE / "write_coordination_ifc.py"


def build_parametric_step(out_step: Path):
    assy = cq.Assembly(name="Kjerreidvika_R8_Ampliacion_Reforzada_3m")

    # 1. Strip footings (mm, widened under Thick Frame)
    f_front = cq.Workplane("XY").box(3350, 700, 450).translate((-1525, 100, -225))
    f_left = cq.Workplane("XY").box(650, 4800, 450).translate((-2875, 2850, -225))
    f_rear = cq.Workplane("XY").box(3550, 700, 450).translate((-1425, 5600, -225))
    assy.add(f_front.union(f_left).union(f_rear), name="Zapata_Corrida_Reforzada_C30_37", color=cq.Color(0.61, 0.64, 0.60))

    # 2. U-shaped Ringmur (250 mm)
    w_front = cq.Workplane("XY").box(2980, 250, 850).translate((-1510, 125, 425))
    w_left = cq.Workplane("XY").box(250, 5200, 850).translate((-2875, 2850, 425))
    w_rear = cq.Workplane("XY").box(2980, 250, 850).translate((-1510, 5575, 425))
    assy.add(w_front.union(w_left).union(w_rear), name="Ringmur_Perimetral_B35_250mm", color=cq.Color(0.73, 0.75, 0.71))

    # 3. Core fill (200 mm granular + 650 mm EPS S150) + Slab (200 mm) + Joint J1
    gran = cq.Workplane("XY").box(2730, 5200, 200).translate((-1385, 2850, 100))
    eps = cq.Workplane("XY").box(2730, 5200, 650).translate((-1385, 2850, 525))
    slab = cq.Workplane("XY").box(2980, 5740, 200).translate((-1510, 2830, 950))
    joint = cq.Workplane("XY").box(90, 5700, 50).translate((0, 2850, 1030))
    assy.add(gran, name="Cama_Granular_Pukk_8_16_200mm", color=cq.Color(0.66, 0.51, 0.35))
    assy.add(eps, name="Bloques_EPS_S150_650mm", color=cq.Color(0.49, 0.78, 0.84))
    assy.add(slab, name="Losa_Armada_B35_M45_200mm", color=cq.Color(0.81, 0.83, 0.80))
    assy.add(joint, name="Junta_Blindada_J1_L80x80x8", color=cq.Color(0.83, 0.61, 0.15))

    # 4. Reinforced Steel Frame (Thick Frame X=0 + Corner/Intermediate Posts + 4 Roof Beams + Girts)
    thick_rear = cq.Workplane("XY").box(280, 260, 4950).translate((0, 5598, 1050 + 2475))
    thick_front = cq.Workplane("XY").box(230, 220, 5140).translate((0, 0, 1050 + 2570))
    col_lf = cq.Workplane("XY").box(180, 180, 5140).translate((-2910, 0, 1050 + 2570))
    col_lm = cq.Workplane("XY").box(140, 140, 5040).translate((-2910, 2815, 1050 + 2520))
    col_lr = cq.Workplane("XY").box(180, 180, 4900).translate((-2910, 5598, 1050 + 2450))

    rafter_x0 = cq.Workplane("XY").box(160, 5600, 300).translate((-140, 2800, 6180))
    rafter_out = cq.Workplane("XY").box(164, 9700, 300).translate((-2910, 800, 6220))
    # All 4 longitudinal beams (eave, front, MIDDLE Y=2760, rear)
    b_eave = cq.Workplane("XY").box(2910, 148, 225).translate((-1455, -4040, 6420))
    b_front = cq.Workplane("XY").box(2910, 148, 276).translate((-1455, 60, 6240))
    b_mid = cq.Workplane("XY").box(2910, 148, 264).translate((-1455, 2760, 6110))
    b_rear = cq.Workplane("XY").box(2910, 148, 208).translate((-1455, 5598, 5990))

    # Horizontal girts (Z = 2090, 3400)
    g_r1 = cq.Workplane("XY").box(2990, 70, 64).translate((-1415, 5560, 2090))
    g_r2 = cq.Workplane("XY").box(2990, 70, 64).translate((-1415, 5560, 3400))
    g_l1 = cq.Workplane("XY").box(70, 5500, 64).translate((-2860, 2800, 2090))
    g_l2 = cq.Workplane("XY").box(70, 5500, 64).translate((-2860, 2800, 3400))

    steel = (
        thick_rear.union(thick_front).union(col_lf).union(col_lm).union(col_lr)
        .union(rafter_x0).union(rafter_out)
        .union(b_eave).union(b_front).union(b_mid).union(b_rear)
        .union(g_r1).union(g_r2).union(g_l1).union(g_l2)
    )
    assy.add(steel, name="Estructura_Acero_Reforzada_R8_S355", color=cq.Color(0.23, 0.25, 0.27))

    roof = cq.Workplane("XY").box(3050, 9800, 130).translate((-1525, 800, 6500))
    assy.add(roof, name="Cubierta_Autoportante_TRP130", color=cq.Color(0.75, 0.78, 0.80))

    assy.save(str(out_step))
    return {"step_file": out_step.name, "bytes": out_step.stat().st_size, "units": "mm"}


def main():
    out_step = HERE / "Kjerreidvika-R8-Ampliacion.step"
    step_info = build_parametric_step(out_step)

    ifc_json = HERE / "R8-finished-meshes.json"
    out_ifc = HERE / "Kjerreidvika-R8-Ampliacion.ifc"
    proc = subprocess.run(
        [sys.executable, str(R5_IFC_SCRIPT), str(ifc_json), str(out_ifc)],
        check=True, capture_output=True, text=True,
    )
    ifc_info = json.loads(proc.stdout.strip())
    result = {"step": step_info, "ifc4": ifc_info}
    (HERE / "R8-cad-exchange-verification.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
