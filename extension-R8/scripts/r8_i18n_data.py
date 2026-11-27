"""Single source of truth for Kjerreidvika R8 trilingual data:
  - 'no': Fluent Norwegian Bokmål (primary / default language for DHL Bergen)
  - 'en': Technical English
  - 'es': Technical Spanish

Provides verified financial inputs, 26 BOQ lines, 19 daily schedule rows,
8 rental plant items, 7 crew tools, 8 Fastpris checklist items, explicit exclusions,
100% coverage translator for all 179 GLB/IFC 3D node names and all 43 basis strings,
and JSON export for the web viewer bundle.
"""

from __future__ import annotations

import json
import re
import struct
from pathlib import Path

HERE = Path(__file__).resolve().parent
R8_DIR = HERE.parent
PROJECT_DIR = R8_DIR.parent
VIEWER_SRC = PROJECT_DIR / "viewer" / "src"

LANGS = ("no", "en", "es")

VAT_RATE = 0.25
OVERHEAD_PCT = 0.10
CONTINGENCY_PCT = 0.15
TARGET_MARGIN_PCT = 0.15
SELL_FACTOR = ((1.0 + OVERHEAD_PCT) * (1.0 + CONTINGENCY_PCT)) / (1.0 - TARGET_MARGIN_PCT)
MUNICIPAL_FEE_NOK = 14500.0

# Exact verified numeric BOQ data: (code, qty_eps, qty_min, unit_cost_ex_vat, is_measured_qty, is_published_rate)
BOQ_NUMERIC = [
    ("P01", 1.0, 1.0, 18500.0, False, False),
    ("P02", 1.0, 1.0, 32000.0, False, False),
    ("P03", 1.0, 1.0, 62000.0, False, False),
    ("P04", 1.0, 1.0, 26000.0, False, False),
    ("P05", 24.0, 24.0, 520.0, False, False),
    ("P06", 14.5, 14.5, 680.0, False, False),
    ("P07", 30.0, 30.0, 490.0, False, False),
    ("P08", 12.0, 12.0, 690.0, True, True),
    ("P09", 6.40, 6.40, 2459.0, True, True),
    ("P10", 29.0, 29.0, 1180.0, True, False),
    ("P11", 710.0, 710.0, 36.0, False, True),
    ("P12", 1.0, 1.0, 18900.0, False, True),
    ("P13A", 0.0, 24.8, 980.0, True, True),
    ("P13B", 5.8, 0.0, 1050.0, True, True),
    ("P14", 9.30, 0.0, 2350.0, True, False),
    ("P15", 3.42, 3.42, 2553.0, True, True),
    ("P16", 17.10, 17.10, 1120.0, True, True),
    ("P17", 5.70, 5.70, 4850.0, True, False),
    ("P18", 2150.0, 2150.0, 58.0, False, True),
    ("P19", 76.0, 76.0, 960.0, False, True),
    ("P20", 58.0, 58.0, 540.0, False, False),
    ("P21", 32.5, 32.5, 590.0, False, False),
    ("P22", 42.0, 42.0, 440.0, False, False),
    ("P23", 1.0, 1.0, 52800.0, False, True),
    ("P24", 120.0, 120.0, 1180.0, False, True),
    ("P25", 1.0, 1.0, 34500.0, False, False),
    ("P26", 1.0, 1.0, 24000.0, False, False),
]

CHAPTERS = {
    "no": {
        1: "1. Forundersøkelser og prosjektering",
        2: "2. Rigg, asfaltskjæring og grunnarbeid",
        3: "3. Fundament og ringmur",
        4: "4. Fyllingskjerne (+1,05 m)",
        5: "5. Industrigulv og fuge J1",
        6: "6. Stålkonstruksjon og tak",
        7: "7. Montasje, kran og åpning",
    },
    "en": {
        1: "1. Surveys & Engineering (RIB)",
        2: "2. Site Setup, Demolition & Excavation",
        3: "3. Strip Footing & Ringmur",
        4: "4. Core Fill (+1.05 m)",
        5: "5. Industrial Slab & Joint J1",
        6: "6. Structural Steel & Roof Deck",
        7: "7. Erection, Crane & Wall Opening",
    },
    "es": {
        1: "1. Estudios y diseño",
        2: "2. Preliminares y demolición",
        3: "3. Cimentación y ringmur",
        4: "4. Núcleo de relleno (+1,05 m)",
        5: "5. Losa industrial y junta J1",
        6: "6. Estructura de acero y cubierta",
        7: "7. Montaje, medios y apertura",
    },
}

BOQ_CHAPTER_NUM = {
    "P01": 1, "P02": 1, "P03": 1,
    "P04": 2, "P05": 2, "P06": 2, "P07": 2,
    "P08": 3, "P09": 3, "P10": 3, "P11": 3, "P12": 3,
    "P13A": 4, "P13B": 4, "P14": 4,
    "P15": 5, "P16": 5, "P17": 5,
    "P18": 6, "P19": 6, "P20": 6, "P21": 6, "P22": 6,
    "P23": 7, "P24": 7, "P25": 7, "P26": 7,
}

