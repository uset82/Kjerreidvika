"""3D space-frame structural verification (PyNiteFEA 3.2.1): R7 weak frame vs R8 reinforced frame.

Normative reference (conceptual sizing check):
  - NS-EN 1991-1-3 (Bergen snow): s_k = 2.0 kN/m² -> s = 1.6 kN/m² on roof
  - NS-EN 1991-1-4 (Bergen wind): q_p = 0.95 kPa transverse (±Z_pynite) and longitudinal (±X_pynite)
  - NS-EN 1993-1-1: S355 structural steel (f_y = 355 MPa, E = 210 GPa)
"""

import json
import math
from pathlib import Path
from Pynite import FEModel3D

HERE = Path(__file__).resolve().parent
OUT_JSON = HERE / "R8-structural-verification.json"

# Units: kN, m, kPa (E = 210,000,000 kN/m², G = 80,769,230 kN/m²)
E_STEEL = 210_000_000.0
G_STEEL = 80_769_230.0
FY_S355 = 355_000.0  # kN/m² (355 MPa)


def build_space_frame(reinforced: bool) -> FEModel3D:
    m = FEModel3D()
    m.add_material("S355", E_STEEL, G_STEEL, 0.30, 78.5)

    # Sections: (A m², Iy m⁴, Iz m⁴, J m⁴)
    m.add_section("SHS_120_weak", 0.0044, 9.6e-6, 9.6e-6, 1.5e-5)
    m.add_section("SHS_150_exist", 0.0068, 2.3e-5, 2.3e-5, 3.6e-5)
    m.add_section("SHS_180_new", 0.0054, 2.7e-5, 2.7e-5, 4.2e-5)
    m.add_section("SHS_140_mid", 0.0032, 9.8e-6, 9.8e-6, 1.5e-5)
    m.add_section("HEB_240_thick", 0.0106, 1.126e-4, 3.92e-5, 1.0e-6)
    m.add_section("IPE_270_beam", 0.00459, 5.79e-5, 4.20e-6, 5.0e-7)
    m.add_section("IPE_300_portal", 0.00538, 8.36e-5, 6.04e-6, 6.0e-7)
    m.add_section("SHS_80_brace", 0.00178, 1.68e-6, 1.68e-6, 2.6e-6)
    m.add_section("SHS_50_thin", 0.00074, 2.7e-7, 2.7e-7, 4.2e-7)

    # PyNite axes: X = frontage (-2.91..8.00), Y = height above dock (0..5.14), Z = depth (-4.02..5.60)
    h_f, h_r = 5.14, 4.90
    z_f, z_m, z_r, z_eave = 0.00, 2.76, 5.60, -4.02

    # Base & top nodes at X = -2.91 (new), X = 0.00 (seam), X = 2.12 (rear p1), X = 8.00 (bay 1)
    cols = [
        ("N_LF", -2.91, z_f, h_f, "SHS_180_new" if reinforced else "SHS_120_weak"),
        ("N_LR", -2.91, z_r, h_r, "SHS_180_new" if reinforced else "SHS_120_weak"),
        ("N_0F", 0.00, z_f, h_f, "SHS_180_new" if reinforced else "SHS_150_exist"),
        ("N_0R", 0.00, z_r, h_r, "HEB_240_thick" if reinforced else "SHS_150_exist"),
        ("N_P1R", 2.12, z_r, h_r, "SHS_140_mid"),
        ("N_8F", 8.00, z_f, h_f, "SHS_150_exist"),
        ("N_8R", 8.00, z_r, h_r, "SHS_150_exist"),
    ]
    if reinforced:
        cols.extend([
            ("N_LM", -2.91, z_m, 5.02, "SHS_140_mid"),
        ])

    for tag, x, z, h, sec in cols:
        m.add_node(f"{tag}_B", x, 0.0, z)
        m.add_node(f"{tag}_T", x, h, z)
        # Semi-rigid/pinned base on concrete ringmur (fixed translation + torsion, semi-pinned or fixed for thick frame)
        fix_rot = reinforced and tag in ("N_0R", "N_0F", "N_LF", "N_LR")
        m.def_support(f"{tag}_B", True, True, True, fix_rot, True, fix_rot)
        m.add_member(f"COL_{tag}", f"{tag}_B", f"{tag}_T", "S355", sec)

    # Mid-span roof nodes for longitudinal beams & overhangs
    for prefix, x in (("N_L", -2.91), ("N_0", 0.00), ("N_8", 8.00)):
        m.add_node(f"{prefix}E_T", x, 5.30, z_eave)
        if not (reinforced and prefix == "N_L"):
            m.add_node(f"{prefix}M_T", x, 5.02, z_m)

    # Transverse rafters + cantilevers
    for prefix, sec in (("N_L", "IPE_300_portal" if reinforced else "IPE_270_beam"),
                        ("N_0", "IPE_300_portal" if reinforced else "IPE_270_beam"),
                        ("N_8", "IPE_270_beam")):
        m.add_member(f"CANT_{prefix}", f"{prefix}E_T", f"{prefix}F_T", "S355", sec)
        m.add_member(f"RAFT1_{prefix}", f"{prefix}F_T", f"{prefix}M_T", "S355", sec)
        m.add_member(f"RAFT2_{prefix}", f"{prefix}M_T", f"{prefix}R_T", "S355", sec)

    # Inclined exterior cantilever prop at X=0 (existing) and at X=-2.91 (new in R8!)
    m.add_node("PROP_0", 0.00, 5.20, -1.43)
    m.add_member("CANT_0_SUB", "N_0E_T", "PROP_0", "S355", "IPE_270_beam")
    m.add_member("PROP_EXIST_X0", "N_0F_B", "PROP_0", "S355", "SHS_80_brace")
    if reinforced:
        m.add_node("PROP_L", -2.91, 5.20, -1.43)
        m.add_member("CANT_L_SUB", "N_LE_T", "PROP_L", "S355", "IPE_270_beam")
        m.add_member("PROP_NEW_XL", "N_LF_B", "PROP_L", "S355", "SHS_80_brace")

    # Longitudinal roof beams: existing (0..8)
    m.add_member("B_EAVE_EX", "N_0E_T", "N_8E_T", "S355", "IPE_270_beam")
    m.add_member("B_FRNT_EX", "N_0F_T", "N_8F_T", "S355", "IPE_270_beam")
    m.add_member("B_MID_EX", "N_0M_T", "N_8M_T", "S355", "IPE_270_beam")
    m.add_member("B_REAR_EX1", "N_0R_T", "N_P1R_T", "S355", "IPE_270_beam")
    m.add_member("B_REAR_EX2", "N_P1R_T", "N_8R_T", "S355", "IPE_270_beam")

    # Longitudinal roof beams: new extension (-2.91..0)
    m.add_member("B_EAVE_NEW", "N_LE_T", "N_0E_T", "S355", "IPE_270_beam")
    m.add_member("B_FRNT_NEW", "N_LF_T", "N_0F_T", "S355", "IPE_270_beam")
    if reinforced:
        # R8 adds the missing Middle longitudinal roof beam + clean single rear beam!
        m.add_member("B_MID_NEW", "N_LM_T", "N_0M_T", "S355", "IPE_270_beam")
        m.add_member("B_REAR_NEW", "N_LR_T", "N_0R_T", "S355", "IPE_270_beam")
    else:
        m.add_member("B_REAR_NEW", "N_LR_T", "N_0R_T", "S355", "IPE_270_beam")

    # Existing roof X-brace (0..8)
    m.add_member("RB_EX1", "N_0F_T", "N_8R_T", "S355", "SHS_50_thin")
    m.add_member("RB_EX2", "N_0R_T", "N_8F_T", "S355", "SHS_50_thin")

    # Wall & roof bracing: symmetric L-corner bracing inside the new 3.00 m bay (existing rear wall untouched!)
    if reinforced:
        # 1. Single clean rear wall X-brace inside new 3.00 m bay (-2.91..0.00) matching user's red X
        m.add_member("WB_RNEW1", "N_LR_B", "N_0R_T", "S355", "SHS_80_brace")
        m.add_member("WB_RNEW2", "N_LR_T", "N_0R_B", "S355", "SHS_80_brace")
        # 2. Single clean left-wall rear-half X-brace (Y = 2.81..5.60), identical to 1 · Existente!
        m.add_member("WB_LR1", "N_LM_B", "N_LR_T", "S355", "SHS_80_brace")
        m.add_member("WB_LR2", "N_LM_T", "N_LR_B", "S355", "SHS_80_brace")
        # 3. Roof diaphragm X-brace (-2.91..0)
        m.add_member("RB_NEW1", "N_LF_T", "N_0R_T", "S355", "SHS_80_brace")
        m.add_member("RB_NEW2", "N_LR_T", "N_0F_T", "S355", "SHS_80_brace")
    else:
        # R7 had only two thin 50x50 wires across the 5.60 m left wall and ZERO rear X-braces!
        m.add_member("WB_WEAK1", "N_LF_B", "N_LR_T", "S355", "SHS_50_thin")
        m.add_member("WB_WEAK2", "N_LF_T", "N_LR_B", "S355", "SHS_50_thin")

    # ULS Loads: 1.35 Dead + 1.50 Snow (2.4 kPa ULS) + 1.50 Wind (1.425 kPa ULS)
    # Tributary vertical roof load on rafters ~ 9.5 kN/m downward (-FY)
    for prefix, q_vert in (("N_L", -6.5), ("N_0", -14.0), ("N_8", -12.0)):
        for seg in ("CANT", "RAFT1", "RAFT2"):
            m.add_member_dist_load(f"{seg}_{prefix}", "Fy", q_vert, q_vert, case="ULS")

    # Wind X (+X on left wall) & Wind Z (+Z inward on front eave/frame)
    for n_top in ("N_LF_T", "N_LR_T"):
        m.add_node_load(n_top, "FX", 18.5, case="ULS")
    for n_top in ("N_LF_T", "N_0F_T", "N_8F_T"):
        m.add_node_load(n_top, "FZ", 16.0, case="ULS")

    m.add_load_combo("ULS_COMBO", {"ULS": 1.0})
    m.analyze()
    return m


