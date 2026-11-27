"""Generate multilingual (NO, EN, ES) 6-sheet live-formula Excel workbooks
and 2-page A4 executive commercial proposals (PDF + Markdown) for Kjerreidvika R8.
"""

from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages
from matplotlib.patches import Rectangle
import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

HERE = Path(__file__).resolve().parent
R8_DIR = HERE.parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

import r8_i18n_data as i18n

# Nordic Architectural Slate & Fjord Steel Blue palette
DARK = "0F1D26"
ACCENT = "0E4F6E"
INPUT_BG = "E1EEF5"
TOTAL_BG = "EBF0F4"
WARN_BG = "FDF4DC"
LOSS_BG = "FCE6E4"
OK_BG = "DCF2E7"
ZEBRA = "F7FAFC"

THIN = Side(border_style="thin", color="C5D2DC")
MED = Side(border_style="medium", color=DARK)
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
BORDER_TOT = Border(left=THIN, right=THIN, top=MED, bottom=MED)

FMT_NOK = "#,##0"
FMT_DEC = "#,##0.00"
FMT_PCT = "0.0%"

FILE_MAP = {
    "no": {
        "xlsx": "Kjerreidvika-R8-Kalkyle-Fremdrift-DHL-NO.xlsx",
        "pdf": "Tilbud-DHL-Kjerreidvika-R8-NO.pdf",
        "md": "Tilbud-DHL-Kjerreidvika-R8-NO.md",
    },
    "en": {
        "xlsx": "Kjerreidvika-R8-Budget-Schedule-DHL-EN.xlsx",
        "pdf": "Proposal-DHL-Kjerreidvika-R8-EN.pdf",
        "md": "Proposal-DHL-Kjerreidvika-R8-EN.md",
    },
    "es": {
        "xlsx": "Kjerreidvika-R8-Presupuesto-Cronograma-DHL-ES.xlsx",
        "pdf": "Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.pdf",
        "md": "Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.md",
    },
}