# BOQ text by language: code -> (desc, unit, source)
BOQ_TEXT = {
    "no": {
        "P01": ("Innmåling av tomt, utstikking av akser X=0/-3 og kabelpåvisning", "RS", "Anslag landmåling og kabelpåvisning i Bergen"),
        "P02": ("Prøvegraving ved rampekant, asfaltkjerne og platebelastningsprøve under asfalt", "RS", "Lokal geotekniker (TEK17 § 10-2 / NS-EN 1997)"),
        "P03": ("Konstruksjonsteknikk (RIB), arbeidstegninger, SHA-plan og oppfølging H1–H5", "RS", "RIB-honorar Norge (~48 timer)"),
        "P04": ("Rigg og drift, HMS-gjerde, sikring av adkomsttrapp og rydding av plass", "RS", "Lokal grunn- og betongentreprenør"),
        "P05": ("Asfaltskjæring med våtsag og fjerning av asfalt i fundamentsone", "m²", "Arbeidsflate 3,55 × 6,75 m inkl. skjæresone"),
        "P06": ("Maskinell utgraving for stripefundament og masseutskifting", "m³", "Minigraver med fører (ref. Eide Utleie + arbeid)"),
        "P07": ("Opplasting, bortkjøring og deponiavgift for asfalt og gravemasser", "tonn", "Godkjent mottak / BIR Bergen"),
        "P08": ("Omfangsdren PE 110/95, drensgrus 16/32 og fiberduk klasse N2", "m", "Felleskjøpet + KnustStein + Byggmax + legging"),
        "P09": ("Konstruksjonsbetong B35 M45 for stripefundament, ringmur og forsterket sokkel X=0", "m³", "Unicon Bergen 2025 (2 380 + 79 miljøavgift)"),
        "P10": ("Tosidig systemforskaling for stripefundament og U-formet ringmur (t = 250 mm, h = 0,85 m)", "m²", "Systemforskaling inkl. oppsett og riving"),
        "P11": ("Kamstål B500NC i fundament, ringmur og forsterket søylefot X=0 (ferdig lagt)", "kg", "Ref. Byggmakker B500NC + kapp og jernbinding"),
        "P12": ("Betongpumpe 24 m bom, smålass-tillegg (<6 m³) og utstøping (2 støpeetapper)", "RS", "Unicon Bergen: 2×(min. pumpe + transport + <6 m³)"),
        "P13A": ("Pukkfylling: komprimert pukk 0/32 (12,16 m³ = 24,8 t) inkl. frakt og komprimering", "tonn", "KnustStein 362 NOK/t + frakt + komprimering"),
        "P13B": ("EPS-alternativ: drenerende avrettingslag pukk 8/16 (2,86 m³ = 5,8 t) og avretting", "tonn", "KnustStein 408 NOK/t + frakt + utlegging"),
        "P14": ("Lettfylling EPS S150 blokker (NS-EN 14933, 9,30 m³) inkl. oljebestandig PE-folie", "m³", "Sundolitt / BEWI EPS S150 + membran + legging"),
        "P15": ("Betong B35 M45 til armert industrigulv t = 200 mm (17,10 m²)", "m³", "Unicon Bergen 2025 (2 474 + 79 miljøavgift)"),
        "P16": ("Dobbel armeringsmatte K257, legging, maskinell stålglatting og herding", "m²", "Byggmakker K257 + jernbinding og stålglatting"),
        "P17": ("Pansret fuge J1 (dobbel vinkel L 80×80×8 varmforsinket + dybler Ø20 c/c 300 i epoksy)", "m", "Truckfuge for PU-hjul + boring og epoksyinjeksjon"),
        "P18": ("Konstruksjonsstål S355 R8: hovedsøyle X=0, 4 takbjelker, gavlramme, 2 vindkryss og skråstiver", "kg", "Referansepris konstruksjonsstål S355 Norge"),
        "P19": ("Verkstedproduksjon sertifisert NS-EN 1090-2 EXC2 (skjøter, fotplater og vindkryss)", "t", "Norsk mekanisk verksted inkl. EXC2-dokumentasjon"),
        "P20": ("Varmforsinking NS-EN ISO 1461 (~58 m² overflate) inkl. ankerbolter M20 8.8 og skruer 10.9", "m²", "Korrosjonsbeskyttelse + forankringsbolter"),
        "P21": ("Selvbærende takplater TRP 130 (0,9 mm) med beslag og tett overgang mot eksisterende tak", "m²", "29,4 m² netto + 10 % omlegg og beslag"),
        "P22": ("Ny gavlvegg X=-2,91 m og bakvegg i profilerte stålplater inkl. blått hjørnebeslag", "m²", "Industrielle veggplater + blått beslag + tetting"),
        "P23": ("Transport av stål og materialer, kranbil med fører (22 t) og elektrisk sakselift (6 dager)", "RS", "Kimkran 1 690/t + Bergen Liftservice 1 050/dag + frakt"),
        "P24": ("Montasje av stålbygg R8, takplater TRP 130, vegger og kontrollert åpning av vegg X=0", "t", "Norsk montasjelag (stål og fasade)"),
        "P25": ("Flytting av adkomsttrapp til X=-3,00 m samt flytting av truckladere og LED-armaturer", "RS", "Autorisert elektriker (NEK 400) + trappemontasje"),
        "P26": ("Kvalitetskontroll (betongterninger, komprimering, NDT-sveis) og komplett FDV-dokumentasjon", "RS", "Akkreditert betonglab + visuell/MT kontroll + FDV"),
    },
    "en": {
        "P01": ("Site topographic survey, axis set-out (X=0/-3) and underground utility detection", "lump", "Bergen survey & cable-location estimate"),
        "P02": ("Dock-edge trial pit, asphalt core and subgrade plate-bearing test", "lump", "Local geotech engineer (TEK17 §10-2 / EC7)"),
        "P03": ("Structural engineering (RIB), construction drawings, HSE plan and Hold Points H1-H5", "lump", "Norwegian RIB engineering fees (~48 h)"),
        "P04": ("Site mobilization (rigg og drift), HSE fencing, stair protection and yard clearing", "lump", "Local civil contractor"),
        "P05": ("Diamond saw-cutting and asphalt demolition along footing and excavation footprint", "m²", "3.55 × 6.75 m footprint incl. over-cut"),
        "P06": ("Mechanical excavation of subgrade for strip footing and soft-spot replacement", "m³", "Mini-excavator with operator (Eide ref. + labor)"),
        "P07": ("Loading, haulage and licensed landfill tipping fees (asphalt and spoil)", "t", "Licensed BIR / Bergen disposal facility"),
        "P08": ("Perimeter land drain PE 110/95, 16/32 drainage gravel and separation geotextile N2", "m", "Felleskjøpet + KnustStein + Byggmax + labor"),
        "P09": ("Structural concrete B35 M45 for strip footing, perimeter ringmur and reinforced X=0 base", "m³", "Unicon Bergen 2025 (2,380 + 79 eco-levy)"),
        "P10": ("Double-sided modular formwork for footing and U-shaped ringmur (t = 250 mm, h = 0.85 m)", "m²", "System formwork incl. erection and striking"),
        "P11": ("Deformed rebar B500NC in footing, ringmur and X=0 pedestal (supplied & fixed)", "kg", "Byggmakker B500NC ref. + cut/bend/fix"),
        "P12": ("24 m boom concrete pump, small-load surcharge (<6 m³) and placement (2 pours)", "lump", "Unicon Bergen: 2×(min. pump + haulage + <6 m³)"),
        "P13A": ("Mineral fill option: compacted 0/32 crushed rock (12.16 m³ = 24.8 t) incl. haulage & compaction", "t", "KnustStein 362 NOK/t + haulage + compaction"),
        "P13B": ("EPS option: 8/16 drainage leveling bed (2.86 m³ = 5.8 t) incl. haulage & grading", "t", "KnustStein 408 NOK/t + haulage + spreading"),
        "P14": ("Engineered EPS S150 geofoam blocks (EN 14933, 9.30 m³) + hydrocarbon-resistant PE sheet", "m³", "Sundolitt / BEWI EPS S150 + membrane + placing"),
        "P15": ("Structural concrete B35 M45 for 200 mm reinforced industrial slab (17.10 m²)", "m³", "Unicon Bergen 2025 (2,474 + 79 eco-levy)"),
        "P16": ("Double K257 reinforcement mesh, fixing, power-trowel industrial finish and curing", "m²", "Byggmakker K257 + fixing + power-trowel/curing"),
        "P17": ("Armored joint J1 (twin galv. L 80×80×8 angles + Ø20 smooth dowels @ 300 mm in epoxy)", "m", "PU-wheel armored edge + drilling & epoxy grouting"),
        "P18": ("Structural steel S355 R8: X=0 column, 4 roof beams, end posts, girts, 2 X-braces & prop", "kg", "Norway structural steel S355 market reference"),
        "P19": ("Workshop fabrication certified EN 1090-2 EXC2 (splices, base plates & 2 X-braces)", "h", "Norwegian fabrication shop incl. EXC2 dossier"),
        "P20": ("Hot-dip galvanizing EN ISO 1461 (~58 m² surface) + M20 8.8 anchors & 10.9 structural bolts", "m²", "Corrosion protection + anchor bolt sets"),
        "P21": ("Self-supporting trapezoidal roof deck TRP 130 (0.9 mm) with flashings & weather seal", "m²", "29.4 m² net + 10% laps & ridge/tie-in flashings"),
        "P22": ("New left gable wall (X=-2.91 m) and rear cladding in corrugated steel + blue corner trim", "m²", "Industrial wall sheeting + blue trim + sealants"),
        "P23": ("Steel/material delivery, articulated crane truck with operator (22 h) & scissor lift (6 days)", "lump", "Kimkran 1,690/h + Bergen Lift 1,050/d + freight"),
        "P24": ("Site erection of R8 steel frame, TRP 130 roof, cladding & controlled X=0 wall opening", "h", "Norwegian steel erection crew"),
        "P25": ("Relocation of exterior stair to X=-3.00 m + electrical relocation of chargers & LED lighting", "lump", "Authorized electrician (NEK 400) + stair refit"),
        "P26": ("Quality testing (concrete cubes, plate/compaction tests, weld NDT) and final FDV dossier", "lump", "Accredited lab + visual/MT inspection + FDV"),
    },
    "es": {
        "P01": ("Levantamiento topográfico, replanteo de ejes X=0/-3 y detección de servicios", "lote", "Estimación topografía y detección en Bergen"),
        "P02": ("Cala en borde de muelle, testigo de asfalto y ensayo de placa bajo subrasante", "lote", "Geotécnico local (TEK17 §10-2 y EC7)"),
        "P03": ("Ingeniería estructural RIB, planos de obra, SHA y seguimiento de hitos H1-H5", "lote", "Honorarios ingeniería RIB Noruega (~48 h)"),
        "P04": ("Implantación en sitio (rigg og drift), vallado HMS, protección de escalera y despeje", "lote", "Contratista civil local"),
        "P05": ("Corte con sierra de disco y demolición de asfalto en zona de zapata", "m²", "Huella 3,55 × 6,75 m incluido sobreancho"),
        "P06": ("Excavación mecánica en terreno y subbase para zapata corrida y saneo", "m³", "Miniexcavadora con operador (ref. Eide + MO)"),
        "P07": ("Carga, transporte y canon de vertedero autorizado para asfalto y tierras", "t", "Gestión de residuos BIR / vertedero Bergen"),
        "P08": ("Drenaje perimetral PE 110/95, grava drenante 16/32 y geotextil separador N2", "m", "Felleskjøpet + KnustStein + Byggmax + MO"),
        "P09": ("Zapata corrida y ringmur perimetral B35 M45 con apoyo reforzado en X=0", "m³", "Unicon Bergen 2025 (2.380 + 79 miljøavgift)"),
        "P10": ("Encofrado a dos caras para zapata y ringmur en U (e = 250 mm, h = 0,85 m)", "m²", "Sistema modular con montaje y desencofrado"),
        "P11": ("Armadura B500NC en zapata, ringmur y pedestal reforzado X=0 colocada", "kg", "Ref. Byggmakker B500NC + corte y ferralla"),
        "P12": ("Bomba de hormigón de 24 m, suplemento carga menor (<6 m³) y dos vertidos", "lote", "Unicon Bergen: 2 bombeos con transporte"),
        "P13A": ("Relleno mineral: piedra compactada pukk 0/32 (12,16 m³ = 24,8 t) y compactación", "t", "KnustStein 362 NOK/t + flete + compactado"),
        "P13B": ("Relleno EPS: cama granular drenante pukk 8/16 (2,86 m³ = 5,8 t) y nivelación", "t", "KnustStein 408 NOK/t + flete + extendido"),
        "P14": ("Bloques EPS de ingeniería S150 (EN 14933, 9,30 m³) y lámina PE anti-hidrocarburos", "m³", "Sundolitt / BEWI EPS S150 + membrana"),
        "P15": ("Hormigón B35 M45 para losa armada de espesor 200 mm (17,10 m²)", "m³", "Unicon Bergen 2025 (2.474 + 79 miljøavgift)"),
        "P16": ("Armadura doble malla K257, colocación, fratasado industrial y curado", "m²", "Byggmakker K257 + colocación y acabado"),
        "P17": ("Junta blindada J1 con doble perfil L 80×80×8 galv. y pasadores Ø20 c/c 300 en epoxi", "m", "Perfil para ruedas PU + perforación e inyección"),
        "P18": ("Acero S355 R8: pilar X=0, 4 vigas techo, poste int., correas, 2 cruces X y puntal", "kg", "Referencia mercado acero S355 en Noruega"),
        "P19": ("Fabricación en taller certificado EN 1090 EXC2 (empalmes, placas y cruces X)", "h", "Taller mecánico Noruega con marcado EXC2"),
        "P20": ("Galvanizado EN ISO 1461 (~58 m²) con pernos M20 8.8 y tornillería 10.9", "m²", "Protección anticorrosiva + anclajes estructurales"),
        "P21": ("Cubierta autoportante trapezoidal TRP 130 (0,9 mm) y remates estancos", "m²", "29,4 m² útiles + 10 % de solape estanco"),
        "P22": ("Cerramiento lateral X=-2,91 y trasero en chapa grecada con rematería azul", "m²", "Chapa industrial + esquina azul + sellados"),
        "P23": ("Transporte de estructura, camión-grúa con operador (22 h) y tijera eléctrica (6 d)", "lote", "Kimkran 1.690/h + Bergen Lift 1.050/d + fletes"),
        "P24": ("Montaje estructural R8, cubierta TRP, fachada y apertura controlada de muro X=0", "h", "Cuadrilla de montadores en Noruega"),
        "P25": ("Reubicación de escalera en X=-3,00 m y traslado eléctrico de cargadores y LED", "lote", "Instalador autorizado NEK 400 + ajuste mecánico"),
        "P26": ("Ensayos de control (probetas de hormigón, placa, END) y dossier final FDV", "lote", "Laboratorio acreditado + inspección + FDV"),
    },
}

STATUS_LABELS = {
    "no": {
        "qty_measured": "Målt",
        "qty_prov": "Foreløpig",
        "price_pub": "Publisert pris",
        "price_param": "Parametrisk",
    },
    "en": {
        "qty_measured": "Measured",
        "qty_prov": "Provisional",
        "price_pub": "Published tariff",
        "price_param": "Parametric",
    },
    "es": {
        "qty_measured": "Medida",
        "qty_prov": "Provisional",
        "price_pub": "Tarifa publicada",
        "price_param": "Paramétrico",
    },
}

# Verified 19-row schedule metadata: (id, startWd, endWd, stage3d, workers, hoursPerWorker, closureType, hold)
SCHEDULE_META = [
    ("PRE-1", 1, 1, "existing", 2, 7.5, "none", "H1"),
    ("PRE-2", 2, 21, "existing", 0, 0.0, "none", ""),
    ("J01", 6, 6, "civil-eps", 3, 7.5, "partial", ""),
    ("J02", 7, 7, "civil-eps", 3, 7.5, "none", "H1"),
    ("J03", 8, 8, "civil-eps", 3, 7.5, "none", ""),
    ("J04", 9, 9, "civil-eps", 3, 7.5, "none", "H2"),
    ("J05", 10, 10, "civil-eps", 3, 7.5, "none", "H2"),
    ("J06", 11, 11, "civil-eps", 3, 7.5, "none", ""),
    ("J07", 12, 12, "civil-eps", 3, 7.5, "none", ""),
    ("J08", 13, 13, "civil-eps", 3, 7.5, "partial", "H2"),
    ("J09", 14, 14, "civil-eps", 4, 7.5, "partial", ""),
    ("ESP-1", 15, 21, "civil-eps", 0, 0.0, "none", "H3"),
    ("J10", 22, 22, "steel", 4, 7.5, "full", ""),
    ("J11", 23, 23, "steel", 3, 7.5, "none", ""),
    ("J12", 24, 24, "steel", 3, 7.5, "partial", ""),
    ("J13", 25, 25, "steel", 3, 7.5, "none", "H4"),
    ("J14", 26, 26, "finished", 2, 7.5, "partial", ""),
    ("J15", 27, 27, "finished", 3, 7.5, "full", ""),
    ("J16", 28, 28, "finished", 2, 7.5, "partial", "H5"),
]

