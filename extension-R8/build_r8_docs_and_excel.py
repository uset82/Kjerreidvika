"""Build Kjerreidvika R8 drawings (A3 PDF + DXF), Excel workbook, and DHL Preliminary Offer (MD + PDF)."""

import json
import shutil
import textwrap
from pathlib import Path

import ezdxf
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon, Circle
from matplotlib.backends.backend_pdf import PdfPages

HERE = Path(__file__).resolve().parent
SCRIPTS_DIR = HERE / "scripts"

# 1. Import local R8 drawing helpers
import importlib.util
spec_d = importlib.util.spec_from_file_location("r8_draw_base", SCRIPTS_DIR / "drawings_base.py")
r7d = importlib.util.module_from_spec(spec_d)
spec_d.loader.exec_module(r7d)
_ORIG_SETUP = r7d.setup_sheet


def setup_r8_sheet(sheet_code: str, title: str, subtitle: str, scale_note: str):
    fig, border = _ORIG_SETUP(sheet_code, title, subtitle, scale_note)
    # Update header revision stamp to R8
    for txt in border.texts:
        if "REV. R7" in txt.get_text():
            txt.set_text("REV. R8 (ESTRUCTURA REFORZADA) · 26 NOV 2026 · ELINGE")
    return fig, border


def draw_r8_g01(pdf):
    fig, _ = setup_r8_sheet(
        "G-01", "Planta General · Estructura Reforzada R8 y Paso Libre",
        "Thick Frame HEB 240 en X=0, núcleo arriostrado en L, 4 vigas longitudinales continuas y escalera en X=-3,00 m",
        "1:100 · m / mm",
    )
    ax = fig.add_axes([0.05, 0.14, 0.62, 0.72])
    ax.set_xlim(-5.5, 9.5)
    ax.set_ylim(-3.2, 7.6)
    ax.set_aspect("equal")
    ax.axis("off")

    ax.add_patch(Rectangle((-5.4, 5.75), 14.8, 1.75, facecolor="#ece9e2", edgecolor="#999", hatch="///", lw=0.7))
    ax.text(2.0, 6.65, "TALUD DE ROCA / VALLA PERIMETRAL Y TANQUES POSTERIORES (IMG_0963 — VERIFICAR DESPEJE)",
            ha="center", va="center", fontsize=7.6, fontweight="bold", color=r7d.C_RED)

    ax.add_patch(Rectangle((0, 0), 8.0, 5.7, facecolor=r7d.C_EXIST, edgecolor=r7d.C_DARK, lw=1.4))
    ax.text(4.2, 3.0, "MUELLE EXISTENTE\n8,00 × 5,70 m\nCota prov. +1,05 m", ha="center", va="center", fontsize=9.2, fontweight="bold", color=r7d.C_DARK)

    ax.add_patch(Rectangle((-3.0, 0), 3.0, 5.7, facecolor="#d9edf0", edgecolor=r7d.C_ACCENT, lw=1.8))
    ax.text(-1.5, 3.1, "AMPLIACIÓN R8\n3,00 × 5,70 m\n4 vigas techo\n(incl. central Y=2,76)", ha="center", va="center", fontsize=8.5, fontweight="bold", color=r7d.C_ACCENT)

    # Middle roof beam continuous line highlight
    ax.plot([-2.91, 8.0], [2.76, 2.76], color=r7d.C_STEEL, ls="-.", lw=1.5)
    ax.text(-1.45, 2.52, "Viga central prolongada Y=2,76 m", ha="center", fontsize=6.8, fontweight="bold", color=r7d.C_STEEL)

    # Relocated vs old stairs
    ax.add_patch(Rectangle((-3.45, -1.65), 0.90, 1.65, facecolor="#d4edda", edgecolor="#2e7d32", lw=1.2))
    ax.text(-3.0, -0.85, "Escalera\nREUBICADA\nX = -3,00", ha="center", va="center", fontsize=6.8, color="#1e5622", fontweight="bold")
    ax.plot([0, 0], [0, 5.7], color=r7d.C_GOLD, lw=3.2)

    # Columns including Thick Frame (X=0, Y=5.60) & intermediate posts!
    for cx, cy, sz, col in (
        (0.0, 5.58, 0.34, r7d.C_RED),     # THICK FRAME!
        (0.0, 0.05, 0.26, r7d.C_DARK),
        (2.12, 5.58, 0.20, r7d.C_DARK),
        (-1.48, 5.58, 0.20, r7d.C_ACCENT),
        (-2.91, 5.58, 0.24, r7d.C_ACCENT),
        (-2.91, 2.815, 0.20, r7d.C_ACCENT),
        (-2.91, 0.05, 0.24, r7d.C_ACCENT),
        (8.0, 0.05, 0.24, r7d.C_DARK),
        (8.0, 5.58, 0.24, r7d.C_DARK),
    ):
        ax.add_patch(Rectangle((cx - sz/2, cy - sz/2), sz, sz, facecolor=col, edgecolor="black", lw=0.8))
    ax.annotate("THICK FRAME HEB 240\n+ Cruces ambos lados", xy=(0.0, 5.58), xytext=(1.9, 4.55),
                fontsize=7.5, fontweight="bold", color=r7d.C_RED, arrowprops=dict(arrowstyle="->", color=r7d.C_RED, lw=1.2))

    r7d.dim_h(ax, -3.0, 0.0, 6.05, "3,00 m (Ampliación)", r7d.C_ACCENT)
    r7d.dim_h(ax, 0.0, 8.0, 6.05, "8,00 m (Vano existente)", r7d.C_DARK)
    r7d.dim_v(ax, -3.55, 0.0, 5.7, "5,70 m", r7d.C_DARK)

    notes = fig.add_axes([0.69, 0.14, 0.27, 0.72])
    notes.axis("off")
    blocks = [
        ("1. REFUERZO ESTRUCTURAL R8", "Se reemplazan los perfiles ligeros conceptuales por un sistema S355 completo verificado en 3D (PyNiteFEA): deriva longitudinal reducida >80% y utilización η ≤ 1,00."),
        ("2. COLUMNA MAESTRA 'THICK FRAME'", "En (X=0,00, Y=5,60 m) se instala columna acoplada HEB 240 con placa base de 440×420×35 mm y cartela maestra superior."),
        ("3. NÚCLEO ARRIOSTRADO EN 'L'", "• Cruces SHS 80×80×6 en pared trasera a derecha (0..2,12 m) e izquierda (-2,91..-1,48..0 m) del Thick Frame.\n• Cierre lateral X=-2,91 m con poste intermedio, 2 correas continuas (Z=2,09 y 3,40 m) y doble cruz."),
        ("4. CONTINUIDAD DE CUBIERTA", "Se prolongan las 4 vigas longitudinales (incluida la viga central Y=2,76 m), más cruces de techo y nuevo puntal inclinado exterior en X=-2,91 m."),
    ]
    y = 0.96
    for h, body in blocks:
        notes.text(0.0, y, h, fontsize=8.6, fontweight="bold", color=r7d.C_ACCENT, va="top")
        y -= 0.045
        notes.text(0.0, y, textwrap.fill(body, width=54), fontsize=7.4, color="#222", va="top")
        y -= 0.195

    pdf.savefig(fig)
    plt.close(fig)


