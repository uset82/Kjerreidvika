"""Generate unified Kjerreidvika R7 Excel workbook with live formulas:
  - 01_Resumen_Comercial (Direct cost, Overhead, Contingency, Selling Price, Profit NOK, Margin % on sales)
  - 02_BOQ_Detallado (26 complete lines, ZERO blanks, Mineral vs EPS, ex/inc VAT, provenance tags)
  - 03_Comparativa_Mineral_vs_EPS (Technical & economic comparison)
  - 04_Cronograma_Jornadas (Lead times, daily shifts, trades, workers, hours, curing, DHL dock closures)
  - 05_Riesgo_y_Punto_Equilibrio (Favorable/Base/Unfavorable + exact break-even & loss threshold)
  - 06_Pendientes_Precio_Fijo (Field & RFQ checklist to convert to Fastpris)
"""

import json
from pathlib import Path
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

HERE = Path(__file__).resolve().parent
XLSX_OUT = HERE / "Kjerreidvika-R7-Presupuesto-Cronograma-DHL.xlsx"
JSON_OUT = HERE / "R7-financial-summary.json"

# Color palette
DARK = "1C2D30"
ACCENT = "1B6B7A"
SUBHDR = "D9ECEF"
INPUT_BG = "E8F4FD"
TOTAL_BG = "E6EFEF"
WARN_BG = "FFF3CD"
LOSS_BG = "FADBD8"
OK_BG = "D5F5E3"
ZEBRA = "F8FAFA"

THIN = Side(border_style="thin", color="C5D1D3")
MED = Side(border_style="medium", color=DARK)
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
BORDER_TOT = Border(left=THIN, right=THIN, top=MED, bottom=MED)

FMT_NOK = '#,##0'
FMT_DEC = '#,##0.00'
FMT_PCT = '0.0%'


def style_header_banner(ws, max_col: int, title: str, subtitle: str):
    ws.views.sheetView[0].showGridLines = True
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=max_col)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=max_col)
    c1 = ws.cell(1, 1, title)
    c1.font = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
    c1.fill = PatternFill("solid", fgColor=DARK)
    c1.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[1].height = 30

    c2 = ws.cell(2, 1, subtitle)
    c2.font = Font(name="Calibri", size=9.5, italic=True, color="E0F0F2")
    c2.fill = PatternFill("solid", fgColor=ACCENT)
    c2.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[2].height = 20


def style_table_header(ws, row: int, headers: list):
    ws.row_dimensions[row].height = 26
    for idx, text in enumerate(headers, start=1):
        c = ws.cell(row, idx, text)
        c.font = Font(name="Calibri", size=9.5, bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=DARK)
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BORDER