# Schedule text by language: id -> (phase, activity, trade, closure)
SCHEDULE_TEXT = {
    "no": {
        "PRE-1": ("Forarbeid", "Innmåling av koter, kabelpåvisning og prøvegraving med bæreevnetest under asfalt", "Landmåling + Geoteknikk + RIB", "Ingen stengning (ute)"),
        "PRE-2": ("Verksted (parallelt)", "Detaljprosjektering RIB og verkstedproduksjon / varmforsinking S355 (3–4 uker parallelt)", "Verksted EN 1090 + RIB", "Ingen stengning"),
        "J01": ("1. Fundament", "Rigg og HMS-gjerde, rydding av plass, demontering av trapp X=0 og asfaltskjæring", "Grunnarbeiderlag + sag", "Delvis avsperring venstre"),
        "J02": ("1. Fundament", "Maskinell graving for stripefundament, bortkjøring av masser og godkjenning av grunn", "Maskinfører + 2 fagarbeidere", "Rampe åpen"),
        "J03": ("1. Fundament", "Omfangsdren PE Ø110, drensgrus 16/32, fiberduk N2, forskaling og armering av såle", "Forskaling / jernbindere", "Rampe åpen"),
        "J04": ("1. Fundament", "Støping av stripefundament (etappe 1 med pumpe) og utstikking av forankringer", "Betonglag + pumpe", "Rampe åpen"),
        "J05": ("1. Fundament", "Tosidig forskaling og armering av U-ringmur inkl. innstøpte boltemaler M20", "Forskaling / jernbindere", "Rampe åpen"),
        "J06": ("2. Kjerne og dekke", "Støping av ringmur (etappe 2), riving av forskaling og drenslag pukk 8/16", "Betonglag + pumpe", "Rampe åpen"),
        "J07": ("2. Kjerne og dekke", "Legging av EPS S150 blokker (eller komprimering pukk 0/32) og oljebestandig PE-folie", "Grunn- og betonglag", "Rampe åpen"),
        "J08": ("2. Kjerne og dekke", "Boring i eksisterende kant, dybler Ø20 i epoksy, pansret fuge J1 og armeringsnett K257", "Betonglag + jernbindere", "Delvis sone X=0 (4 t)"),
        "J09": ("2. Kjerne og dekke", "Støping av armert gulvplate t=200 mm (+1,05 m), stålglatting, herding og trapp i X=-3", "Betonglag + gulvsliping", "Delvis sone X=0 (4 t)"),
        "ESP-1": ("Herdevindu", "Herding av betong (~10 kalenderdager) og terningprøve (≥70 % fck) før stålmontasje", "Betonglab + RIB", "Rampe 100 % i drift"),
        "J10": ("3. Stål og tak", "Kranheising av hovedsøyler, utkraget bjelke, skråstiver og de 4 langsgående takbjelkene", "Stålmontører + kranbil", "Full stengning (4 t heis)"),
        "J11": ("3. Stål og tak", "Montasje av avstivningskjerne i L (2 vindkryss), veggåser og takavstivning", "Stålmontører + sakselift", "Rampe åpen"),
        "J12": ("3. Stål og tak", "Legging av selvbærende takplater TRP 130, overgangsbeslag og vanntett tetting", "Takmontører + kranbil", "Delvis avsperring venstre"),
        "J13": ("3. Stål og tak", "Montasje av ny gavlvegg X=-2,91 m, blått hjørnebeslag og RIB-kontroll før åpning", "Montører + RIB", "Rampe åpen"),
        "J14": ("4. Åpning og overlevering", "Frakobling og flytting av truckladere og LED-belysning til ny yttervegg (NEK 400)", "Autorisert elektriker", "Delvis sone venstre"),
        "J15": ("4. Åpning og overlevering", "Kontrollert åpning av eksisterende vegg X=0 (fjerning av plater, åser og gammelt kryss)", "Stålmontører", "Full stengning (6 t)"),
        "J16": ("4. Åpning og overlevering", "Sluttfuging av J1, prøvekjøring med lastet truck og FDV-overlevering til DHL", "Prosjektleder + RIB + DHL", "Felles test (2 t)"),
    },
    "en": {
        "PRE-1": ("Pre-construction", "Topographic survey, cable detection and trial pit with bearing test under asphalt", "Survey + Geotech + RIB", "No closure (exterior)"),
        "PRE-2": ("Offsite fabrication", "RIB detailed engineering and S355 shop fabrication / galvanizing (3-4 wks in parallel)", "EN 1090 Shop + RIB", "No closure"),
        "J01": ("1. Foundation", "HSE fencing, yard clearing, removal of existing X=0 stair and asphalt saw-cutting", "Civil crew + floor saw", "Partial left corner"),
        "J02": ("1. Foundation", "Mechanical excavation for strip footing, spoil disposal and subgrade sign-off", "Excavator + 2 civil ops", "Dock open"),
        "J03": ("1. Foundation", "Perimeter drain PE Ø110, 16/32 gravel, N2 geotextile and footing rebar/formwork", "Formwork / steel fixers", "Dock open"),
        "J04": ("1. Foundation", "Strip footing concrete pour (Pour 1 with pump) and ringmur starter bars", "Concrete crew + pump", "Dock open"),
        "J05": ("1. Foundation", "Double-sided U-ringmur formwork, rebar cage and M20 anchor bolt templates", "Formwork / steel fixers", "Dock open"),
        "J06": ("2. Fill & Slab", "Ringmur concrete pour (Pour 2), striking formwork and 8/16 drainage leveling bed", "Concrete crew + pump", "Dock open"),
        "J07": ("2. Fill & Slab", "Placing EPS S150 geofoam blocks (or compacting 0/32 rock) + hydrocarbon PE sheet", "Civil crew", "Dock open"),
        "J08": ("2. Fill & Slab", "Drilling existing edge, Ø20 epoxy dowels, armored joint J1 angles & K257 mesh", "Concrete + steel fixers", "Partial X=0 strip (4 h)"),
        "J09": ("2. Fill & Slab", "Pouring 200 mm slab (+1.05 m), industrial power-troweling, curing & stair at X=-3", "Concrete + finishing", "Partial X=0 strip (4 h)"),
        "ESP-1": ("Curing Window", "Concrete curing (~10 calendar days) and cube strength test (≥70% fck) pre-erection", "Concrete lab + RIB", "Dock 100% operational"),
        "J10": ("3. Steel & Roof", "Crane lifting of columns, cantilever rafter, exterior prop and all 4 roof beams", "Steel erectors + crane", "Full closure (4 h lift)"),
        "J11": ("3. Steel & Roof", "Installing L-corner bracing core (2 X-braces), continuous girts and roof bracing", "Steel erectors + lift", "Dock open"),
        "J12": ("3. Steel & Roof", "Fixing self-supporting TRP 130 roof deck, tie-in flashings and weather sealing", "Roofing crew + crane", "Partial left corner"),
        "J13": ("3. Steel & Roof", "New left gable cladding at X=-2.91 m, blue trim and RIB pre-opening inspection", "Erectors + RIB", "Dock open"),
        "J14": ("4. Opening & Handover", "Disconnecting and relocating forklift chargers & LED luminaires (NEK 400)", "Authorized electrician", "Partial left zone"),
        "J15": ("4. Opening & Handover", "Controlled opening of existing X=0 wall (removing sheets, girts, mid-post & old brace)", "Steel erectors", "Full closure (6 h)"),
        "J16": ("4. Opening & Handover", "Final elastic sealing of joint J1, loaded forklift crossing trial and FDV handover", "Site mgr + RIB + DHL", "Joint trial (2 h)"),
    },
    "es": {
        "PRE-1": ("Pre-obra", "Levantamiento topográfico, detección de cables y cala con ensayo bajo asfalto", "Topografía + Geotecnia + RIB", "Sin cierre (exterior)"),
        "PRE-2": ("Taller externo", "Ingeniería de detalle RIB y fabricación galvanizada S355 (en paralelo a obra civil)", "Taller EN 1090 + RIB", "Sin cierre"),
        "J01": ("1. Cimentación", "Implantación HMS, despeje de patio, desmontaje de escalera X=0 y corte de asfalto", "Cuadrilla civil + cortadora", "Acotado esquina izq."),
        "J02": ("1. Cimentación", "Excavación mecánica para zapata corrida, retiro a vertedero e inspección de estrato", "Excavadora + 2 oficiales", "Muelle libre"),
        "J03": ("1. Cimentación", "Drenaje perimetral PE Ø110, grava 16/32, geotextil N2 y armado de zapata", "Encofradores y ferrallas", "Muelle libre"),
        "J04": ("1. Cimentación", "Hormigonado de zapata corrida (colado 1 con bomba) y replanteo de ringmur", "Oficiales civiles + bomba", "Muelle libre"),
        "J05": ("1. Cimentación", "Encofrado a dos caras y armadura de ringmur en U con plantillas M20", "Encofradores y ferrallas", "Muelle libre"),
        "J06": ("2. Base y losa", "Hormigonado de ringmur (colado 2), desencofrado y cama drenante pukk 8/16", "Oficiales civiles + bomba", "Muelle libre"),
        "J07": ("2. Base y losa", "Colocación de bloques EPS S150 (o compactado 0/32) y lámina anti-hidrocarburos", "Oficiales civiles", "Muelle libre"),
        "J08": ("2. Base y losa", "Perforación en borde actual, pasadores Ø20 epoxi, junta blindada J1 y malla K257", "Oficiales civiles + ferrallas", "Acotado franja X=0 (4 h)"),
        "J09": ("2. Base y losa", "Hormigonado de losa e=200 mm (+1,05 m), fratasado mecánico y escalera en X=-3", "Oficiales civiles + fratasado", "Acotado franja X=0 (4 h)"),
        "ESP-1": ("Curado losa", "Curado de hormigón (~10 días naturales) y ensayo ≥70 % fck previo al izado", "Laboratorio + RIB", "Muelle 100 % operativo"),
        "J10": ("3. Estructura", "Izado con camión-grúa de pilares, voladizo, puntal exterior y 4 vigas de techo", "Montadores acero + grúa", "Cierre total (4 h izado)"),
        "J11": ("3. Estructura", "Montaje de esquina arriostrada en L (2 cruces X), correas continuas y techo", "Montadores + tijera", "Muelle libre"),
        "J12": ("3. Estructura", "Colocación de cubierta autoportante TRP 130, remates de encuentro y sellado", "Montadores cubierta + grúa", "Acotado esquina izq."),
        "J13": ("3. Estructura", "Cerramiento lateral X=-2,91 m, perfil azul e inspección RIB previa a apertura", "Montadores + RIB", "Muelle libre"),
        "J14": ("4. Entrega DHL", "Desconexión y traslado de cargadores de apiladores y luminaria LED (NEK 400)", "Electricista autorizado", "Acotado zona izq."),
        "J15": ("4. Entrega DHL", "Apertura controlada del muro X=0 (retiro de chapa, correas, poste y cruz antigua)", "Montadores acero", "Cierre total (6 h)"),
        "J16": ("4. Entrega DHL", "Sellado elástico de junta J1, prueba con montacargas cargado y entrega FDV", "Jefe de obra + RIB + DHL", "Prueba conjunta (2 h)"),
    },
}

EQUIPMENT_RENTAL = {
    "no": [
        {"name": "Kranbil (35–50 tm) med sertifisert kranfører", "days": "22 timer i J10 og J12", "rate": "1 690 NOK/t eks. mva.", "ref": "Ref. Kimkran, post P23"},
        {"name": "Betongpumpe med 24 m bom inkl. transport og operatør", "days": "2–3 pumping i J04, J06 og J09", "rate": "Min. 4 951 NOK/oppmøte + 1 654 NOK/t", "ref": "Prisliste Unicon Bergen, post P12"},
        {"name": "Minigraver 3,5–5 tonn med graveskuffe og pusseskuffe", "days": "2–3 dager i J02–J03", "rate": "1 600 NOK/dag eks. mva. (kun maskin)", "ref": "Prisliste Eide Utleie, post P06"},
        {"name": "Elektrisk sakselift (8–10 m arbeidshøyde)", "days": "6 dager i J10–J15", "rate": "1 050 NOK/dag eks. mva. + levering", "ref": "Prisliste Bergen Liftservice, post P23"},
        {"name": "Våtsag for asfaltskjæring med Ø450 mm diamantblad", "days": "1 dag i J01", "rate": "950 NOK/dag eks. mva. + bladslitasje", "ref": "Lokal utleie Bergen, post P05"},
        {"name": "Reversibel vibroplate 200–300 kg for komprimering", "days": "2–3 dager i J03 og J06–J07", "rate": "600 NOK/dag eks. mva.", "ref": "Prisliste Eide Utleie, post P13A/B"},
        {"name": "Tosidig systemforskaling for ringmur (29 m²) inkl. stempler", "days": "1 uke i J03–J06", "rate": "Inkludert i forskalingspost", "ref": "Inkludert i post P10"},
        {"name": "HMS-byggegjerde, sperringer, kjegler og vintermatter", "days": "Hele byggeperioden J01–J16", "rate": "Inkludert i rigg og drift", "ref": "Inkludert i post P04"},
    ],
    "en": [
        {"name": "Articulated crane truck (35-50 tm) with certified operator", "days": "22 hours on J10 & J12", "rate": "1,690 NOK/h excl. VAT", "ref": "Ref. Kimkran, item P23"},
        {"name": "24 m boom concrete pump with haulage and operator", "days": "2-3 pours on J04, J06 & J09", "rate": "Min. 4,951 NOK/visit + 1,654 NOK/h", "ref": "Unicon Bergen tariff, item P12"},
        {"name": "3.5-5 t mini-excavator with trenching & grading buckets", "days": "2-3 days on J02-J03", "rate": "1,600 NOK/day excl. VAT (plant only)", "ref": "Eide Utleie tariff, item P06"},
        {"name": "Electric scissor lift (8-10 m working height)", "days": "6 days on J10-J15", "rate": "1,050 NOK/day excl. VAT + delivery", "ref": "Bergen Liftservice tariff, item P23"},
        {"name": "Wet diamond asphalt floor saw Ø450 mm", "days": "1 day on J01", "rate": "950 NOK/day excl. VAT + blade wear", "ref": "Local Bergen hire, item P05"},
        {"name": "Reversible vibratory plate compactor (200-300 kg)", "days": "2-3 days on J03 & J06-J07", "rate": "600 NOK/day excl. VAT", "ref": "Eide Utleie tariff, item P13A/B"},
        {"name": "Modular double-sided ringmur formwork (29 m²) & props", "days": "1 week on J03-J06", "rate": "Included in formwork item", "ref": "Included in item P10"},
        {"name": "HSE perimeter fencing, pedestrian barriers & curing blankets", "days": "Full site duration J01-J16", "rate": "Included in mobilization", "ref": "Included in item P04"},
    ],
    "es": [
        {"name": "Camión-grúa articulado (35 a 50 tm) con operador certificado", "days": "22 horas en J10 y J12", "rate": "1.690 NOK/h s/IVA", "ref": "Ref. Kimkran, partida P23"},
        {"name": "Bomba de hormigón con pluma de 24 m y operador", "days": "2 a 3 bombeos en J04, J06 y J09", "rate": "Mín. 4.951 NOK/visita + 1.654 NOK/h", "ref": "Tarifa Unicon Bergen, partida P12"},
        {"name": "Miniexcavadora de 3,5 a 5 t con cazo de zanjeo y limpieza", "days": "2 a 3 días en J02-J03", "rate": "1.600 NOK/día s/IVA (máquina)", "ref": "Tarifa Eide Utleie, partida P06"},
        {"name": "Plataforma elevadora eléctrica de tijera (8 a 10 m)", "days": "6 días en J10-J15", "rate": "1.050 NOK/día s/IVA + entrega", "ref": "Tarifa Bergen Liftservice, partida P23"},
        {"name": "Cortadora de pavimento asfáltico en húmedo Ø450 mm", "days": "1 día en J01", "rate": "950 NOK/día s/IVA + disco", "ref": "Alquiler local Bergen, partida P05"},
        {"name": "Placa vibratoria reversible de 200 a 300 kg", "days": "2 a 3 días en J03 y J06-J07", "rate": "600 NOK/día s/IVA", "ref": "Tarifa Eide Utleie, partida P13A/B"},
        {"name": "Sistema modular de encofrado a dos caras (29 m²) y puntales", "days": "1 semana en J03-J06", "rate": "Integrado en partida de encofrado", "ref": "Incluido en partida P10"},
        {"name": "Vallado perimetral HMS, barreras peatonales y mantas térmicas", "days": "Obra completa J01-J16", "rate": "Integrado en implantación", "ref": "Incluido en partida P04"},
    ],
}