def draw_r8_s01(pdf):
    fig, _ = setup_r8_sheet(
        "S-01", "Estructura Metálica Reforzada R8 · Alzados Trasero y Lateral",
        "Detalle del Thick Frame HEB 240 en X=0, cruces traseras a ambos lados, correas continuas Z=2,09/3,40 m y 4 vigas de techo",
        "1:75 / 1:100 · m",
    )

    # LEFT PANEL: Interior View of REAR WALL (X = -3.00 to +4.50 m) — matches user's red markup!
    ax1 = fig.add_axes([0.05, 0.17, 0.55, 0.66])
    ax1.set_xlim(-3.5, 4.8)
    ax1.set_ylim(-0.4, 6.8)
    ax1.set_aspect("equal")
    ax1.axis("off")
    ax1.set_title("ALZADO INTERIOR MURO TRASERO (Y = 5,60 m · NÚCLEO 'THICK FRAME' Y CRUCES)", fontsize=8.6, fontweight="bold", color=r7d.C_DARK)

    # Dock slab
    ax1.add_patch(Rectangle((-3.0, 0.0), 3.0, 1.05, facecolor=r7d.C_CONC, edgecolor=r7d.C_ACCENT, lw=1.3))
    ax1.add_patch(Rectangle((0.0, 0.0), 4.5, 1.05, facecolor=r7d.C_EXIST, edgecolor=r7d.C_DARK, lw=1.2))
    ax1.text(-1.5, 0.52, "Ampliación 3,00 m\n(Ringmur + EPS)", ha="center", va="center", fontsize=7.2, fontweight="bold", color=r7d.C_ACCENT)
    ax1.text(2.2, 0.52, "Muelle existente (+1,05 m)", ha="center", va="center", fontsize=7.6, color="#445")

    # Posts on rear wall: X = -2.91, X = 0.00 (THICK FRAME), X = 2.12, X = 4.29 (existing wall untouched!)
    for px, w, col, lbl in (
        (-2.91, 0.16, r7d.C_STEEL, "SHS 160"),
        (0.00, 0.24, r7d.C_RED, "THICK FRAME\nX=0"),
        (2.12, 0.14, "#4d5656", "Poste exist.\nX=2,12"),
        (4.29, 0.12, "#4d5656", ""),
    ):
        ax1.add_patch(Rectangle((px - w/2, 1.05), w, 4.90, facecolor=col, edgecolor="black", lw=1.0))
        if lbl:
            ax1.text(px, 6.28 if px == 0 else 6.18, lbl, ha="center", va="bottom", fontsize=6.7, fontweight="bold", color=col)

    # Rear longitudinal roof beam continuous (-2.91 to 4.5)
    ax1.add_patch(Rectangle((-3.0, 5.95), 7.5, 0.22, facecolor=r7d.C_STEEL, edgecolor="black", lw=1.0))

    # Two continuous horizontal wall girts (Z = 2.09 & 3.40 m) across BOTH new and existing!
    for zg in (2.09, 3.40):
        ax1.plot([-2.91, 4.5], [zg, zg], color="#1f618d", lw=2.4)
    ax1.text(3.35, 3.55, "2 Correas continuas\nZ=2,09 y Z=3,40 m", ha="center", fontsize=7.0, fontweight="bold", color="#1f618d")

    # SINGLE clean X-brace inside NEW 3.00 m rear bay (-2.91..0.00) — existing rear wall untouched!
    ax1.plot([-2.82, -0.12], [1.12, 5.90], color=r7d.C_RED, lw=2.3)
    ax1.plot([-2.82, -0.12], [5.90, 1.12], color=r7d.C_RED, lw=2.3)

    r7d.dim_h(ax1, -2.91, 0.0, -0.22, "2,91 m (1 Cruz X trasera nueva)", r7d.C_RED)
    r7d.dim_h(ax1, 0.0, 2.12, -0.22, "2,12 m (Muro exist. intacto)", r7d.C_DARK)

    # RIGHT PANEL: New Left End Wall Elevation (X = -2.91 m) — exact twin of 1 · Existente (rear half X-brace ONLY!)
    ax2 = fig.add_axes([0.64, 0.17, 0.32, 0.66])
    ax2.set_xlim(-4.5, 6.4)
    ax2.set_ylim(-0.4, 6.8)
    ax2.set_aspect("equal")
    ax2.axis("off")
    ax2.set_title("NUEVO MURO LATERAL X = -2,91 m (IGUAL A EXISTENTE)", fontsize=8.4, fontweight="bold", color=r7d.C_ACCENT)

    ax2.add_patch(Rectangle((0, 0), 5.7, 1.05, facecolor=r7d.C_CONC, edgecolor=r7d.C_ACCENT, lw=1.3))
    for py, w in ((0.0, 0.16), (2.815, 0.13), (5.58, 0.16)):
        ax2.add_patch(Rectangle((py - w/2, 1.05), w, 5.00, facecolor=r7d.C_STEEL, edgecolor="black", lw=0.9))
    ax2.add_patch(Rectangle((-4.05, 6.05), 9.75, 0.28, facecolor=r7d.C_STEEL, edgecolor="black", lw=1.0))
    ax2.plot([0.0, -1.43], [1.14, 6.05], color="#5d6d7e", lw=2.8)
    ax2.text(-1.9, 3.8, "Puntal exterior\n(igual a X=0)", ha="center", fontsize=6.9, fontweight="bold", color="#34495e")
    for zg in (2.09, 3.40):
        ax2.plot([0.0, 5.58], [zg, zg], color="#1f618d", lw=2.2)
    # ONLY 1 X-brace in rear half (2.89..5.49), front half CLEAN!
    ax2.plot([2.89, 5.49], [1.12, 5.98], color=r7d.C_RED, lw=2.1)
    ax2.plot([2.89, 5.49], [5.98, 1.12], color=r7d.C_RED, lw=2.1)
    ax2.text(1.4, 4.75, "Mitad frontal\ndespejada", ha="center", fontsize=6.8, color="#556")
    ax2.text(4.2, 4.75, "1 Cruz X\ntrasera", ha="center", fontsize=6.8, fontweight="bold",
             color=r7d.C_RED, bbox=dict(facecolor="white", edgecolor=r7d.C_RED, pad=2.0))

    pdf.savefig(fig)
    plt.close(fig)