# 26 complete BOQ items (code, chapter, desc, unit, qty_eps, qty_min, rate_ex_vat, qty_status, price_status, source)
BOQ_ITEMS = [
    ("P01", "1. Estudios y Diseño", "Levantamiento topográfico, replanteo de ejes X=0/-3 y detección de servicios", "lote", 1.0, 1.0, 18500.0, "Provisional", "Paramétrico (cotizar)", "Estimación topografía/detección Bergen"),
    ("P02", "1. Estudios y Diseño", "Cala en borde de muelle, testigo de asfalto y ensayo de placa bajo subrasante", "lote", 1.0, 1.0, 32000.0, "Provisional", "Paramétrico (cotizar)", "Geotécnico local (TEK17 §10-2 / EC7)"),
    ("P03", "1. Estudios y Diseño", "Ingeniería estructural RIB, planos de obra, SHA y seguimiento puntos H1–H5", "lote", 1.0, 1.0, 62000.0, "Provisional", "Paramétrico (cotizar)", "Honorarios ingeniería RIB Noruega (~48 h)"),
    ("P04", "2. Preliminares y Demolición", "Implantación (rigg og drift), vallado HMS, protección de escalera y despeje patio", "lote", 1.0, 1.0, 26000.0, "Provisional", "Paramétrico (cotizar)", "Contratista civil local"),
    ("P05", "2. Preliminares y Demolición", "Corte con sierra de disco y demolición de asfalto en zona de zapata/excavación", "m²", 24.0, 24.0, 520.0, "Provisional", "Paramétrico (cotizar)", "Huella 3,55 × 6,75 m (incl. sobreancho)"),
    ("P06", "2. Preliminares y Demolición", "Excavación mecánica en terreno/subbase para zapata corrida y saneo", "m³", 14.5, 14.5, 680.0, "Provisional", "Paramétrico (cotizar)", "Miniexcavadora + operador (Eide ref. + MO)"),
    ("P07", "2. Preliminares y Demolición", "Carga, transporte y canon de vertedero autorizado (asfalto y tierras)", "t", 30.0, 30.0, 490.0, "Provisional", "Paramétrico (cotizar)", "Gestión residuos BIR/vertedero Bergen"),
    ("P08", "3. Cimentación y Ringmur", "Drenaje perimetral PE 110/95, grava drenante 16/32 y geotextil separador N2", "m", 12.0, 12.0, 690.0, "Medida (modelo)", "Tarifa publicada + MO", "Felleskjøpet + KnustStein + Byggmax + MO"),
    ("P09", "3. Cimentación y Ringmur", "Hormigón estructural B35 M45 para zapata corrida y muro perimetral ringmur", "m³", 6.20, 6.20, 2459.0, "Medida (modelo)", "Tarifa publicada (Unicon)", "Unicon Bergen 2025 (2.380 + 79 miljøavgift)"),
    ("P10", "3. Cimentación y Ringmur", "Encofrado a dos caras para zapata y ringmur en U (e = 250 mm, h = 0,85 m)", "m²", 29.0, 29.0, 1180.0, "Medida (modelo)", "Paramétrico (cotizar)", "Sistema encofrado + montaje y desencofrado"),
    ("P11", "3. Cimentación y Ringmur", "Armadura corrugada B500NC en zapata, ringmur y pedestales (incl. colocación)", "kg", 680.0, 680.0, 36.0, "Provisional", "Tarifa publicada + MO", "Byggmakker B500NC ref. + corte/ferralla"),
    ("P12", "3. Cimentación y Ringmur", "Bomba de hormigón 24 m, suplemento carga pequeña (<6 m³) y vertido (2 colados)", "lote", 1.0, 1.0, 18900.0, "Provisional", "Tarifa publicada (Unicon)", "Unicon Bergen: 2×(mín. bomba + transporte + <6 m³)"),
    ("P13A", "4. Núcleo de Relleno (+1,05 m)", "Relleno Mineral: piedra compactada pukk 0/32 (12,16 m³ = 24,8 t) + flete y compactación", "t", 0.0, 24.8, 980.0, "Medida (modelo)", "Tarifa publicada + MO", "KnustStein 362 NOK/t + flete + compactación"),
    ("P13B", "4. Núcleo de Relleno (+1,05 m)", "Relleno EPS: cama granular drenante pukk 8/16 (2,86 m³ = 5,8 t) + nivelación", "t", 5.8, 0.0, 1050.0, "Medida (modelo)", "Tarifa publicada + MO", "KnustStein 408 NOK/t + flete + extendido"),
    ("P14", "4. Núcleo de Relleno (+1,05 m)", "Bloques EPS de ingeniería S150 (EN 14933, 9,30 m³) + lámina PE anti-hidrocarburos", "m³", 9.30, 0.0, 2350.0, "Medida (modelo)", "Paramétrico (cotizar)", "Sundolitt/BEWI EPS S150 + membrana + colocación"),
    ("P15", "5. Losa Industrial y Junta J1", "Hormigón B35 M45 para losa armada e = 200 mm (17,10 m²)", "m³", 3.42, 3.42, 2553.0, "Medida (modelo)", "Tarifa publicada (Unicon)", "Unicon Bergen 2025 (2.474 + 79 miljøavgift)"),
    ("P16", "5. Losa Industrial y Junta J1", "Armadura doble malla K257, colocación, fratasado industrial y curado", "m²", 17.10, 17.10, 1120.0, "Medida (modelo)", "Tarifa publicada + MO", "Byggmakker K257 + colocación + fratasado/curado"),
    ("P17", "5. Losa Industrial y Junta J1", "Junta blindada J1 (doble L 80×80×8 galv. + pasadores Ø20 c/c 300 + epoxi)", "m", 5.70, 5.70, 4850.0, "Medida (modelo)", "Paramétrico (cotizar)", "Perfil blindado ruedas PU + perforación e inyección"),
    ("P18", "6. Estructura Acero y Cubierta", "Suministro acero estructural S355 (pilares SHS, vigas, puntal, cruces y placas)", "kg", 1650.0, 1650.0, 58.0, "Provisional", "Tarifa publicada (ref.)", "Ref. mercado acero estructural S355 Noruega"),
    ("P19", "6. Estructura Acero y Cubierta", "Fabricación en taller EN 1090 EXC2, soldadura, taladros y control dimensional", "h", 68.0, 68.0, 960.0, "Provisional", "Tarifa publicada (ref.)", "Ref. taller mecánico Noruega + certificación EXC2"),
    ("P20", "6. Estructura Acero y Cubierta", "Galvanizado en caliente EN ISO 1461 (por m² expuesto) + anclajes M20 y tornillería 10.9", "m²", 48.0, 48.0, 540.0, "Provisional", "Paramétrico (cotizar)", "Superficie expuesta ~48 m² + juego 16×M20 + 10.9"),
    ("P21", "6. Estructura Acero y Cubierta", "Cubierta autoportante trapezoidal TRP 130 (0,9 mm) y remates de cubierta", "m²", 32.5, 32.5, 590.0, "Provisional", "Paramétrico (cotizar)", "29,4 m² + 10% solape (chapa estructural autoportante)"),
    ("P22", "6. Estructura Acero y Cubierta", "Cerramiento lateral X=-3 y trasero en chapa grecada + rematería azul + fijaciones", "m²", 42.0, 42.0, 440.0, "Provisional", "Paramétrico (cotizar)", "Chapa fachada industrial + perfil azul + sellados"),
    ("P23", "7. Montaje, Medios y Apertura", "Transporte de materiales/acero, camión-grúa con operador (22 h) y plataforma tijera (6 d)", "lote", 1.0, 1.0, 52800.0, "Provisional", "Tarifa publicada (ref.)", "Kimkran 1.690/h + Bergen Lift 1.050/d + fletes"),
    ("P24", "7. Montaje, Medios y Apertura", "Mano de obra montaje acero, cubierta, cerramiento y apertura controlada muro X=0", "h", 112.5, 112.5, 1180.0, "Provisional", "Tarifa publicada (ref.)", "Cuadrilla montadores Noruega (15 jornadas-hombre)"),
    ("P25", "7. Montaje, Medios y Apertura", "Desmontaje/reubicación escalera a X=-3,00 m + reubicación eléctrica cargadores/luz", "lote", 1.0, 1.0, 34500.0, "Provisional", "Paramétrico (cotizar)", "Electricista autorizado (NEK 400) + ajuste escalera"),
    ("P26", "7. Montaje, Medios y Apertura", "Ensayos de control (probetas hormigón, placa/compactación, NDT soldaduras) y FDV", "lote", 1.0, 1.0, 24000.0, "Provisional", "Paramétrico (cotizar)", "Laboratorio hormigón + END visual/MT + dossier FDV"),
]