EXCEL_COPY = {
    "no": {
        "tabs": [
            "01_Kommersielt_Sammendrag",
            "02_Detaljert_Kalkyle_BOQ",
            "03_Sammenligning_EPS_Pukk",
            "04_Fremdriftsplan_Skift",
            "05_Risiko_og_Nullpunkt",
            "06_Forutsetninger_Fastpris",
        ],
        "s1_t": "KJERREIDVIKA R8 · KOMMERSIELT SAMMENDRAG OG TILBUDSPRIS (DHL)",
        "s1_s": "Foreløpig kalkyle AACE Klasse 4 · Valuta: NOK · Blå felt er redigerbare · Levende formler",
        "s1_p_hdr": "REDIGERBARE KALKULASJONSPARAMETRE",
        "s1_params": [
            "Administrasjon og riggpåslag (% av selvkost)",
            "Teknisk usikkerhetsavsetning — Basisscenario (% av selvkost + adm.)",
            "Målresultat på salgspris (% = netto fortjeneste / pris eks. mva.)",
            "Merverdiavgift i Norge (25 % mva. — Skatteetaten)",
        ],
        "s1_hdrs": ["Økonomisk post", "Formel / Grunnlag", "Alt. E · EPS S150 (Anbefalt)", "Alt. M · Pukk 0/32", "Forskjell (EPS − Pukk)", "Kommersielle merknader"],
        "s1_rows": [
            ("Direkte utførelseskostnad / selvkost (26 poster)", "Sum detaljert BOQ", "Inkluderer grunn, betong, stål, tak, kran og kontroll"),
            ("Administrasjon og prosjektledelse (10 %)", "Selvkost × % adm.", "Prosjektstyring, forsikring, HMS og administrasjon"),
            ("Delsum selvkost + administrasjon", "Selvkost + Adm.", "Grunnlag før usikkerhetsavsetning"),
            ("Teknisk usikkerhetsavsetning (15 %)", "(Selvkost + Adm.) × % reserve", "Dekker usikkerhet før prøvegraving og bindende tilbud"),
            ("FORVENTET TOTALE KOSTNADER (med reserve)", "Selvkost + Adm. + Reserve", "Budsjettert totalkostnad for utførende bedrift"),
            ("Målresultat / netto fortjeneste (NOK)", "Salgspris − Totalkostnad", "Forventet netto overskudd i basisscenario"),
            ("FORELØPIG TILBUDSPRIS TIL DHL (NOK eks. mva.)", "Totalkostnad / (1 − % margin)", "Kommersielt pristilbud til DHL eks. mva."),
            ("Resultatmargin på salgspris (%)", "Fortjeneste / Salgspris eks. mva.", "Oppfyller nøyaktig ønsket dekningsgrad på salg"),
            ("Merverdiavgift (25 % mva.)", "Tilbudspris eks. mva. × 25 %", "Standard norsk mva. på bygg og montasje"),
            ("FORELØPIG TOTALPRIS (NOK inkl. 25 % mva.)", "Pris eks. mva. + 25 % mva.", "Totalt fakturerbart beløp inkl. mva."),
            ("Estimert byggesaksgebyr (mva-fritt, utenom)", "Bergen kommune (egen linje)", "Viderefaktureres etter selvkost dersom søknadspliktig"),
        ],
        "s2_t": "KJERREIDVIKA R8 · DETALJERT MENGDE- OG PRISKALKYLE (EPS S150 vs. PUKK 0/32)",
        "s2_s": "Valuta: NOK · AACE Klasse 4 · Foreløpig rampekote +1,05 m · 3,00 × 5,70 m (17,10 m²)",
        "s2_hdrs": ["Post", "Kapittel", "Beskrivelse av post", "Enh.", "Mengde EPS", "Mengde Pukk", "Enhetspris eks. mva.", "Sum EPS eks. mva.", "Sum EPS inkl. mva.", "Sum Pukk eks. mva.", "Sum Pukk inkl. mva.", "Mengdestatus", "Prisstatus", "Kilde / Teknisk grunnlag"],
        "s2_tot": "SUM DIREKTE UTFØRELSESKOSTNAD / SELVKOST (26 KOMPLETTE POSTER)",
        "s2_fee": ("A01", "Offentlige gebyrer", "Kommunalt byggesaksgebyr Bergen kommune (mva-fritt — utenom mva-grunnlag)", "RS", "Foreløpig", "Kommunal sats", "Bergen kommune (avklares ved søknadsplikt)"),
        "s3_t": "TEKNISK OG ØKONOMISK SAMMENLIGNING · LETTFYLLING EPS S150 vs. PUKK 0/32",
        "s3_s": "Samme foreløpige kote +1,05 m · Samme ringmur B35 M45 (t = 250 mm) · Samme gulvplate t = 200 mm",
        "s3_hdrs": ["Sammenligningsparameter", "Enhet", "Alt. E · EPS S150 (Anbefalt)", "Alt. M · Pukk 0/32", "Teknisk og kommersiell betydning"],
        "s3_rows": [
            ("Netto innvendig fyllingsareal (innenfor ringmur)", "m²", 14.30, 14.30, "2,75 × 5,20 m innenfor U-formet ringmur"),
            ("Fyllingstykkelse under 200 mm betongdekke", "m", 0.85, 0.85, "EPS: 0,20 m pukk 8/16 + 0,65 m EPS · Pukk: 0,85 m pukk 0/32"),
            ("Gjennomsnittlig egenlast (dekke + fylling)", "kPa", 9.65, 22.00, "EPS reduserer permanent last på undergrunnen med 56 %"),
            ("Total permanent belastning på grunn (14,30 m²)", "kN", "=14.3*C7", "=14.3*D7", "Betydelig lavere risiko for differansesetning ved fuge J1"),
            ("Sidetrykk mot ringmur", "kvalitativ", "Svært lavt (stive blokker)", "Høyt (aktivt/hviletrykk)", "EPS reduserer bøyemoment på ringmur"),
            ("Direkte kostnad kun fyllingskjerne (P13–P14)", "NOK eks. mva.", None, None, "Svært moderat direkte merkostnad for lettfylling"),
            ("Total direkte utførelseskostnad hele prosjektet", "NOK eks. mva.", None, None, "Omfatter alle 26 komplette poster"),
            ("Foreløpig tilbudspris til DHL (eks. mva.)", "NOK eks. mva.", None, None, "Kun +0,4 % (+5 419 NOK) forskjell for 56 % lavere vekt"),
            ("Foreløpig totalpris til DHL (inkl. 25 % mva.)", "NOK inkl. mva.", None, None, "Anbefaling: tilby EPS S150 og bekreft etter prøvegraving H1"),
        ],
        "s4_t": "DETALJERT FREMDRIFTSPLAN, BEMANNING, TIMEVERK OG STENGNING AV DHL-RAMPE",
        "s4_s": "16 aktive dager på plass (375,0 timeverk) + parallell stålproduksjon (3–4 uker) + betongherding (~10 d) · Totalt ca. 6–7 uker",
        "s4_hdrs": ["Dag / Milepæl", "Byggefase", "Detaljert aktivitet", "Fag / Bemanning", "Ant. pers.", "Timer/pers.", "Totalt timer", "Påvirkning DHL-rampe", "Kontrollpkt."],
        "s4_tot": "TOTALT TIMEFORBRUK PÅ BYGGEPLASS (16 aktive dager + forundersøkelse)",
        "s4_clos": "Kun ca. 10 t full stengning",
        "s5_t": "SCENARIOANALYSE, RISIKO, NULLPUNKT OG TAPSGRENSE (EPS S150)",
        "s5_s": "Sammenligner Gunstig / Basis / Ugunstig utfall og beregner eksakt kostnadsoverskridelse som fører til tap",
        "s5_hdrs": ["Finansiell post (NOK eks. mva.)", "Gunstig (−8 % selvkost / 8 % res.)", "Basis (0 % / 15 % res.)", "Ugunstig (+18 % / 25 % res.)", "Formel / Kriterium", "Tolkning"],
        "s5_p1": ("Avvik i direkte utførelseskostnad vs. basis (%)", "Scenarioinput", "Gunstig: fast grunn; Ugunstig: fjell / ekstra forsterkning"),
        "s5_p2": ("Anvendt usikkerhetsavsetning i scenario (%)", "Scenarioinput", "Typisk usikkerhetsspenn for AACE Klasse 4"),
        "s5_srows": [
            ("Direkte utførelseskostnad i scenario (NOK)", "Basis × (1 + avvik)", "Faktisk medgått selvkost"),
            ("Administrasjon og prosjektledelse (10 %)", "Selvkost × % adm.", "Prosjektledelse og riggadministrasjon"),
            ("Usikkerhetsavsetning i scenario (NOK)", "(Selvkost + Adm.) × % res.", "Brukt reserve i hvert scenario"),
            ("TOTALKOSTNAD I SCENARIO (NOK)", "Selvkost + Adm. + Reserve", "Samlet kostnad ved utløst usikkerhet"),
            ("Avtalt tilbudspris til DHL (basis eks. mva.)", "Fast tilbudspris", "Simulerer gjennomføring under avtalt fastpris"),
            ("NETTO RESULTAT / TAP (NOK)", "Salgspris − Totalkostnad", "Negativt tall = NETTO TAP på fastpris"),
            ("OPPNÅDD RESULTATMARGIN (%)", "Resultat / Salgspris", "Reell margin i hvert utfall"),
        ],
        "s5_behdrs": ["KRITISKE KOSTNADSGRENSER (UNDER BASIS TILBUDSPRIS)", "Beløp NOK eks. mva.", "% av selvkost", "% av salgspris", "Formel", "Betydning for ledelse"],
        "s5_berows": [
            ("1. Overskridelse som bruker opp 15 % reserve (men beholder 15 % margin)", "Teknisk reserve", "Inntil dette nivået er målresultatet fullt beskyttet"),
            ("2. Ytterligere overskridelse som spiser opp netto fortjeneste (Resultat = 0)", "Målresultat", "Ekstra buffer før prosjektet går i minus"),
            ("3. TOTAL BUFFER FØR NULLPUNKT (Break-Even over selvkost + adm.)", "Reserve + Fortjeneste", "Overskrides dette beløpet → PROSJEKTET GÅR MED TAP"),
            ("4. MAKSIMAL KOSTNAD UTEN TAP (Nullpunkt = Salgspris eks. mva.)", "Salgspris eks. mva.", "Hver krone over dette gir direkte nettotap"),
        ],
        "s5_shdrs": ["Avvik på (Selvkost + Adm.)", "Faktisk kostnad", "Fast salgspris eks. mva.", "Resultat / Tap (NOK)", "Margin (%)", "Prosjektstatus"],
        "s5_status_loss": "NETTO TAP",
        "s5_status_eat": "SPISER MARGIN",
        "s5_status_ok": "INNENFOR RESERVE",
        "s6_t": "FORUTSETNINGER OG UTESTÅENDE AVKLARINGER FOR BINDENDE FASTPRIS (DHL)",
        "s6_s": "Så lenge disse 8 punktene er åpne gjelder prisen som foreløpig prisoverslag (AACE Klasse 4)",
        "s6_hdrs": ["ID", "Krav / Avklaring", "Berørte poster", "Risiko uten avklaring", "Ansvarlig", "Status"],
    },
    "en": {
        "tabs": [
            "01_Commercial_Summary",
            "02_Detailed_BOQ",
            "03_EPS_vs_Rock_Comparison",
            "04_Daily_Schedule_Crew",
            "05_Risk_and_Breakeven",
            "06_Fixed_Price_Gates",
        ],
        "s1_t": "KJERREIDVIKA R8 · COMMERCIAL SUMMARY & OFFER PRICING (DHL)",
        "s1_s": "Preliminary Estimate AACE Class 4 · Currency: NOK · Blue cells are editable · Live linked formulas",
        "s1_p_hdr": "EDITABLE COMMERCIAL PARAMETERS",
        "s1_params": [
            "General overhead & administration (% of Direct Cost)",
            "Preliminary technical contingency — Base scenario (% of DC + OH)",
            "Target net profit margin on sales (% = Profit / Selling Price ex. VAT)",
            "Standard Norwegian VAT rate (25% MVA — Skatteetaten)",
        ],
        "s1_hdrs": ["Financial Line Item", "Formula / Basis", "Opt. E · EPS S150 (Rec.)", "Opt. M · Rock 0/32", "Delta (EPS − Rock)", "Commercial Notes"],
        "s1_rows": [
            ("Direct Construction Cost (26 complete items)", "Sum of Detailed BOQ", "Includes civil, concrete, steel, roof, crane & testing"),
            ("General Overhead & Administration (10%)", "Direct Cost × % OH", "Project management, insurance, HSE & admin"),
            ("Subtotal Direct Cost + Overhead", "DC + OH", "Pre-contingency cost base"),
            ("Preliminary Technical Contingency (15%)", "(DC + OH) × % Cont.", "Covers pre-survey & pre-RFQ technical uncertainty"),
            ("TOTAL EXPECTED COST (incl. contingency)", "DC + OH + Contingency", "Total budgeted contractor cost"),
            ("Target Net Profit (NOK)", "Selling Price − Total Cost", "Expected net earnings in Base scenario"),
            ("PROPOSED SELLING PRICE TO DHL (NOK ex. VAT)", "Total Cost / (1 − % Margin)", "Preliminary commercial price presented to DHL (ex. VAT)"),
            ("Realized Profit Margin on Sales (%)", "Profit / Selling Price ex. VAT", "Exact target profit margin on revenue"),
            ("Norwegian VAT (25% MVA)", "Selling Price ex. VAT × 25%", "Standard Norwegian construction VAT"),
            ("TOTAL SELLING PRICE (NOK incl. 25% VAT)", "Price ex. VAT + 25% VAT", "Total gross invoice amount incl. VAT"),
            ("Estimated Municipal Permit Fee (VAT-exempt)", "Bergen Kommune (separate)", "Pass-through at cost if building permit applies"),
        ],
        "s2_t": "KJERREIDVIKA R8 · DETAILED BILL OF QUANTITIES (EPS S150 vs. CRUSHED ROCK 0/32)",
        "s2_s": "Currency: NOK · AACE Class 4 · Provisional dock level +1.05 m · 3.00 × 5.70 m (17.10 m²)",
        "s2_hdrs": ["Code", "Chapter", "Item Description", "Unit", "Qty EPS", "Qty Rock", "Unit Cost ex. VAT", "Sub. EPS ex. VAT", "Sub. EPS inc. VAT", "Sub. Rock ex. VAT", "Sub. Rock inc. VAT", "Qty Status", "Price Basis", "Technical Reference / Source"],
        "s2_tot": "TOTAL DIRECT CONSTRUCTION COST (26 COMPLETE ITEMS)",
        "s2_fee": ("A01", "Statutory Fees", "Bergen Kommune building permit fee (Byggesaksgebyr, VAT-exempt — outside tax base)", "lump", "Provisional", "Municipal tariff", "Bergen Kommune (confirm if søknadsplikt applies)"),
        "s3_t": "TECHNICAL & ECONOMIC COMPARISON · EPS S150 GEOFOAM vs. COMPACTED ROCK 0/32",
        "s3_s": "Same provisional level +1.05 m · Same B35 M45 ringmur (t = 250 mm) · Same 200 mm reinforced slab",
        "s3_hdrs": ["Comparison Parameter", "Unit", "Opt. E · EPS S150 (Rec.)", "Opt. M · Rock 0/32", "Engineering & Commercial Impact"],
        "s3_rows": [
            ("Net interior fill area (inside U-ringmur)", "m²", 14.30, 14.30, "2.75 × 5.20 m clear footprint inside perimeter wall"),
            ("Core fill thickness below 200 mm slab", "m", 0.85, 0.85, "EPS: 0.20 m 8/16 bed + 0.65 m EPS · Rock: 0.85 m 0/32"),
            ("Mean dead load pressure (slab + core fill)", "kPa", 9.65, 22.00, "EPS cuts permanent subgrade pressure by 56%"),
            ("Total permanent subgrade load (14.30 m²)", "kN", "=14.3*C7", "=14.3*D7", "Far lower differential settlement risk next to existing dock"),
            ("Lateral earth pressure on ringmur wall", "qualitative", "Very low (rigid blocks)", "High (active/at-rest)", "EPS reduces bending demand on perimeter wall"),
            ("Direct cost of fill core only (P13-P14)", "NOK ex. VAT", None, None, "Very modest direct premium for lightweight geofoam"),
            ("Total Direct Cost of full project", "NOK ex. VAT", None, None, "Includes all 26 construction & engineering items"),
            ("Proposed Selling Price to DHL (ex. VAT)", "NOK ex. VAT", None, None, "Only +0.4% (+5,419 NOK) difference for 56% weight saving"),
            ("Total Selling Price to DHL (incl. 25% VAT)", "NOK inc. VAT", None, None, "Recommendation: offer EPS S150 and confirm after H1 trial pit"),
        ],
        "s4_t": "DAILY CONSTRUCTION SCHEDULE, CREW PLAN, PERSON-HOURS & DHL DOCK CLOSURES",
        "s4_s": "16 active site days (375.0 person-hours) + parallel fabrication (3-4 wks) + curing (~10 d) · Total ~6-7 calendar weeks",
        "s4_hdrs": ["Shift / Milestone", "Phase", "Detailed Activity", "Trade / Crew", "Workers", "Hours/Pers.", "Total Hours", "DHL Dock Impact", "Hold Point"],
        "s4_tot": "TOTAL ON-SITE PERSON-HOURS (16 active days + pre-construction survey)",
        "s4_clos": "Only ~10 h total full closure",
        "s5_t": "SCENARIO ANALYSIS, RISK, BREAK-EVEN & LOSS THRESHOLD (EPS S150)",
        "s5_s": "Compares Favorable / Base / Unfavorable outcomes and identifies the exact overrun causing net loss",
        "s5_hdrs": ["Financial Metric (NOK ex. VAT)", "Favorable (-8% DC / 8% Cont.)", "Base (0% / 15% Cont.)", "Unfavorable (+18% / 25% Cont.)", "Formula / Rule", "Interpretation"],
        "s5_p1": ("Direct Cost variance vs. Base (%)", "Scenario input", "Favorable: firm ground; Unfavorable: rock / extra strengthening"),
        "s5_p2": ("Contingency applied in scenario (%)", "Scenario input", "Typical AACE Class 4 variance range"),
        "s5_srows": [
            ("Scenario Direct Cost (NOK)", "Base DC × (1 + var.)", "Actual executed direct cost"),
            ("General Overhead (10% of DC)", "DC × % OH", "Site management & overhead"),
            ("Scenario Contingency (NOK)", "(DC + OH) × % Cont.", "Financial buffer drawn in scenario"),
            ("TOTAL SCENARIO COST (NOK)", "DC + OH + Cont.", "Total project cost if contingency is spent"),
            ("Fixed Selling Price Quoted to DHL (ex. VAT)", "Quoted price", "Simulates execution under fixed contract sum"),
            ("NET PROFIT / LOSS (NOK)", "Selling Price − Total Cost", "Negative = NET LOSS under fixed price"),
            ("REALIZED MARGIN ON SALES (%)", "Profit / Selling Price", "Actual margin achieved in each outcome"),
        ],
        "s5_behdrs": ["CRITICAL OVERRUN THRESHOLDS (UNDER BASE SELLING PRICE)", "Amount NOK ex. VAT", "% of Base DC", "% of Selling Price", "Formula", "Management Significance"],
        "s5_berows": [
            ("1. Overrun exhausting Base Contingency (keeps full 15% profit)", "Base Contingency", "Target profit remains intact up to this point"),
            ("2. Additional overrun erasing Net Profit (Profit = 0 NOK)", "Base Net Profit", "Additional margin cushion before net loss"),
            ("3. TOTAL OVERRUN TO BREAK-EVEN (above DC + OH)", "Contingency + Profit", "Exceeding this overrun produces a NET LOSS"),
            ("4. MAXIMUM ADMISSIBLE COST WITHOUT LOSS (Break-Even = Selling Price)", "Selling Price ex. VAT", "Every NOK above this threshold is direct loss"),
        ],
        "s5_shdrs": ["Variance on (DC + OH)", "Actual Cost (DC + OH)", "Fixed Price ex. VAT", "Net Profit / Loss (NOK)", "Realized Margin (%)", "Project Status"],
        "s5_status_loss": "NET LOSS",
        "s5_status_eat": "ERODING PROFIT",
        "s5_status_ok": "WITHIN CONTINGENCY",
        "s6_t": "PRE-CONDITIONS & BINDING QUOTES REQUIRED FOR FIXED PRICE (FASTPRIS)",
        "s6_s": "While these 8 items remain open, pricing is issued as a Conditional Preliminary Estimate (AACE Class 4)",
        "s6_hdrs": ["ID", "Requirement / Gate", "Affected BOQ Items", "Risk if Unverified", "Owner", "Status"],
    },
    "es": {
        "tabs": [
            "01_Resumen_Comercial",
            "02_BOQ_Detallado",
            "03_Comparativa_Mineral_vs_EPS",
            "04_Cronograma_Jornadas",
            "05_Riesgo_y_Punto_Equilibrio",
            "06_Pendientes_Precio_Fijo",
        ],
        "s1_t": "KJERREIDVIKA R8 · RESUMEN COMERCIAL Y ESTRUCTURA DE PRECIO DE OFERTA (DHL)",
        "s1_s": "Presupuesto Preliminar AACE Clase 4 · Moneda: NOK · Celdas azules editables · Fórmulas vivas vinculadas",
        "s1_p_hdr": "PARÁMETROS COMERCIALES EDITABLES",
        "s1_params": [
            "Gastos Generales y Administración (% sobre Coste Directo)",
            "Contingencia Técnica Preliminar — Escenario Base (% sobre CD + GG)",
            "Margen Neto Objetivo sobre Precio de Venta (% = Beneficio / Venta s/IVA)",
            "IVA Noruego estándar (25 % MVA — Skatteetaten)",
        ],
        "s1_hdrs": ["Concepto Económico", "Fórmula / Base", "Opción E · EPS S150 (Rec.)", "Opción M · Piedra 0/32", "Diferencia (EPS − Piedra)", "Notas Comerciales"],
        "s1_rows": [
            ("Coste Directo de Ejecución (26 partidas)", "Suma BOQ detallado", "Incluye obra civil, acero, cubierta, grúa y ensayos"),
            ("Gastos Generales y Administración (10 %)", "Coste Directo × % GG", "Dirección de proyecto, seguros, administración"),
            ("Subtotal Coste Directo + Gastos Generales", "CD + GG", "Base antes de contingencia"),
            ("Contingencia Técnica Preliminar (15 %)", "(CD + GG) × % Cont.", "Cubre incertidumbre previa a calas y cotizaciones"),
            ("COSTE TOTAL ESPERADO (con contingencia)", "CD + GG + Contingencia", "Coste total presupuestado para la empresa"),
            ("Beneficio Neto Objetivo (NOK)", "Precio Venta − Coste Total", "Ganancia neta esperada en escenario base"),
            ("PRECIO DE VENTA PROPUESTO (NOK sin IVA)", "Coste Total / (1 − % Margen)", "Importe comercial preliminar ofertado a DHL (s/MVA)"),
            ("Margen Comercial sobre Precio de Venta (%)", "Beneficio / Venta s/IVA", "Cumple exactamente el margen objetivo sobre venta"),
            ("IVA Noruego (25 % MVA)", "Precio Venta s/IVA × 25 %", "MVA aplicable a obra y suministro en Noruega"),
            ("PRECIO DE VENTA TOTAL (NOK con IVA 25 %)", "Venta s/IVA + MVA", "Importe total facturable con MVA incluido"),
            ("Tasa Municipal Estimada (exenta de MVA)", "Bergen Kommune (aparte)", "Refacturable al coste si aplica permiso municipal"),
        ],
        "s2_t": "KJERREIDVIKA R8 · PRESUPUESTO DETALLADO POR PARTIDA (EPS S150 vs. PIEDRA 0/32)",
        "s2_s": "Moneda: NOK · AACE Clase 4 · Cota provisional +1,05 m · 3,00 × 5,70 m (17,10 m²)",
        "s2_hdrs": ["Cód.", "Capítulo", "Descripción de Partida", "Ud.", "Cant. EPS", "Cant. Piedra", "Coste Unit. s/IVA", "Subtotal EPS s/IVA", "Subtotal EPS c/IVA", "Subtotal Piedra s/IVA", "Subtotal Piedra c/IVA", "Estado Cantidad", "Base Precio", "Fuente / Base Técnica"],
        "s2_tot": "TOTAL COSTE DIRECTO DE EJECUCIÓN (26 PARTIDAS COMPLETAS)",
        "s2_fee": ("A01", "Tasas públicas", "Tasa municipal Bergen Kommune (Byggesaksgebyr, exenta de MVA — fuera de base imponible)", "lote", "Provisional", "Tarifa municipal", "Bergen Kommune (confirmar si aplica søknadsplikt)"),
        "s3_t": "COMPARATIVA TÉCNICO-ECONÓMICA · RELLENO LIGERO EPS S150 vs. PIEDRA COMPACTADA 0/32",
        "s3_s": "Misma cota provisional +1,05 m · Mismo ringmur B35 M45 (e = 250 mm) · Misma losa armada e = 200 mm",
        "s3_hdrs": ["Parámetro de Comparación", "Unidad", "Opción E · EPS S150 (Rec.)", "Opción M · Piedra 0/32", "Impacto / Decisión de Ingeniería"],
        "s3_rows": [
            ("Área neta interior del núcleo (descontando ringmur)", "m²", 14.30, 14.30, "2,75 × 5,20 m dentro del muro perimetral en U"),
            ("Espesor de relleno bajo losa de 200 mm", "m", 0.85, 0.85, "EPS: 0,20 m pukk 8/16 + 0,65 m EPS · Piedra: 0,85 m pukk 0/32"),
            ("Peso propio medio (losa + relleno)", "kPa", 9.65, 22.00, "EPS reduce la carga permanente al terreno en un 56 %"),
            ("Carga permanente total sobre subrasante (14,30 m²)", "kN", "=14.3*C7", "=14.3*D7", "Menor riesgo de asiento diferencial junto al muelle existente"),
            ("Empuje lateral sobre muro perimetral ringmur", "cualitativo", "Muy bajo (bloques rígidos)", "Alto (empuje activo/reposo)", "EPS reduce la solicitación a flexión del muro de borde"),
            ("Coste directo específico del núcleo de relleno (P13–P14)", "NOK s/IVA", None, None, "Sobreprecio directo del núcleo EPS muy moderado"),
            ("Coste Directo Total de la obra completa", "NOK s/IVA", None, None, "Incluye las 26 partidas integrales"),
            ("Precio de Venta Propuesto a DHL (sin IVA)", "NOK s/IVA", None, None, "Solo +0,4 % (+5 419 NOK) por reducir un 56 % el peso"),
            ("Precio de Venta Total a DHL (con IVA 25 %)", "NOK c/IVA", None, None, "Recomendación: ofertar EPS S150 y confirmar tras cala H1"),
        ],
        "s4_t": "CRONOGRAMA POR JORNADA, OFICIOS, SUMINISTROS, CURADO Y CIERRES DEL MUELLE DHL",
        "s4_s": "16 jornadas activas en obra (375,0 HH) + fabricación en paralelo (3–4 sem.) + curado (~10 d) · Plazo total aprox. 6–7 semanas",
        "s4_hdrs": ["Jornada / Hito", "Fase Constructiva", "Actividad Detallada", "Oficio / Especialidad", "N.º Trab.", "Horas/Pers.", "Horas Totales", "Afectación Muelle DHL", "Hold Point"],
        "s4_tot": "TOTAL HORAS-PERSONA EN SITIO (16 jornadas activas + pre-obra)",
        "s4_clos": "Solo ~10 h de cierre total",
        "s5_t": "ANÁLISIS DE ESCENARIOS, RIESGO, PUNTO DE EQUILIBRIO Y UMBRAL DE PÉRDIDAS (EPS S150)",
        "s5_s": "Compara Favorable / Base / Desfavorable y determina qué sobrecoste elimina el beneficio y genera pérdidas",
        "s5_hdrs": ["Concepto Financiero (NOK sin IVA)", "Favorable (−8 % CD / 8 % Cont.)", "Base (0 % / 15 % Cont.)", "Desfavorable (+18 % / 25 % Cont.)", "Fórmula / Criterio", "Interpretación"],
        "s5_p1": ("Desviación de Coste Directo vs. Base (%)", "Input de escenario", "Favorable: terreno firme; Desfavorable: roca/refuerzo extra"),
        "s5_p2": ("Contingencia aplicada en escenario (%)", "Input de escenario", "Rango típico AACE Clase 4 en obras de ampliación"),
        "s5_srows": [
            ("Coste Directo del Escenario (NOK)", "CD Base × (1 + desv.)", "Coste directo real ejecutado"),
            ("Gastos Generales (10 % sobre CD)", "CD × % GG", "Estructura y gestión de obra"),
            ("Contingencia del Escenario (NOK)", "(CD + GG) × % Cont.", "Colchón financiero por escenario"),
            ("COSTE TOTAL DEL ESCENARIO (NOK)", "CD + GG + Cont.", "Coste total si se agota la contingencia"),
            ("Precio de Venta Fijado a DHL (Escenario Base s/IVA)", "Precio ofertado fijo", "Simula ejecutar bajo precio cerrado ofertado"),
            ("BENEFICIO / PÉRDIDA NETA (NOK)", "Venta − Coste Total", "Negativo = PÉRDIDA NETA sobre precio fijo"),
            ("MARGEN REALIZADO SOBRE VENTA (%)", "Beneficio / Venta", "Margen real obtenido en cada escenario"),
        ],
        "s5_behdrs": ["UMBRALES CRÍTICOS DE SOBRECOSTE (SOBRE PRECIO DE VENTA BASE)", "Importe NOK s/IVA", "% s/CD Base", "% s/Venta Base", "Fórmula", "Significado para Dirección"],
        "s5_berows": [
            ("1. Sobrecoste que agota la Contingencia Base (mantiene 15 % margen)", "Contingencia Base", "Hasta aquí se protege íntegro el beneficio objetivo"),
            ("2. Sobrecoste ADICIONAL que elimina el Beneficio Neto (Beneficio = 0)", "Beneficio Neto Base", "Colchón adicional antes de perder dinero"),
            ("3. SOBRECOSTE TOTAL HASTA PUNTO DE EQUILIBRIO (sobre CD + GG)", "Contingencia + Beneficio", "Por encima de este importe → PÉRDIDA NETA"),
            ("4. COSTE MÁXIMO ADMISIBLE SIN PÉRDIDAS (Punto Equilibrio = Venta)", "Precio Venta s/IVA", "A partir de +1 NOK sobre esta cifra hay pérdida"),
        ],
        "s5_shdrs": ["Desviación sobre (CD + GG)", "Coste Real (CD + GG)", "Precio Venta Fijo s/IVA", "Beneficio / Pérdida (NOK)", "Margen Real (%)", "Estado de la Obra"],
        "s5_status_loss": "PÉRDIDA NETA",
        "s5_status_eat": "COMIENDO BENEFICIO",
        "s5_status_ok": "DENTRO DE CONTINGENCIA",
        "s6_t": "CONDICIONES Y COTIZACIONES PENDIENTES PARA CERRAR PRECIO FIJO (FASTPRIS)",
        "s6_s": "Mientras estos 8 hitos estén abiertos, el importe se presenta como Presupuesto Preliminar Condicionado",
        "s6_hdrs": ["ID", "Bloqueo / Requisito", "Partidas Afectadas", "Riesgo si no se verifica", "Responsable", "Estado"],
    },
}