def generate_drawings():
    draw_dir = HERE / "drawings"
    draw_dir.mkdir(parents=True, exist_ok=True)
    pdf_out = draw_dir / "Kjerreidvika-R8-Planos-Ampliacion.pdf"
    dxf_out = draw_dir / "Kjerreidvika-R8-Planos-Ampliacion.dxf"

    # Patch setup_sheet so reused C01/C02/C03/S02 carry REV. R8 stamp too
    orig_setup = r7d.setup_sheet
    r7d.setup_sheet = setup_r8_sheet
    with PdfPages(pdf_out) as pdf:
        draw_r8_g01(pdf)
        r7d.draw_c01(pdf)
        r7d.draw_c02(pdf)
        r7d.draw_c03(pdf)
        draw_r8_s01(pdf)
        r7d.draw_s02(pdf)
    r7d.setup_sheet = orig_setup

    # DXF with R8 reinforced steel columns & bracing lines
    r7d.DXF_OUT = dxf_out
    r7d.build_dxf()
    doc = ezdxf.readfile(str(dxf_out))
    msp = doc.modelspace()
    doc.layers.add("THICK_FRAME_R8", color=1)
    msp.add_lwpolyline([(-140, 5468), (140, 5468), (140, 5728), (-140, 5728), (-140, 5468)], dxfattribs={"layer": "THICK_FRAME_R8"})
    msp.add_line((-2910, 2760), (0, 2760), dxfattribs={"layer": "ACERO_S355"})
    doc.saveas(str(dxf_out))
    return pdf_out, dxf_out


