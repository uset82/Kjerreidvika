"""Render Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf as a clean 2-page A4 executive proposal."""

from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
from matplotlib.backends.backend_pdf import PdfPages

HERE = Path(__file__).resolve().parent
PDF_OUT = HERE / "Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf"

A4_W, A4_H = 210 / 25.4, 297 / 25.4
DARK = "#1C2D30"
ACCENT = "#1B6B7A"
LIGHT = "#F2F7F8"
WARN = "#FFF5DB"


def new_page(page_num: int):
    fig = plt.figure(figsize=(A4_W, A4_H), facecolor="white")
    ax = fig.add_axes([0.05, 0.04, 0.90, 0.92])
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 145)
    ax.axis("off")
    # Header banner
    ax.add_patch(Rectangle((0, 134), 100, 11, facecolor=DARK, edgecolor=DARK))
    ax.text(2.5, 140.8, "OFERTA PRELIMINAR TÉCNICO-COMERCIAL · DHL KJERREIDVIKA", color="white", fontsize=11.5, fontweight="bold", va="center")
    ax.text(2.5, 136.5, "Ampliación de 3,00 m del muelle de carga cubierto · Ref. ELINGE-KJER-R8 · 26 Nov 2026", color="#cde0e3", fontsize=8.0, va="center")
    ax.text(97.5, 138.8, f"Pág. {page_num}/2", color="white", fontsize=8.5, fontweight="bold", ha="right", va="center")
    # Footer
    ax.plot([0, 100], [3.5, 3.5], color="#cfd8da", lw=0.8)
    ax.text(0, 1.2, "PRESUPUESTO PRELIMINAR CONDICIONADO (AACE Clase 4) · Validez: 30 días · Moneda: NOK", fontsize=7.2, color="#556")
    ax.text(100, 1.2, "ELINGE Engineering", fontsize=7.2, fontweight="bold", color=ACCENT, ha="right")
    return fig, ax