# Daily schedule rows (slot, phase, activity, trade, workers, h_per_worker, closure, hold_point)
SCHEDULE_ROWS = [
    ("PRE-1", "Pre-obra / Suministros", "Levantamiento topográfico, detección de cables y cala/ensayo bajo asfalto", "Topografía + Geotecnia + RIB", 2, 7.5, "Sin cierre (zona exterior)", "H1"),
    ("PRE-2", "Pre-obra / Suministros", "Ingeniería de detalle RIB, cierre de cotizaciones y fabricación acero/galvanizado (3–4 sem. en paralelo)", "Taller EN 1090 + RIB", 0, 0.0, "Sin cierre", "—"),
    ("J01", "Fase 1 · Civil", "Implantación HMS, despeje contenedor/acopios, desmontaje escalera X=0 y corte de asfalto", "Cuadrilla civil + cortadora", 3, 7.5, "Cierre parcial esquina izq.", "—"),
    ("J02", "Fase 1 · Civil", "Excavación mecánica para zapata corrida, carga/retiro a vertedero e inspección estrato", "Operador excavadora + 2 civiles", 3, 7.5, "Sin cierre muelle (solo patio)", "H1"),
    ("J03", "Fase 1 · Civil", "Drenaje perimetral PE Ø110, grava 16/32, geotextil y encofrado/armadura de zapata corrida", "Encofradores / ferrallas", 3, 7.5, "Sin cierre muelle", "—"),
    ("J04", "Fase 1 · Civil", "Hormigonado zapata corrida (Colado 1) y replanteo de arranques de ringmur", "Oficiales civiles + bomba", 3, 7.5, "Sin cierre muelle", "H2"),
    ("J05", "Fase 1 · Civil", "Encofrado a dos caras y armadura de ringmur perimetral en U + plantillas anclajes M20", "Encofradores / ferrallas", 3, 7.5, "Sin cierre muelle", "H2"),
    ("J06", "Fase 2 · Piso y Relleno", "Hormigonado ringmur (Colado 2), desencofrado y cama granular drenante pukk 8/16", "Oficiales civiles + bomba", 3, 7.5, "Sin cierre muelle", "—"),
    ("J07", "Fase 2 · Piso y Relleno", "Colocación bloques EPS S150 (o compactación pukk 0/32) + lámina PE anti-hidrocarburos", "Oficiales civiles", 3, 7.5, "Sin cierre muelle", "—"),
    ("J08", "Fase 2 · Piso y Relleno", "Perforación borde existente, pasadores Ø20 epoxi, perfiles blindados junta J1 y mallas K257", "Oficiales civiles + ferrallas", 3, 7.5, "Cierre parcial franja X=0 (4 h)", "H2"),
    ("J09", "Fase 2 · Piso y Relleno", "Hormigonado losa armada e=200 mm a +1,05 m, fratasado industrial, curado y escalera en X=-3", "Oficiales civiles + fratasado", 4, 7.5, "Cierre parcial franja X=0 (4 h)", "—"),
    ("ESP-1", "Ventana Curado", "Curado de hormigón (7–14 días calendario) y ensayo de probetas (≥70 % fck) antes de cargar acero", "Laboratorio hormigón + RIB", 0, 0.0, "Sin cierre (muelle operativo)", "H3"),
    ("J10", "Fase 3 · Acero y Cubierta", "Izado y montaje de pilares SHS, viga voladiza, puntal inclinado y vigas longitudinales (grúa)", "Montadores acero + grúa", 4, 7.5, "Cierre total muelle (4 h izado)", "—"),
    ("J11", "Fase 3 · Acero y Cubierta", "Montaje de nuevas cruces de San Andrés en X=-3,00 m, correas y arriostramiento de cubierta", "Montadores acero + plataforma", 3, 7.5, "Sin cierre muelle", "—"),
    ("J12", "Fase 3 · Acero y Cubierta", "Colocación de cubierta autoportante TRP 130, remates de encuentro y sellado estanco", "Montadores cubierta + grúa", 3, 7.5, "Cierre parcial esquina izq.", "—"),
    ("J13", "Fase 3 · Acero y Cubierta", "Montaje cerramiento lateral X=-3,00 m, rematería azul e inspección estructural RIB previa apertura", "Montadores + RIB", 3, 7.5, "Sin cierre muelle", "H4"),
    ("J14", "Fase 4 · Apertura y Entrega", "Desconexión y reubicación de cargadores de apiladores eléctricos y luminaria al nuevo cierre", "Electricista autorizado NEK 400", 2, 7.5, "Cierre parcial zona izq.", "—"),
    ("J15", "Fase 4 · Apertura y Entrega", "Desmontaje controlado de chapa, correas, poste intermedio y diagonales del muro X=0,00 m", "Montadores acero", 3, 7.5, "Cierre total muelle (6 h)", "—"),
    ("J16", "Fase 4 · Apertura y Entrega", "Limpieza, sellado final junta J1, prueba de paso de montacargas cargado y entrega FDV a DHL", "Jefe obra + RIB + DHL", 2, 7.5, "Prueba operativa (2 h)", "H5"),
]