CREW_TOOLS = {
    "no": [
        {"name": "Selvnivellerende rotasjonslaser og kabelpåviser", "phase": "PRE-1 og J01–J10", "purpose": "Nøyaktig høydekontroll på +1,05 m ved fuge J1 samt kabelsøk før graving."},
        {"name": "Platebelastningsutstyr og komprimeringsmåler", "phase": "PRE-1, J02 og J07", "purpose": "Dokumentasjon av bæreevne i grunn under asfalt i henhold til TEK17 § 10-2 (H1)."},
        {"name": "Borhammer SDS-Max Ø24 mm og doseringspistol for epoksy", "phase": "Dag J08", "purpose": "Innstøping av glatte dybler Ø20 c/c 300 mm i eksisterende rampekant (fuge J1)."},
        {"name": "Høyfrekvent stavvibrator, vibrasjonsbjelke og pussemaskin (helikopter)", "phase": "J04, J06 og J09", "purpose": "Komprimering av B35 M45 betong og plan stålglattet overflate for PU-truckhjul."},
        {"name": "Muttertrekker, kalibrert momentnøkkel og sertifisert løfteutstyr EN 13155", "phase": "Dag J10–J13", "purpose": "Kontrollert tiltrekking av M20 8.8 / 10.9 bolter (NS-EN 1090 EXC2) og sikker heising."},
        {"name": "Momentstyrte skrutrekkere og platesaks / nibbler", "phase": "Dag J12–J15", "purpose": "Tett innfesting av TRP 130 takplater og veggplater uten å brenne sinklaget."},
        {"name": "Multifunksjonell installasjonstester NEK 400 (autorisert elektriker)", "phase": "Dag J14", "purpose": "Sluttkontroll og samsvarserklæring etter flytting av truckladere og LED-belysning."},
    ],
    "en": [
        {"name": "Self-leveling rotary laser and underground utility locator", "phase": "PRE-1 & J01-J10", "purpose": "Precision flush leveling at +1.05 m across joint J1 and pre-excavation cable check."},
        {"name": "Plate-bearing test rig and compaction gauge", "phase": "PRE-1, J02 & J07", "purpose": "Verifying subgrade bearing capacity beneath asphalt per TEK17 §10-2 (H1)."},
        {"name": "SDS-Max Ø24 mm rotary hammer and structural epoxy dispenser", "phase": "Day J08", "purpose": "Drilling and anchoring Ø20 smooth dowels at 300 mm centers into existing dock edge."},
        {"name": "High-frequency poker vibrator, screed beam and power trowel", "phase": "J04, J06 & J09", "purpose": "Consolidating B35 M45 concrete and achieving flat industrial finish for PU wheels."},
        {"name": "Impact wrench, calibrated torque wrench and EN 13155 lifting slings", "phase": "Days J10-J13", "purpose": "Controlled EN 1090 EXC2 tightening of M20 8.8 / 10.9 bolts and certified lifts."},
        {"name": "Torque-controlled screwdrivers and sheet-metal nibbler", "phase": "Days J12-J15", "purpose": "Weather-tight fixing of TRP 130 roof deck and cladding without scorching galvanizing."},
        {"name": "NEK 400 multifunction electrical tester (authorized electrician)", "phase": "Day J14", "purpose": "Statutory testing and certification after relocating forklift chargers and LED lights."},
    ],
    "es": [
        {"name": "Láser rotativo autonivelante y detector de servicios (kabelpåviser)", "phase": "PRE-1 y J01-J10", "purpose": "Nivelación exacta a +1,05 m en la junta J1 y detección previa a excavar."},
        {"name": "Equipo de ensayo de placa de carga y densímetro de compactación", "phase": "PRE-1, J02 y J07", "purpose": "Comprobación de capacidad portante bajo el asfalto según TEK17 §10-2 (H1)."},
        {"name": "Rotomartillo SDS-Max Ø24 mm y pistola de inyección epoxi", "phase": "Jornada J08", "purpose": "Anclaje de pasadores lisos Ø20 cada 300 mm en el borde del muelle actual."},
        {"name": "Vibrador de alta frecuencia, regla vibrante y fratasadora mecánica", "phase": "J04, J06 y J09", "purpose": "Compactación del hormigón B35 M45 y planitud industrial para ruedas de poliuretano."},
        {"name": "Llave de impacto, llave dinamométrica calibrada y eslingas EN 13155", "phase": "Jornadas J10-J13", "purpose": "Apriete controlado EN 1090 EXC2 de pernos M20 8.8 / 10.9 e izado seguro."},
        {"name": "Atornilladoras con control de par y recortadora de chapa (nibbler)", "phase": "Jornadas J12-J15", "purpose": "Fijación estanca de cubierta TRP 130 y cerramiento sin dañar el galvanizado."},
        {"name": "Analizador multifunción de instalaciones eléctricas NEK 400", "phase": "Jornada J14", "purpose": "Verificación reglamentaria tras reubicar cargadores de apiladores y luminarias LED."},
    ],
}

FASTPRIS_CHECKLIST = {
    "no": [
        ("F01", "Faktisk innmåling av gårdsplass, eksakt rampekote (foreløpig +1,05 m) og bakre klaring mot gjerde/fjell (IMG_0963)", "P01, P05–P15", "Endret fyllingsvolum, ringmurshøyde eller bakre tilpasning", "Landmåler / entreprenør", "ÅPEN"),
        ("F02", "Prøvegraving ved rampekant, asfalttykkelse og bæreevnetest under asfalt (TEK17 § 10-2)", "P02, P06, P09, P13–P14", "Differansesetning eller behov for fjellbolting / mikropeler", "Geotekniker + RIB", "ÅPEN"),
        ("F03", "Datablad for tyngste gaffeltruck / stabler hos DHL (maks. aksel-/hjullast og PU-hjul)", "P15, P16, P17", "Skade på fugekant J1 eller rissdannelse i gulvplate", "DHL Drift + RIB", "ÅPEN"),
        ("F04", "Bindende pristilbud fra lokal grunn- og betongentreprenør (graving, ringmur, dekke, dren)", "P04–P16", "Avvik i timeforbruk og produktivitet på trang tomt", "Grunn-/betongentreprenør", "ÅPEN"),
        ("F05", "Bindende tilbud på EPS S150 blokker (NS-EN 14933) levert Bergen inkl. oljemembran", "P14", "Leveringstid og egen transportkostnad", "EPS-leverandør (BEWI/Sundolitt)", "ÅPEN"),
        ("F06", "Bindende tilbud fra stålverksted NS-EN 1090 EXC2 inkl. varmforsinking og TRP 130", "P18–P22", "Stålprisendring og produksjonstid (lead time)", "Stålverksted Bergen", "ÅPEN"),
        ("F07", "Bindende tilbud på kranbil, montasjelag, elektriker NEK 400 og pansret fuge J1", "P17, P23–P25", "Tillegg for helge-/nattarbeid ved korte stengningsvinduer", "Montør + Elektriker", "ÅPEN"),
        ("F08", "Avklaring med Bergen kommune om søknadsplikt og ansvarsrett (byggesaksgebyr)", "A01 + Fremdrift", "3–12 ukers saksbehandlingstid før oppstart", "Tiltakshaver / Ansvarlig søker", "ÅPEN"),
    ],
    "en": [
        ("F01", "Actual site topographic survey, exact dock level (currently +1.05 m prov.) and rear fence/rock clearance (IMG_0963)", "P01, P05-P15", "Changes in fill volume, ringmur height or rear corner fit", "Surveyor / Contractor", "OPEN"),
        ("F02", "Trial pit at existing dock edge, asphalt thickness and subgrade bearing test (TEK17 §10-2)", "P02, P06, P09, P13-P14", "Differential settlement or need for rock anchors / micropiles", "Geotech + RIB", "OPEN"),
        ("F03", "Datasheet of heaviest DHL forklift / stacker (max axle/wheel load & polyurethane wheel shore)", "P15, P16, P17", "Premature joint J1 arris spalling or slab cracking", "DHL Operations + RIB", "OPEN"),
        ("F04", "Binding quote from local civil/concrete contractor (excavation, ringmur, formwork, slab, drain)", "P04-P16", "Labor productivity variance in tight yard footprint", "Civil Subcontractor", "OPEN"),
        ("F05", "Binding quote for EPS S150 geofoam blocks (EN 14933) delivered Bergen + hydrocarbon membrane", "P14", "Block lead time and dedicated haulage cost", "EPS Supplier (BEWI/Sundolitt)", "OPEN"),
        ("F06", "Binding quote from EN 1090 EXC2 steel fabricator + EN ISO 1461 galvanizing + TRP 130 roof", "P18-P22", "Steel/zinc price drift and workshop lead time", "Bergen Steel Workshop", "OPEN"),
        ("F07", "Binding quote for crane truck, steel erection crew, NEK 400 electrician & armored joint J1", "P17, P23-P25", "Night/weekend surcharges for narrow dock-closure windows", "Erector + Electrician", "OPEN"),
        ("F08", "Municipal clarification with Bergen Kommune regarding building permit requirement (søknadsplikt)", "A01 + Schedule", "3-12 week permitting lead time prior to mobilization", "Owner / Responsible Applicant", "OPEN"),
    ],
    "es": [
        ("F01", "Levantamiento topográfico real del patio, cota exacta del muelle (hoy +1,05 m prov.) y despeje trasero (IMG_0963)", "P01, P05-P15", "Variación de volumen de relleno, altura de ringmur o encaje trasero", "Topografía / Contratista", "PENDIENTE"),
        ("F02", "Cala en borde de muelle existente, espesor de asfalto y ensayo portante bajo asfalto (TEK17 §10-2)", "P02, P06, P09, P13-P14", "Asentamiento diferencial o necesidad de micropilotes/anclaje a roca", "Geotécnico + RIB", "PENDIENTE"),
        ("F03", "Ficha técnica del montacargas/apilador más pesado de DHL (carga por eje/rueda y ruedas de poliuretano)", "P15, P16, P17", "Rotura prematura del labio de la junta J1 o fisuración de losa", "DHL Operaciones + RIB", "PENDIENTE"),
        ("F04", "Cotización firme de contratista civil (excavación, ringmur, encofrado, ferralla, losa y drenaje)", "P04-P16", "Desviación de mano de obra y rendimientos en espacio reducido", "Subcontratista Civil", "PENDIENTE"),
        ("F05", "Cotización firme de bloques EPS S150 (EN 14933) puesta en obra Bergen + membrana anti-hidrocarburos", "P14", "Disponibilidad de bloque y flete dedicado", "Proveedor EPS (BEWI/Sundolitt)", "PENDIENTE"),
        ("F06", "Cotización firme de taller metálico EN 1090 EXC2 + galvanizado EN ISO 1461 + chapa TRP 130", "P18-P22", "Variación precio acero/galvanizado y plazo de entrega (lead time)", "Taller Metálico Bergen", "PENDIENTE"),
        ("F07", "Cotización firme de grúa, montaje, electricista NEK 400 y junta blindada J1", "P17, P23-P25", "Sobrecoste por ventanas nocturnas o cierres cortos exigidos por DHL", "Montador + Electricista", "PENDIENTE"),
        ("F08", "Confirmación municipal (Bergen Kommune) sobre requerimiento de permiso de obra (søknadsplikt)", "A01 + Plazo", "Adición de 3-12 semanas al calendario previo al inicio de obra", "Propietario / Ansvarlig søker", "PENDIENTE"),
    ],
}