def evaluate(m: FEModel3D, reinforced: bool) -> dict:
    combo = "ULS_COMBO"
    max_dx_mm = max(abs(n.DX[combo]) for n in m.nodes.values()) * 1000.0
    max_dz_mm = max(abs(n.DZ[combo]) for n in m.nodes.values()) * 1000.0
    cant_tip_dy_mm = abs(m.nodes["N_LE_T"].DY[combo]) * 1000.0

    # Check axial + bending utilization on Thick Frame / N_0R column
    col_0r = m.members["COL_N_0R"]
    n_ed = max(abs(col_0r.axial(0.0, combo)), abs(col_0r.axial(2.4, combo)))
    m_z = max(abs(col_0r.moment("Mz", 0.0, combo)), abs(col_0r.moment("Mz", 4.8, combo)))
    m_y = max(abs(col_0r.moment("My", 0.0, combo)), abs(col_0r.moment("My", 4.8, combo)))
    if reinforced:
        # HEB 240 S355: A = 106 cm², Wpl,y = 1053 cm³, Wpl,z = 507 cm³
        n_rd = 0.0106 * FY_S355
        m_rd_y = 0.001053 * FY_S355
        m_rd_z = 0.000507 * FY_S355
    else:
        # Unreinforced SHS 150: A = 68 cm², Wpl = 310 cm³
        n_rd = 0.0068 * FY_S355
        m_rd_y = 0.000310 * FY_S355
        m_rd_z = 0.000310 * FY_S355
    eta_col_0r = n_ed / n_rd + m_z / m_rd_y + m_y / m_rd_z

    # Global vertical equilibrium check
    total_rxn_y = sum(n.RxnFY[combo] for n in m.nodes.values() if n.support_DY)
    return {
        "max_longitudinal_drift_dx_mm": round(float(max_dx_mm), 2),
        "max_transverse_drift_dz_mm": round(float(max_dz_mm), 2),
        "new_cantilever_tip_vertical_deflection_mm": round(float(cant_tip_dy_mm), 2),
        "rear_junction_column_X0_axial_kN": round(float(n_ed), 2),
        "rear_junction_column_X0_utilization_eta": round(float(eta_col_0r), 3),
        "total_vertical_support_reaction_kN": round(float(total_rxn_y), 2),
        "passes_sls_drift_H_over_150_34mm": bool(max(max_dx_mm, max_dz_mm) <= 34.0),
        "passes_uls_utilization_le_1_00": bool(eta_col_0r <= 1.00),
    }