def build():
    wb = openpyxl.Workbook()

    # ---------------------------------------------------------
    # SHEET 2 FIRST (so Sheet 1 references its exact total rows)
    # ---------------------------------------------------------
    ws_sum = wb.active
    ws_sum.title = "01_Resumen_Comercial"
    ws_boq = wb.create_sheet("02_BOQ_Detallado")
    ws_cmp = wb.create_sheet("03_Comparativa_Mineral_vs_EPS")
    ws_sch = wb.create_sheet("04_Cronograma_Jornadas")
    ws_rsk = wb.create_sheet("05_Riesgo_y_Punto_Equilibrio")
    ws_chk = wb.create_sheet("06_Pendientes_Precio_Fijo")

    # === 02_BOQ_Detallado ===
    style_header_banner(
        ws_boq, 14,
        "KJERREIDVIKA R7 · PRESUPUESTO DETALLADO POR PARTIDA (EPS S150 vs. PIEDRA COMPACTADA)",
        "Moneda: NOK · AACE Clase 4 (Presupuesto preliminar completo) · Cota provisional +1,05 m · 3,00 × 5,70 m (17,10 m²)",
    )
    boq_headers = [
        "Cód.", "Capítulo", "Descripción de Partida", "Ud.",
        "Cant. EPS", "Cant. Mineral", "P.U. (NOK s/IVA)",
        "Subtotal EPS s/IVA", "Subtotal EPS c/IVA",
        "Subtotal Mineral s/IVA", "Subtotal Mineral c/IVA",
        "Estado Cantidad", "Estado Precio", "Fuente / Base Técnica",
    ]
    style_table_header(ws_boq, 4, boq_headers)

    start_r = 5
    for idx, item in enumerate(BOQ_ITEMS):
        r = start_r + idx
        code, chap, desc, unit, q_eps, q_min, rate, q_st, p_st, src = item
        vals = [code, chap, desc, unit, q_eps, q_min, rate,
                f"=E{r}*G{r}", f"=H{r}*(1+'01_Resumen_Comercial'!$C$8)",
                f"=F{r}*G{r}", f"=J{r}*(1+'01_Resumen_Comercial'!$C$8)",
                q_st, p_st, src]
        ws_boq.row_dimensions[r].height = 20
        bg = PatternFill("solid", fgColor=ZEBRA) if idx % 2 else None
        for c_i, val in enumerate(vals, start=1):
            cell = ws_boq.cell(r, c_i, val)
            cell.font = Font(name="Calibri", size=9.5, bold=(c_i == 1))
            cell.border = BORDER
            if bg:
                cell.fill = bg
            if c_i in (1, 4, 12, 13):
                cell.alignment = Alignment(horizontal="center", vertical="center")
            elif c_i in (5, 6):
                cell.number_format = FMT_DEC
                cell.alignment = Alignment(horizontal="right", vertical="center")
            elif c_i in (7, 8, 9, 10, 11):
                cell.number_format = FMT_NOK
                cell.alignment = Alignment(horizontal="right", vertical="center")
            else:
                cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)

    tot_r = start_r + len(BOQ_ITEMS)
    ws_boq.row_dimensions[tot_r].height = 24
    ws_boq.cell(tot_r, 1, "TOTAL").font = Font(name="Calibri", size=10, bold=True)
    ws_boq.cell(tot_r, 3, "TOTAL COSTE DIRECTO DE EJECUCIÓN (26 partidas completas)").font = Font(name="Calibri", size=10, bold=True)
    for col_idx, col_let in ((8, "H"), (9, "I"), (10, "J"), (11, "K")):
        c = ws_boq.cell(tot_r, col_idx, f"=SUM({col_let}{start_r}:{col_let}{tot_r-1})")
        c.number_format = FMT_NOK
        c.font = Font(name="Calibri", size=10, bold=True)
        c.alignment = Alignment(horizontal="right", vertical="center")
    for c_i in range(1, 15):
        ws_boq.cell(tot_r, c_i).fill = PatternFill("solid", fgColor=TOTAL_BG)
        ws_boq.cell(tot_r, c_i).border = BORDER_TOT

    # Separate non-taxable municipal fee line
    fee_r = tot_r + 2
    ws_boq.cell(fee_r, 1, "A01").font = Font(name="Calibri", size=9.5, bold=True)
    ws_boq.cell(fee_r, 2, "Tasas públicas").font = Font(name="Calibri", size=9.5)
    ws_boq.cell(fee_r, 3, "Tasa municipal Bergen Kommune (Byggesaksgebyr, exenta de MVA — fuera de base imponible)").font = Font(name="Calibri", size=9.5, italic=True)
    ws_boq.cell(fee_r, 4, "lote")
    ws_boq.cell(fee_r, 5, 1)
    ws_boq.cell(fee_r, 6, 1)
    ws_boq.cell(fee_r, 7, 14500).number_format = FMT_NOK
    ws_boq.cell(fee_r, 8, f"=E{fee_r}*G{fee_r}").number_format = FMT_NOK
    ws_boq.cell(fee_r, 9, f"=H{fee_r}").number_format = FMT_NOK
    ws_boq.cell(fee_r, 10, f"=F{fee_r}*G{fee_r}").number_format = FMT_NOK
    ws_boq.cell(fee_r, 11, f"=J{fee_r}").number_format = FMT_NOK
    ws_boq.cell(fee_r, 12, "Provisional")
    ws_boq.cell(fee_r, 13, "Tarifa municipal")
    ws_boq.cell(fee_r, 14, "Bergen Kommune (exento MVA; confirmar si aplica søknadsplikt)")
    for c_i in range(1, 15):
        ws_boq.cell(fee_r, c_i).border = BORDER
        ws_boq.cell(fee_r, c_i).fill = PatternFill("solid", fgColor=WARN_BG)

    boq_widths = [7, 24, 52, 7, 11, 12, 14, 16, 16, 17, 17, 15, 19, 36]
    for i, w in enumerate(boq_widths, 1):
        ws_boq.column_dimensions[get_column_letter(i)].width = w
    ws_boq.freeze_panes = "A5"

    # === 01_Resumen_Comercial ===
    style_header_banner(
        ws_sum, 6,
        "KJERREIDVIKA R7 · RESUMEN COMERCIAL Y ESTRUCTURA DE PRECIO DE OFERTA (DHL)",
        "Presupuesto Preliminar AACE Clase 4 · Moneda: NOK · Celdas azules editables · Fórmulas vivas vinculadas",
    )
    # Editable parameters block
    ws_sum.cell(4, 1, "PARÁMETROS COMERCIALES EDITABLES").font = Font(name="Calibri", size=10.5, bold=True, color=DARK)
    params = [
        (5, "Gastos Generales y Administración (% sobre Coste Directo)", 0.10, FMT_PCT),
        (6, "Contingencia Técnica Preliminar — Escenario Base (% sobre CD + GG)", 0.15, FMT_PCT),
        (7, "Margen Neto Objetivo sobre Precio de Venta (% = Beneficio / Venta s/IVA)", 0.15, FMT_PCT),
        (8, "IVA Noruego estándar (MVA — Skatteetaten)", 0.25, FMT_PCT),
    ]
    for r, lbl, val, fmt in params:
        ws_sum.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2)
        c_l = ws_sum.cell(r, 1, lbl)
        c_l.font = Font(name="Calibri", size=9.5, bold=True)
        c_l.border = BORDER
        ws_sum.cell(r, 2).border = BORDER
        c_v = ws_sum.cell(r, 3, val)
        c_v.number_format = fmt
        c_v.font = Font(name="Calibri", size=10, bold=True, color="0B4F6C")
        c_v.fill = PatternFill("solid", fgColor=INPUT_BG)
        c_v.alignment = Alignment(horizontal="right", vertical="center")
        c_v.border = BORDER
        ws_sum.row_dimensions[r].height = 20

    # Commercial pricing breakdown table
    style_table_header(ws_sum, 10, [
        "Concepto Económico", "Fórmula / Base",
        "Opción E · EPS S150 (Recomendada)", "Opción M · Piedra 0/32 (Alternativa)",
        "Diferencia (EPS − Mineral)", "Notas Comerciales",
    ])
    summary_rows = [
        ("Coste Directo de Ejecución (26 partidas)", "Suma BOQ detallado", f"='02_BOQ_Detallado'!H{tot_r}", f"='02_BOQ_Detallado'!J{tot_r}", "=C11-D11", "Incluye obra civil, acero, cubierta, grúa y ensayos"),
        ("Gastos Generales y Administración", "Coste Directo × % GG", "=C11*$C$5", "=D11*$C$5", "=C12-D12", "Dirección de proyecto, seguros, administración"),
        ("Subtotal Coste Directo + Gastos Generales", "CD + GG", "=C11+C12", "=D11+D12", "=C13-D13", "Base antes de contingencia"),
        ("Contingencia Técnica Preliminar (15 %)", "(CD + GG) × % Cont.", "=C13*$C$6", "=D13*$C$6", "=C14-D14", "Cubre incertidumbre previa a calas y cotizaciones"),
        ("COSTE TOTAL ESPERADO (con contingencia)", "CD + GG + Contingencia", "=C13+C14", "=D13+D14", "=C15-D15", "Coste total presupuestado para la empresa"),
        ("Beneficio Neto Objetivo (NOK)", "Precio Venta − Coste Total", "=C17-C15", "=D17-D15", "=C16-D16", "Ganancia neta esperada si se cumple el escenario base"),
        ("PRECIO DE VENTA PROPUESTO (NOK sin IVA)", "Coste Total / (1 − % Margen)", "=C15/(1-$C$7)", "=D15/(1-$C$7)", "=C17-D17", "Importe comercial preliminar a ofertar a DHL (ex. MVA)"),
        ("Margen Comercial sobre Precio de Venta (%)", "Beneficio / Venta s/IVA", "=C16/C17", "=D16/D17", "=C18-D18", "Cumple exactamente el margen objetivo sobre venta"),
        ("IVA Noruego (25 % MVA)", "Precio Venta s/IVA × 25 %", "=C17*$C$8", "=D17*$C$8", "=C19-D19", "MVA aplicable a obra y suministro en Noruega"),
        ("PRECIO DE VENTA TOTAL (NOK con IVA 25 %)", "Venta s/IVA + MVA", "=C17+C19", "=D17+D19", "=C20-D20", "Importe total facturable con MVA incluido"),
        ("Tasa Municipal Estimada (exenta de MVA)", "Bergen Kommune (aparte)", f"='02_BOQ_Detallado'!H{fee_r}", f"='02_BOQ_Detallado'!J{fee_r}", "=C21-D21", "Refacturable al coste si aplica permiso municipal"),
    ]
    for idx, (lbl, basis, f_eps, f_min, f_dif, note) in enumerate(summary_rows):
        r = 11 + idx
        ws_sum.row_dimensions[r].height = 22
        is_hi = r in (15, 17, 20)
        is_pct = (r == 18)
        fill = PatternFill("solid", fgColor=TOTAL_BG if is_hi else (OK_BG if r == 16 else "FFFFFF"))
        for c_i, val in enumerate((lbl, basis, f_eps, f_min, f_dif, note), 1):
            c = ws_sum.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=10 if is_hi else 9.5, bold=(is_hi or r in (16, 18)))
            c.fill = fill
            c.border = BORDER_TOT if is_hi else BORDER
            if c_i in (3, 4, 5):
                c.number_format = FMT_PCT if is_pct else FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center")

    for i, w in enumerate((42, 26, 24, 24, 20, 44), 1):
        ws_sum.column_dimensions[get_column_letter(i)].width = w

    # === 03_Comparativa_Mineral_vs_EPS ===
    style_header_banner(
        ws_cmp, 5,
        "COMPARATIVA TÉCNICO-ECONÓMICA · RELLENO LIGERO EPS S150 vs. PIEDRA COMPACTADA 0/32",
        "Misma cota provisional +1,05 m · Mismo ringmur perimetral B35 M45 (e = 250 mm) · Misma losa armada e = 200 mm",
    )
    style_table_header(ws_cmp, 4, ["Parámetro de Comparación", "Unidad", "Opción E · EPS S150 (Rec.)", "Opción M · Piedra 0/32", "Impacto / Decisión de Ingeniería"])
    cmp_rows = [
        ("Área neta interior del núcleo (descontando ringmur)", "m²", 14.30, 14.30, "2,75 × 5,20 m dentro del muro perimetral en U"),
        ("Espesor de relleno bajo losa de 200 mm", "m", 0.85, 0.85, "EPS: 0,20 m pukk 8/16 + 0,65 m EPS · Mineral: 0,85 m pukk 0/32"),
        ("Peso propio medio (losa + relleno)", "kPa", 9.65, 22.00, "EPS reduce la carga permanente al terreno en un 56 %"),
        ("Carga permanente total sobre subrasante (14,30 m²)", "kN", "=14.3*C7", "=14.3*D7", "Menor riesgo de asiento diferencial junto al muelle existente"),
        ("Empuje lateral sobre muro perimetral ringmur", "cualitativo", "Muy bajo (bloques rígidos)", "Alto (empuje activo/reposo)", "EPS reduce la solicitación a flexión del muro de borde"),
        ("Coste directo específico del núcleo de relleno (P13–P14)", "NOK s/IVA", "='02_BOQ_Detallado'!H18+'02_BOQ_Detallado'!H19", "='02_BOQ_Detallado'!J17", "Sobreprecio directo del núcleo EPS muy moderado"),
        ("Coste Directo Total de la obra completa", "NOK s/IVA", "='01_Resumen_Comercial'!C11", "='01_Resumen_Comercial'!D11", "Incluye las 26 partidas integrales"),
        ("Precio de Venta Propuesto a DHL (sin IVA)", "NOK s/IVA", "='01_Resumen_Comercial'!C17", "='01_Resumen_Comercial'!D17", "Diferencia marginal (~0,5–1 %) frente al ahorro de riesgo geotécnico"),
        ("Precio de Venta Total a DHL (con IVA 25 %)", "NOK c/IVA", "='01_Resumen_Comercial'!C20", "='01_Resumen_Comercial'!D20", "Recomendación: ofertar EPS S150 y confirmar tras cala bajo asfalto"),
    ]
    for idx, (p, u, ve, vm, imp) in enumerate(cmp_rows):
        r = 5 + idx
        ws_cmp.row_dimensions[r].height = 22
        for c_i, val in enumerate((p, u, ve, vm, imp), 1):
            c = ws_cmp.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.5, bold=(c_i == 1 or r in (7, 12, 13)))
            c.border = BORDER
            if c_i in (3, 4) and not isinstance(val, str) or (isinstance(val, str) and val.startswith("=")):
                c.number_format = FMT_DEC if u in ("m²", "m", "kPa", "kN") else FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")
            elif c_i == 2:
                c.alignment = Alignment(horizontal="center", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center")
    for i, w in enumerate((46, 12, 24, 24, 52), 1):
        ws_cmp.column_dimensions[get_column_letter(i)].width = w

    # === 04_Cronograma_Jornadas ===
    style_header_banner(
        ws_sch, 9,
        "CRONOGRAMA POR JORNADA, OFICIOS, SUMINISTROS, CURADO Y CIERRES DEL MUELLE DHL",
        "16 jornadas activas en obra (382,5 HH) + suministro paralelo (3–4 sem.) + curado hormigón (7–14 d) · Plazo total aprox. 6–7 semanas",
    )
    style_table_header(ws_sch, 4, [
        "Jornada / Hito", "Fase Constructiva", "Actividad Detallada", "Oficio / Especialidad",
        "N.º Trab.", "Horas / Pers.", "Horas Totales", "Afectación Muelle DHL", "Hold Point",
    ])
    sch_start = 5
    for idx, row in enumerate(SCHEDULE_ROWS):
        r = sch_start + idx
        slot, ph, act, trade, wrk, hrs, clos, hp = row
        ws_sch.row_dimensions[r].height = 21
        is_wait = wrk == 0
        fill = PatternFill("solid", fgColor=WARN_BG if is_wait else (ZEBRA if idx % 2 else "FFFFFF"))
        for c_i, val in enumerate((slot, ph, act, trade, wrk, hrs, f"=E{r}*F{r}", clos, hp), 1):
            c = ws_sch.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.2, bold=(c_i == 1 or hp != "—"))
            c.fill = fill
            c.border = BORDER
            if c_i in (1, 5, 9):
                c.alignment = Alignment(horizontal="center", vertical="center")
            elif c_i in (6, 7):
                c.number_format = FMT_DEC
                c.alignment = Alignment(horizontal="right", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    sch_tot = sch_start + len(SCHEDULE_ROWS)
    ws_sch.row_dimensions[sch_tot].height = 24
    ws_sch.cell(sch_tot, 1, "TOTAL").font = Font(name="Calibri", size=10, bold=True)
    ws_sch.cell(sch_tot, 3, "TOTAL HORAS-PERSONA EN SITIO (16 jornadas activas + pre-obra)").font = Font(name="Calibri", size=10, bold=True)
    c_hh = ws_sch.cell(sch_tot, 7, f"=SUM(G{sch_start}:G{sch_tot-1})")
    c_hh.number_format = FMT_DEC
    c_hh.font = Font(name="Calibri", size=10, bold=True)
    c_hh.alignment = Alignment(horizontal="right", vertical="center")
    ws_sch.cell(sch_tot, 8, "Solo ~10 h de cierre total muelle").font = Font(name="Calibri", size=9.5, bold=True, color="C0392B")
    for c_i in range(1, 10):
        ws_sch.cell(sch_tot, c_i).fill = PatternFill("solid", fgColor=TOTAL_BG)
        ws_sch.cell(sch_tot, c_i).border = BORDER_TOT
    for i, w in enumerate((13, 24, 54, 28, 10, 12, 13, 28, 11), 1):
        ws_sch.column_dimensions[get_column_letter(i)].width = w
    ws_sch.freeze_panes = "A5"

    # === 05_Riesgo_y_Punto_Equilibrio ===
    style_header_banner(
        ws_rsk, 6,
        "ANÁLISIS DE ESCENARIOS, RIESGO, PUNTO DE EQUILIBRIO Y UMBRAL DE PÉRDIDAS (OPCIÓN EPS)",
        "Compara Favorable / Base / Desfavorable y determina exactamente qué sobrecoste elimina el beneficio y genera pérdidas",
    )
    style_table_header(ws_rsk, 4, [
        "Concepto Financiero (NOK sin IVA)", "Escenario Favorable (-8% CD / 8% Cont.)",
        "Escenario Base (0% CD / 15% Cont.)", "Escenario Desfavorable (+18% CD / 25% Cont.)",
        "Fórmula / Criterio", "Interpretación",
    ])
    # Row 5: Direct cost factor, Row 6: Contingency %
    ws_rsk.cell(5, 1, "Desviación de Coste Directo vs. Base (%)").font = Font(name="Calibri", size=9.5, bold=True)
    ws_rsk.cell(5, 2, -0.08).number_format = FMT_PCT
    ws_rsk.cell(5, 3, 0.00).number_format = FMT_PCT
    ws_rsk.cell(5, 4, 0.18).number_format = FMT_PCT
    ws_rsk.cell(5, 5, "Input de escenario")
    ws_rsk.cell(5, 6, "Favorable: terreno firme; Desfavorable: roca/refuerzo extra")
    ws_rsk.cell(6, 1, "Contingencia aplicada en escenario (%)").font = Font(name="Calibri", size=9.5, bold=True)
    ws_rsk.cell(6, 2, 0.08).number_format = FMT_PCT
    ws_rsk.cell(6, 3, "='01_Resumen_Comercial'!$C$6").number_format = FMT_PCT
    ws_rsk.cell(6, 4, 0.25).number_format = FMT_PCT
    ws_rsk.cell(6, 5, "Input de escenario")
    ws_rsk.cell(6, 6, "Rango típico AACE Clase 4 en obras de ampliación")
    for r in (5, 6):
        for c_i in range(1, 7):
            ws_rsk.cell(r, c_i).border = BORDER
            if c_i in (2, 3, 4):
                ws_rsk.cell(r, c_i).fill = PatternFill("solid", fgColor=INPUT_BG)

    scen_rows = [
        ("Coste Directo del Escenario (NOK)", "='01_Resumen_Comercial'!$C$11*(1+B5)", "='01_Resumen_Comercial'!$C$11*(1+C5)", "='01_Resumen_Comercial'!$C$11*(1+D5)", "CD Base × (1 + desv.)", "Coste directo real ejecutado"),
        ("Gastos Generales (10 % sobre CD)", "=B7*'01_Resumen_Comercial'!$C$5", "=C7*'01_Resumen_Comercial'!$C$5", "=D7*'01_Resumen_Comercial'!$C$5", "CD × % GG", "Estructura y gestión de obra"),
        ("Contingencia del Escenario (NOK)", "=(B7+B8)*B6", "=(C7+C8)*C6", "=(D7+D8)*D6", "(CD + GG) × % Cont.", "Colchón financiero por escenario"),
        ("COSTE TOTAL DEL ESCENARIO (NOK)", "=B7+B8+B9", "=C7+C8+C9", "=D7+D8+D9", "CD + GG + Cont.", "Coste total si se agota la contingencia"),
        ("Precio de Venta Fijado a DHL (Escenario Base s/IVA)", "='01_Resumen_Comercial'!$C$17", "='01_Resumen_Comercial'!$C$17", "='01_Resumen_Comercial'!$C$17", "Precio ofertado fijo", "Simula ejecutar bajo el precio cerrado ofertado"),
        ("BENEFICIO / PÉRDIDA NETA (NOK)", "=B11-B10", "=C11-C10", "=D11-D10", "Venta − Coste Total", "Negativo = PÉRDIDA NETA sobre precio fijo"),
        ("MARGEN REALIZADO SOBRE VENTA (%)", "=B12/B11", "=C12/C11", "=D12/D11", "Beneficio / Venta", "Margen real obtenido en cada escenario"),
    ]
    for idx, (lbl, fb, fm, fd, frm, interp) in enumerate(scen_rows):
        r = 7 + idx
        ws_rsk.row_dimensions[r].height = 22
        is_pct = (r == 13)
        is_hi = r in (10, 12, 13)
        for c_i, val in enumerate((lbl, fb, fm, fd, frm, interp), 1):
            c = ws_rsk.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.8 if is_hi else 9.5, bold=is_hi)
            c.border = BORDER_TOT if is_hi else BORDER
            if is_hi:
                c.fill = PatternFill("solid", fgColor=LOSS_BG if (r in (12, 13) and c_i == 4) else TOTAL_BG)
            if c_i in (2, 3, 4):
                c.number_format = FMT_PCT if is_pct else FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")

    # Break-even & Loss Threshold explicit summary table
    style_table_header(ws_rsk, 16, [
        "UMBRALES CRÍTICOS DE SOBRECOSTE (SOBRE PRECIO DE VENTA BASE OFERTADO)", "Importe en NOK s/IVA",
        "% sobre Coste Directo Base", "% sobre Precio Venta Base", "Fórmula", "Significado para Dirección",
    ])
    be_rows = [
        ("1. Sobrecoste que agota la Contingencia Base (pero mantiene el 15 % margen)", "='01_Resumen_Comercial'!C14", "=B17/'01_Resumen_Comercial'!C11", "=B17/'01_Resumen_Comercial'!C17", "Contingencia Base", "Hasta aquí se protege íntegro el beneficio objetivo"),
        ("2. Sobrecoste ADICIONAL que elimina el Beneficio Neto (Beneficio = 0 NOK)", "='01_Resumen_Comercial'!C16", "=B18/'01_Resumen_Comercial'!C11", "=B18/'01_Resumen_Comercial'!C17", "Beneficio Neto Base", "Colchón adicional de utilidad antes de perder dinero"),
        ("3. SOBRECOSTE TOTAL HASTA PUNTO DE EQUILIBRIO (Break-Even sobre CD + GG)", "=B17+B18", "=B19/'01_Resumen_Comercial'!C11", "=B19/'01_Resumen_Comercial'!C17", "Contingencia + Beneficio", "Si (CD+GG) sube por encima de este importe → PÉRDIDA"),
        ("4. COSTE MÁXIMO ADMISIBLE SIN PÉRDIDAS (Punto de Equilibrio = Venta s/IVA)", "='01_Resumen_Comercial'!C17", "=B20/'01_Resumen_Comercial'!C11", "=B20/'01_Resumen_Comercial'!C17", "Precio Venta Base s/IVA", "A partir de +1 NOK sobre esta cifra la obra genera pérdidas"),
    ]
    for idx, (lbl, fnok, fpcd, fpv, frm, sig) in enumerate(be_rows):
        r = 17 + idx
        ws_rsk.row_dimensions[r].height = 23
        fill = PatternFill("solid", fgColor=LOSS_BG if r == 20 else (WARN_BG if r == 19 else "FFFFFF"))
        for c_i, val in enumerate((lbl, fnok, fpcd, fpv, frm, sig), 1):
            c = ws_rsk.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.5, bold=(r in (19, 20) or c_i == 1))
            c.fill = fill
            c.border = BORDER_TOT if r in (19, 20) else BORDER
            if c_i == 2:
                c.number_format = FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")
            elif c_i in (3, 4):
                c.number_format = FMT_PCT
                c.alignment = Alignment(horizontal="right", vertical="center")

    # Sensitivity ladder (-10% to +45% on Direct Cost + Overhead)
    style_table_header(ws_rsk, 23, [
        "Desviación sobre (CD + GG) Base", "Coste Real (CD + GG)", "Precio Venta Fijo s/IVA",
        "Beneficio / Pérdida Real (NOK)", "Margen Real (%)", "Estado de la Obra",
    ])
    for idx, pct in enumerate((-0.10, 0.0, 0.10, 0.15, 0.25, 0.35, 0.40)):
        r = 24 + idx
        ws_rsk.row_dimensions[r].height = 20
        ws_rsk.cell(r, 1, pct).number_format = FMT_PCT
        ws_rsk.cell(r, 2, f"='01_Resumen_Comercial'!$C$13*(1+A{r})").number_format = FMT_NOK
        ws_rsk.cell(r, 3, "='01_Resumen_Comercial'!$C$17").number_format = FMT_NOK
        ws_rsk.cell(r, 4, f"=C{r}-B{r}").number_format = FMT_NOK
        ws_rsk.cell(r, 5, f"=D{r}/C{r}").number_format = FMT_PCT
        ws_rsk.cell(r, 6, f'=IF(D{r}<0,"PÉRDIDA NETA",IF(B{r}>\'01_Resumen_Comercial\'!$C$15,"COMIENDO BENEFICIO","DENTRO DE CONTINGENCIA"))')
        for c_i in range(1, 7):
            ws_rsk.cell(r, c_i).border = BORDER
            if c_i <= 5:
                ws_rsk.cell(r, c_i).alignment = Alignment(horizontal="right", vertical="center")
    for i, w in enumerate((48, 22, 22, 24, 22, 42), 1):
        ws_rsk.column_dimensions[get_column_letter(i)].width = w

    # === 06_Pendientes_Precio_Fijo ===
    style_header_banner(
        ws_chk, 6,
        "CONDICIONES Y COTIZACIONES PENDIENTES PARA CERRAR PRECIO FIJO (FASTPRIS) CON DHL",
        "Mientras estos 8 hitos estén abiertos, el importe se presenta como Presupuesto Preliminar Condicionado",
    )
    style_table_header(ws_chk, 4, ["ID", "Bloqueo / Requisito", "Partidas Afectadas", "Riesgo si no se verifica", "Responsable", "Estado"])
    chk_rows = [
        ("F01", "Levantamiento topográfico real del patio, cota exacta del muelle (hoy +1,05 m prov.) y despeje trasero (valla/roca IMG_0963)", "P01, P05–P15", "Variación de volumen de relleno, altura de ringmur o encaje geométrico trasero", "Topografía / Contratista", "PENDIENTE"),
        ("F02", "Cala en borde de muelle existente, espesor de asfalto y ensayo de capacidad portante bajo asfalto (TEK17 §10-2)", "P02, P06, P09, P13–P14", "Asentamiento diferencial o necesidad de micropilotes/anclaje a roca", "Geotécnico + RIB", "PENDIENTE"),
        ("F03", "Ficha técnica del montacargas/apilador más pesado de DHL (carga máxima por eje/rueda y dureza de poliuretano)", "P15, P16, P17", "Rotura prematura del labio de la junta J1 o fisuración de losa", "DHL Operaciones + RIB", "PENDIENTE"),
        ("F04", "Cotización firme de contratista civil (excavación, ringmur, encofrado, ferralla, losa y drenaje)", "P04–P16", "Desviación de mano de obra y rendimientos en espacio reducido", "Subcontratista Civil", "PENDIENTE"),
        ("F05", "Cotización firme de bloques EPS S150 (EN 14933) puesta en obra Bergen + membrana anti-hidrocarburos", "P14", "Disponibilidad de bloque y flete dedicado", "Proveedor EPS (BEWI/Sundolitt)", "PENDIENTE"),
        ("F06", "Cotización firme de taller metálico EN 1090 EXC2 + galvanizado EN ISO 1461 + chapa TRP 130", "P18–P22", "Variación precio acero/galvanizado y plazo de entrega (lead time)", "Taller Metálico Bergen", "PENDIENTE"),
        ("F07", "Cotización firme de grúa, montaje, electricista NEK 400 y junta blindada J1", "P17, P23–P25", "Sobrecoste por ventanas nocturnas o cierres cortos exigidos por DHL", "Montador + Electricista", "PENDIENTE"),
        ("F08", "Confirmación municipal (Bergen Kommune) sobre requerimiento de permiso de obra (søknadsplikt)", "A01 + Plazo", "Adición de 3–12 semanas al calendario previo al inicio de obra", "Propietario / Ansvarlig søker", "PENDIENTE"),
    ]
    for idx, row in enumerate(chk_rows):
        r = 5 + idx
        ws_chk.row_dimensions[r].height = 28
        for c_i, val in enumerate(row, 1):
            c = ws_chk.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.2, bold=(c_i in (1, 6)), color=("C0392B" if c_i == 6 else "111111"))
            c.border = BORDER
            c.fill = PatternFill("solid", fgColor=WARN_BG if c_i == 6 else (ZEBRA if idx % 2 else "FFFFFF"))
            c.alignment = Alignment(horizontal="center" if c_i in (1, 3, 6) else "left", vertical="center", wrap_text=True)
    for i, w in enumerate((8, 52, 18, 42, 24, 14), 1):
        ws_chk.column_dimensions[get_column_letter(i)].width = w

    wb.save(str(XLSX_OUT))

    # Also compute exact numeric snapshot in JSON for DHL offer & verification
    cd_eps = sum(it[4] * it[6] for it in BOQ_ITEMS)
    cd_min = sum(it[5] * it[6] for it in BOQ_ITEMS)
    gg_pct, cont_pct, mgn_pct, vat_pct = 0.10, 0.15, 0.15, 0.25

    def calc_fin(cd):
        gg = cd * gg_pct
        sub = cd + gg
        cont = sub * cont_pct
        tot_cost = sub + cont
        sell_ex = tot_cost / (1.0 - mgn_pct)
        profit = sell_ex - tot_cost
        vat = sell_ex * vat_pct
        sell_inc = sell_ex + vat
        be_overrun = cont + profit
        return {
            "direct_cost_ex_vat": round(cd, 2),
            "overhead_10pct": round(gg, 2),
            "subtotal_cd_gg": round(sub, 2),
            "contingency_15pct": round(cont, 2),
            "total_expected_cost": round(tot_cost, 2),
            "profit_nok": round(profit, 2),
            "selling_price_ex_vat": round(sell_ex, 2),
            "margin_on_sales_pct": round(100.0 * profit / sell_ex, 2),
            "vat_25pct": round(vat, 2),
            "selling_price_inc_vat": round(sell_inc, 2),
            "breakeven_overrun_nok": round(be_overrun, 2),
            "breakeven_overrun_pct_of_cd": round(100.0 * be_overrun / cd, 2),
        }

    # Scenarios for EPS under fixed Base selling price
    eps_base = calc_fin(cd_eps)
    sell_fixed = eps_base["selling_price_ex_vat"]
    scenarios = {}
    for name, d_cd, c_p in (("favorable", -0.08, 0.08), ("base", 0.0, 0.15), ("desfavorable", 0.18, 0.25)):
        cd_s = cd_eps * (1.0 + d_cd)
        gg_s = cd_s * gg_pct
        cont_s = (cd_s + gg_s) * c_p
        tot_s = cd_s + gg_s + cont_s
        prof_s = sell_fixed - tot_s
        scenarios[name] = {
            "direct_cost": round(cd_s, 2),
            "total_cost": round(tot_s, 2),
            "profit_or_loss_nok": round(prof_s, 2),
            "realized_margin_pct": round(100.0 * prof_s / sell_fixed, 2),
        }

    total_hh = sum(r[4] * r[5] for r in SCHEDULE_ROWS)
    summary = {
        "eps": eps_base,
        "mineral": calc_fin(cd_min),
        "scenarios_eps_under_fixed_base_price": scenarios,
        "municipal_fee_ex_mva": 14500.0,
        "total_person_hours": total_hh,
        "active_site_days": 16,
    }
    JSON_OUT.write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    build()