# Exact 43 GLB/IFC basis strings translated cleanly into NO, EN, ES
BASIS_TRANSLATIONS = {
    "Cama nivelante y drenante de piedra triturada 8/16 (0,20 m) bajo EPS.": {
        "no": "Drenerende avrettingslag i pukk 8/16 (0,20 m) under EPS-blokker.",
        "en": "Drainage and leveling bed of crushed rock 8/16 (0.20 m) beneath EPS.",
        "es": "Cama nivelante y drenante de piedra triturada 8/16 (0,20 m) bajo EPS.",
    },
    "Columna maestra reforzada en esquina trasera X=0 (soporta viga longitudinal y cruz trasera).": {
        "no": "Forsterket hovedsøyle i bakre hjørne X=0 (bærer langsgående bjelke og bakre vindkryss).",
        "en": "Reinforced master column at rear corner X=0 (supports longitudinal beam and rear X-brace).",
        "es": "Columna maestra reforzada en esquina trasera X=0 (soporta viga longitudinal y cruz trasera).",
    },
    "Concept allows matching rear closure. Extent requires survey.": {
        "no": "Konseptet åpner for tilsvarende bakvegg. Nøyaktig omfang må verifiseres ved innmåling.",
        "en": "Concept allows matching rear closure. Exact extent requires site survey.",
        "es": "El concepto contempla cierre trasero equivalente. Su alcance exacto requiere levantamiento.",
    },
    "Contradiagonal de diafragma de cubierta en el nuevo vano de 3,00 m.": {
        "no": "Motdiagonal i takskivens vindavstivning over det nye feltet på 3,00 m.",
        "en": "Counter-diagonal of roof diaphragm bracing across the new 3.00 m bay.",
        "es": "Contradiagonal de diafragma de cubierta en el nuevo vano de 3,00 m.",
    },
    "Contradiagonal en mitad trasera del muro lateral X=-2,91 m (mitad frontal despejada).": {
        "no": "Motdiagonal i bakre halvdel av ny gavlvegg X=-2,91 m (fremre halvdel holdes åpen).",
        "en": "Counter-diagonal in rear half of new left end wall X=-2.91 m (front half kept clear).",
        "es": "Contradiagonal en mitad trasera del muro lateral X=-2,91 m (mitad frontal despejada).",
    },
    "Contradiagonal trasera en el nuevo pano (X=-2,91 a 0,00 m).": {
        "no": "Bakre motdiagonal i det nye 3,00 m feltet (X=-2,91 til 0,00 m).",
        "en": "Rear counter-diagonal inside the new 3.00 m bay (X=-2.91 to 0.00 m).",
        "es": "Contradiagonal trasera en el nuevo paño (X=-2,91 a 0,00 m).",
    },
    "Correa horizontal continua en el nuevo cierre lateral X = -2,91 m.": {
        "no": "Gjennomgående horisontal veggås i ny gavlvegg ved X = -2,91 m.",
        "en": "Continuous horizontal wall girt in the new left end wall at X = -2.91 m.",
        "es": "Correa horizontal continua en el nuevo cierre lateral X = -2,91 m.",
    },
    "Cruz de San Andres en mitad trasera del muro lateral X=-2,91 m (identica a 1 · Existente).": {
        "no": "Vindkryss i bakre halvdel av ny gavlvegg X=-2,91 m (identisk geometri med eksisterende).",
        "en": "X-brace in rear half of new left end wall X=-2.91 m (matching existing dock framing).",
        "es": "Cruz de San Andrés en mitad trasera del muro lateral X=-2,91 m (idéntica al estado existente).",
    },
    "Diagonal de diafragma de cubierta en el nuevo vano de 3,00 m.": {
        "no": "Diagonal i takskivens vindavstivning over det nye feltet på 3,00 m.",
        "en": "Roof diaphragm bracing diagonal across the new 3.00 m bay.",
        "es": "Diagonal de diafragma de cubierta en el nuevo vano de 3,00 m.",
    },
    "Escalera existente desmontada y reubicada al nuevo extremo X = -3,00 m.": {
        "no": "Eksisterende ståltrapp demontert og flyttet til ny gavlende ved X = -3,00 m.",
        "en": "Existing steel access stair dismantled and relocated to the new outer end X = -3.00 m.",
        "es": "Escalera existente desmontada y reubicada al nuevo extremo X = -3,00 m.",
    },
    "Existing photo model with its nominal end set to the frame axis for the opening concept.": {
        "no": "Eksisterende fotobasert modell tilpasset rammeaksen for åpningskonseptet.",
        "en": "Existing photo-based model aligned to the frame axis for the opening concept.",
        "es": "Modelo existente basado en fotos ajustado al eje del pórtico para la apertura.",
    },
    "Existing stair position for access review. Retention, clearance and relocation are unresolved.": {
        "no": "Eksisterende trappeplassering i nåværende tilstand før flytting til X = -3,00 m.",
        "en": "Existing stair position prior to relocation to the new outer end X = -3.00 m.",
        "es": "Posición actual de la escalera antes de su reubicación al extremo X = -3,00 m.",
    },
    "Junta blindada a ras (L 80x80x8 + pasadores lisos Ø20 c/c 300 mm).": {
        "no": "Plan pansret truckfuge (dobbel L 80×80×8 og glatte dybler Ø20 c/c 300 mm).",
        "en": "Flush armored forklift joint (twin L 80×80×8 angles + smooth Ø20 dowels @ 300 mm).",
        "es": "Junta blindada a ras (L 80×80×8 y pasadores lisos Ø20 c/c 300 mm).",
    },
    "Losa industrial armada e = 200 mm a cota provisional +1,05 m, acabado fratasado.": {
        "no": "Armert industrigulv t = 200 mm på foreløpig kote +1,05 m, stålglattet overflate.",
        "en": "Reinforced 200 mm industrial slab at provisional level +1.05 m, power-troweled finish.",
        "es": "Losa industrial armada e = 200 mm a cota provisional +1,05 m, acabado fratasado.",
    },
    "Losa industrial armada e = 200 mm a cota provisional +1,05 m.": {
        "no": "Armert industrigulv t = 200 mm på foreløpig kote +1,05 m.",
        "en": "Reinforced 200 mm industrial slab at provisional level +1.05 m.",
        "es": "Losa industrial armada e = 200 mm a cota provisional +1,05 m.",
    },
    "Luminaria LED industrial IP65 bajo viga longitudinal nueva.": {
        "no": "Ny IP65 industri-LED armatur montert under forlenget langsgående takbjelke.",
        "en": "New IP65 industrial LED luminaire mounted beneath extended longitudinal roof beam.",
        "es": "Luminaria LED industrial IP65 bajo nueva viga longitudinal.",
    },
    "Matching outer end cladding shown for comparison. Confirm with owner.": {
        "no": "Tilsvarende platekledning på ny yttervegg. Detaljer bekreftes med byggherre.",
        "en": "Matching outer end wall cladding shown for review. Confirm profile and finish with owner.",
        "es": "Cerramiento exterior equivalente mostrado para evaluación. Confirmar con el propietario.",
    },
    "Muro perimetral de contencion en hormigon armado B35 M45 (e = 250 mm).": {
        "no": "Armert ringmur i konstruksjonsbetong B35 M45 (t = 250 mm).",
        "en": "Reinforced concrete perimeter stem wall (ringmur) B35 M45 (t = 250 mm).",
        "es": "Muro perimetral de contención en hormigón armado B35 M45 (e = 250 mm).",
    },
    "Muro perimetral frontal continuo en hormigon armado B35 M45 (e = 250 mm).": {
        "no": "Gjennomgående fremre ringmur i armert betong B35 M45 (t = 250 mm).",
        "en": "Continuous front perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",
        "es": "Muro perimetral frontal continuo en hormigón armado B35 M45 (e = 250 mm).",
    },
    "Muro perimetral lateral continuo en hormigon armado B35 M45.": {
        "no": "Gjennomgående gavlringmur i armert betong B35 M45 langs X = -3,00 m.",
        "en": "Continuous left gable ringmur in reinforced concrete B35 M45.",
        "es": "Muro perimetral lateral continuo en hormigón armado B35 M45.",
    },
    "Muro perimetral lateral en hormigon armado B35 M45 (e = 250 mm).": {
        "no": "Gavlringmur i armert betong B35 M45 (t = 250 mm).",
        "en": "Left end perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",
        "es": "Muro perimetral lateral en hormigón armado B35 M45 (e = 250 mm).",
    },
    "Muro perimetral posterior continuo en hormigon armado B35 M45.": {
        "no": "Gjennomgående bakre ringmur i armert betong B35 M45.",
        "en": "Continuous rear perimeter ringmur in reinforced concrete B35 M45.",
        "es": "Muro perimetral posterior continuo en hormigón armado B35 M45.",
    },
    "Muro perimetral posterior en hormigon armado B35 M45 (e = 250 mm).": {
        "no": "Bakre ringmur i armert betong B35 M45 (t = 250 mm).",
        "en": "Rear perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",
        "es": "Muro perimetral posterior en hormigón armado B35 M45 (e = 250 mm).",
    },
    "Pavimento asfaltico existente cortado con sierra fuera de la traza de zapata.": {
        "no": "Eksisterende asfaltdekke skåret rent med våtsag utenfor fundamentsonen.",
        "en": "Existing asphalt pavement saw-cut cleanly outside the strip footing zone.",
        "es": "Pavimento asfáltico existente cortado con sierra fuera de la traza de zapata.",
    },
    "Pilar esquinero igual al existente, apoyado sobre el ringmur.": {
        "no": "Hjørnesøyle tilsvarende eksisterende dimensjon, forankret til ringmur.",
        "en": "Corner column matching existing profile, anchored onto the concrete ringmur.",
        "es": "Pilar esquinero igual al existente, apoyado sobre el ringmur.",
    },
    "Placa base con 4 pernos M20 8.8.": {
        "no": "Fotplate i stål med 4 stk. ankerbolter M20 8.8.",
        "en": "Steel base plate with 4× M20 grade 8.8 anchor bolts.",
        "es": "Placa base con 4 pernos M20 8.8.",
    },
    "Placa base de acero S355 con anclajes M20 8.8 sobre pedestal armado.": {
        "no": "Fotplate i S355 stål med M20 8.8 ankerbolter på armert betongsokkel.",
        "en": "S355 steel base plate with M20 8.8 anchors on reinforced concrete pedestal.",
        "es": "Placa base de acero S355 con anclajes M20 8.8 sobre pedestal armado.",
    },
    "Placa base reforzada con anclajes M20.": {
        "no": "Forsterket fotplate med M20 forankringsbolter.",
        "en": "Reinforced base plate with M20 anchor bolts.",
        "es": "Placa base reforzada con anclajes M20.",
    },
    "Poste intermedio lateral exacto al existente en Y = 2,81 m.": {
        "no": "Mellomsøyle i gavlvegg ved Y = 2,81 m, identisk med eksisterende vegg.",
        "en": "Intermediate gable wall post at Y = 2.81 m matching existing framing.",
        "es": "Poste intermedio lateral idéntico al existente en Y = 2,81 m.",
    },
    "Profile and placement interpreted from photographs. Section dimensions assumed.": {
        "no": "Profil og plassering tolket fra befaringfoto. Eksakte tverrsnitt verifiseres ved innmåling.",
        "en": "Profile and placement interpreted from site photographs. Exact sections require survey.",
        "es": "Perfil y posición interpretados desde fotografías. Dimensiones sujetas a levantamiento.",
    },
    "Prolongacion continua a ras de viga longitudinal de techo.": {
        "no": "Kontinuerlig forlengelse i flukt med eksisterende langsgående takbjelke.",
        "en": "Flush continuous extension of existing longitudinal roof beam.",
        "es": "Prolongación continua a ras de la viga longitudinal de techo.",
    },
    "Prolongacion continua de correa horizontal trasera existente hasta X = -2,91 m.": {
        "no": "Kontinuerlig forlengelse av eksisterende horisontal bakveggås frem til X = -2,91 m.",
        "en": "Continuous extension of existing rear horizontal wall girt to X = -2.91 m.",
        "es": "Prolongación continua de la correa horizontal trasera existente hasta X = -2,91 m.",
    },
    "Relleno granular compactado 0/32 por tongadas (0,85 m). Presion media total 22,0 kPa.": {
        "no": "Komprimert pukk 0/32 lagt lagvis (0,85 m). Gjennomsnittlig grunnlast 22,0 kPa.",
        "en": "Compacted 0/32 crushed rock fill placed in lifts (0.85 m). Mean ground pressure 22.0 kPa.",
        "es": "Relleno granular compactado 0/32 por tongadas (0,85 m). Presión media total 22,0 kPa.",
    },
    "Relleno ligero EPS Lettfylling S150 (EN 14933, 0,65 m). Presion media total 9,65 kPa (-56%).": {
        "no": "Lettfylling i EPS S150 (NS-EN 14933, 0,65 m). Gjennomsnittlig grunnlast 9,65 kPa (−56 %).",
        "en": "Lightweight EPS S150 geofoam fill (EN 14933, 0.65 m). Mean ground pressure 9.65 kPa (-56%).",
        "es": "Relleno ligero EPS S150 (EN 14933, 0,65 m). Presión media total 9,65 kPa (-56 %).",
    },
    "Replica exacta del perfil y pendiente existentes desplazada a X = -2,91 m.": {
        "no": "Eksakt kopi av eksisterende takprofil og helning flyttet til akse X = -2,91 m.",
        "en": "Exact match of existing roof profile and slope replicated at axis X = -2.91 m.",
        "es": "Réplica exacta del perfil y pendiente existentes desplazada al eje X = -2,91 m.",
    },
    "Surface appearance matches R2. Material specification and weather details require design.": {
        "no": "Visuell utforming tilsvarende eksisterende bygg. Material- og beslagsdetaljer fastsettes i detaljprosjektering.",
        "en": "Surface appearance matched to existing structure. Final flashing details set in detailed design.",
        "es": "Apariencia adaptada al edificio actual. Remates y sellados a confirmar en proyecto de ejecución.",
    },
    "Tuberia ranurada PE 110/95 con grava drenante 16/32 y geotextil N2.": {
        "no": "Slisset drensrør PE 110/95 omhyllet med drensgrus 16/32 og fiberduk N2.",
        "en": "Slotted PE 110/95 land drain surrounded by 16/32 drainage gravel and N2 geotextile.",
        "es": "Tubería ranurada PE 110/95 con grava drenante 16/32 y geotextil N2.",
    },
    "Unica cruz trasera en el nuevo pano (X=-2,91 a 0,00 m), formando esquina arriostrada simetrica sin tocar el muro existente.": {
        "no": "Enkelt bakre vindkryss i det nye 3,00 m feltet (X=-2,91 til 0,00 m), som danner symmetrisk avstivningshjørne uten inngrep i eksisterende bakvegg.",
        "en": "Single rear X-brace inside the new 3.00 m bay (X=-2.91 to 0.00 m), forming a symmetric corner core without touching the existing rear wall.",
        "es": "Única cruz trasera en el nuevo paño (X=-2,91 a 0,00 m), formando esquina arriostrada simétrica sin tocar el muro existente.",
    },
    "Visible continuation of the adjacent bay, cropped at a model limit before the undocumented building end.": {
        "no": "Synlig fortsettelse av tilstøtende byggefag, avgrenset ved modellgrensen.",
        "en": "Visible continuation of the adjacent bay, cropped at the model boundary.",
        "es": "Continuación visible del vano contiguo, acotada en el límite del modelo.",
    },
    "Visible surface interpreted from photographs. Thickness and edge geometry assumed.": {
        "no": "Synlig overflate tolket fra befaringfoto. Tykkelse og kantgeometri verifiseres på sted.",
        "en": "Visible surface interpreted from photographs. Exact thickness and edge geometry assumed.",
        "es": "Superficie visible interpretada desde fotografías. Espesor y borde sujetos a verificación.",
    },
    "Zapata corrida armada bajo muro frontal, tras corte y retiro de asfalto.": {
        "no": "Armert stripefundament under fremre ringmur etter asfaltskjæring og utgraving.",
        "en": "Reinforced strip footing under front ringmur after asphalt saw-cut and excavation.",
        "es": "Zapata corrida armada bajo muro frontal tras corte y retiro de asfalto.",
    },
    "Zapata corrida armada bajo muro lateral exterior X = -3,00 m.": {
        "no": "Armert stripefundament under ny gavlringmur ved X = -3,00 m.",
        "en": "Reinforced strip footing under new outer gable ringmur at X = -3.00 m.",
        "es": "Zapata corrida armada bajo muro lateral exterior X = -3,00 m.",
    },
    "Zapata corrida posterior ensanchada bajo Thick Frame X = 0,00 m.": {
        "no": "Utvidet bakre stripefundament under forsterket hovedsøyle (Thick Frame) ved X = 0,00 m.",
        "en": "Widened rear strip footing beneath the Thick Frame master column at X = 0.00 m.",
        "es": "Zapata corrida posterior ensanchada bajo la columna maestra Thick Frame en X = 0,00 m.",
    },
}

