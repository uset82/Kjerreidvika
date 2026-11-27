"""Generate 6-sheet A3 vector PDF engineering drawings and editable DXF for Kjerreidvika R7."""

from pathlib import Path
import textwrap
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon, Circle, FancyArrowPatch
from matplotlib.backends.backend_pdf import PdfPages
import ezdxf

HERE = Path(__file__).resolve().parent
PDF_OUT = HERE / "Kjerreidvika-R7-Planos-Ampliacion.pdf"
DXF_OUT = HERE / "Kjerreidvika-R7-Planos-Ampliacion.dxf"

# A3 landscape in inches (420 x 297 mm)
A3_W, A3_H = 420 / 25.4, 297 / 25.4

C_DARK = "#1c2d30"
C_ACCENT = "#1b6b7a"
C_CONC = "#cfd5cd"
C_FOOT = "#a9b0a6"
C_STONE = "#c59b6d"
C_EPS = "#8ed3e3"
C_STEEL = "#35536b"
C_GOLD = "#d69e2e"
C_RED = "#c0392b"
C_EXIST = "#e5e8e6"
C_ASPHALT = "#5c636a"


def setup_sheet(sheet_code: str, title: str, subtitle: str, scale_note: str):
    fig = plt.figure(figsize=(A3_W, A3_H), facecolor="white")
    # Outer drawing border
    border = fig.add_axes([0.025, 0.035, 0.95, 0.93])
    border.set_xlim(0, 400)
    border.set_ylim(0, 276)
    border.axis("off")
    border.add_patch(Rectangle((0, 0), 400, 276, fill=False, edgecolor=C_DARK, lw=1.4))
    # Header bar
    border.add_patch(Rectangle((0, 256), 400, 20, facecolor=C_DARK, edgecolor=C_DARK))
    border.text(8, 267.5, f"KJERREIDVIKA · AMPLIACIÓN MUELLE DE CARGA 3,00 m · {title.upper()}",
                color="white", fontsize=12.5, fontweight="bold", va="center")
    border.text(8, 260.2, subtitle, color="#cde0e3", fontsize=8.8, va="center")
    border.text(392, 267.5, f"PLANO {sheet_code}", color="white", fontsize=12, fontweight="bold", ha="right", va="center")
    border.text(392, 260.2, "REV. R7 · 26 NOV 2026 · ELINGE", color="#cde0e3", fontsize=8.2, ha="right", va="center")

    # Bottom title block
    border.add_patch(Rectangle((0, 0), 400, 18, facecolor="#f4f6f5", edgecolor=C_DARK, lw=0.9))
    for x in (110, 225, 315, 360):
        border.plot([x, x], [0, 18], color=C_DARK, lw=0.8)
    border.text(5, 11.5, "PROYECTO: Ampliación Muelle Kjerreidvika (Cliente: DHL)", fontsize=7.8, fontweight="bold", color=C_DARK)
    border.text(5, 4.5, "UBICACIÓN: 60.33935° N, 5.24668° E · Bergen, Noruega", fontsize=7.3, color="#445")
    border.text(115, 11.5, "NORMATIVA: NS-EN 1990/1991/1992/1993/1997 · TEK17 §10-2", fontsize=7.5, fontweight="bold", color=C_DARK)
    border.text(115, 4.5, "REFERENCIAS: SINTEF Byggforsk 522.117 · NB Publ. 15 · EN 14933", fontsize=7.2, color="#445")
    border.text(230, 11.5, "ESTADO: ANTEPROYECTO (CONCEPTUAL)", fontsize=7.6, fontweight="bold", color=C_RED)
    border.text(230, 4.5, "No apto para obra sin verificación RIB", fontsize=7.2, color="#445")
    border.text(320, 11.5, "ESCALA / UNID.", fontsize=7.2, fontweight="bold", color=C_DARK)
    border.text(320, 4.5, scale_note, fontsize=7.2, color="#445")
    border.text(380, 9, sheet_code, fontsize=11, fontweight="bold", color=C_ACCENT, ha="center", va="center")
    return fig, border


def dim_h(ax, x1, x2, y, label, color=C_DARK, fontsize=8):
    ax.annotate("", xy=(x1, y), xytext=(x2, y), arrowprops=dict(arrowstyle="<->", color=color, lw=0.9))
    ax.text((x1 + x2) / 2, y + 0.14, label, ha="center", va="bottom", fontsize=fontsize, fontweight="bold", color=color)


def dim_v(ax, x, y1, y2, label, color=C_DARK, fontsize=8):
    ax.annotate("", xy=(x, y1), xytext=(x, y2), arrowprops=dict(arrowstyle="<->", color=color, lw=0.9))
    ax.text(x - 0.14, (y1 + y2) / 2, label, ha="right", va="center", rotation=90, fontsize=fontsize, fontweight="bold", color=color)