def style_banner(ws, max_col: int, title: str, subtitle: str):
    ws.views.sheetView[0].showGridLines = True
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=max_col)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=max_col)
    c1 = ws.cell(1, 1, title)
    c1.font = Font(name="Calibri", size=13.5, bold=True, color="FFFFFF")
    c1.fill = PatternFill("solid", fgColor=DARK)
    c1.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[1].height = 30
    c2 = ws.cell(2, 1, subtitle)
    c2.font = Font(name="Calibri", size=9.5, italic=True, color="E1EEF5")
    c2.fill = PatternFill("solid", fgColor=ACCENT)
    c2.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[2].height = 20


def style_header(ws, row: int, headers: list[str]):
    ws.row_dimensions[row].height = 26
    for idx, text in enumerate(headers, start=1):
        c = ws.cell(row, idx, text)
        c.font = Font(name="Calibri", size=9.5, bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=DARK)
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BORDER


def build_excel(lang: str) -> Path:
    ec = EXCEL_COPY[lang]
    t1, t2, t3, t4, t5, t6 = ec["tabs"]
    wb = openpyxl.Workbook()
    ws_sum = wb.active
    ws_sum.title = t1
    ws_boq = wb.create_sheet(t2)
    ws_cmp = wb.create_sheet(t3)
    ws_sch = wb.create_sheet(t4)
    ws_rsk = wb.create_sheet(t5)
    ws_chk = wb.create_sheet(t6)

    # Sheet 2: BOQ
    style_banner(ws_boq, 14, ec["s2_t"], ec["s2_s"])
    style_header(ws_boq, 4, ec["s2_hdrs"])
    st_lbl = i18n.STATUS_LABELS[lang]
    start_r = 5
    for idx, (code, qe, qm, rate, is_meas, is_pub) in enumerate(i18n.BOQ_NUMERIC):
        r = start_r + idx
        desc, unit, src = i18n.BOQ_TEXT[lang][code]
        chap = i18n.CHAPTERS[lang][i18n.BOQ_CHAPTER_NUM[code]]
        q_st = st_lbl["qty_measured"] if is_meas else st_lbl["qty_prov"]
        p_st = st_lbl["price_pub"] if is_pub else st_lbl["price_param"]
        vals = [
            code, chap, desc, unit, qe, qm, rate,
            f"=E{r}*G{r}", f"=H{r}*(1+'{t1}'!$C$8)",
            f"=F{r}*G{r}", f"=J{r}*(1+'{t1}'!$C$8)",
            q_st, p_st, src,
        ]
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

    tot_r = start_r + len(i18n.BOQ_NUMERIC)
    ws_boq.row_dimensions[tot_r].height = 24
    ws_boq.cell(tot_r, 1, "TOTAL").font = Font(name="Calibri", size=10, bold=True)
    ws_boq.cell(tot_r, 3, ec["s2_tot"]).font = Font(name="Calibri", size=10, bold=True)
    for col_idx, col_let in ((8, "H"), (9, "I"), (10, "J"), (11, "K")):
        c = ws_boq.cell(tot_r, col_idx, f"=SUM({col_let}{start_r}:{col_let}{tot_r-1})")
        c.number_format = FMT_NOK
        c.font = Font(name="Calibri", size=10, bold=True)
        c.alignment = Alignment(horizontal="right", vertical="center")
    for c_i in range(1, 15):
        ws_boq.cell(tot_r, c_i).fill = PatternFill("solid", fgColor=TOTAL_BG)
        ws_boq.cell(tot_r, c_i).border = BORDER_TOT

    fee_r = tot_r + 2
    f_code, f_chap, f_desc, f_unit, f_qst, f_pst, f_src = ec["s2_fee"]
    ws_boq.row_dimensions[fee_r].height = 21
    fee_vals = [f_code, f_chap, f_desc, f_unit, 1, 1, i18n.MUNICIPAL_FEE_NOK, f"=E{fee_r}*G{fee_r}", f"=H{fee_r}", f"=F{fee_r}*G{fee_r}", f"=J{fee_r}", f_qst, f_pst, f_src]
    for c_i, val in enumerate(fee_vals, 1):
        c = ws_boq.cell(fee_r, c_i, val)
        c.font = Font(name="Calibri", size=9.5, bold=(c_i == 1), italic=(c_i == 3))
        c.border = BORDER
        c.fill = PatternFill("solid", fgColor=WARN_BG)
        if c_i in (7, 8, 9, 10, 11):
            c.number_format = FMT_NOK
            c.alignment = Alignment(horizontal="right", vertical="center")
    for i, w in enumerate((7, 26, 54, 7, 11, 12, 15, 16, 16, 17, 17, 15, 17, 38), 1):
        ws_boq.column_dimensions[get_column_letter(i)].width = w
    ws_boq.freeze_panes = "A5"

    # Sheet 1: Commercial Summary
    style_banner(ws_sum, 6, ec["s1_t"], ec["s1_s"])
    ws_sum.cell(4, 1, ec["s1_p_hdr"]).font = Font(name="Calibri", size=10.5, bold=True, color=DARK)
    for r, lbl, val in ((5, ec["s1_params"][0], i18n.OVERHEAD_PCT), (6, ec["s1_params"][1], i18n.CONTINGENCY_PCT), (7, ec["s1_params"][2], i18n.TARGET_MARGIN_PCT), (8, ec["s1_params"][3], i18n.VAT_RATE)):
        ws_sum.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2)
        c_l = ws_sum.cell(r, 1, lbl)
        c_l.font = Font(name="Calibri", size=9.5, bold=True)
        c_l.border = BORDER
        ws_sum.cell(r, 2).border = BORDER
        c_v = ws_sum.cell(r, 3, val)
        c_v.number_format = FMT_PCT
        c_v.font = Font(name="Calibri", size=10, bold=True, color=ACCENT)
        c_v.fill = PatternFill("solid", fgColor=INPUT_BG)
        c_v.alignment = Alignment(horizontal="right", vertical="center")
        c_v.border = BORDER
        ws_sum.row_dimensions[r].height = 20

    style_header(ws_sum, 10, ec["s1_hdrs"])
    formulas_s1 = [
        (f"='{t2}'!H{tot_r}", f"='{t2}'!J{tot_r}", "=C11-D11"),
        ("=C11*$C$5", "=D11*$C$5", "=C12-D12"),
        ("=C11+C12", "=D11+D12", "=C13-D13"),
        ("=C13*$C$6", "=D13*$C$6", "=C14-D14"),
        ("=C13+C14", "=D13+D14", "=C15-D15"),
        ("=C17-C15", "=D17-D15", "=C16-D16"),
        ("=C15/(1-$C$7)", "=D15/(1-$C$7)", "=C17-D17"),
        ("=C16/C17", "=D16/D17", "=C18-D18"),
        ("=C17*$C$8", "=D17*$C$8", "=C19-D19"),
        ("=C17+C19", "=D17+D19", "=C20-D20"),
        (f"='{t2}'!H{fee_r}", f"='{t2}'!J{fee_r}", "=C21-D21"),
    ]
    for idx, ((lbl, basis, note), (fe, fm, fd)) in enumerate(zip(ec["s1_rows"], formulas_s1)):
        r = 11 + idx
        ws_sum.row_dimensions[r].height = 22
        is_hi = r in (15, 17, 20)
        is_pct = (r == 18)
        fill = PatternFill("solid", fgColor=TOTAL_BG if is_hi else (OK_BG if r == 16 else "FFFFFF"))
        for c_i, val in enumerate((lbl, basis, fe, fm, fd, note), 1):
            c = ws_sum.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=10 if is_hi else 9.5, bold=(is_hi or r in (16, 18)))
            c.fill = fill
            c.border = BORDER_TOT if is_hi else BORDER
            if c_i in (3, 4, 5):
                c.number_format = FMT_PCT if is_pct else FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center")
    for i, w in enumerate((45, 28, 25, 24, 21, 46), 1):
        ws_sum.column_dimensions[get_column_letter(i)].width = w

    # Sheet 3: EPS vs Rock Comparison
    style_banner(ws_cmp, 5, ec["s3_t"], ec["s3_s"])
    style_header(ws_cmp, 4, ec["s3_hdrs"])
    # Row indexes in BOQ: P13A=17, P13B=18, P14=19
    cmp_links = {
        5: (f"='{t2}'!H18+'{t2}'!H19", f"='{t2}'!J17"),
        6: (f"='{t1}'!C11", f"='{t1}'!D11"),
        7: (f"='{t1}'!C17", f"='{t1}'!D17"),
        8: (f"='{t1}'!C20", f"='{t1}'!D20"),
    }
    for idx, (p, u, ve, vm, imp) in enumerate(ec["s3_rows"]):
        r = 5 + idx
        if idx in cmp_links:
            ve, vm = cmp_links[idx]
        ws_cmp.row_dimensions[r].height = 22
        for c_i, val in enumerate((p, u, ve, vm, imp), 1):
            c = ws_cmp.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.5, bold=(c_i == 1 or r in (7, 12, 13)))
            c.border = BORDER
            if c_i in (3, 4) and (not isinstance(val, str) or val.startswith("=")):
                c.number_format = FMT_DEC if u in ("m²", "m", "kPa", "kN") else FMT_NOK
                c.alignment = Alignment(horizontal="right", vertical="center")
            elif c_i == 2:
                c.alignment = Alignment(horizontal="center", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center")
    for i, w in enumerate((48, 14, 25, 25, 54), 1):
        ws_cmp.column_dimensions[get_column_letter(i)].width = w

    # Sheet 4: Daily Schedule
    style_banner(ws_sch, 9, ec["s4_t"], ec["s4_s"])
    style_header(ws_sch, 4, ec["s4_hdrs"])
    sch_start = 5
    for idx, (sid, _s, _e, _st, wrk, hrs, _ct, hold) in enumerate(i18n.SCHEDULE_META):
        r = sch_start + idx
        ph, act, trade, clos = i18n.SCHEDULE_TEXT[lang][sid]
        hp = hold if hold else "—"
        ws_sch.row_dimensions[r].height = 21
        is_wait = wrk == 0
        fill = PatternFill("solid", fgColor=WARN_BG if is_wait else (ZEBRA if idx % 2 else "FFFFFF"))
        for c_i, val in enumerate((sid, ph, act, trade, wrk, hrs, f"=E{r}*F{r}", clos, hp), 1):
            c = ws_sch.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.2, bold=(c_i == 1 or bool(hold)))
            c.fill = fill
            c.border = BORDER
            if c_i in (1, 5, 9):
                c.alignment = Alignment(horizontal="center", vertical="center")
            elif c_i in (6, 7):
                c.number_format = FMT_DEC
                c.alignment = Alignment(horizontal="right", vertical="center")
            else:
                c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    sch_tot = sch_start + len(i18n.SCHEDULE_META)
    ws_sch.row_dimensions[sch_tot].height = 24
    ws_sch.cell(sch_tot, 1, "TOTAL").font = Font(name="Calibri", size=10, bold=True)
    ws_sch.cell(sch_tot, 3, ec["s4_tot"]).font = Font(name="Calibri", size=10, bold=True)
    c_hh = ws_sch.cell(sch_tot, 7, f"=SUM(G{sch_start}:G{sch_tot-1})")
    c_hh.number_format = FMT_DEC
    c_hh.font = Font(name="Calibri", size=10, bold=True)
    c_hh.alignment = Alignment(horizontal="right", vertical="center")
    ws_sch.cell(sch_tot, 8, ec["s4_clos"]).font = Font(name="Calibri", size=9.5, bold=True, color="B83227")
    for c_i in range(1, 10):
        ws_sch.cell(sch_tot, c_i).fill = PatternFill("solid", fgColor=TOTAL_BG)
        ws_sch.cell(sch_tot, c_i).border = BORDER_TOT
    for i, w in enumerate((13, 24, 56, 28, 10, 12, 13, 28, 12), 1):
        ws_sch.column_dimensions[get_column_letter(i)].width = w
    ws_sch.freeze_panes = "A5"

    # Sheet 5: Risk & Break-even
    style_banner(ws_rsk, 6, ec["s5_t"], ec["s5_s"])
    style_header(ws_rsk, 4, ec["s5_hdrs"])
    ws_rsk.cell(5, 1, ec["s5_p1"][0]).font = Font(name="Calibri", size=9.5, bold=True)
    ws_rsk.cell(5, 2, -0.08).number_format = FMT_PCT
    ws_rsk.cell(5, 3, 0.00).number_format = FMT_PCT
    ws_rsk.cell(5, 4, 0.18).number_format = FMT_PCT
    ws_rsk.cell(5, 5, ec["s5_p1"][1])
    ws_rsk.cell(5, 6, ec["s5_p1"][2])
    ws_rsk.cell(6, 1, ec["s5_p2"][0]).font = Font(name="Calibri", size=9.5, bold=True)
    ws_rsk.cell(6, 2, 0.08).number_format = FMT_PCT
    ws_rsk.cell(6, 3, f"='{t1}'!$C$6").number_format = FMT_PCT
    ws_rsk.cell(6, 4, 0.25).number_format = FMT_PCT
    ws_rsk.cell(6, 5, ec["s5_p2"][1])
    ws_rsk.cell(6, 6, ec["s5_p2"][2])
    for r in (5, 6):
        for c_i in range(1, 7):
            ws_rsk.cell(r, c_i).border = BORDER
            if c_i in (2, 3, 4):
                ws_rsk.cell(r, c_i).fill = PatternFill("solid", fgColor=INPUT_BG)

    scen_formulas = [
        (f"='{t1}'!$C$11*(1+B5)", f"='{t1}'!$C$11*(1+C5)", f"='{t1}'!$C$11*(1+D5)"),
        (f"=B7*'{t1}'!$C$5", f"=C7*'{t1}'!$C$5", f"=D7*'{t1}'!$C$5"),
        ("=(B7+B8)*B6", "=(C7+C8)*C6", "=(D7+D8)*D6"),
        ("=B7+B8+B9", "=C7+C8+C9", "=D7+D8+D9"),
        (f"='{t1}'!$C$17", f"='{t1}'!$C$17", f"='{t1}'!$C$17"),
        ("=B11-B10", "=C11-C10", "=D11-D10"),
        ("=B12/B11", "=C12/C11", "=D12/D11"),
    ]
    for idx, ((lbl, frm, interp), (fb, fm, fd)) in enumerate(zip(ec["s5_srows"], scen_formulas)):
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

    style_header(ws_rsk, 16, ec["s5_behdrs"])
    be_formulas = [
        (f"='{t1}'!C14", f"=B17/'{t1}'!C11", f"=B17/'{t1}'!C17"),
        (f"='{t1}'!C16", f"=B18/'{t1}'!C11", f"=B18/'{t1}'!C17"),
        ("=B17+B18", f"=B19/'{t1}'!C11", f"=B19/'{t1}'!C17"),
        (f"='{t1}'!C17", f"=B20/'{t1}'!C11", f"=B20/'{t1}'!C17"),
    ]
    for idx, ((lbl, frm, sig), (fnok, fpcd, fpv)) in enumerate(zip(ec["s5_berows"], be_formulas)):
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

    style_header(ws_rsk, 23, ec["s5_shdrs"])
    for idx, pct in enumerate((-0.10, 0.0, 0.10, 0.15, 0.25, 0.35, 0.40)):
        r = 24 + idx
        ws_rsk.row_dimensions[r].height = 20
        ws_rsk.cell(r, 1, pct).number_format = FMT_PCT
        ws_rsk.cell(r, 2, f"='{t1}'!$C$13*(1+A{r})").number_format = FMT_NOK
        ws_rsk.cell(r, 3, f"='{t1}'!$C$17").number_format = FMT_NOK
        ws_rsk.cell(r, 4, f"=C{r}-B{r}").number_format = FMT_NOK
        ws_rsk.cell(r, 5, f"=D{r}/C{r}").number_format = FMT_PCT
        ws_rsk.cell(r, 6, f'=IF(D{r}<0,"{ec["s5_status_loss"]}",IF(B{r}>\'{t1}\'!$C$15,"{ec["s5_status_eat"]}","{ec["s5_status_ok"]}"))')
        for c_i in range(1, 7):
            ws_rsk.cell(r, c_i).border = BORDER
            if c_i <= 5:
                ws_rsk.cell(r, c_i).alignment = Alignment(horizontal="right", vertical="center")
    for i, w in enumerate((50, 23, 23, 25, 22, 44), 1):
        ws_rsk.column_dimensions[get_column_letter(i)].width = w

    # Sheet 6: Fastpris Checklist
    style_banner(ws_chk, 6, ec["s6_t"], ec["s6_s"])
    style_header(ws_chk, 4, ec["s6_hdrs"])
    for idx, row in enumerate(i18n.FASTPRIS_CHECKLIST[lang]):
        r = 5 + idx
        ws_chk.row_dimensions[r].height = 28
        for c_i, val in enumerate(row, 1):
            c = ws_chk.cell(r, c_i, val)
            c.font = Font(name="Calibri", size=9.2, bold=(c_i in (1, 6)), color=("B83227" if c_i == 6 else "111111"))
            c.border = BORDER
            c.fill = PatternFill("solid", fgColor=WARN_BG if c_i == 6 else (ZEBRA if idx % 2 else "FFFFFF"))
            c.alignment = Alignment(horizontal="center" if c_i in (1, 3, 6) else "left", vertical="center", wrap_text=True)
    for i, w in enumerate((8, 54, 18, 44, 24, 14), 1):
        ws_chk.column_dimensions[get_column_letter(i)].width = w

    out_path = R8_DIR / FILE_MAP[lang]["xlsx"]
    wb.save(str(out_path))
    return out_path