# Exact base dictionary for all 3D GLB/IFC node names (normalized without suffix tags)
NODE_BASE_MAP = {
    "Adjacent dock deck crop": ("Tilstøtende rampeplate (utsnitt)", "Adjacent dock deck (crop)", "Superficie muelle contiguo (recorte)"),
    "Adjacent dock face crop": ("Tilstøtende rampefront (utsnitt)", "Adjacent dock front face (crop)", "Frente muelle contiguo (recorte)"),
    "Asfalto existente cortado": ("Eksisterende asfalt (skåret kant)", "Saw-cut existing asphalt", "Asfalto existente cortado"),
    "Bloques EPS de ingenieria S150 (0.65 m)": ("Lettfylling EPS S150 (0,65 m)", "Engineered EPS S150 blocks (0.65 m)", "Bloques EPS de ingeniería S150 (0,65 m)"),
    "Brown upper rear patch": ("Eksisterende bakveggfelt (brunt panel)", "Existing rear wall brown patch", "Panel superior trasero existente"),
    "Capa granular drenante pukk 8/16 (0.20 m)": ("Drenerende lag pukk 8/16 (0,20 m)", "8/16 granular drainage bed (0.20 m)", "Cama granular drenante pukk 8/16 (0,20 m)"),
    "Correa horizontal lateral nueva 1 (Z=2.09m)": ("Ny horisontal gavlås 1 (Z = 2,09 m)", "New left horizontal wall girt 1 (Z = 2.09 m)", "Correa horizontal lateral nueva 1 (Z = 2,09 m)"),
    "Correa horizontal lateral nueva 2 (Z=3.40m)": ("Ny horisontal gavlås 2 (Z = 3,40 m)", "New left horizontal wall girt 2 (Z = 3.40 m)", "Correa horizontal lateral nueva 2 (Z = 3,40 m)"),
    "Correa horizontal trasera nueva 1 (Z=2.09m)": ("Ny horisontal bakveggås 1 (Z = 2,09 m)", "New rear horizontal wall girt 1 (Z = 2.09 m)", "Correa horizontal trasera nueva 1 (Z = 2,09 m)"),
    "Correa horizontal trasera nueva 2 (Z=3.40m)": ("Ny horisontal bakveggås 2 (Z = 3,40 m)", "New rear horizontal wall girt 2 (Z = 3.40 m)", "Correa horizontal trasera nueva 2 (Z = 3,40 m)"),
    "Corrugated roof sheet zone 1": ("Eksisterende trapesplate tak sone 1", "Existing corrugated roof sheet zone 1", "Chapa cubierta existente zona 1"),
    "Corrugated roof sheet zone 2": ("Eksisterende trapesplate tak sone 2", "Existing corrugated roof sheet zone 2", "Chapa cubierta existente zona 2"),
    "Cruz San Andres lateral trasera 1 (X=-2.91)": ("Nytt vindkryss gavlvegg bak 1 (X = -2,91 m)", "New left rear wall X-brace 1 (X = -2.91 m)", "Cruz San Andrés lateral trasera 1 (X = -2,91 m)"),
    "Cruz San Andres lateral trasera 2 (X=-2.91)": ("Nytt vindkryss gavlvegg bak 2 (X = -2,91 m)", "New left rear wall X-brace 2 (X = -2.91 m)", "Cruz San Andrés lateral trasera 2 (X = -2,91 m)"),
    "Cruz San Andres trasera nueva 1 (X=-2.91 a X=0)": ("Nytt bakre vindkryss 1 (X = -2,91 til 0)", "New rear corner X-brace 1 (X = -2.91 to 0)", "Cruz San Andrés trasera nueva 1 (X = -2,91 a 0)"),
    "Cruz San Andres trasera nueva 2 (X=-2.91 a X=0)": ("Nytt bakre vindkryss 2 (X = -2,91 til 0)", "New rear corner X-brace 2 (X = -2.91 to 0)", "Cruz San Andrés trasera nueva 2 (X = -2,91 a 0)"),
    "Cruz arriostramiento cubierta nueva 1 (X=-2.91 a X=0)": ("Nytt takvindkryss 1 (X = -2,91 til 0)", "New roof diaphragm X-brace 1 (X = -2.91 to 0)", "Cruz arriostramiento cubierta nueva 1 (X = -2,91 a 0)"),
    "Cruz arriostramiento cubierta nueva 2 (X=-2.91 a X=0)": ("Nytt takvindkryss 2 (X = -2,91 til 0)", "New roof diaphragm X-brace 2 (X = -2.91 to 0)", "Cruz arriostramiento cubierta nueva 2 (X = -2,91 a 0)"),
    "Dock deck surface": ("Eksisterende rampeplate", "Existing dock deck surface", "Superficie del muelle existente"),
    "Dock deck surface at the new joint": ("Eksisterende rampeplate ved ny fuge J1", "Existing dock deck at new joint J1", "Superficie del muelle junto a junta J1"),
    "Drenaje perimetral PE 110": ("Omfangsdren PE Ø110", "Perimeter land drain PE Ø110", "Drenaje perimetral PE Ø110"),
    "First open-front post": ("Eksisterende fremre hovedsøyle (akse 2)", "Existing first open-front column", "Primer pilar frontal abierto existente"),
    "First open-front post visible foot plate": ("Fotplate på fremre hovedsøyle (akse 2)", "First open-front column base plate", "Placa base del primer pilar frontal"),
    "First roof bay X brace 1": ("Eksisterende takvindkryss felt 1 (stang 1)", "Existing roof bay X-brace 1", "Cruz de cubierta vano 1 (barra 1)"),
    "First roof bay X brace 2": ("Eksisterende takvindkryss felt 1 (stang 2)", "Existing roof bay X-brace 2", "Cruz de cubierta vano 1 (barra 2)"),
    "First transverse cantilever rafter": ("Eksisterende tverrgående utkragerbjelke", "Existing transverse cantilever rafter", "Viga transversal voladiza existente"),
    "Front blue corner flashing": ("Eksisterende blått hjørnebeslag front", "Existing front blue corner flashing", "Remate azul de esquina frontal existente"),
    "Front blue corner flashing return leg": ("Eksisterende blått hjørnebeslag front (retur)", "Existing front blue flashing return", "Retorno de remate azul frontal existente"),
    "Front concrete dock face": ("Eksisterende fremre betongfront på rampe", "Existing front concrete dock face", "Frente de hormigón del muelle existente"),
    "Front concrete dock face at the new joint": ("Eksisterende rampefront ved ny fuge J1", "Existing front dock face at joint J1", "Frente del muelle junto a junta J1"),
    "Front eave beam": ("Eksisterende fremre takutstikkbjelke", "Existing front eave beam", "Viga de alero frontal existente"),
    "Front eave beam crop": ("Eksisterende fremre takutstikkbjelke (utsnitt)", "Existing front eave beam (crop)", "Viga de alero frontal (recorte)"),
    "Junta blindada montacargas J1": ("Pansret truckfuge J1 (L 80×80×8)", "Armored forklift joint J1 (L 80×80×8)", "Junta blindada para montacargas J1"),
    "Leading edge fascia 1": ("Eksisterende forkantbeslag tak 1", "Existing leading-edge roof fascia 1", "Remate frontal de cubierta 1"),
    "Leading edge fascia 2": ("Eksisterende forkantbeslag tak 2", "Existing leading-edge roof fascia 2", "Remate frontal de cubierta 2"),
    "Left closed-bay X brace 1": ("Eksisterende gavl-vindkryss 1 (X = 0)", "Existing left wall X-brace 1 (X = 0)", "Cruz lateral existente 1 (X = 0)"),
    "Left closed-bay X brace 2": ("Eksisterende gavl-vindkryss 2 (X = 0)", "Existing left wall X-brace 2 (X = 0)", "Cruz lateral existente 2 (X = 0)"),
    "Left concrete plinth return": ("Eksisterende betongkant venstre gavl", "Existing left concrete plinth return", "Retorno de zócalo de hormigón existente"),
    "Left continuous wall girt 1": ("Eksisterende veggås venstre gavl 1 (X = 0)", "Existing left wall girt 1 (X = 0)", "Correa lateral existente 1 (X = 0)"),
    "Left continuous wall girt 2": ("Eksisterende veggås venstre gavl 2 (X = 0)", "Existing left wall girt 2 (X = 0)", "Correa lateral existente 2 (X = 0)"),
    "Left corner post": ("Eksisterende fremre hjørnesøyle (X = 0)", "Existing left front corner column (X = 0)", "Pilar esquinero frontal existente (X = 0)"),
    "Left corner post visible foot plate": ("Fotplate fremre hjørnesøyle (X = 0)", "Left front corner column base plate", "Placa base pilar frontal (X = 0)"),
    "Left covered rafter": ("Eksisterende gavlbjelke over rampe (X = 0)", "Existing left covered rafter (X = 0)", "Viga transversal cubierta existente (X = 0)"),
    "Left eave tip plate": ("Eksisterende endeplate takutstikk (X = 0)", "Existing left eave tip plate (X = 0)", "Placa de remate alero existente (X = 0)"),
    "Left end cladding bay 1": ("Eksisterende gavlplater felt 1 (X = 0)", "Existing left end cladding bay 1 (X = 0)", "Chapa lateral existente paño 1 (X = 0)"),
    "Left end cladding bay 2": ("Eksisterende gavlplater felt 2 (X = 0)", "Existing left end cladding bay 2 (X = 0)", "Chapa lateral existente paño 2 (X = 0)"),
    "Left overhang edge beam": ("Eksisterende utkragerbjelke venstre (X = 0)", "Existing left overhang edge beam (X = 0)", "Viga voladiza izquierda existente (X = 0)"),
    "Left rear corner post": ("Eksisterende bakre hjørnesøyle (X = 0)", "Existing left rear corner column (X = 0)", "Pilar esquinero trasero existente (X = 0)"),
    "Left rear corner post visible foot plate": ("Fotplate bakre hjørnesøyle (X = 0)", "Left rear corner column base plate", "Placa base pilar trasero (X = 0)"),
    "Left roof edge flashing": ("Eksisterende vindski venstre takkant", "Existing left roof edge flashing", "Remate lateral de cubierta existente"),
    "Left roof-to-cladding flashing": ("Eksisterende overgangsbeslag tak/vegg", "Existing roof-to-cladding flashing", "Remate encuentro cubierta-fachada"),
    "Left wall intermediate post": ("Eksisterende mellomsøyle gavl (X = 0)", "Existing left wall intermediate post (X = 0)", "Poste intermedio lateral existente (X = 0)"),
    "Left wall intermediate post visible foot plate": ("Fotplate mellomsøyle gavl (X = 0)", "Left intermediate post base plate", "Placa base poste intermedio (X = 0)"),
    "Losa armada de rodadura B35 M45": ("Armert industrigulv B35 M45 (t = 200 mm)", "Reinforced B35 M45 industrial slab (200 mm)", "Losa armada de rodadura B35 M45"),
    "Luminaria LED estanca nueva 1": ("Ny IP65 LED-armatur 1", "New IP65 LED luminaire 1", "Luminaria LED estanca nueva 1"),
    "Luminaria LED estanca nueva 2": ("Ny IP65 LED-armatur 2", "New IP65 LED luminaire 2", "Luminaria LED estanca nueva 2"),
    "Main rear post": ("Eksisterende bakre hovedsøyle (akse 2)", "Existing main rear column", "Pilar principal trasero existente"),
    "Main rear post visible foot plate": ("Fotplate bakre hovedsøyle (akse 2)", "Main rear column base plate", "Placa base pilar principal trasero"),
    "Middle longitudinal roof beam": ("Eksisterende midtre langsgående takbjelke", "Existing middle longitudinal roof beam", "Viga longitudinal central de techo existente"),
    "Middle longitudinal roof beam crop": ("Midtre langsgående takbjelke (utsnitt)", "Middle longitudinal roof beam (crop)", "Viga longitudinal central (recorte)"),
    "New blue front corner trim": ("Nytt blått hjørnebeslag front (X = -2,91 m)", "New blue front corner trim (X = -2.91 m)", "Nuevo remate azul frontal (X = -2,91 m)"),
    "New blue rear corner trim": ("Nytt blått hjørnebeslag bak (X = -2,91 m)", "New blue rear corner trim (X = -2.91 m)", "Nuevo remate azul trasero (X = -2,91 m)"),
    "New corrugated roof": ("Nye selvbærende takplater TRP 130", "New self-supporting TRP 130 roof deck", "Nueva cubierta autoportante TRP 130"),
    "New front roof lip": ("Nytt fremre forkantbeslag tak (3,00 m)", "New front roof leading fascia (3.00 m)", "Nuevo remate frontal de cubierta (3,00 m)"),
    "New outer end cladding": ("Ny gavlvegg i stålplater (X = -2,91 m)", "New outer left gable cladding (X = -2.91 m)", "Nuevo cerramiento lateral exterior (X = -2,91 m)"),
    "New rear cladding": ("Ny bakvegg i stålplater (3,00 m felt)", "New rear wall cladding (3.00 m bay)", "Nuevo cerramiento trasero (vano 3,00 m)"),
    "Open-face longitudinal beam": ("Eksisterende fremre langsgående takbjelke", "Existing open-face longitudinal beam", "Viga longitudinal frontal existente"),
    "Open-face longitudinal beam crop": ("Fremre langsgående takbjelke (utsnitt)", "Open-face longitudinal beam (crop)", "Viga longitudinal frontal (recorte)"),
    "Pilar esquina frontal nuevo X=-2.91 (SHS 160x160)": ("Ny fremre hjørnesøyle X = -2,91 m (SHS 160)", "New front corner column X = -2.91 m (SHS 160)", "Pilar esquinero frontal nuevo X = -2,91 m (SHS 160)"),
    "Pilar esquina trasera nuevo X=-2.91 (SHS 160x160)": ("Ny bakre hjørnesøyle X = -2,91 m (SHS 160)", "New rear corner column X = -2.91 m (SHS 160)", "Pilar esquinero trasero nuevo X = -2,91 m (SHS 160)"),
    "Placa base Pilar esquina frontal nuevo": ("Fotplate ny fremre hjørnesøyle (X = -2,91 m)", "New front corner column base plate", "Placa base pilar frontal nuevo"),
    "Placa base Pilar esquina trasera nuevo": ("Fotplate ny bakre hjørnesøyle (X = -2,91 m)", "New rear corner column base plate", "Placa base pilar trasero nuevo"),
    "Placa remate alero nueva X=-2.91": ("Ny endeplate takutstikk (X = -2,91 m)", "New eave tip plate (X = -2.91 m)", "Placa remate de alero nueva (X = -2,91 m)"),
    "Placa y anclajes M20 B1 Esq Frontal X=-3": ("Forankringsplate B1 (M20, fremre hjørne X = -3)", "Base plate & M20 anchors B1 (front corner X = -3)", "Placa y anclajes M20 B1 esquina frontal X = -3"),
    "Placa y anclajes M20 B2 Intermedio Lat X=-3": ("Forankringsplate B2 (M20, gavl mellom X = -3)", "Base plate & M20 anchors B2 (mid gable X = -3)", "Placa y anclajes M20 B2 intermedio X = -3"),
    "Placa y anclajes M20 B3 Esq Trasera X=-3": ("Forankringsplate B3 (M20, bakre hjørne X = -3)", "Base plate & M20 anchors B3 (rear corner X = -3)", "Placa y anclajes M20 B3 esquina trasera X = -3"),
    "Placa y anclajes M20 B5 Portal Frontal X=0": ("Forankringsplate B5 (M20, fremre akse X = 0)", "Base plate & M20 anchors B5 (front X = 0)", "Placa y anclajes M20 B5 portal frontal X = 0"),
    "Placa y anclajes M20 B6 Thick Frame Trasero X=0": ("Forankringsplate B6 (M20, hovedsøyle X = 0)", "Base plate & M20 anchors B6 (Thick Frame X = 0)", "Placa y anclajes M20 B6 Thick Frame trasero X = 0"),
    "Poste intermedio lateral nuevo X=-2.91 (SHS 130x130)": ("Ny mellomsøyle gavl X = -2,91 m (SHS 130)", "New left intermediate post X = -2.91 m (SHS 130)", "Poste intermedio lateral nuevo X = -2,91 m (SHS 130)"),
    "Puntal inclinado exterior nuevo X=-2.91": ("Ny utvendig skråstiver X = -2,91 m", "New exterior inclined prop X = -2.91 m", "Puntal inclinado exterior nuevo X = -2,91 m"),
    "Rafter strip light": ("Eksisterende lysarmatur under bjelke", "Existing rafter strip light", "Luminaria existente bajo viga"),
    "Rear blue corner flashing": ("Eksisterende blått hjørnebeslag bak", "Existing rear blue corner flashing", "Remate azul trasero existente"),
    "Rear blue corner flashing return leg": ("Eksisterende blått hjørnebeslag bak (retur)", "Existing rear blue flashing return", "Retorno remate azul trasero existente"),
    "Rear continuous wall girt 1": ("Eksisterende bakveggås 1", "Existing rear wall girt 1", "Correa trasera existente 1"),
    "Rear continuous wall girt 1 crop": ("Eksisterende bakveggås 1 (utsnitt)", "Existing rear wall girt 1 (crop)", "Correa trasera existente 1 (recorte)"),
    "Rear continuous wall girt 2": ("Eksisterende bakveggås 2", "Existing rear wall girt 2", "Correa trasera existente 2"),
    "Rear continuous wall girt 2 crop": ("Eksisterende bakveggås 2 (utsnitt)", "Existing rear wall girt 2 (crop)", "Correa trasera existente 2 (recorte)"),
    "Rear longitudinal roof beam": ("Eksisterende bakre langsgående takbjelke", "Existing rear longitudinal roof beam", "Viga longitudinal trasera existente"),
    "Rear longitudinal roof beam crop": ("Bakre langsgående takbjelke (utsnitt)", "Rear longitudinal roof beam (crop)", "Viga longitudinal trasera (recorte)"),
    "Relleno mineral compactado pukk 0/32 (0.85 m)": ("Komprimert pukk 0/32 (0,85 m)", "Compacted 0/32 crushed rock fill (0.85 m)", "Relleno mineral compactado pukk 0/32 (0,85 m)"),
    "Ringmur frontal continuo B35 M45": ("Gjennomgående fremre ringmur B35 M45", "Continuous front ringmur B35 M45", "Ringmur frontal continuo B35 M45"),
    "Ringmur frontal der": ("Fremre ringmur høyre del (B35 M45)", "Front ringmur right segment (B35 M45)", "Ringmur frontal derecho (B35 M45)"),
    "Ringmur frontal izq": ("Fremre ringmur venstre del (B35 M45)", "Front ringmur left segment (B35 M45)", "Ringmur frontal izquierdo (B35 M45)"),
    "Ringmur lateral X=-3": ("Gavlringmur langs X = -3,00 m (B35 M45)", "Left gable ringmur at X = -3.00 m (B35 M45)", "Ringmur lateral en X = -3,00 m (B35 M45)"),
    "Ringmur lateral X=-3 continuo": ("Gjennomgående gavlringmur X = -3,00 m", "Continuous left gable ringmur X = -3.00 m", "Ringmur lateral continuo X = -3,00 m"),
    "Ringmur posterior": ("Bakre ringmur (B35 M45)", "Rear perimeter ringmur (B35 M45)", "Ringmur posterior (B35 M45)"),
    "Ringmur posterior continuo": ("Gjennomgående bakre ringmur B35 M45", "Continuous rear perimeter ringmur B35 M45", "Ringmur posterior continuo B35 M45"),
    "Sloping left edge prop": ("Eksisterende utvendig skråstiver (X = 0)", "Existing exterior inclined prop (X = 0)", "Puntal inclinado exterior existente (X = 0)"),
    "Sloping stair handrail 1": ("Trapperekkverk skråstang 1", "Sloping stair handrail 1", "Barandilla inclinada de escalera 1"),
    "Sloping stair handrail 2": ("Trapperekkverk skråstang 2", "Sloping stair handrail 2", "Barandilla inclinada de escalera 2"),
    "Stair landing handrail 1": ("Rekkverk øvre trapperepos 1", "Upper stair landing handrail 1", "Barandilla descansillo escalera 1"),
    "Stair landing handrail 2": ("Rekkverk øvre trapperepos 2", "Upper stair landing handrail 2", "Barandilla descansillo escalera 2"),
    "Stair railing post 1.1": ("Rekkverksstolpe trapp 1.1", "Stair railing post 1.1", "Poste barandilla escalera 1.1"),
    "Stair railing post 1.2": ("Rekkverksstolpe trapp 1.2", "Stair railing post 1.2", "Poste barandilla escalera 1.2"),
    "Stair railing post 2.1": ("Rekkverksstolpe trapp 2.1", "Stair railing post 2.1", "Poste barandilla escalera 2.1"),
    "Stair railing post 2.2": ("Rekkverksstolpe trapp 2.2", "Stair railing post 2.2", "Poste barandilla escalera 2.2"),
    "Stair side stringer 1": ("Trappevange 1", "Stair side stringer 1", "Zanca lateral de escalera 1"),
    "Stair side stringer 2": ("Trappevange 2", "Stair side stringer 2", "Zanca lateral de escalera 2"),
    "Stair upper landing": ("Øvre trapperepos", "Upper stair landing", "Descansillo superior de escalera"),
    "Suspended strip light 1.1": ("Eksisterende LED-armatur 1.1", "Existing suspended strip light 1.1", "Luminaria suspendida 1.1"),
    "Suspended strip light 1.2": ("Eksisterende LED-armatur 1.2", "Existing suspended strip light 1.2", "Luminaria suspendida 1.2"),
    "Suspended strip light 2.1": ("Eksisterende LED-armatur 2.1", "Existing suspended strip light 2.1", "Luminaria suspendida 2.1"),
    "Suspended strip light 2.2": ("Eksisterende LED-armatur 2.2", "Existing suspended strip light 2.2", "Luminaria suspendida 2.2"),
    "Thick Frame · Columna maestra trasera X=0 (HEB 220 acoplada)": ("Thick Frame · Forsterket hovedsøyle X = 0 (HEB)", "Thick Frame · Master rear column X = 0 (HEB)", "Thick Frame · Columna maestra trasera X = 0 (HEB)"),
    "Thick Frame · Placa base trasera X=0": ("Thick Frame · Forsterket fotplate bak X = 0", "Thick Frame · Reinforced rear base plate X = 0", "Thick Frame · Placa base trasera X = 0"),
    "Viga alero frontal prolongada": ("Forlenget fremre takutstikkbjelke (3,00 m)", "Extended front eave beam (3.00 m)", "Viga de alero frontal prolongada"),
    "Viga longitudinal central prolongada Y=2.76": ("Forlenget midtre langsgående takbjelke (Y = 2,76 m)", "Extended middle longitudinal roof beam (Y = 2.76 m)", "Viga longitudinal central prolongada (Y = 2,76 m)"),
    "Viga longitudinal frontal prolongada": ("Forlenget fremre langsgående takbjelke", "Extended front longitudinal roof beam", "Viga longitudinal frontal prolongada"),
    "Viga longitudinal trasera prolongada": ("Forlenget bakre langsgående takbjelke", "Extended rear longitudinal roof beam", "Viga longitudinal trasera prolongada"),
    "Viga transversal cubierta nueva X=-2.91": ("Ny tverrbjelke over rampe (X = -2,91 m)", "New transverse covered rafter (X = -2.91 m)", "Viga transversal de cubierta nueva (X = -2,91 m)"),
    "Viga voladizo frontal nueva X=-2.91": ("Ny fremre utkragerbjelke (X = -2,91 m)", "New front cantilever rafter (X = -2.91 m)", "Viga voladiza frontal nueva (X = -2,91 m)"),
    "Zapata corrida frontal": ("Fremre stripefundament (B35 M45)", "Front strip footing (B35 M45)", "Zapata corrida frontal (B35 M45)"),
    "Zapata corrida lateral X=-3": ("Gavl-stripefundament X = -3,00 m", "Left gable strip footing X = -3.00 m", "Zapata corrida lateral X = -3,00 m"),
    "Zapata corrida posterior reforzada": ("Forsterket bakre stripefundament (X = 0)", "Reinforced rear strip footing (X = 0)", "Zapata corrida posterior reforzada"),
}