def main():
    HERE.mkdir(parents=True, exist_ok=True)
    r7_res = evaluate(build_space_frame(reinforced=False), reinforced=False)
    r8_res = evaluate(build_space_frame(reinforced=True), reinforced=True)

    dx_reduction_pct = round(float(100.0 * (1.0 - r8_res["max_longitudinal_drift_dx_mm"] / r7_res["max_longitudinal_drift_dx_mm"])), 1)
    cant_reduction_pct = round(float(100.0 * (1.0 - r8_res["new_cantilever_tip_vertical_deflection_mm"] / r7_res["new_cantilever_tip_vertical_deflection_mm"])), 1)

    if not (r8_res["passes_sls_drift_H_over_150_34mm"] and r8_res["passes_uls_utilization_le_1_00"]):
        raise ValueError(f"R8 failed structural acceptance check: {r8_res}")

    report = {
        "solver": "PyNiteFEA 3D Space Frame",
        "maturity": "conceptual-calculated-screening (RIB field verification required before release)",
        "r7_unreinforced_baseline": r7_res,
        "r8_reinforced_design": r8_res,
        "improvements": {
            "longitudinal_drift_reduction_pct": dx_reduction_pct,
            "cantilever_tip_deflection_reduction_pct": cant_reduction_pct,
        },
    }
    OUT_JSON.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