OFFER_COPY = {
    "no": {
        "h1": "FORELØPIG TEKNISK OG KOMMERSIELT TILBUD · DHL KJERREIDVIKA",
        "h2": "Utvidelse av overbygd lasterampe (+3,00 m) · Ref. ELINGE-KJER-R8 · 27. nov. 2026",
        "page": "Side",
        "foot": "FORELØPIG PRISOVERSLAG (AACE Klasse 4) · Gyldighet: 30 dager · Valuta: NOK",
        "meta1": "KUNDE: DHL (Kjerreidvika, Bergen)  |  STED: 60.33935° N, 5.24668° E  |  NY FLATE: 3,00 × 5,70 m (17,10 m²)",
        "meta2": "ANBEFALT LØSNING: Ringmur B35 M45 + Lettfylling EPS S150 (NS-EN 14933) + Gulv 200 mm + Fuge J1 + Stål S355 + TRP 130.",
        "meta3": "KOMMERSIELL STATUS: Foreløpig prisoverslag (forbeholdt innmåling, prøvegraving, truckdata og bindende underleverandørtilbud for fastpris).",
        "s1_h": "1. OMFANG OG BYGGEFASEREKKEFØLGE (MINIMAL DRIFTSPÅVIRKNING FOR DHL)",
        "s1_b": (
            "• Steg 1 · Forarbeid og fundamentering (J01–J05): Innmåling, kabelpåvisning, prøvegraving under asfalt (TEK17 § 10-2), demontering av\n"
            "  eksisterende trapp i X=0, asfaltskjæring, utgraving, drenering PE Ø110, armert stripefundament og U-formet ringmur (B35 M45, t=250 mm).\n"
            "• Steg 2 · Lettfylling EPS S150, industrigulv og fuge J1 (J06–J09 + Herding ~10 d): Drenslag pukk 8/16 (0,20 m), EPS S150 blokker (0,65 m)\n"
            "  med PE-folie, pansret truckfuge J1 (dobbel L 80×80×8 + dybler Ø20 i epoksy), 200 mm armert gulv på +1,05 m og flyttet trapp ved X=-3,00 m.\n"
            "• Steg 3 · Stålkonstruksjon S355 og tak TRP 130 (J10–J13): Etter godkjent betongfasthet (≥70 % fck) heises varmforsinket S355 stålbygg\n"
            "  (NS-EN 1090 EXC2), 4 gjennomgående takbjelker, skråstiver, symmetrisk avstivningshjørne (2 vindkryss), takplater TRP 130 og ny gavlvegg.\n"
            "• Steg 4 · Kontrollert åpning og FDV-overlevering (J14–J16): Etter RIB-godkjenning av 3D-stabilitet flytter autorisert elektriker ladere og LED\n"
            "  (NEK 400), vegg X=0 åpnes kontrollert (hovedsøyler beholdes), lastet truck prøvekjører fuge J1 og komplett FDV overleveres DHL."
        ),
        "s2_h": "2. FORELØPIG TILBUDSPRIS (NOK)",
        "s2_c1": "Kommersiell hovedpost",
        "s2_c2": "Alt. E · EPS S150 (Anbefalt)",
        "s2_c3": "Alt. M · Pukk 0/32",
        "s2_rows": [
            ("Foreløpig tilbudspris (NOK eks. mva.)", "1 311 501 NOK", "1 306 083 NOK", True),
            ("Merverdiavgift (25 % mva.)", "327 875 NOK", "326 521 NOK", False),
            ("FORELØPIG TOTALPRIS (NOK inkl. 25 % mva.)", "1 639 376 NOK", "1 632 603 NOK", True),
            ("Estimert kommunalt byggesaksgebyr (mva-fritt — kommer i tillegg)", "14 500 NOK", "14 500 NOK", False),
        ],
        "s2_note": "Teknisk fordel med EPS S150: For kun 0,4 % (+5 419 NOK eks. mva.) reduseres permanent grunnlast med 56 % (9,65 vs. 22,0 kPa),\nnoe som gir minimalt sidetrykk mot ringmur og lavest mulig risiko for differansesetning mot eksisterende lasterampe.",
        "s3_h": "3. FREMDRIFT, BEMANNING OG PÅVIRKNING PÅ DHL-RAMPEN",
        "s3_b": (
            "• Estimert total byggetid: 6 til 7 kalenderuker (3–4 uker stålproduksjon/varmforsinking parallelt med 16 aktive dager på byggeplass /\n"
            "  375,0 timeverk og ~10 dagers betongherding). Eventuell kommunal saksbehandlingstid (søknadsplikt) kommer i tillegg.\n"
            "• Stengning av DHL-rampen: Kun ca. 10 timer samlet full stengning (4 t kranheising J10 + 6 t veggåpning J15), planlagt i rolig driftsvindu.\n"
            "  Under hele grunn- og betongfasen forblir eksisterende vegg lukket og lasterampen i full drift (96 % tilgjengelighet).\n"
            "• Inkluderte leveranser: 3D-modeller (.blend, .step, .ifc) + interaktiv visning, 6 A3-tegninger (PDF/DXF), detaljert kalkyle og fremdrift\n"
            "  (.xlsx), komplett grunn-, betong-, stål-, tak- og elektroarbeid, kran/utstyr, prøvetaking, RIB-oppfølging og komplett FDV-dokumentasjon."
        ),
        "s4_h": "4. EKSPLISITTE UNNTAK I DETTE FORELØPIGE TILBUDET",
        "s4_b": (
            "1. Kommunale gebyrer og eventuell søknadsprosess (Byggesak / Ansvarlig søker), viderefaktureres etter selvkost dersom Bergen kommune krever det.\n"
            "2. Fjellsprengning, dype mikropeler eller sanering av uforutsette forurensede masser i grunnen.\n"
            "3. Utbedring eller forsterkning av tidligere skader på eksisterende rampe, tak eller stålkonstruksjon.\n"
            "4. Omlegging av uregistrerte høyspentkabler, fibertraseer eller avløpsledninger i grunnen.\n"
            "5. Tillegg for ikke-avtalt natt- eller helligdagsarbeid utover planlagte stengningsvinduer.\n"
            "6. Borttransportering av DHLs 20-fots container og lagret materiell på venstre del av gårdsplassen."
        ),
        "s5_h": "5. FIRE FORUTSETNINGER FOR BINDENDE FASTPRIS (UTFØRES PÅ 5–7 DAGER)",
        "s5_b": (
            "For å omgjøre dette foreløpige prisoverslaget til bindende fastpriskontrakt og redusere usikkerhetsavsetningen fra 15 % til 5–8 %:\n\n"
            "1. Faktisk innmåling av tomt og rampe: bekrefte eksakt rampekote (foreløpig +1,05 m), fall på plass og bakre klaring mot gjerde/fjell (IMG_0963).\n"
            "2. Prøvegraving og bæreevnetest under asfalt (TEK17 § 10-2): verifisere asfalttykkelse, bærelag og kantgeometri på eksisterende rampe.\n"
            "3. Datablad for DHLs tyngste truck/stabler: bekrefte maks. aksel-/hjullast og PU-hjul for sluttkontroll av gulv (200 mm) og pansret fuge J1.\n"
            "4. Bindende tilbud fra lokale leverandører i Bergen: grunn-/betongentreprenør, EPS S150, verksted NS-EN 1090, kranbil og elektriker NEK 400."
        ),
        "s6_h": "6. KONTAKT OG DIGITAL PAKKE (KJERREIDVIKA R8)",
        "s6_b": (
            "Komplett digitalt beslutningsgrunnlag er tilgjengelig i ELINGE 3D-viseren (norsk, engelsk og spansk):\n\n"
            "• 6 tekniske A3-tegninger (G-01, C-01, C-02, C-03, S-01, S-02 steg-for-steg fasediagram): Kjerreidvika-R8-Tegninger-NO.pdf / .dxf\n"
            "• Komplett kalkyle og dag-for-dag bemanningsplan (6 ark med formler): Kjerreidvika-R8-Kalkyle-Fremdrift-DHL-NO.xlsx\n"
            "• Parametrisk 3D CAD og BIM-utveksling: Kjerreidvika-R8-Utvidelse-NO.step (mm) og Kjerreidvika-R8-Utvidelse-NO.ifc (IFC4)\n"
            "• Ved godkjenning av foreløpig ramme kan forundersøkelser (Steg 0 / H1) og fastprisavklaring igangsettes umiddelbart."
        ),
    },
    "en": {
        "h1": "PRELIMINARY TECHNICAL & COMMERCIAL PROPOSAL · DHL KJERREIDVIKA",
        "h2": "Covered Loading Dock Extension (+3.00 m) · Ref. ELINGE-KJER-R8 · 27 Nov 2026",
        "page": "Page",
        "foot": "CONDITIONAL PRELIMINARY ESTIMATE (AACE Class 4) · Validity: 30 days · Currency: NOK",
        "meta1": "CLIENT: DHL (Kjerreidvika, Bergen)  |  SITE: 60.33935° N, 5.24668° E  |  NEW FOOTPRINT: 3.00 × 5.70 m (17.10 m²)",
        "meta2": "RECOMMENDED SOLUTION: Concrete Ringmur B35 M45 + EPS S150 Geofoam (EN 14933) + 200 mm Slab + Joint J1 + S355 Steel + TRP 130.",
        "meta3": "COMMERCIAL STATUS: Preliminary Estimate (subject to site survey, sub-asphalt bearing test, forklift data & binding local quotes for Fixed Price).",
        "s1_h": "1. SCOPE & STEP-BY-STEP EXECUTION SEQUENCE (MINIMAL DHL DISRUPTION)",
        "s1_b": (
            "• Step 1 · Site Setup & Foundation (J01-J05): Topographic survey, cable detection, trial pit & plate test (TEK17 §10-2), removal of existing\n"
            "  X=0 stair, asphalt saw-cutting, excavation, PE Ø110 perimeter drain, reinforced strip footing and U-shaped ringmur (B35 M45, t=250 mm).\n"
            "• Step 2 · EPS S150 Core, Slab & Joint J1 (J06-J09 + Curing ~10 d): 8/16 drainage bed (0.20 m), EPS S150 blocks (0.65 m) + PE barrier,\n"
            "  armored forklift joint J1 (twin L 80×80×8 + Ø20 epoxy dowels), 200 mm reinforced slab at +1.05 m and relocated stair at X=-3.00 m.\n"
            "• Step 3 · Reinforced S355 Steel & TRP 130 Roof (J10-J13): Once concrete reaches ≥70% fck, crane erection of galvanized S355 frame\n"
            "  (EN 1090 EXC2), all 4 continuous roof beams, exterior prop, symmetric L-corner bracing (2 X-braces), TRP 130 roof and new left gable.\n"
            "• Step 4 · Controlled Opening & FDV Handover (J14-J16): After RIB 3D stability sign-off, NEK 400 electrician relocates chargers & LEDs,\n"
            "  existing X=0 wall is opened selectively (main columns retained), loaded forklift crosses joint J1 and final FDV dossier is handed over."
        ),
        "s2_h": "2. PRELIMINARY COMMERCIAL PROPOSAL (NOK)",
        "s2_c1": "Commercial Line Item",
        "s2_c2": "Opt. E · EPS S150 (Rec.)",
        "s2_c3": "Opt. M · Crushed Rock 0/32",
        "s2_rows": [
            ("Preliminary Selling Price (NOK excl. VAT)", "1,311,501 NOK", "1,306,083 NOK", True),
            ("Standard Norwegian VAT (25% MVA)", "327,875 NOK", "326,521 NOK", False),
            ("TOTAL PRELIMINARY PRICE (NOK incl. 25% VAT)", "1,639,376 NOK", "1,632,603 NOK", True),
            ("Estimated Municipal Permit Fee (VAT-exempt — separate)", "14,500 NOK", "14,500 NOK", False),
        ],
        "s2_note": "Technical advantage of EPS S150: For just +0.4% (+5,419 NOK excl. VAT), permanent subgrade load drops by 56% (9.65 vs. 22.0 kPa),\nminimizing lateral earth pressure on the ringmur and differential settlement risk across armored joint J1.",
        "s3_h": "3. SCHEDULE, CREW PLAN & DHL OPERATIONAL IMPACT",
        "s3_b": (
            "• Estimated total duration: 6 to 7 calendar weeks (3-4 weeks offsite steel fabrication & galvanizing in parallel with 16 active site days /\n"
            "  375.0 person-hours and ~10 days concrete curing). Excludes municipal permitting lead time if søknadsplikt applies.\n"
            "• DHL dock closures: Only ~10 cumulative hours of full dock closure (4 h steel lifting on J10 + 6 h X=0 wall opening on J15), scheduled in\n"
            "  off-peak windows. During all civil & foundation works, the existing wall stays closed and operational (96% uptime).\n"
            "• Included deliverables: 3D models (.blend, .step, .ifc) + interactive viewer, 6 A3 drawings (PDF/DXF), master budget & shift workbook\n"
            "  (.xlsx), complete civil/steel/roof/electrical works, crane & lift hire, lab/NDT testing, RIB checks and final FDV dossier."
        ),
        "s4_h": "4. EXPLICIT EXCLUSIONS FROM THIS PRELIMINARY PROPOSAL",
        "s4_b": (
            "1. Municipal permit fees and formal permitting (Byggesak / Ansvarlig søker), passed through at cost if required by Bergen Kommune.\n"
            "2. Bulk rock blasting (sprengning), deep micropiling or remediation of unforeseen contaminated soil.\n"
            "3. Repair or strengthening of pre-existing defects in the existing loading dock, roof or steel frame.\n"
            "4. Diversion of undeclared underground high-voltage cables, trunk fiber or sewer lines.\n"
            "5. Surcharges for unscheduled night or public-holiday shifts beyond the agreed closure windows.\n"
            "6. Off-site relocation of DHL's 20 ft shipping container and stored yard materials on the left side."
        ),
        "s5_h": "5. FOUR CONDITIONS TO CONVERT TO BINDING FIXED PRICE (5-7 WORKDAYS)",
        "s5_b": (
            "To lock this preliminary budget into a binding Fixed Price (Fastpris) contract and reduce contingency from 15% down to 5-8%:\n\n"
            "1. Actual site topographic survey: verify exact dock elevation (currently +1.05 m prov.), yard slope & rear rock/fence clearance (IMG_0963).\n"
            "2. Trial pit & bearing test under asphalt (TEK17 §10-2): confirm asphalt thickness, subgrade bearing capacity and existing dock edge.\n"
            "3. Datasheet of heaviest DHL forklift/stacker: verify max wheel/axle load and PU wheel hardness for final slab & joint J1 detailing.\n"
            "4. Binding Bergen subcontractor quotes: civil contractor, EPS S150 supplier, EN 1090 workshop, crane operator and NEK 400 electrician."
        ),
        "s6_h": "6. DIGITAL PACKAGE & NEXT STEPS (KJERREIDVIKA R8)",
        "s6_b": (
            "The complete engineering and commercial package is available live in the ELINGE 3D viewer (Norwegian, English & Spanish):\n\n"
            "• 6 A3 Engineering Drawings (G-01, C-01, C-02, C-03, S-01, S-02 step-by-step diagram): Kjerreidvika-R8-Drawings-EN.pdf / .dxf\n"
            "• Master Budget, Margin & Daily Shift Schedule (6 live-formula sheets): Kjerreidvika-R8-Budget-Schedule-DHL-EN.xlsx\n"
            "• Parametric 3D CAD & BIM models: Kjerreidvika-R8-Extension-EN.step (mm) and Kjerreidvika-R8-Extension-EN.ifc (IFC4)\n"
            "• Upon agreement on the preliminary price envelope, pre-construction verification (H1) and binding quotes can start immediately."
        ),
    },
    "es": {
        "h1": "OFERTA PRELIMINAR TÉCNICO-COMERCIAL · DHL KJERREIDVIKA",
        "h2": "Ampliación de 3,00 m del muelle de carga cubierto · Ref. ELINGE-KJER-R8 · 27 nov. 2026",
        "page": "Pág.",
        "foot": "PRESUPUESTO PRELIMINAR CONDICIONADO (AACE Clase 4) · Validez: 30 días · Moneda: NOK",
        "meta1": "CLIENTE: DHL (Kjerreidvika, Bergen)  |  UBICACIÓN: 60.33935° N, 5.24668° E  |  HUELLA NUEVA: 3,00 × 5,70 m (17,10 m²)",
        "meta2": "SOLUCIÓN RECOMENDADA: Ringmur hormigón B35 + Relleno ligero EPS S150 (EN 14933) + Losa 200 mm + Junta J1 + Acero S355 + TRP 130.",
        "meta3": "ESTADO COMERCIAL: Presupuesto Preliminar (sujeto a levantamiento, cala bajo asfalto, ficha de montacargas y cotizaciones locales para Fastpris).",
        "s1_h": "1. ALCANCE Y SECUENCIA DE EJECUCIÓN (MÍNIMA AFECTACIÓN A DHL)",
        "s1_b": (
            "• Paso 1 · Preparación y Cimentación (J01–J05): Levantamiento real, detección de cables, cala bajo asfalto (TEK17 §10-2), desmontaje de\n"
            "  escalera en X=0, corte de asfalto, excavación, drenaje PE Ø110, zapata corrida armada y muro perimetral en U (ringmur B35 M45, e=250 mm).\n"
            "• Paso 2 · Relleno EPS S150, Losa y Junta J1 (J06–J09 + Curado ~10 d): Cama drenante pukk 8/16 (0,20 m), bloques EPS S150 (0,65 m) + PE,\n"
            "  junta blindada a ras J1 (L 80×80×8 + pasadores Ø20 epoxi), losa armada 200 mm a +1,05 m y escalera reubicada en X=-3,00 m.\n"
            "• Paso 3 · Estructura Metálica S355 y Cubierta TRP 130 (J10–J13): Tras confirmar hormigón ≥70 % fck, montaje de pórticos S355 galvanizados\n"
            "  (EN 1090 EXC2), las 4 vigas longitudinales continuas, puntal exterior, esquina arriostrada en L (2 cruces X), cubierta TRP 130 y fachada.\n"
            "• Paso 4 · Apertura Controlada y Entrega FDV (J14–J16): Previa aprobación RIB de estabilidad 3D, electricista NEK 400 traslada cargadores y LED,\n"
            "  se abre selectivamente el muro X=0 (conservando pilares principales), prueba con montacargas cargado y entrega dossier FDV a DHL."
        ),
        "s2_h": "2. PRESUPUESTO PRELIMINAR PROPUESTO (NOK)",
        "s2_c1": "Concepto Comercial",
        "s2_c2": "Opción E · EPS S150 (Rec.)",
        "s2_c3": "Opción M · Piedra 0/32",
        "s2_rows": [
            ("Precio Preliminar de Venta (NOK sin IVA)", "1 311 501 NOK", "1 306 083 NOK", True),
            ("IVA Noruego estándar (25 % MVA)", "327 875 NOK", "326 521 NOK", False),
            ("PRECIO PRELIMINAR TOTAL (NOK con IVA 25 %)", "1 639 376 NOK", "1 632 603 NOK", True),
            ("Tasa municipal estimada (Byggesaksgebyr, exenta MVA — aparte)", "14 500 NOK", "14 500 NOK", False),
        ],
        "s2_note": "Ventaja técnica del EPS S150: Por solo +0,4 % (+5 419 NOK s/IVA), reduce un 56 % la sobrecarga permanente al terreno (9,65 vs. 22,0 kPa),\nminimizando el empuje lateral sobre el ringmur y el riesgo de asiento diferencial junto a la junta J1.",
        "s3_h": "3. PLAZO, PERSONAL E IMPACTO OPERATIVO EN DHL",
        "s3_b": (
            "• Plazo total estimado: 6 a 7 semanas calendario (3–4 semanas de fabricación/galvanizado en paralelo + 16 jornadas activas en obra / 375,0 HH\n"
            "  + ~10 días de curado de hormigón). Excluye tramitación municipal si aplica permiso søknadsplikt.\n"
            "• Cierres del muelle DHL: Solo ~10 horas acumuladas de cierre total (4 h izado acero J10 + 6 h apertura muro X=0 en J15), coordinadas en\n"
            "  horario valle. Durante toda la fase civil el muro actual permanece cerrado y operativo (96 % de disponibilidad).\n"
            "• Entregables incluidos: Modelos 3D (.blend, .step, .ifc) + visor interactivo, 6 planos A3 (PDF/DXF), libro Excel de presupuesto y jornadas\n"
            "  (.xlsx), obra civil/metálica/eléctrica completa, grúa y alquileres, ensayos, seguimiento RIB y dossier final FDV."
        ),
        "s4_h": "4. EXCLUSIONES EXPLÍCITAS DE ESTA OFERTA PRELIMINAR",
        "s4_b": (
            "1. Tasas y tramitación de permiso municipal (Byggesak / Ansvarlig søker), refacturables al coste si Bergen Kommune lo exige.\n"
            "2. Voladura masiva de roca (sprengning), micropilotes o remediación de suelos contaminados no previstos.\n"
            "3. Reparación o refuerzo de patologías previas en la estructura o cubierta del muelle existente.\n"
            "4. Desvío de redes subterráneas de alta tensión, fibra troncal o saneamiento no declaradas.\n"
            "5. Recargos por turnos nocturnos o festivos no pactados fuera de las ventanas coordinadas.\n"
            "6. Retiro fuera de parcela del contenedor marítimo y mercancías almacenadas por DHL en el patio izquierdo."
        ),
        "s5_h": "5. CUATRO REQUISITOS PARA CERRAR PRECIO FIJO (FASTPRIS EN 5–7 DÍAS)",
        "s5_b": (
            "Para convertir este presupuesto preliminar en contrato a Precio Fijo (Fastpris) y reducir la contingencia del 15 % al 5–8 %:\n\n"
            "1. Levantamiento topográfico real del patio: confirmar cota exacta del muelle (hoy +1,05 m prov.) y despeje trasero junto a valla/roca (IMG_0963).\n"
            "2. Cala y ensayo de capacidad portante bajo asfalto (TEK17 §10-2): espesor de asfalto, subbase y geometría del borde existente.\n"
            "3. Ficha técnica del montacargas más pesado de DHL: carga máxima por eje/rueda y dureza PU para detalle final de losa y junta J1.\n"
            "4. Cotizaciones vinculantes en Bergen: contratista civil, bloques EPS S150, taller EN 1090, camión-grúa y electricista NEK 400."
        ),
        "s6_h": "6. DOCUMENTACIÓN DIGITAL Y SIGUIENTE PASO (KJERREIDVIKA R8)",
        "s6_b": (
            "Toda la ingeniería y oferta económica está disponible en vivo en el visor 3D ELINGE (noruego, inglés y español):\n\n"
            "• 6 Planos Técnicos A3 (G-01, C-01, C-02, C-03, S-01, S-02 diagrama paso a paso): Kjerreidvika-R8-Planos-ES.pdf / .dxf\n"
            "• Libro Maestro de Presupuesto, Margen y Cronograma (6 hojas con fórmulas): Kjerreidvika-R8-Presupuesto-Cronograma-DHL-ES.xlsx\n"
            "• Modelos 3D CAD y BIM: Kjerreidvika-R8-Ampliacion-ES.step (mm) y Kjerreidvika-R8-Ampliacion-ES.ifc (IFC4)\n"
            "• Con la aprobación del marco preliminar se activan inmediatamente las comprobaciones previas (H1) para emitir precio cerrado."
        ),
    },
}