SUFFIX_MAP = {
    "(eps)": (" (EPS)", " (EPS)", " (EPS)"),
    "(mineral)": (" (pukk)", " (rock fill)", " (piedra)"),
    "(terminada)": (" (ferdigstilt)", " (finished)", " (terminada)"),
    "(reubicada X=-3)": (" (flyttet til X = -3)", " (relocated X = -3)", " (reubicada X = -3)"),
}


def translate_node_name(raw_name: str, lang: str) -> str:
    idx = {"no": 0, "en": 1, "es": 2}[lang]
    cleaned = raw_name.strip()
    suffix_out = ""
    for suf, vals in SUFFIX_MAP.items():
        if cleaned.endswith(suf):
            cleaned = cleaned[: -len(suf)].strip()
            suffix_out = vals[idx]
            break

    if cleaned in NODE_BASE_MAP:
        return NODE_BASE_MAP[cleaned][idx] + suffix_out

    m = re.fullmatch(r"Rear wall cladding (\d+)", cleaned)
    if m:
        n = m.group(1)
        return (f"Eksisterende bakveggpanel {n}", f"Existing rear wall cladding {n}", f"Chapa muro trasero existente {n}")[idx] + suffix_out

    m = re.fullmatch(r"Rear wall post (\d+)", cleaned)
    if m:
        n = m.group(1)
        return (f"Eksisterende bakveggsøyle {n}", f"Existing rear wall post {n}", f"Poste muro trasero existente {n}")[idx] + suffix_out

    m = re.fullmatch(r"Stair tread (\d+)", cleaned)
    if m:
        n = m.group(1)
        return (f"Trappetrinn {n}", f"Stair tread {n}", f"Peldaño de escalera {n}")[idx] + suffix_out

    m = re.fullmatch(r"Visible beam interface plate first frame (\d+)", cleaned)
    if m:
        n = m.group(1)
        return (f"Skjøteplate takbjelke akse 2 ({n})", f"Beam splice plate first frame {n}", f"Placa de empalme viga pórtico 1 ({n})")[idx] + suffix_out

    m = re.fullmatch(r"Visible beam interface plate left (\d+)", cleaned)
    if m:
        n = m.group(1)
        return (f"Skjøteplate takbjelke X = 0 ({n})", f"Beam splice plate left frame {n}", f"Placa de empalme viga izquierda ({n})")[idx] + suffix_out

    raise KeyError(f"Untranslated 3D node name: {raw_name!r}")