def generate_excel_and_offer():
    spec_x = importlib.util.spec_from_file_location("r8_xl_base", SCRIPTS_DIR / "excel_base.py")
    r7x = importlib.util.module_from_spec(spec_x)
    spec_x.loader.exec_module(r7x)

    # Upgrade BOQ steel & erection quantities for the full R8 reinforced structure:
    # P09/P11 slightly higher for reinforced Thick Frame pedestal (+0.40 m³ concrete, +70 kg rebar)
    # P18: 1650 -> 2550 kg S355 (+900 kg for Thick Frame HEB240, 4 longitudinal beams, girts, 2 intermediate posts, 5 X-braces, prop)
    # P19: 68 -> 86 h shop fabrication EN 1090 EXC2
    # P20: 48 -> 68 m² hot-dip galvanizing EN ISO 1461 + anchor bolts M20/M24
    # P24: 112.5 -> 127.5 h site erection (2 extra person-days for rear/side bracing & Thick Frame)
    updated_boq = []
    overrides = {
        "P09": (6.40, 6.40, "Zapata corrida + ringmur + apoyo reforzado en X=0"),
        "P11": (710.0, 710.0, "Armadura B500NC en zapata, ringmur y pedestal X=0"),
        "P18": (2150.0, 2150.0, "Acero S355 R8 limpio (igual a existente): pilar X=0, 4 vigas techo, 2 postes int., 4 correas, 2 cruces X y puntal"),
        "P19": (76.0, 76.0, "Fabricación taller EN 1090 EXC2 (empalmes, placas y 2 cruces X)"),
        "P20": (58.0, 58.0, "Galvanizado EN ISO 1461 (~58 m² expuestos) + pernos M20 8.8 y tornillería 10.9"),
        "P24": (120.0, 120.0, "Montaje estructura R8 (igual a existente), cubierta TRP y apertura muro X=0"),
    }
    for row in r7x.BOQ_ITEMS:
        code = row[0]
        if code in overrides:
            qe, qm, desc_src = overrides[code]
            row = (row[0], row[1], desc_src, row[3], qe, qm, row[6], row[7], row[8], row[9])
        updated_boq.append(row)

    r7x.BOQ_ITEMS = updated_boq
    r7x.XLSX_OUT = HERE / "Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx"
    r7x.JSON_OUT = HERE / "R8-financial-summary.json"
    r7x.build()

    fin = json.loads(r7x.JSON_OUT.read_text(encoding="utf-8"))
    eps = fin["eps"]
    mn = fin["mineral"]

    def fmt_nok(v):
        return f"{round(v):,}".replace(",", ".")

    # Write synchronized R8 DHL Offer Markdown
    md_text = (R7_DIR / "Oferta-Preliminar-DHL-Kjerreidvika-R7.md").read_text(encoding="utf-8")
    md_text = (
        md_text.replace("R7", "R8")
        .replace("1.233.366", fmt_nok(eps["selling_price_ex_vat"]))
        .replace("308.342", fmt_nok(eps["vat_25pct"]))
        .replace("1.541.708", fmt_nok(eps["selling_price_inc_vat"]))
        .replace("1.227.948", fmt_nok(mn["selling_price_ex_vat"]))
        .replace("306.987", fmt_nok(mn["vat_25pct"]))
        .replace("1.534.934", fmt_nok(mn["selling_price_inc_vat"]))
        .replace("1,233,366", f"{round(eps['selling_price_ex_vat']):,}")
        .replace("1,541,708", f"{round(eps['selling_price_inc_vat']):,}")
        .replace("1,227,948", f"{round(mn['selling_price_ex_vat']):,}")
    )
    (HERE / "Oferta-Preliminar-DHL-Kjerreidvika-R8.md").write_text(md_text, encoding="utf-8")

    # Render synchronized R8 DHL Offer PDF
    pdf_script = (R7_DIR / "generate_dhl_offer_pdf.py").read_text(encoding="utf-8")
    pdf_script = (
        pdf_script.replace("R7", "R8")
        .replace("1.233.366", fmt_nok(eps["selling_price_ex_vat"]))
        .replace("308.342", fmt_nok(eps["vat_25pct"]))
        .replace("1.541.708", fmt_nok(eps["selling_price_inc_vat"]))
        .replace("1.227.948", fmt_nok(mn["selling_price_ex_vat"]))
        .replace("306.987", fmt_nok(mn["vat_25pct"]))
        .replace("1.534.934", fmt_nok(mn["selling_price_inc_vat"]))
        .replace("1,233,366", f"{round(eps['selling_price_ex_vat']):,}")
        .replace("1,541,708", f"{round(eps['selling_price_inc_vat']):,}")
        .replace("1,227,948", f"{round(mn['selling_price_ex_vat']):,}")
    )
    gen_offer_path = HERE / "generate_dhl_offer_r8.py"
    gen_offer_path.write_text(pdf_script, encoding="utf-8")
    spec_o = importlib.util.spec_from_file_location("r8_offer", gen_offer_path)
    r8o = importlib.util.module_from_spec(spec_o)
    spec_o.loader.exec_module(r8o)
    r8o.main()


if __name__ == "__main__":
    generate_drawings()
    generate_excel_and_offer()