def main():
    with PdfPages(PDF_OUT) as pdf:
        # PAGE 1
        fig, ax = new_page(1)
        # Meta box
        ax.add_patch(Rectangle((0, 118), 100, 13.5, facecolor=LIGHT, edgecolor="#c4d6d9", lw=0.8))
        ax.text(2, 129.0, "CLIENTE: DHL (Kjerreidvika, Bergen)  |  UBICACIÓN: 60.33935° N, 5.24668° E  |  HUELLA NUEVA: 3,00 × 5,70 m (17,10 m²)", fontsize=7.2, fontweight="bold", color=DARK)
        ax.text(2, 124.8, "SOLUCIÓN RECOMENDADA: Ringmur hormigón B35 + Relleno ligero EPS S150 (EN 14933) + Losa armada 200 mm + Junta J1 + Acero S355 + TRP 130.", fontsize=6.9, color="#222")
        ax.text(2, 120.6, "ESTADO COMERCIAL: Presupuesto Preliminar (sujeto a levantamiento, cala bajo asfalto, ficha de montacargas y cotizaciones firmes para Fastpris).", fontsize=6.9, fontweight="bold", color="#9c3d10")

        # Section 1: Scope & Sequence
        ax.text(0, 114.5, "1. ALCANCE Y SECUENCIA DE EJECUCIÓN (MÍNIMA AFECTACIÓN A DHL)", fontsize=9.5, fontweight="bold", color=ACCENT)
        scope_txt = (
            "• Fase 1 · Preparación y Cimentación (J01–J05): Levantamiento real, detección de cables, cala bajo asfalto (TEK17 §10-2), desmontaje de escalera\n"
            "  actual, corte y retiro de asfalto, excavación, drenaje perimetral PE Ø110, zapata corrida y muro perimetral en U (ringmur B35 M45, e = 250 mm).\n"
            "• Fase 2 · Relleno EPS S150, Losa y Junta J1 (J06–J09 + Curado 7–14 d): Cama granular drenante (0,20 m), bloques EPS S150 (0,65 m) + lámina PE,\n"
            "  junta blindada a ras J1 (L 80×80×8 + pasadores Ø20 epoxi para ruedas PU), losa armada e = 200 mm a +1,05 m y escalera reubicada en X = -3,00 m.\n"
            "• Fase 3 · Estructura Metálica y Cubierta (J10–J13): Tras aceptar resistencia del hormigón (≥70% fck), montaje de pórticos S355 galvanizados (EN 1090\n"
            "  EXC2), viga voladiza, puntal inclinado, cubierta autoportante TRP 130, cerramiento lateral y nuevas cruces de arriostramiento en X = -3,00 m.\n"
            "• Fase 4 · Apertura Controlada y Entrega (J14–J16): Previa aprobación RIB de estabilidad, reubicación eléctrica de cargadores (NEK 400), desmontaje\n"
            "  selectivo del muro X = 0,00 m (conservando pilares principales y puntal), prueba de paso de montacargas cargado y entrega dossier FDV."
        )
        ax.text(0.5, 112.2, scope_txt, fontsize=7.1, color="#222", va="top", linespacing=1.45)

        # Section 2: Pricing table
        ax.text(0, 81.5, "2. PRESUPUESTO PRELIMINAR PROPUESTO (NOK)", fontsize=9.5, fontweight="bold", color=ACCENT)
        ax.add_patch(Rectangle((0, 74.5), 100, 5.5, facecolor=DARK))
        ax.text(2, 77.2, "Concepto Comercial", color="white", fontsize=8.0, fontweight="bold", va="center")
        ax.text(63, 77.2, "Opción E · EPS S150 (Rec.)", color="white", fontsize=8.0, fontweight="bold", ha="right", va="center")
        ax.text(97, 77.2, "Opción M · Piedra 0/32", color="white", fontsize=8.0, fontweight="bold", ha="right", va="center")

        rows = [
            ("Precio Preliminar de Venta (NOK sin IVA)", "1.311.501 NOK", "1.306.083 NOK", True, LIGHT),
            ("IVA Noruego estándar (25 % MVA)", "327.875 NOK", "326.521 NOK", False, "white"),
            ("PRECIO PRELIMINAR TOTAL (NOK con IVA 25 %)", "1.639.376 NOK", "1.632.603 NOK", True, "#dff0d8"),
            ("Tasa municipal estimada (Byggesaksgebyr, exenta MVA — aparte)", "14.500 NOK", "14.500 NOK", False, WARN),
        ]
        y = 74.5
        for lbl, v1, v2, bold, bg in rows:
            y -= 5.8
            ax.add_patch(Rectangle((0, y), 100, 5.8, facecolor=bg, edgecolor="#cfd8da", lw=0.6))
            ax.text(2, y + 2.9, lbl, fontsize=7.8, fontweight="bold" if bold else "normal", color=DARK, va="center")
            ax.text(63, y + 2.9, v1, fontsize=8.0, fontweight="bold" if bold else "normal", color=DARK, ha="right", va="center")
            ax.text(97, y + 2.9, v2, fontsize=8.0, fontweight="bold" if bold else "normal", color=DARK, ha="right", va="center")

        ax.text(0.5, 48.0, "Ventaja técnica del EPS S150: por solo 0,44 % de diferencia en precio final (+5.419 NOK s/IVA), reduce un 56 % la sobrecarga al terreno\n"
                           "(9,65 kPa vs. 22,0 kPa) y minimiza el empuje lateral sobre el ringmur y el riesgo de asiento diferencial en la junta J1.",
                fontsize=7.2, color="#1d4d57", fontweight="bold", va="top", linespacing=1.4)

        # Section 3: Schedule & Deliverables
        ax.text(0, 38.0, "3. PLAZO, PERSONAL E IMPACTO OPERATIVO EN DHL", fontsize=9.5, fontweight="bold", color=ACCENT)
        sch_txt = (
            "• Plazo total estimado: 6 a 7 semanas calendario (3–4 semanas de fabricación/galvanizado en paralelo + 16 jornadas activas en obra / 375 HH +\n"
            "  7–14 días de curado de hormigón). Excluye tramitación municipal si aplica permiso søknadsplikt.\n"
            "• Cierres del muelle de DHL: Máximo ~10 horas acumuladas de cierre total (4 h de izado de acero + 6 h de desmontaje del muro X = 0), coordinadas\n"
            "  en horario valle o fin de semana. Durante toda la fase civil el muelle actual permanece cerrado y operativo.\n"
            "• Entregables incluidos: Modelos 3D editables (.blend, STEP, IFC4) + visor interactivo, 6 planos A3 (PDF/DXF), libro Excel de presupuesto y\n"
            "  cronograma, obra civil y metálica completa, ensayos de control, verificación RIB y dossier final FDV."
        )
        ax.text(0.5, 35.6, sch_txt, fontsize=7.1, color="#222", va="top", linespacing=1.45)

        pdf.savefig(fig)
        plt.close(fig)

        # PAGE 2
        fig, ax = new_page(2)
        ax.text(0, 129.0, "4. EXCLUSIONES EXPLÍCITAS DE ESTA OFERTA PRELIMINAR", fontsize=9.5, fontweight="bold", color=ACCENT)
        exc_txt = (
            "1. Tasas y tramitación de permiso municipal (Byggesak / Ansvarlig søker), refacturables al coste si Bergen Kommune lo exige.\n"
            "2. Voladura masiva de roca (sprengning), pilotaje profundo/micropilotes o saneo de suelos contaminados no previstos.\n"
            "3. Reparación o refuerzo de patologías previas en la estructura o cubierta del muelle existente.\n"
            "4. Desvío de redes subterráneas de alta tensión, fibra troncal o saneamiento no declaradas en planos.\n"
            "5. Recargos por trabajos nocturnos o en días festivos no acordados previamente.\n"
            "6. Retiro fuera de parcela del contenedor marítimo y mercancías almacenadas actualmente en el patio izquierdo."
        )
        ax.text(0.5, 126.5, exc_txt, fontsize=7.6, color="#222", va="top", linespacing=1.5)

        ax.text(0, 99.0, "5. REQUISITOS PARA CERRAR PRECIO FIJO (FASTPRIS) Y PARTIDAS VARIABLES", fontsize=9.5, fontweight="bold", color=ACCENT)
        ax.add_patch(Rectangle((0, 62.0), 100, 35.0, facecolor=WARN, edgecolor="#e0c27a", lw=0.8))
        fp_txt = (
            "Para convertir este presupuesto preliminar en una oferta vinculante a precio fijo (Fastpris) y reducir la contingencia:\n\n"
            "1. Levantamiento topográfico real del patio: confirmar cota exacta del muelle (hoy +1,05 m provisional), pendiente del patio y despeje\n"
            "   trasero junto a valla, bajante y talud de roca (IMG_0963). -> Afecta a excavación, altura de ringmur y volumen de relleno.\n"
            "2. Cala y ensayo de capacidad portante bajo el asfalto (TEK17 §10-2): espesor de asfalto, subbase y borde del muelle existente.\n"
            "   -> Afecta a demolición, cimentación y confirmación definitiva de EPS vs. relleno mineral.\n"
            "3. Ficha técnica del montacargas/apilador más pesado de DHL: carga por rueda/eje y dureza de ruedas de poliuretano.\n"
            "   -> Afecta al armado final de la losa (200 mm) y detalle de junta blindada J1.\n"
            "4. Cotizaciones vinculantes de contratistas locales en Bergen: obra civil, bloques EPS S150, taller EN 1090 + galvanizado,\n"
            "   camión-grúa y electricista NEK 400. -> Cierra precios unitarios y reduce contingencia del 15 % al 5–8 %."
        )
        ax.text(2.0, 95.0, fp_txt, fontsize=7.5, color="#3b2b05", va="top", linespacing=1.45)

        # Executive Summary Annex (English / Norsk)
        ax.text(0, 56.5, "6. ANNEX · EXECUTIVE SUMMARY FOR DHL BERGEN (ENGLISH / NORSK)", fontsize=9.5, fontweight="bold", color=ACCENT)
        ax.add_patch(Rectangle((0, 14.0), 100, 40.5, facecolor=LIGHT, edgecolor="#b8d0d4", lw=0.8))
        en_txt = (
            "Preliminary Proposal — Kjerreidvika Loading Dock Extension (+3.00 m)\n\n"
            "• Scope (Omfang): 3.00 × 5.70 m (17.10 m²) flush loading-dock extension at the left blue-frame end (+1.05 m provisional level), built in\n"
            "  strict floor-first sequence: (1) asphalt saw-cut, strip footing & reinforced concrete perimeter wall (ringmur B35 M45), (2) lightweight\n"
            "  engineered EPS S150 fill (EN 14933) reducing subgrade load by 56 % (9.65 vs. 22.0 kPa), 200 mm reinforced slab, armored forklift joint J1\n"
            "  & relocated exterior stair, (3) galvanized S355 steel frame (EN 1090 EXC2), TRP 130 roof & new X = -3.00 m bracing, and (4) controlled\n"
            "  opening of the existing X = 0 wall after RIB structural sign-off.\n"
            "• Preliminary Price (Foreløpig prisoverslag, AACE Class 4): NOK 1,311,501 excl. VAT (NOK 1,639,376 incl. 25 % MVA) for the recommended\n"
            "  EPS S150 option (NOK 1,306,083 excl. VAT for compacted rock 0/32). Municipal fees (est. NOK 14,500, VAT-exempt) excluded. Validity: 30 days.\n"
            "• Schedule & Impact (Fremdrift): 16 active site days (6–7 calendar weeks incl. fabrication & concrete curing), requiring only ~10 hours of\n"
            "  full dock closure coordinated with DHL.\n"
            "• Fixed-Price Conditions (Forutsetninger for fastpris): Final binding price subject to (1) site survey & rear rock/fence clearance,\n"
            "  (2) asphalt/subgrade bearing test (TEK17 §10-2), (3) DHL forklift wheel-load data, and (4) binding local subcontractor quotes."
        )
        ax.text(2.0, 52.5, en_txt, fontsize=7.4, color=DARK, va="top", linespacing=1.45)

        pdf.savefig(fig)
        plt.close(fig)

    print(f"Generated {PDF_OUT.name} ({PDF_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