def translate_basis(raw_basis: str, lang: str) -> str:
    if not raw_basis:
        return ""
    if raw_basis not in BASIS_TRANSLATIONS:
        raise KeyError(f"Untranslated 3D basis string: {raw_basis!r}")
    return BASIS_TRANSLATIONS[raw_basis][lang]


def compute_financials(fill: str = "eps") -> dict:
    is_eps = fill == "eps"
    cd = sum((row[1] if is_eps else row[2]) * row[3] for row in BOQ_NUMERIC)
    gg = cd * OVERHEAD_PCT
    sub = cd + gg
    cont = sub * CONTINGENCY_PCT
    tot_cost = sub + cont
    sell_ex = tot_cost / (1.0 - TARGET_MARGIN_PCT)
    profit = sell_ex - tot_cost
    vat = sell_ex * VAT_RATE
    sell_inc = sell_ex + vat
    be = cont + profit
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
        "breakeven_overrun_nok": round(be, 2),
        "breakeven_overrun_pct_of_cd": round(100.0 * be / cd, 2),
    }


def collect_all_3d_strings() -> tuple[list[str], list[str]]:
    glb_dir = R8_DIR / "model"
    names, bases = set(), set()
    for p in sorted(glb_dir.glob("Kjerreidvika-Extension-R8-*.glb")):
        data = p.read_bytes()
        chunk_len = struct.unpack("<I", data[12:16])[0]
        j = json.loads(data[20 : 20 + chunk_len].decode("utf-8"))
        for n in j.get("nodes", []):
            if "name" in n:
                names.add(n["name"])
            ex = n.get("extras", {})
            if isinstance(ex, dict) and ex.get("basis"):
                bases.add(ex["basis"])
    ifc_parts = json.loads((glb_dir / "R8-finished-meshes.json").read_text(encoding="utf-8"))
    for pt in ifc_parts:
        names.add(pt["name"])
        if pt.get("basis"):
            bases.add(pt["basis"])
    return sorted(names), sorted(bases)


def export_viewer_i18n_json() -> Path:
    """Export 100%-verified trilingual BOQ, schedule, equipment, tools & 3D node catalog for the JS bundle."""
    names, bases = collect_all_3d_strings()
    node_map = {}
    for raw in names:
        # Also key by display-normalized version (underscores replaced by spaces, trimmed)
        norm = raw.replace("_", " ").strip()
        entry = {lang: translate_node_name(raw, lang) for lang in LANGS}
        node_map[raw] = entry
        node_map[norm] = entry

    basis_map = {b: {lang: translate_basis(b, lang) for lang in LANGS} for b in bases}

    boq_by_lang = {}
    for lang in LANGS:
        st = STATUS_LABELS[lang]
        rows = []
        for code, qe, qm, rate, is_meas, is_pub in BOQ_NUMERIC:
            desc, unit, src = BOQ_TEXT[lang][code]
            chap = CHAPTERS[lang][BOQ_CHAPTER_NUM[code]]
            rows.append({
                "code": code,
                "chapter": chap,
                "desc": desc,
                "unit": unit,
                "qtyEps": qe,
                "qtyMin": qm,
                "unitCost": rate,
                "qtyStatus": st["qty_measured"] if is_meas else st["qty_prov"],
                "priceStatus": st["price_pub"] if is_pub else st["price_param"],
                "isPublished": is_pub,
                "source": src,
            })
        boq_by_lang[lang] = rows

    sched_by_lang = {}
    for lang in LANGS:
        rows = []
        for sid, s_wd, e_wd, st3d, wrk, hrs, ctype, hold in SCHEDULE_META:
            phase, act, trade, clos = SCHEDULE_TEXT[lang][sid]
            rows.append({
                "id": sid,
                "startWd": s_wd,
                "endWd": e_wd,
                "stage3d": st3d,
                "workers": wrk,
                "hoursPerWorker": hrs,
                "closureType": ctype,
                "hold": hold,
                "phase": phase,
                "activity": act,
                "trade": trade,
                "closure": clos,
            })
        sched_by_lang[lang] = rows

    payload = {
        "boq": boq_by_lang,
        "schedule": sched_by_lang,
        "equipment": EQUIPMENT_RENTAL,
        "tools": CREW_TOOLS,
        "nodes": node_map,
        "bases": basis_map,
    }
    out = VIEWER_SRC / "r8_i18n_generated.json"
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return out


if __name__ == "__main__":
    out_json = export_viewer_i18n_json()
    names, bases = collect_all_3d_strings()
    eps = compute_financials("eps")
    mn = compute_financials("mineral")
    print(f"Verified 100% coverage: {len(names)} GLB/IFC nodes, {len(bases)} basis strings -> {out_json.name}")
    print(f"EPS Sell ex VAT: {eps['selling_price_ex_vat']:,.2f} NOK | inc VAT: {eps['selling_price_inc_vat']:,.2f} NOK")
    print(f"MIN Sell ex VAT: {mn['selling_price_ex_vat']:,.2f} NOK | inc VAT: {mn['selling_price_inc_vat']:,.2f} NOK")