def build_offer_pdf_and_md(lang: str) -> tuple[Path, Path]:
    oc = OFFER_COPY[lang]
    pdf_out = R8_DIR / FILE_MAP[lang]["pdf"]
    md_out = R8_DIR / FILE_MAP[lang]["md"]

    a4_w, a4_h = 210 / 25.4, 297 / 25.4
    c_dark, c_acc, c_light, c_warn = "#0f1d26", "#0e4f6e", "#f3f6f8", "#fdf6e3"

    def new_page(num: int):
        fig = plt.figure(figsize=(a4_w, a4_h), facecolor="white")
        ax = fig.add_axes([0.05, 0.04, 0.90, 0.92])
        ax.set_xlim(0, 100)
        ax.set_ylim(0, 145)
        ax.axis("off")
        ax.add_patch(Rectangle((0, 134), 100, 11, facecolor=c_dark, edgecolor=c_dark))
        ax.text(2.5, 140.8, oc["h1"], color="white", fontsize=11.0, fontweight="bold", va="center")
        ax.text(2.5, 136.5, oc["h2"], color="#cde0eb", fontsize=7.9, va="center")
        ax.text(97.5, 138.8, f"{oc['page']} {num}/2", color="white", fontsize=8.4, fontweight="bold", ha="right", va="center")
        ax.plot([0, 100], [3.5, 3.5], color="#cfd8de", lw=0.8)
        ax.text(0, 1.2, oc["foot"], fontsize=7.1, color="#4a5d6b")
        ax.text(100, 1.2, "ELINGE Engineering", fontsize=7.1, fontweight="bold", color=c_acc, ha="right")
        return fig, ax

    with PdfPages(pdf_out) as pdf:
        fig, ax = new_page(1)
        ax.add_patch(Rectangle((0, 118), 100, 13.5, facecolor=c_light, edgecolor="#c4d3dd", lw=0.8))
        ax.text(2, 129.0, oc["meta1"], fontsize=6.9, fontweight="bold", color=c_dark)
        ax.text(2, 124.8, oc["meta2"], fontsize=6.5, color="#1f2d36")
        ax.text(2, 120.6, oc["meta3"], fontsize=6.2, fontweight="bold", color="#9c3d10")

        ax.text(0, 114.5, oc["s1_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.text(0.5, 112.0, oc["s1_b"], fontsize=6.9, color="#1f2d36", va="top", linespacing=1.45)

        ax.text(0, 80.5, oc["s2_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.add_patch(Rectangle((0, 73.5), 100, 5.5, facecolor=c_dark))
        ax.text(2, 76.2, oc["s2_c1"], color="white", fontsize=7.8, fontweight="bold", va="center")
        ax.text(67, 76.2, oc["s2_c2"], color="white", fontsize=7.8, fontweight="bold", ha="right", va="center")
        ax.text(97, 76.2, oc["s2_c3"], color="white", fontsize=7.8, fontweight="bold", ha="right", va="center")

        y = 73.5
        row_bgs = [c_light, "white", "#dcf2e7", c_warn]
        for (lbl, v1, v2, bold), bg in zip(oc["s2_rows"], row_bgs):
            y -= 5.8
            ax.add_patch(Rectangle((0, y), 100, 5.8, facecolor=bg, edgecolor="#cfd8de", lw=0.6))
            ax.text(2, y + 2.9, lbl, fontsize=7.6, fontweight="bold" if bold else "normal", color=c_dark, va="center")
            ax.text(67, y + 2.9, v1, fontsize=7.8, fontweight="bold" if bold else "normal", color=c_dark, ha="right", va="center")
            ax.text(97, y + 2.9, v2, fontsize=7.8, fontweight="bold" if bold else "normal", color=c_dark, ha="right", va="center")

        ax.text(0.5, 47.2, oc["s2_note"], fontsize=7.0, color=c_acc, fontweight="bold", va="top", linespacing=1.42)
        ax.text(0, 37.5, oc["s3_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.text(0.5, 35.0, oc["s3_b"], fontsize=6.9, color="#1f2d36", va="top", linespacing=1.45)
        pdf.savefig(fig)
        plt.close(fig)

        fig, ax = new_page(2)
        ax.text(0, 129.0, oc["s4_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.text(0.5, 126.5, oc["s4_b"], fontsize=7.3, color="#1f2d36", va="top", linespacing=1.5)

        ax.text(0, 99.0, oc["s5_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.add_patch(Rectangle((0, 62.5), 100, 34.5, facecolor=c_warn, edgecolor="#e0c27a", lw=0.8))
        ax.text(2.0, 94.5, oc["s5_b"], fontsize=7.2, color="#3b2b05", va="top", linespacing=1.45)

        ax.text(0, 56.5, oc["s6_h"], fontsize=9.2, fontweight="bold", color=c_acc)
        ax.add_patch(Rectangle((0, 18.0), 100, 36.5, facecolor=c_light, edgecolor="#c4d3dd", lw=0.8))
        ax.text(2.0, 52.0, oc["s6_b"], fontsize=7.3, color=c_dark, va="top", linespacing=1.5)
        pdf.savefig(fig)
        plt.close(fig)

    md_lines = [
        f"# {oc['h1']}",
        f"_{oc['h2']}_",
        "",
        f"- {oc['meta1']}",
        f"- {oc['meta2']}",
        f"- {oc['meta3']}",
        "",
        f"## {oc['s1_h']}",
        oc["s1_b"].replace("\n  ", " "),
        "",
        f"## {oc['s2_h']}",
        f"| {oc['s2_c1']} | {oc['s2_c2']} | {oc['s2_c3']} |",
        "| --- | ---: | ---: |",
    ]
    for lbl, v1, v2, _b in oc["s2_rows"]:
        md_lines.append(f"| {lbl} | {v1} | {v2} |")
    md_lines += [
        "",
        f"> {oc['s2_note'].replace(chr(10), ' ')}",
        "",
        f"## {oc['s3_h']}",
        oc["s3_b"].replace("\n  ", " "),
        "",
        f"## {oc['s4_h']}",
        oc["s4_b"],
        "",
        f"## {oc['s5_h']}",
        oc["s5_b"],
        "",
        f"## {oc['s6_h']}",
        oc["s6_b"],
        "",
    ]
    md_out.write_text("\n".join(md_lines), encoding="utf-8")
    return pdf_out, md_out


def build_all_excel_and_offers() -> dict:
    results = {}
    for lang in i18n.LANGS:
        x_path = build_excel(lang)
        p_path, m_path = build_offer_pdf_and_md(lang)
        results[lang] = {
            "xlsx": x_path.name,
            "xlsx_bytes": x_path.stat().st_size,
            "pdf": p_path.name,
            "pdf_bytes": p_path.stat().st_size,
            "md": m_path.name,
        }

    # Sync legacy ES aliases and JSON financial summary
    shutil.copy2(R8_DIR / FILE_MAP["es"]["xlsx"], R8_DIR / "Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx")
    shutil.copy2(R8_DIR / FILE_MAP["es"]["pdf"], R8_DIR / "Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf")
    shutil.copy2(R8_DIR / FILE_MAP["es"]["md"], R8_DIR / "Oferta-Preliminar-DHL-Kjerreidvika-R8.md")

    eps = i18n.compute_financials("eps")
    mn = i18n.compute_financials("mineral")
    summary = {
        "revision": "R8",
        "eps": eps,
        "mineral": mn,
        "municipal_fee_ex_mva": i18n.MUNICIPAL_FEE_NOK,
        "total_person_hours": sum(r[4] * r[5] for r in i18n.SCHEDULE_META),
        "active_site_days": 16,
    }
    (R8_DIR / "R8-financial-summary.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    return results


if __name__ == "__main__":
    print(json.dumps(build_all_excel_and_offers(), indent=2))