def draw_g01(pdf):
    fig, _ = setup_sheet(
        "G-01", "Planta General · Estado Actual vs. Ampliación 3,00 m",
        "Implantación en extremo izquierdo (marco azul), reubicación de escalera e interferencias reales del sitio",
        "1:100 · m / mm",
    )
    ax = fig.add_axes([0.05, 0.14, 0.62, 0.72])
    ax.set_xlim(-5.5, 9.5)
    ax.set_ylim(-3.2, 7.6)
    ax.set_aspect("equal")
    ax.axis("off")

    # Site context zones (from IMG_0949 & IMG_0963)
    ax.add_patch(Rectangle((-5.4, 5.75), 14.8, 1.75, facecolor="#ece9e2", edgecolor="#999", hatch="///", lw=0.7))
    ax.text(2.0, 6.65, "TALUD DE ROCA / VALLA PERIMETRAL Y TANQUES POSTERIORES (IMG_0963 — VERIFICAR DESPEJE EN ESQUINA X = -3,00 m)",
            ha="center", va="center", fontsize=7.6, fontweight="bold", color=C_RED)
    ax.add_patch(Rectangle((-5.3, -2.9), 2.0, 4.2, facecolor="#f7efe3", edgecolor="#b08a5a", ls="--", lw=0.9))
    ax.text(-4.3, -0.8, "Zona acopio /\ncontenedor 20ft\ny poste de luz\n(despejar)", ha="center", va="center", fontsize=7.2, color="#7a5628")

    # Existing dock (0..8, 0..5.7)
    ax.add_patch(Rectangle((0, 0), 8.0, 5.7, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.4))
    ax.text(4.0, 3.0, "MUELLE EXISTENTE\n8,00 × 5,70 m (primer vano)\nCota prov. +1,05 m", ha="center", va="center", fontsize=9.5, fontweight="bold", color=C_DARK)

    # New extension (-3..0, 0..5.7)
    ax.add_patch(Rectangle((-3.0, 0), 3.0, 5.7, facecolor="#d9edf0", edgecolor=C_ACCENT, lw=1.8))
    ax.text(-1.5, 3.1, "AMPLIACIÓN\n3,00 × 5,70 m\n17,10 m² brutos\nCota +1,05 m", ha="center", va="center", fontsize=9, fontweight="bold", color=C_ACCENT)

    # Roof overhang outline (4.10 m forward, provisional)
    ax.add_patch(Rectangle((-3.0, -4.1), 11.0, 4.1, fill=False, edgecolor="#6c8596", ls=":", lw=1.0))
    ax.text(4.0, -2.5, "PATIO ASFALTADO DE MANIOBRAS (Cota ±0,00 m) · Proyección cubierta prov. 4,10 m", ha="center", fontsize=8, color="#445")

    # Existing stairs (demolish/relocate) vs Relocated stairs
    ax.add_patch(Rectangle((-0.45, -1.65), 0.90, 1.65, facecolor="#f9d6d2", edgecolor=C_RED, ls="--", lw=1.1))
    ax.text(0.0, -0.85, "Escalera\nACTUAL\n(retirar)", ha="center", va="center", fontsize=6.8, color=C_RED, fontweight="bold")
    ax.add_patch(Rectangle((-3.45, -1.65), 0.90, 1.65, facecolor="#d4edda", edgecolor="#2e7d32", lw=1.2))
    ax.text(-3.0, -0.85, "Escalera\nREUBICADA\nX = -3,00", ha="center", va="center", fontsize=6.8, color="#1e5622", fontweight="bold")

    # Joint J1 & forklift path
    ax.plot([0, 0], [0, 5.7], color=C_GOLD, lw=3.2)
    ax.text(0.15, 5.3, "J1 · Junta blindada (5,70 m)", fontsize=7.6, fontweight="bold", color="#9c6f0e")
    ax.annotate("", xy=(-2.2, 2.2), xytext=(2.2, 2.2), arrowprops=dict(arrowstyle="<->", color="#1e5622", lw=2.2))
    ax.text(0.0, 1.85, "Paso libre montacargas (~5,20 m)", ha="center", fontsize=7.6, fontweight="bold", color="#1e5622")

    # Columns
    for cx, cy, col in ((0, 0.15, C_DARK), (0, 5.55, C_DARK), (8.0, 0.15, C_DARK), (8.0, 5.55, C_DARK),
                        (-2.85, 0.15, C_ACCENT), (-2.85, 5.55, C_ACCENT)):
        ax.add_patch(Rectangle((cx - 0.13, cy - 0.13), 0.26, 0.26, facecolor=col, edgecolor="black", lw=0.7))

    dim_h(ax, -3.0, 0.0, 6.05, "3,00 m (Ampliación)", C_ACCENT)
    dim_h(ax, 0.0, 8.0, 6.05, "8,00 m (Vano existente)", C_DARK)
    dim_v(ax, -3.55, 0.0, 5.7, "5,70 m (Fondo cubierto)", C_DARK)

    # Notes panel
    notes = fig.add_axes([0.69, 0.14, 0.27, 0.72])
    notes.axis("off")
    text_blocks = [
        ("1. ALCANCE GEOMÉTRICO", "Ampliación de 3,00 × 5,70 m (17,10 m²) en el extremo izquierdo (marco azul, X = -3,00 a 0,00 m) manteniendo la cota a ras de +1,05 m."),
        ("2. REUBICACIÓN DE ESCALERA", "Se corrige R6: la escalera galvanizada actual en X = 0,00 m se desmonta en Fase 1 y se reinstala en el nuevo extremo X = -3,00 m."),
        ("3. INTERFERENCIAS REALES (FOTOS)", "• Esquina trasera izquierda (IMG_0963): verificar distancia libre real hasta valla metálica, bajante pluvial y talud de roca.\n• Interior muro X = 0 (IMG_0976): reubicar 3 cargadores de apiladores eléctricos y canalización.\n• Patio izquierdo (IMG_0949): despejar contenedor 20 ft y caballetes de vidrio antes de excavar."),
        ("4. PILARES CONSERVADOS", "Los dos pilares principales en X = 0,00 m y el puntal inclinado frontal se conservan intactos. Solo se retiran chapa, correas, poste intermedio y diagonales tras habilitar el nuevo plano arriostrado en X = -3,00 m."),
    ]
    y = 0.96
    for h, body in text_blocks:
        notes.text(0.0, y, h, fontsize=8.8, fontweight="bold", color=C_ACCENT, va="top")
        y -= 0.045
        notes.text(0.0, y, textwrap.fill(body, width=56), fontsize=7.5, color="#222", va="top")
        y -= 0.195

    pdf.savefig(fig)
    plt.close(fig)


def draw_c01(pdf):
    fig, _ = setup_sheet(
        "C-01", "Planta de Cimentación, Corte de Asfalto y Ringmur",
        "Demolición de asfalto, zapata corrida armada, muro perimetral en U (e = 250 mm), drenaje y anclajes M20",
        "1:50 · mm / m",
    )
    ax = fig.add_axes([0.05, 0.14, 0.60, 0.72])
    ax.set_xlim(-4.3, 2.2)
    ax.set_ylim(-1.2, 6.7)
    ax.set_aspect("equal")
    ax.axis("off")

    # Saw-cut asphalt zone
    ax.add_patch(Rectangle((-3.55, -0.55), 3.60, 6.75, facecolor="#eef1f3", edgecolor=C_RED, ls="--", lw=1.2))
    ax.text(-1.75, -0.75, "Línea de corte con sierra y demolición de asfalto (~24 m²)", ha="center", fontsize=7.6, color=C_RED, fontweight="bold")

    # Strip footing
    ax.add_patch(Rectangle((-3.20, -0.25), 3.20, 0.70, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))
    ax.add_patch(Rectangle((-3.20, 0.45), 0.65, 4.80, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))
    ax.add_patch(Rectangle((-3.20, 5.25), 3.20, 0.65, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))

    # U-shaped Ringmur (250 mm)
    ax.add_patch(Rectangle((-3.00, 0.00), 2.98, 0.25, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))
    ax.add_patch(Rectangle((-3.00, 0.25), 0.25, 5.20, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))
    ax.add_patch(Rectangle((-3.00, 5.45), 2.98, 0.25, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))

    # Interior fill net area (2.75 x 5.20 = 14.30 m2)
    ax.add_patch(Rectangle((-2.75, 0.25), 2.73, 5.20, facecolor="#e1f4f8", edgecolor=C_ACCENT, lw=1.0, ls=":"))
    ax.text(-1.38, 2.85, "NÚCLEO INTERIOR NETO\n2,75 × 5,20 m = 14,30 m²\n\nOpción E (Rec.): EPS S150\n(9,30 m³ + 2,86 m³ pukk)\n\nOpción M: Pukk 0/32\n(12,16 m³ / 24,8 t)",
            ha="center", va="center", fontsize=8.0, fontweight="bold", color=C_DARK)

    # Drainage pipe
    ax.plot([-3.35, -3.35, -0.05], [-0.35, 6.05, 6.05], color="#1f618d", lw=2.2, ls="-.")
    ax.text(-3.45, 2.85, "Drenaje PE Ø110 + grava 16/32", rotation=90, ha="right", va="center", fontsize=7.6, color="#1f618d", fontweight="bold")

    # Existing dock side
    ax.add_patch(Rectangle((0.0, 0.0), 1.8, 5.7, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    ax.text(0.9, 2.85, "MUELLE\nEXISTENTE\n(Cala previa)", ha="center", va="center", fontsize=8.5, color="#445", fontweight="bold")

    # Joint J1
    ax.plot([0.0, 0.0], [0.0, 5.7], color=C_GOLD, lw=3.0)
    for y_d in [0.45, 1.05, 1.65, 2.25, 2.85, 3.45, 4.05, 4.65, 5.25]:
        ax.plot([-0.25, 0.25], [y_d, y_d], color="#8a5a00", lw=1.0)
    ax.text(0.15, 5.85, "J1 · Pasadores Ø20 c/c 300", fontsize=7.5, color="#8a5a00", fontweight="bold")

    # 4 anchor pedestals
    for idx, (cx, cy) in enumerate(((-2.85, 0.15), (-2.85, 5.55), (-0.20, 0.15), (-0.20, 5.55)), 1):
        ax.add_patch(Rectangle((cx - 0.18, cy - 0.18), 0.36, 0.36, facecolor=C_STEEL, edgecolor="black", lw=0.9))
        ax.text(cx, cy, f"B{idx}", color="white", fontsize=7, fontweight="bold", ha="center", va="center")

    dim_h(ax, -3.0, 0.0, 6.32, "3.000 mm", C_ACCENT)
    dim_v(ax, -3.85, 0.0, 5.7, "5.700 mm", C_DARK)

    notes = fig.add_axes([0.67, 0.14, 0.29, 0.72])
    notes.axis("off")
    lines = [
        ("CRITERIO DE APOYO BAJO ASFALTO (TEK17 §10-2)", "Se prohíbe apoyar zapatas o ringmur sobre el asfalto existente. Cortar con sierra, excavar hasta estrato competente (cota prov. -0,45 m o roca) y verificar capacidad portante antes del hormigonado (Hold Point H1)."),
        ("ZAPATA CORRIDA Y RINGMUR EN U", "• Hormigón estructural B35 M45 (NS-EN 206, clase exposición XD3/XF4 por hielo y sales).\n• Zapata corrida 650 × 450 mm armada.\n• Muro perimetral ringmur e = 250 mm en los 3 bordes libres (total 11,7 m lineales)."),
        ("BASES B1–B4 (ANCLAJES ACERO)", "4 pedestales reforzados con plantilla metálica pre-colado y 4 pernos M20 clase 8.8 galvanizados por base. Tolerancia de replanteo ±3 mm."),
        ("DRENAJE PERIMETRAL", "Tubo ranurado PE 110/95 a cota de zapata envuelto en grava drenante 16/32 y geotextil N2, con descarga controlada hacia el drenaje del patio para evitar subpresión/flotación en la opción EPS."),
    ]
    y = 0.96
    for h, b in lines:
        notes.text(0.0, y, h, fontsize=8.4, fontweight="bold", color=C_ACCENT, va="top")
        y -= 0.045
        notes.text(0.0, y, textwrap.fill(b, width=58), fontsize=7.4, color="#222", va="top")
        y -= 0.195

    pdf.savefig(fig)
    plt.close(fig)


def draw_c02(pdf):
    fig, _ = setup_sheet(
        "C-02", "Secciones Constructivas a +1,05 m · Piedra Compactada vs. EPS",
        "Comparativa de capas según práctica noruega (SINTEF Byggforsk 522.117 · Statens vegvesen · EN 14933)",
        "1:25 · mm / kPa",
    )

    for idx, (mode, title, left_x) in enumerate((
        ("eps", "OPCIÓN E (RECOMENDADA) · RELLENO LIGERO EPS S150", 0.05),
        ("mineral", "OPCIÓN M (ALTERNATIVA) · RELLENO MINERAL PUKK 0/32", 0.52),
    )):
        ax = fig.add_axes([left_x, 0.22, 0.43, 0.62])
        ax.set_xlim(-4.0, 1.3)
        ax.set_ylim(-0.85, 1.55)
        ax.set_aspect("equal")
        ax.axis("off")
        ax.set_title(title, fontsize=9.2, fontweight="bold", color=C_ACCENT if mode == "eps" else "#8a5a2b", pad=10)

        # Subgrade & saw-cut asphalt
        ax.add_patch(Rectangle((-3.9, -0.75), 5.1, 0.75, facecolor="#f1ece4", edgecolor="#aaa", lw=0.6))
        ax.text(-1.5, -0.60, "ESTRATO PORTANTE VERIFICADO (Grava compactada / Roca)", ha="center", fontsize=7.2, color="#554")
        ax.add_patch(Rectangle((-3.9, -0.08), 0.55, 0.08, facecolor=C_ASPHALT, edgecolor="black", lw=0.7))
        ax.text(-3.62, 0.06, "Asfalto\n±0,00 m", ha="center", fontsize=6.8, color=C_ASPHALT, fontweight="bold")

        # Footing + Ringmur
        ax.add_patch(Rectangle((-3.20, -0.45), 0.65, 0.45, facecolor=C_FOOT, edgecolor=C_DARK, lw=1.0))
        ax.add_patch(Rectangle((-3.00, 0.00), 0.25, 0.85, facecolor=C_CONC, edgecolor=C_DARK, lw=1.2, hatch="///"))
        ax.add_patch(Circle((-3.28, -0.10), 0.07, facecolor="#1f618d", edgecolor="black", lw=0.7))
        ax.text(-3.28, -0.32, "PE Ø110", ha="center", fontsize=6.2, color="#1f618d", fontweight="bold")

        # Core layers
        if mode == "eps":
            ax.add_patch(Rectangle((-2.75, 0.00), 2.73, 0.20, facecolor=C_STONE, edgecolor=C_DARK, lw=0.8))
            ax.add_patch(Rectangle((-2.75, 0.20), 2.73, 0.65, facecolor=C_EPS, edgecolor=C_ACCENT, lw=1.0, hatch=".."))
            ax.plot([-2.75, -0.02], [0.85, 0.85], color="black", lw=1.6)
            ax.text(-1.38, 0.10, "200 mm · Cama granular drenante pukk 8/16", ha="center", va="center", fontsize=7.2, fontweight="bold", color="#3b2610")
            ax.text(-1.38, 0.52, "650 mm · Bloques EPS de ingeniería S150 (EN 14933)\n+ Lámina PE 0,20 mm / protección hidrocarburos", ha="center", va="center", fontsize=7.4, fontweight="bold", color=C_DARK)
            load_txt = "Peso propio medio = 9,65 kPa (-56 % vs Mineral)\nEmpuje lateral sobre ringmur ≈ mínimo"
        else:
            ax.add_patch(Rectangle((-2.75, 0.00), 2.73, 0.85, facecolor=C_STONE, edgecolor="#7a5229", lw=1.0, hatch="xx"))
            ax.text(-1.38, 0.42, "850 mm · Piedra compactada pukk 0/32\n(tongadas de 250 mm + geotextil N2)", ha="center", va="center", fontsize=7.5, fontweight="bold", color="#3b2610")
            load_txt = "Peso propio medio = 22,0 kPa (2,3× EPS)\nMayor empuje horizontal Ka/K0 sobre ringmur"

        # Top slab
        ax.add_patch(Rectangle((-3.00, 0.85), 2.98, 0.20, facecolor=C_CONC, edgecolor=C_DARK, lw=1.3))
        ax.text(-1.50, 0.95, "200 mm · Losa armada B35 M45 (+1,05 m)", ha="center", va="center", fontsize=7.4, fontweight="bold", color=C_DARK)

        # Existing dock + J1
        ax.add_patch(Rectangle((0.02, 0.00), 1.15, 1.05, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.1))
        ax.text(0.60, 0.52, "Muelle\nexistente\n(verificar\ninterior)", ha="center", va="center", fontsize=7.2, color="#445")
        ax.add_patch(Rectangle((-0.04, 1.00), 0.08, 0.06, facecolor=C_GOLD, edgecolor="black", lw=0.8))
        ax.text(0.0, 1.18, "J1", ha="center", fontsize=8.0, fontweight="bold", color="#9c6f0e")

        ax.text(-1.38, 1.32, load_txt, ha="center", va="center", fontsize=7.8, fontweight="bold",
                bbox=dict(boxstyle="round,pad=0.35", facecolor="#edf7f9" if mode == "eps" else "#fdf3e7", edgecolor=C_ACCENT if mode == "eps" else "#b57c3a"))

    # Bottom comparison strip
    foot = fig.add_axes([0.05, 0.11, 0.90, 0.09])
    foot.axis("off")
    foot.add_patch(Rectangle((0, 0), 1, 1, facecolor="#f7f9f9", edgecolor="#ccd5d6", lw=0.8))
    foot.text(0.015, 0.72, "RESUMEN TÉCNICO DE ELECCIÓN:", fontsize=8.2, fontweight="bold", color=C_DARK)
    foot.text(0.015, 0.25, "• EPS S150 reduce un 56 % la sobrecarga permanente sobre la subrasante bajo el asfalto (9,65 vs. 22,0 kPa) y reduce el riesgo de asiento diferencial junto al muelle existente.\n"
                           "• En ambos sistemas el peso del nuevo pórtico metálico NO apoya en el relleno: descarga en el ringmur/zapata corrida cimentada bajo el asfalto.",
              fontsize=7.6, color="#222")

    pdf.savefig(fig)
    plt.close(fig)


def draw_c03(pdf):
    fig, _ = setup_sheet(
        "C-03", "Detalles Constructivos · Junta J1, Ringmur y Base de Pilar",
        "Detalle a escala para tránsito de apiladores eléctricos con ruedas de poliuretano y anclaje de pilares S355",
        "1:10 / 1:15 · mm",
    )

    # D1: Armored joint J1
    ax1 = fig.add_axes([0.05, 0.18, 0.42, 0.65])
    ax1.set_xlim(-600, 600)
    ax1.set_ylim(-320, 260)
    ax1.set_aspect("equal")
    ax1.axis("off")
    ax1.set_title("D1 · JUNTA BLINDADA J1 PARA MONTACARGAS (L = 5.700 mm)", fontsize=9, fontweight="bold", color=C_ACCENT, pad=8)

    ax1.add_patch(Rectangle((-560, -200), 552, 200, facecolor=C_CONC, edgecolor=C_DARK, lw=1.2))
    ax1.add_patch(Rectangle((8, -200), 552, 200, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    # Armored steel angles L80x80x8
    ax1.add_patch(Polygon([(-88, 0), (-8, 0), (-8, -80), (-18, -80), (-18, -10), (-88, -10)], facecolor=C_GOLD, edgecolor="black", lw=0.9))
    ax1.add_patch(Polygon([(8, 0), (88, 0), (88, -10), (18, -10), (18, -80), (8, -80)], facecolor=C_GOLD, edgecolor="black", lw=0.9))
    # Smooth dowel Ø20 L=500 with debonding sleeve
    ax1.add_patch(Rectangle((-250, -110), 500, 20, facecolor=C_STEEL, edgecolor="black", lw=0.9))
    ax1.add_patch(Rectangle((-255, -114), 245, 28, fill=False, edgecolor=C_RED, ls="--", lw=1.1))
    # Rebar meshes
    ax1.plot([-540, -100], [-45, -45], color="#222", lw=1.6)
    ax1.plot([-540, -100], [-155, -155], color="#222", lw=1.6)

    ax1.text(-280, -240, "LOSA NUEVA B35 M45 (200 mm)\nDoble malla K257 / Ø10 c/c 150", ha="center", fontsize=7.6, fontweight="bold", color=C_DARK)
    ax1.text(280, -240, "LOSA EXISTENTE\nPerforación Ø24 + inyección epoxi", ha="center", fontsize=7.6, fontweight="bold", color="#445")
    ax1.annotate("Doble perfil blindado L 80×80×8 galv.\n(protege arista contra ruedas PU 4–7 MPa)", xy=(-40, 0), xytext=(-40, 145),
                 ha="center", fontsize=7.5, fontweight="bold", color="#8a5a00", arrowprops=dict(arrowstyle="->", color="#8a5a00"))
    ax1.annotate("Pasador liso Ø20 L=500 c/c 300 mm\n(manguito deslizable en lado nuevo)", xy=(-120, -110), xytext=(-260, 55),
                 ha="center", fontsize=7.3, fontweight="bold", color=C_STEEL, arrowprops=dict(arrowstyle="->", color=C_STEEL))
    ax1.text(0, 35, "Junta 10–15 mm\nsellado PU", ha="center", fontsize=7, color=C_RED, fontweight="bold")

    # D2: Steel base plate & anchors on ringmur pedestal
    ax2 = fig.add_axes([0.53, 0.18, 0.42, 0.65])
    ax2.set_xlim(-450, 450)
    ax2.set_ylim(-500, 420)
    ax2.set_aspect("equal")
    ax2.axis("off")
    ax2.set_title("D2 · BASE DE PILAR SHS 160×160 Y ANCLAJES M20 EN RINGMUR", fontsize=9, fontweight="bold", color=C_ACCENT, pad=8)

    # Ringmur pedestal
    ax2.add_patch(Rectangle((-220, -450), 440, 420, facecolor=C_CONC, edgecolor=C_DARK, lw=1.3))
    # Non-shrink grout
    ax2.add_patch(Rectangle((-160, -30), 320, 30, facecolor="#9da6a8", edgecolor=C_DARK, lw=0.8))
    # Base plate
    ax2.add_patch(Rectangle((-150, 0), 300, 22, facecolor=C_STEEL, edgecolor="black", lw=1.0))
    # SHS Column
    ax2.add_patch(Rectangle((-80, 22), 160, 320, facecolor="#4c6b82", edgecolor="black", lw=1.1))
    # Anchor bolts M20
    for bx in (-110, 110):
        ax2.add_patch(Rectangle((bx - 10, -280), 20, 330, facecolor=C_GOLD, edgecolor="black", lw=0.8))
        ax2.add_patch(Rectangle((bx - 22, -295), 44, 15, facecolor=C_GOLD, edgecolor="black", lw=0.8))
    # Rebar cage
    ax2.add_patch(Rectangle((-175, -410), 350, 350, fill=False, edgecolor="#333", ls="--", lw=1.1))

    ax2.text(0, 200, "Pilar SHS 160×160×8\nS355 galv. EN ISO 1461", ha="center", va="center", fontsize=7.6, color="white", fontweight="bold")
    ax2.annotate("Placa base 300×300×20 mm\n+ Mortero sin retracción 30 mm", xy=(150, 10), xytext=(220, 110),
                 fontsize=7.3, fontweight="bold", color=C_DARK, arrowprops=dict(arrowstyle="->", color=C_DARK))
    ax2.annotate("4× Pernos anclaje M20 8.8\nhef ≥ 250 mm + plantilla", xy=(110, -180), xytext=(215, -180),
                 fontsize=7.3, fontweight="bold", color="#8a5a00", arrowprops=dict(arrowstyle="->", color="#8a5a00"))
    ax2.text(0, -480, "Pedestal integrado en Ringmur B35 M45 · Estribos Ø10 c/c 120 en zona de anclaje", ha="center", fontsize=7.5, fontweight="bold", color=C_DARK)

    pdf.savefig(fig)
    plt.close(fig)


def draw_s01(pdf):
    fig, _ = setup_sheet(
        "S-01", "Estructura Metálica S355 y Cubierta Autoportante TRP 130",
        "Alzado frontal (prolongación 3,00 m) y alzado lateral izquierdo X = -3,00 m con nuevo arriostramiento en X",
        "1:100 · m",
    )

    # Front elevation
    ax1 = fig.add_axes([0.05, 0.17, 0.56, 0.66])
    ax1.set_xlim(-4.2, 8.8)
    ax1.set_ylim(-0.7, 7.6)
    ax1.set_aspect("equal")
    ax1.axis("off")
    ax1.set_title("ALZADO FRONTAL (VISTA DESDE PATIO DE MANIOBRAS)", fontsize=8.8, fontweight="bold", color=C_DARK)

    # Asphalt line
    ax1.plot([-4.0, 8.6], [0, 0], color=C_ASPHALT, lw=2.0)
    # Existing dock & new dock
    ax1.add_patch(Rectangle((0, 0), 8.0, 1.05, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    ax1.add_patch(Rectangle((-3.0, 0), 3.0, 1.05, facecolor=C_CONC, edgecolor=C_ACCENT, lw=1.5))
    ax1.text(-1.5, 0.52, "Ampliación\nRingmur + EPS", ha="center", va="center", fontsize=7.2, fontweight="bold", color=C_ACCENT)
    ax1.text(4.0, 0.52, "Muelle de hormigón existente (+1,05 m)", ha="center", va="center", fontsize=8, color="#445")

    # Existing columns & beam
    for cx in (0.0, 8.0):
        ax1.add_patch(Rectangle((cx - 0.12, 1.05), 0.24, 5.14, facecolor="#5d6d7e", edgecolor="black", lw=0.9))
    ax1.add_patch(Rectangle((0.0, 6.19), 8.0, 0.30, facecolor="#5d6d7e", edgecolor="black", lw=0.9))
    ax1.add_patch(Rectangle((0.0, 6.49), 8.0, 0.22, facecolor="#cfd8dc", edgecolor=C_DARK, lw=0.8))

    # New steel frame at X = -3.00 m
    ax1.add_patch(Rectangle((-2.95, 1.05), 0.22, 5.14, facecolor=C_ACCENT, edgecolor="black", lw=1.0))
    ax1.add_patch(Rectangle((-3.00, 6.19), 3.00, 0.30, facecolor=C_ACCENT, edgecolor="black", lw=1.0))
    ax1.add_patch(Rectangle((-3.05, 6.49), 3.05, 0.22, facecolor="#b8dce3", edgecolor=C_ACCENT, lw=1.0))
    ax1.text(-1.5, 6.95, "Cubierta autoportante TRP 130 (sin correas)", ha="center", fontsize=7.6, fontweight="bold", color=C_ACCENT)
    ax1.text(-1.5, 3.6, "PASO LIBRE\nABIERTO\n(tras Fase 4)", ha="center", va="center", fontsize=8.2, fontweight="bold", color="#1e5622")

    dim_h(ax1, -3.0, 0.0, 7.25, "3,00 m", C_ACCENT)
    dim_h(ax1, 0.0, 8.0, 7.25, "8,00 m", C_DARK)
    dim_v(ax1, -3.45, 1.05, 6.19, "5,138 m (bajo viga)", C_DARK)

    # Left side elevation (X = -3.00 m new braced wall)
    ax2 = fig.add_axes([0.65, 0.17, 0.31, 0.66])
    ax2.set_xlim(-4.6, 6.6)
    ax2.set_ylim(-0.7, 7.6)
    ax2.set_aspect("equal")
    ax2.axis("off")
    ax2.set_title("ALZADO LATERAL NUEVO (X = -3,00 m)", fontsize=8.8, fontweight="bold", color=C_ACCENT)

    ax2.plot([-4.4, 6.4], [0, 0], color=C_ASPHALT, lw=2.0)
    ax2.add_patch(Rectangle((0, 0), 5.7, 1.05, facecolor=C_CONC, edgecolor=C_ACCENT, lw=1.4))
    # Columns at Y=0 and Y=5.7
    ax2.add_patch(Rectangle((0.0, 1.05), 0.22, 5.14, facecolor=C_ACCENT, edgecolor="black", lw=0.9))
    ax2.add_patch(Rectangle((5.48, 1.05), 0.22, 5.14, facecolor=C_ACCENT, edgecolor="black", lw=0.9))
    # Cantilever rafter + inclined prop
    ax2.add_patch(Rectangle((-4.1, 6.19), 9.8, 0.28, facecolor=C_ACCENT, edgecolor="black", lw=0.9))
    ax2.plot([0.1, -2.1], [1.05, 6.19], color=C_STEEL, lw=2.8)
    # New X-bracing replacing old wall bracing
    ax2.plot([0.22, 5.48], [1.05, 6.19], color=C_RED, lw=2.2)
    ax2.plot([0.22, 5.48], [6.19, 1.05], color=C_RED, lw=2.2)
    ax2.text(2.85, 3.6, "NUEVAS CRUCES DE\nSAN ANDRÉS\n(sustituyen X = 0)", ha="center", va="center",
             fontsize=7.3, fontweight="bold", color=C_RED, bbox=dict(facecolor="white", edgecolor=C_RED, pad=2.5))
    ax2.text(-2.2, 4.3, "Nuevo puntal\ninclinado", ha="center", fontsize=7, color=C_STEEL, fontweight="bold")
    dim_h(ax2, -4.1, 0.0, 6.95, "4,10 m (prov.)", "#556")
    dim_h(ax2, 0.0, 5.7, 6.95, "5,70 m", C_DARK)

    pdf.savefig(fig)
    plt.close(fig)


def draw_s02(pdf):
    fig, _ = setup_sheet(
        "S-02", "Secuencia Constructiva Obligatoria y Puntos de Parada (H1–H5)",
        "Primero cimentación y piso, después montaje de acero y cubierta, y por último apertura del muro existente",
        "Esquema de Fases",
    )
    ax = fig.add_axes([0.04, 0.14, 0.92, 0.72])
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 70)
    ax.axis("off")

    phases = [
        ("FASE 1 · PREPARACIÓN Y CIMENTACIÓN", "Jornadas J01–J05 · Muelle DHL operativo (cierre solo puntual)",
         "• Levantamiento real, detección de cables y cala bajo asfalto (H1).\n• Desmontaje de escalera X = 0 y despeje patio izquierdo.\n• Corte y retiro de asfalto + excavación + drenaje PE Ø110.\n• Zapata corrida armada + Ringmur perimetral en U (B35 M45).\n• Muro existente X = 0,00 m PERMANECE CERRADO E INTACTO.", "#eef6f7", C_ACCENT),
        ("FASE 2 · NÚCLEO EPS/PIEDRA, LOSA Y JUNTA J1", "Jornadas J06–J09 + Curado (7–14 d) · Hold Points H2–H3",
         "• Relleno ligero EPS S150 + cama granular (o pukk 0/32).\n• Instalación de pasadores Ø20 + perfiles blindados junta J1.\n• Hormigonado losa 200 mm a +1,05 m, fratasado y curado.\n• Reinstalación de escalera en X = -3,00 m.\n• Aceptación de resistencia (≥70 % fck) y anclajes M20 (H3).", "#edf5eb", "#2e7d32"),
        ("FASE 3 · MONTAJE DE ACERO Y CUBIERTA TRP", "Jornadas J10–J13 · Hold Point H4 previo a apertura",
         "• Izado con camión-grúa de pilares SHS, vigas y puntal en X = -3,00 m.\n• Montaje de cubierta autoportante TRP 130 y cierre lateral.\n• Instalación y tensado de NUEVAS CRUCES DE ARRIOSTRAMIENTO en X = -3,00 m.\n• Inspección RIB (H4): confirma ruta de viento alternativa ANTES de tocar el muro existente X = 0.", "#fdf4e7", "#b7791f"),
        ("FASE 4 · APERTURA DEL MURO X = 0 Y ENTREGA", "Jornadas J14–J16 · Cierre coordinado muelle + Hold Point H5",
         "• Reubicación de cargadores de carretillas y tendido eléctrico.\n• Desmontaje selectivo de chapa, correas, poste intermedio y diagonales del muro X = 0 (conservando pilares principales y puntal).\n• Verificación final de junta J1, gálibo montacargas y entrega FDV a DHL (H5).", "#f9ecec", C_RED),
    ]

    for i, (t, sub, body, bg, ec) in enumerate(phases):
        x0 = 1 + i * 24.7
        ax.add_patch(Rectangle((x0, 20), 23.0, 46, facecolor=bg, edgecolor=ec, lw=1.6))
        ax.add_patch(Rectangle((x0, 58), 23.0, 8, facecolor=ec, edgecolor=ec))
        ax.text(x0 + 11.5, 62, t, color="white", fontsize=7.6, fontweight="bold", ha="center", va="center")
        ax.text(x0 + 1.0, 55.2, textwrap.fill(sub, width=33), color=ec, fontsize=6.7, fontweight="bold", va="top")
        wrapped_body = "\n".join(textwrap.fill(line, width=35, subsequent_indent="  ") for line in body.splitlines())
        ax.text(x0 + 1.0, 48.0, wrapped_body, color="#222", fontsize=6.8, va="top", linespacing=1.35)
        if i < 3:
            ax.annotate("", xy=(x0 + 24.5, 43), xytext=(x0 + 23.2, 43), arrowprops=dict(arrowstyle="->", color=C_DARK, lw=2.0))

    # Hold-points bar
    ax.add_patch(Rectangle((1, 2), 97.5, 14, facecolor="#f4f6f5", edgecolor=C_DARK, lw=1.0))
    ax.text(2.5, 12.2, "PUNTOS DE PARADA OBLIGATORIOS (HOLD POINTS RIB / CONTRATISTA):", fontsize=8.0, fontweight="bold", color=C_DARK)
    ax.text(2.5, 5.2, "H1: Cala y estrato portante antes de excavar  |  H2: Armadura, anclajes M20 y junta J1 antes de hormigonar  |  H3: Resistencia hormigón (≥70% fck) antes de montar acero  |  H4: Estabilidad nueva verificada antes de abrir muro X=0  |  H5: Prueba de paso montacargas y FDV.",
            fontsize=7.3, color="#222")

    pdf.savefig(fig)
    plt.close(fig)


def build_dxf():
    doc = ezdxf.new("R2010")
    doc.units = ezdxf.units.MM
    msp = doc.modelspace()
    layers = [
        ("EJES", 8), ("ASFALTO_CORTE", 1), ("ZAPATA", 9), ("RINGMUR", 7),
        ("RELLENO_EPS", 4), ("LOSA", 3), ("JUNTA_J1", 2), ("ACERO_S355", 5),
        ("ESCALERA_REUBICADA", 6), ("TEXTOS", 7),
    ]
    for name, color in layers:
        doc.layers.add(name, color=color)

    # Plan view in mm (X: -3000..8000, Y: 0..5700)
    msp.add_lwpolyline([(0, 0), (8000, 0), (8000, 5700), (0, 5700), (0, 0)], dxfattribs={"layer": "EJES"})
    msp.add_lwpolyline([(-3550, -550), (50, -550), (50, 6200), (-3550, 6200), (-3550, -550)], dxfattribs={"layer": "ASFALTO_CORTE"})
    # Strip footing
    msp.add_lwpolyline([(-3200, -250), (0, -250), (0, 450), (-2550, 450), (-2550, 5250), (0, 5250), (0, 5900), (-3200, 5900), (-3200, -250)], dxfattribs={"layer": "ZAPATA"})
    # U-Ringmur (250 mm)
    msp.add_lwpolyline([(-3000, 0), (0, 0), (0, 250), (-2750, 250), (-2750, 5450), (0, 5450), (0, 5700), (-3000, 5700), (-3000, 0)], dxfattribs={"layer": "RINGMUR"})
    # EPS core net area
    msp.add_lwpolyline([(-2750, 250), (-20, 250), (-20, 5450), (-2750, 5450), (-2750, 250)], dxfattribs={"layer": "RELLENO_EPS"})
    # Joint J1
    msp.add_line((0, 0), (0, 5700), dxfattribs={"layer": "JUNTA_J1"})
    # Steel columns
    for cx, cy in ((-2850, 150), (-2850, 5550), (0, 150), (0, 5550), (8000, 150), (8000, 5550)):
        msp.add_lwpolyline([(cx - 80, cy - 80), (cx + 80, cy - 80), (cx + 80, cy + 80), (cx - 80, cy + 80), (cx - 80, cy - 80)], dxfattribs={"layer": "ACERO_S355"})
    # Relocated stairs at X = -3000
    msp.add_lwpolyline([(-3450, -1650), (-2550, -1650), (-2550, 0), (-3450, 0), (-3450, -1650)], dxfattribs={"layer": "ESCALERA_REUBICADA"})
    msp.add_text("KJERREIDVIKA R7 · AMPLIACION 3000 x 5700 mm · COTA +1050 mm", dxfattribs={"layer": "TEXTOS", "height": 220}).set_placement((-3000, 6450))
    doc.saveas(str(DXF_OUT))


def main():
    HERE.mkdir(parents=True, exist_ok=True)
    with PdfPages(PDF_OUT) as pdf:
        draw_g01(pdf)
        draw_c01(pdf)
        draw_c02(pdf)
        draw_c03(pdf)
        draw_s01(pdf)
        draw_s02(pdf)
    build_dxf()
    print(f"Generated {PDF_OUT.name} ({PDF_OUT.stat().st_size} bytes) and {DXF_OUT.name} ({DXF_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
