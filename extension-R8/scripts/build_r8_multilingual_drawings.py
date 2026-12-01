"""Generate 6-sheet A3 vector PDF drawings + editable DXF in Norwegian (NO), English (EN), and Spanish (ES)."""

from __future__ import annotations

import shutil
import textwrap
from pathlib import Path

import ezdxf
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages
from matplotlib.patches import Circle, Polygon, Rectangle

HERE = Path(__file__).resolve().parent
R8_DIR = HERE.parent
DRAW_DIR = R8_DIR / "drawings"

# A3 landscape in inches (420 x 297 mm)
A3_W, A3_H = 420 / 25.4, 297 / 25.4

# Nordic Architectural Slate & Fjord Steel Blue palette
C_DARK = "#0f1d26"
C_ACCENT = "#0e4f6e"
C_CONC = "#cfd8de"
C_FOOT = "#a7b4bd"
C_STONE = "#c59b6d"
C_EPS = "#8ed3e3"
C_STEEL = "#264666"
C_GOLD = "#c78d1c"
C_RED = "#b83227"
C_EXIST = "#e7edf1"
C_ASPHALT = "#55616a"
C_GREEN = "#1d6b47"

OUTPUT_NAMES = {
    "no": ("Kjerreidvika-R8-Tegninger-NO.pdf", "Kjerreidvika-R8-Tegninger-NO.dxf"),
    "en": ("Kjerreidvika-R8-Drawings-EN.pdf", "Kjerreidvika-R8-Drawings-EN.dxf"),
    "es": ("Kjerreidvika-R8-Planos-ES.pdf", "Kjerreidvika-R8-Planos-ES.dxf"),
}

COPY = {
    "no": {
        "banner_prefix": "KJERREIDVIKA · UTVIDELSE AV LASTERAMPE 3,00 m",
        "sheet_lbl": "TEGNING",
        "rev_lbl": "REV. R8 (FORSTERKET STÅLBYGG) · 27 NOV 2026 · ELINGE",
        "tb_proj": "PROSJEKT: Utvidelse av lasterampe Kjerreidvika (Kunde: DHL)",
        "tb_loc": "STED: 60.33935° N, 5.24668° E · Bergen, Norge",
        "tb_std": "STANDARDER: NS-EN 1990/1991/1992/1993/1997 · TEK17 § 10-2",
        "tb_ref": "REFERANSER: SINTEF Byggforsk 522.117 · NB Publ. 15 · NS-EN 14933",
        "tb_stat": "STATUS: FORPROSJEKT (3D-VERIFISERT)",
        "tb_warn": "Ikke arbeidsgrunnlag uten RIB-godkjenning",
        "tb_scale": "MÅLESTOKK / ENH.",
        "g01": {
            "title": "Oversiktsplan · Forsterket konstruksjon R8 og fri åpning",
            "sub": "Hovedsøyle HEB 240 i X=0, avstivningshjørne i L, 4 gjennomgående takbjelker og flyttet trapp i X=-3,00 m",
            "scale": "1:100 · m / mm",
            "rear_rock": "FJELLSKJÆRING / GJERDE OG TANKER BAK BYGG (IMG_0963 · VERIFISER KLARING)",
            "exist_dock": "EKSISTERENDE RAMPE\n8,00 × 5,70 m\nForeløpig kote +1,05 m",
            "new_ext": "UTVIDELSE R8\n3,00 × 5,70 m (17,10 m²)\n4 takbjelker\n(inkl. midtre Y=2,76)",
            "mid_beam": "Forlenget midtre takbjelke Y=2,76 m",
            "stair_new": "Trapp\nFLYTTET\nX = -3,00",
            "thick_lbl": "THICK FRAME HEB 240\nHovedsøyle X = 0",
            "dim_ext": "3,00 m (Utvidelse)",
            "dim_exist": "8,00 m (Eksisterende felt)",
            "dim_depth": "5,70 m",
            "notes": [
                ("1. STRUKTURELL VERIFISERING R8", "Komplett S355 stålramme beregnet i 3D (PyNiteFEA): langsgående forskyvning redusert med 94 % (til 8,6 mm) og søyleutnyttelse η = 0,18 ≤ 1,00."),
                ("2. HOVEDSØYLE 'THICK FRAME' X=0", "I bakre knutepunkt (X=0,00, Y=5,60 m) monteres forsterket HEB 240 søyle med kraftig fotplate og knutepunktsforsterkning på utvidet fundament."),
                ("3. SYMMETRISK AVSTIVNINGSHJØRNE", "• Ett nytt bakre vindkryss (SHS 80×80×6) i det nye 3,00 m feltet uten inngrep i eksisterende bakvegg.\n• Ny gavlvegg X=-2,91 m identisk med eksisterende: mellomsøyle, 2 veggåser og ett vindkryss i bakre halvdel."),
                ("4. TAKKONTINUITET OG SKRÅSTIVER", "Alle 4 langsgående takbjelker forlenges i flukt (inkl. midtre bjelke Y=2,76 m), supplert med takvindkryss og ny utvendig skråstiver ved X=-2,91 m."),
            ],
        },
        "c01": {
            "title": "Fundamentplan, asfaltskjæring og ringmur (B35 M45)",
            "sub": "Våtsaging av asfalt, armert stripefundament, U-formet ringmur (t = 250 mm), omfangsdren og ankerbolter M20",
            "scale": "1:50 · mm / m",
            "sawcut": "Asfaltskjæring med våtsag og fjerning av asfalt (~24 m²)",
            "core": "NETTO FYLLINGSKJERNE\n2,75 × 5,20 m = 14,30 m²\n\nAlt. E (Anbefalt): EPS S150\n(9,30 m³ + 2,86 m³ pukk)\n\nAlt. M: Pukk 0/32\n(12,16 m³ / 24,8 t)",
            "drain": "Omfangsdren PE Ø110 + grus 16/32",
            "exist": "EKSISTERENDE\nRAMPE\n(Prøvegraving)",
            "joint": "J1 · Dybler Ø20 c/c 300",
            "notes": [
                ("FUNDAMENTERING UNDER ASFALT (TEK17 § 10-2)", "Fundament og ringmur skal IKKE settes på eksisterende asfalt. Asfalt skjæres og fjernes; grav ned til bæredyktig grunn (foreløpig −0,45 m eller fjell) og godkjenn ved kontrollpunkt H1."),
                ("STRIPEFUNDAMENT OG U-RINGMUR", "• Konstruksjonsbetong B35 M45 (NS-EN 206, bestandighetsklasse XD3/XF4).\n• Armert stripefundament 650–700 × 450 mm.\n• U-formet ringmur t = 250 mm langs 3 frie sider (totalt 11,7 lm)."),
                ("SØYLEFØTTER B1–B6 (STÅLFORANKRING)", "Forsterkede sokler med innstøpte boltemaler og 4× M20 klasse 8.8 varmforsinkede ankerbolter per søyle. Toleranse ±3 mm."),
                ("OMFANGSDREN OG FLOTASJONSSIKRING", "Slisset drensrør PE 110/95 ved fundamentfot i 16/32 drensgrus og fiberduk N2, ført til eksisterende overvann for å hindre oppdrift under EPS."),
            ],
        },
        "c02": {
            "title": "Konstruksjonssnitt kote +1,05 m · EPS S150 vs. Pukk 0/32",
            "sub": "Sammenligning av oppbygning etter norsk praksis (SINTEF Byggforsk 522.117 · Statens vegvesen · NS-EN 14933)",
            "scale": "1:25 · mm / kPa",
            "eps_hdr": "ALT. E (ANBEFALT) · LETTFYLLING EPS S150",
            "min_hdr": "ALT. M (ALTERNATIV) · KOMPRIMERT PUKK 0/32",
            "subgrade": "DOKUMENTERT BÆREDYKTIG GRUNN (Komprimert grus / Fjell)",
            "asphalt": "Asfalt\n±0,00 m",
            "pukk816": "200 mm · Drenerende pukk 8/16",
            "eps_layer": "650 mm · Lettfylling EPS S150 (NS-EN 14933)\n+ Oljebestandig PE-folie 0,20 mm",
            "eps_load": "Gjennomsnittlig egenvekt = 9,65 kPa (−56 % vs. Pukk)\nMinimalt sidetrykk mot ringmur",
            "min_layer": "850 mm · Komprimert pukk 0/32\n(lagvis 250 mm + fiberduk N2)",
            "min_load": "Gjennomsnittlig egenvekt = 22,0 kPa (2,3× EPS)\nHøyere jordtrykk Ka/K0 mot ringmur",
            "slab": "200 mm · Armert industrigulv B35 M45 (+1,05 m)",
            "exist_box": "Eksist.\nrampe\n(verifiser\ninnvendig)",
            "foot_hdr": "TEKNISK KONKLUSJON FOR VALG AV FYLLING:",
            "foot_body": "• EPS S150 reduserer permanent belastning på grunnen med 56 % (9,65 vs. 22,0 kPa) og minimerer risiko for differansesetning mot eksisterende rampe.\n• For begge løsninger føres lasten fra det nye stålbygget ned i ringmur og stripefundament — aldri gjennom fyllingskjernen.",
        },
        "c03": {
            "title": "Detaljer · Pansret fuge J1, ringmur og søylefot M20",
            "sub": "Målsatte detaljer for elektrisk truck med polyuretanhjul (PU) og forankring av S355 stålsøyler",
            "scale": "1:10 / 1:15 · mm",
            "d1_title": "D1 · PANSRET FUGE J1 FOR TRUCKTRAFIKK (L = 5 700 mm)",
            "d1_new": "NYTT GULV B35 M45 (200 mm)\nDobbel matte K257 / Ø10 c/c 150",
            "d1_old": "EKSISTERENDE RAMPE\nBoring Ø24 + epoksyinjeksjon",
            "d1_ang": "Dobbel varmforsinket vinkel L 80×80×8\n(beskytter kant mot PU-hjul 4–7 MPa)",
            "d1_dow": "Glatt dybel Ø20 L=500 c/c 300 mm\n(gliderør på ny side for fritt svinn)",
            "d1_gap": "Fuge 10–15 mm\nPU-fugemasse",
            "d2_title": "D2 · SØYLEFOT SHS 160×160 OG ANKERBOLTER M20 I RINGMUR",
            "d2_col": "Søyle SHS 160×160×8\nS355 varmforsinket",
            "d2_bp": "Fotplate 300×300×20 mm\n+ Krympfri mørtel 30 mm",
            "d2_anc": "4× Ankerbolter M20 8.8\nhef ≥ 250 mm + mal",
            "d2_ped": "Integrert sokkel i ringmur B35 M45 · Bøyler Ø10 c/c 120 i forankringssone",
        },
        "s01": {
            "title": "Stålkonstruksjon R8 · Oppriss bakvegg og ny gavlvegg X = -2,91 m",
            "sub": "Symmetrisk avstivningshjørne i L (2 vindkryss), hovedsøyle X=0, gjennomgående veggåser og utvendig skråstiver",
            "scale": "1:75 / 1:100 · m",
            "rear_title": "INNVENDIG OPPRISS BAKVEGG (Y = 5,60 m · HOVEDSØYLE OG NYTT VINDKRYSS)",
            "ext_base": "Utvidelse 3,00 m\n(Ringmur + EPS)",
            "old_base": "Eksisterende rampe (+1,05 m)",
            "old_post": "Eksist. søyle\nX = 2,12",
            "girts_lbl": "2 gjennomgående veggåser\nZ = 2,09 og 3,40 m",
            "dim_new_bay": "2,91 m (1 nytt bakre vindkryss)",
            "dim_old_bay": "2,12 m (Eksisterende vegg urørt)",
            "side_title": "NY GAVLVEGG X = -2,91 m (IDENTISK MED EKSISTERENDE)",
            "prop_lbl": "Ny skråstiver\n(lik X = 0)",
            "front_clear": "Fremre halvdel\nåpen",
            "rear_x": "1 bakre\nvindkryss",
        },
        "s02": {
            "title": "Obligatorisk byggefaserekkefølge og kontrollpunkter (H1–H5)",
            "sub": "Steg-for-steg gjennomføring: først fundament og gulv, deretter stål og tak, og til slutt åpning av vegg X=0",
            "scale": "Fasediagram (Steg 1–4)",
            "phases": [
                ("STEG 1 · RIGG OG FUNDAMENTERING", "Dag J01–J05 · DHL-rampe i full drift",
                 "• Innmåling, kabelpåvisning og prøvegraving (H1).\n• Demontering av eksist. trapp i X=0 og rydding.\n• Asfaltskjæring, graving og drenering PE Ø110.\n• Stripefundament og U-ringmur B35 M45.\n• Eksisterende vegg X=0 FORBLIR LUKKET OG URØRT."),
                ("STEG 2 · KJERNE, GULV OG FUGE J1", "Dag J06–J09 + Herding (~10 d) · H2–H3",
                 "• Lettfylling EPS S150 + pukk 8/16 (el. pukk 0/32).\n• Boring av dybler Ø20 og montering pansret fuge J1.\n• Støping industrigulv 200 mm (+1,05 m) og stålglatting.\n• Montering av flyttet trapp i ny gavl X=-3,00 m.\n• Godkjenning av fasthet (≥70 % fck) og ankerbolter (H3)."),
                ("STEG 3 · STÅLMONTASJE OG TAK TRP", "Dag J10–J13 · Kontrollpunkt H4 før åpning",
                 "• Kranheising av søyler, 4 takbjelker og skråstiver.\n• Montering av nytt avstivningshjørne (2 vindkryss).\n• Legging av selvbærende takplater TRP 130 og ny gavl.\n• RIB-kontroll (H4): godkjenner ny stabilitet FØR eksisterende vegg X=0 røres."),
                ("STEG 4 · ÅPNING X=0 OG OVERLEVERING", "Dag J14–J16 · Kun ~10 t full stengning · H5",
                 "• Autorisert elektriker (NEK 400) flytter ladere og LED.\n• Kontrollert åpning av vegg X=0 (hovedsøyler og skråstiver beholdes).\n• Sluttfuging av J1, prøvekjøring med lastet truck og FDV-overlevering til DHL (H5)."),
            ],
            "hp_hdr": "OBLIGATORISKE KONTROLLPUNKTER (HOLD POINTS · RIB / ENTREPRENØR):",
            "hp_body": "H1: Bæreevne under asfalt godkjent før graving  |  H2: Armering, M20-bolter og J1 før støp  |  H3: Betongfasthet ≥70 % fck før stålmontasje  |  H4: 3D-stabilitet godkjent før vegg X=0 åpnes  |  H5: Trucktest og FDV.",
        },
        "dxf_layers": {
            "AXES": "AKSER", "ASPHALT": "ASFALT_KUTT", "FOOT": "STRIPEFUNDAMENT", "RING": "RINGMUR_B35",
            "EPS": "LETTFYLLING_EPS", "SLAB": "BETONGDEKKE", "JOINT": "PANSRET_FUGE_J1",
            "STEEL": "STAL_S355", "THICK": "HOVEDSOYLE_R8", "STAIR": "TRAPP_FLYTTET", "TEXT": "TEKST",
            "TITLE": "KJERREIDVIKA R8 · UTVIDELSE 3000 x 5700 mm · KOTE +1050 mm",
        },
    },
    "en": {
        "banner_prefix": "KJERREIDVIKA · LOADING DOCK EXTENSION 3.00 m",
        "sheet_lbl": "SHEET",
        "rev_lbl": "REV. R8 (REINFORCED STEEL FRAME) · 27 NOV 2026 · ELINGE",
        "tb_proj": "PROJECT: Kjerreidvika Loading Dock Extension (Client: DHL)",
        "tb_loc": "LOCATION: 60.33935° N, 5.24668° E · Bergen, Norway",
        "tb_std": "CODES: NS-EN 1990/1991/1992/1993/1997 · TEK17 §10-2",
        "tb_ref": "REFERENCES: SINTEF Byggforsk 522.117 · NB Publ. 15 · EN 14933",
        "tb_stat": "STATUS: PRELIMINARY (3D VERIFIED)",
        "tb_warn": "Not for construction without RIB sign-off",
        "tb_scale": "SCALE / UNITS",
        "g01": {
            "title": "General Arrangement · Reinforced R8 Structure & Clear Opening",
            "sub": "Thick Frame HEB 240 at X=0, L-corner bracing core, 4 continuous roof beams & relocated stair at X=-3.00 m",
            "scale": "1:100 · m / mm",
            "rear_rock": "ROCK SLOPE / PERIMETER FENCE & REAR TANKS (IMG_0963 · VERIFY CLEARANCE)",
            "exist_dock": "EXISTING DOCK\n8.00 × 5.70 m\nProv. level +1.05 m",
            "new_ext": "EXTENSION R8\n3.00 × 5.70 m (17.10 m²)\n4 roof beams\n(incl. mid Y=2.76)",
            "mid_beam": "Extended middle roof beam Y=2.76 m",
            "stair_new": "Access Stair\nRELOCATED\nX = -3.00",
            "thick_lbl": "THICK FRAME HEB 240\nMaster Column X = 0",
            "dim_ext": "3.00 m (Extension)",
            "dim_exist": "8.00 m (Existing bay)",
            "dim_depth": "5.70 m",
            "notes": [
                ("1. R8 3D STRUCTURAL VERIFICATION", "Complete S355 steel frame verified in 3D (PyNiteFEA): longitudinal sway drift cut by 94% (to 8.6 mm) with governing column utilization η = 0.18 ≤ 1.00."),
                ("2. MASTER COLUMN 'THICK FRAME' X=0", "At the rear corner node (X=0.00, Y=5.60 m), a reinforced HEB 240 column with heavy base plate sits on a widened strip footing."),
                ("3. SYMMETRIC L-CORNER BRACING", "• Single new rear X-brace (SHS 80×80×6) inside the new 3.00 m bay, leaving the existing rear wall untouched.\n• New left gable X=-2.91 m matches existing framing: intermediate post, 2 continuous girts & 1 rear-half X-brace."),
                ("4. ROOF CONTINUITY & EXTERIOR PROP", "All 4 longitudinal roof beams extend flush (incl. middle beam Y=2.76 m), paired with roof diaphragm bracing and a new exterior inclined prop at X=-2.91 m."),
            ],
        },
        "c01": {
            "title": "Foundation Plan, Asphalt Saw-Cut & Ringmur (B35 M45)",
            "sub": "Asphalt demolition, reinforced strip footing, U-shaped perimeter ringmur (t = 250 mm), land drain & M20 anchors",
            "scale": "1:50 · mm / m",
            "sawcut": "Diamond saw-cut boundary and asphalt demolition (~24 m²)",
            "core": "NET CORE FILL ZONE\n2.75 × 5.20 m = 14.30 m²\n\nOpt. E (Rec.): EPS S150\n(9.30 m³ + 2.86 m³ gravel)\n\nOpt. M: 0/32 Crushed Rock\n(12.16 m³ / 24.8 t)",
            "drain": "Perimeter drain PE Ø110 + 16/32 gravel",
            "exist": "EXISTING\nDOCK\n(Trial pit)",
            "joint": "J1 · Ø20 Dowels @ 300 mm",
            "notes": [
                ("SUB-ASPHALT BEARING RULE (TEK17 §10-2)", "Footings and ringmur must NOT bear on existing asphalt. Saw-cut and remove asphalt, excavate to competent stratum (prov. -0.45 m or rock) and verify capacity at Hold Point H1."),
                ("STRIP FOOTING & U-SHAPED RINGMUR", "• Structural concrete B35 M45 (NS-EN 206, exposure XD3/XF4 freeze-thaw/salts).\n• Reinforced strip footing 650-700 × 450 mm.\n• Perimeter ringmur t = 250 mm along 3 free edges (11.7 m total)."),
                ("ANCHOR PEDESTALS B1-B6 (STEEL BASE)", "Reinforced pedestals with pre-pour steel templates and 4× M20 grade 8.8 hot-dip galvanized anchor bolts per base. Tolerance ±3 mm."),
                ("PERIMETER DRAINAGE & BUOYANCY", "Slotted PE 110/95 drain at footing level wrapped in 16/32 gravel and N2 geotextile, discharging to yard drainage to prevent EPS uplift."),
            ],
        },
        "c02": {
            "title": "Cross-Sections at +1.05 m · EPS S150 vs. Compacted Rock 0/32",
            "sub": "Layer comparison per Norwegian practice (SINTEF Byggforsk 522.117 · Statens vegvesen · EN 14933)",
            "scale": "1:25 · mm / kPa",
            "eps_hdr": "OPT. E (RECOMMENDED) · LIGHTWEIGHT EPS S150",
            "min_hdr": "OPT. M (ALTERNATIVE) · COMPACTED ROCK 0/32",
            "subgrade": "VERIFIED BEARING STRATUM (Compacted gravel / Bedrock)",
            "asphalt": "Asphalt\n±0.00 m",
            "pukk816": "200 mm · 8/16 drainage leveling bed",
            "eps_layer": "650 mm · Engineered EPS S150 blocks (EN 14933)\n+ 0.20 mm hydrocarbon-resistant PE sheet",
            "eps_load": "Mean dead load = 9.65 kPa (-56% vs. Rock)\nNegligible lateral pressure on ringmur",
            "min_layer": "850 mm · Compacted 0/32 crushed rock\n(250 mm lifts + N2 separation geotextile)",
            "min_load": "Mean dead load = 22.0 kPa (2.3× EPS)\nHigher lateral earth pressure on ringmur",
            "slab": "200 mm · Reinforced B35 M45 industrial slab (+1.05 m)",
            "exist_box": "Existing\ndock\n(verify\ninterior)",
            "foot_hdr": "ENGINEERING SELECTION SUMMARY:",
            "foot_body": "• EPS S150 cuts permanent subgrade load by 56% (9.65 vs. 22.0 kPa), minimizing differential settlement at joint J1 next to the existing dock.\n• In both options, all new steel frame loads bypass the fill core and bear directly onto the ringmur and strip footing below asphalt.",
        },
        "c03": {
            "title": "Construction Details · Armored Joint J1 & M20 Column Base",
            "sub": "Scaled details for electric stackers with polyurethane wheels and S355 column anchorage",
            "scale": "1:10 / 1:15 · mm",
            "d1_title": "D1 · ARMORED FORKLIFT JOINT J1 (L = 5,700 mm)",
            "d1_new": "NEW SLAB B35 M45 (200 mm)\nDouble K257 mesh / Ø10 @ 150",
            "d1_old": "EXISTING SLAB\nØ24 drilling + epoxy injection",
            "d1_ang": "Twin hot-dip galv. L 80×80×8 angles\n(protects arris under 4-7 MPa PU wheels)",
            "d1_dow": "Smooth Ø20 L=500 dowel @ 300 mm\n(debonding sleeve on new slab side)",
            "d1_gap": "10-15 mm gap\nPU sealant",
            "d2_title": "D2 · SHS 160×160 COLUMN BASE & M20 ANCHORS ON RINGMUR",
            "d2_col": "Column SHS 160×160×8\nS355 galv. EN ISO 1461",
            "d2_bp": "Base plate 300×300×20 mm\n+ 30 mm non-shrink grout",
            "d2_anc": "4× M20 8.8 anchor bolts\nhef ≥ 250 mm + template",
            "d2_ped": "Integrated pedestal in Ringmur B35 M45 · Ø10 links @ 120 mm in anchorage zone",
        },
        "s01": {
            "title": "Structural Steel R8 · Rear Wall & New Gable Elevation X = -2.91 m",
            "sub": "Symmetric L-corner bracing (2 X-braces), master column X=0, continuous wall girts & exterior inclined prop",
            "scale": "1:75 / 1:100 · m",
            "rear_title": "INTERIOR ELEVATION REAR WALL (Y = 5.60 m · THICK FRAME & NEW X-BRACE)",
            "ext_base": "3.00 m Extension\n(Ringmur + EPS)",
            "old_base": "Existing concrete dock (+1.05 m)",
            "old_post": "Exist. post\nX = 2.12",
            "girts_lbl": "2 continuous wall girts\nZ = 2.09 & 3.40 m",
            "dim_new_bay": "2.91 m (1 new rear X-brace)",
            "dim_old_bay": "2.12 m (Existing wall untouched)",
            "side_title": "NEW LEFT GABLE X = -2.91 m (MATCHES EXISTING)",
            "prop_lbl": "New exterior prop\n(matches X = 0)",
            "front_clear": "Front half\nclear",
            "rear_x": "1 rear\nX-brace",
        },
        "s02": {
            "title": "Mandatory Step-by-Step Construction Sequence & Hold Points (H1-H5)",
            "sub": "Strict floor-first workflow: foundation & slab first, then steel & roof, and finally controlled X=0 wall opening",
            "scale": "Phase Diagram (Steps 1-4)",
            "phases": [
                ("STEP 1 · SETUP & FOUNDATION", "Days J01-J05 · DHL dock remains open",
                 "• Site survey, cable detection & trial pit (H1).\n• Remove existing X=0 stair and clear left yard.\n• Asphalt saw-cut, excavation & PE Ø110 drain.\n• Reinforced strip footing & U-ringmur B35 M45.\n• Existing X=0 wall REMAINS CLOSED & INTACT."),
                ("STEP 2 · FILL, SLAB & JOINT J1", "Days J06-J09 + Curing (~10 d) · H2-H3",
                 "• Place EPS S150 + 8/16 bed (or 0/32 rock).\n• Drill Ø20 epoxy dowels & install armored joint J1.\n• Pour 200 mm slab (+1.05 m), trowel & cure.\n• Reinstall stair at new outer end X=-3.00 m.\n• Confirm ≥70% fck cube strength & anchors (H3)."),
                ("STEP 3 · STEEL FRAME & TRP ROOF", "Days J10-J13 · RIB Hold Point H4 pre-opening",
                 "• Crane lift of columns, 4 roof beams & exterior prop.\n• Install L-corner bracing core (2 X-braces).\n• Fix self-supporting TRP 130 roof & new left gable.\n• RIB check (H4): verify alternate wind stability BEFORE touching existing X=0 wall."),
                ("STEP 4 · X=0 OPENING & HANDOVER", "Days J14-J16 · Only ~10 h full closure · H5",
                 "• NEK 400 electrician relocates chargers & LEDs.\n• Controlled removal of X=0 cladding, girts, mid-post & old brace (main columns retained).\n• Seal joint J1, loaded forklift trial & FDV handover to DHL (H5)."),
            ],
            "hp_hdr": "MANDATORY HOLD POINTS (RIB / CONTRACTOR SIGN-OFF):",
            "hp_body": "H1: Sub-asphalt bearing verified pre-excavation  |  H2: Rebar, M20 bolts & J1 pre-pour  |  H3: Concrete ≥70% fck pre-steel lift  |  H4: 3D stability signed off pre-opening X=0  |  H5: Forklift test & FDV.",
        },
        "dxf_layers": {
            "AXES": "AXES", "ASPHALT": "ASPHALT_SAWCUT", "FOOT": "STRIP_FOOTING", "RING": "RINGMUR_B35",
            "EPS": "EPS_S150_CORE", "SLAB": "SLAB_B35", "JOINT": "ARMORED_JOINT_J1",
            "STEEL": "STEEL_S355", "THICK": "THICK_FRAME_R8", "STAIR": "STAIR_RELOCATED", "TEXT": "ANNOTATIONS",
            "TITLE": "KJERREIDVIKA R8 · EXTENSION 3000 x 5700 mm · LEVEL +1050 mm",
        },
    },
    "es": {
        "banner_prefix": "KJERREIDVIKA · AMPLIACIÓN MUELLE DE CARGA 3,00 m",
        "sheet_lbl": "PLANO",
        "rev_lbl": "REV. R8 (ESTRUCTURA REFORZADA) · 27 NOV 2026 · ELINGE",
        "tb_proj": "PROYECTO: Ampliación Muelle Kjerreidvika (Cliente: DHL)",
        "tb_loc": "UBICACIÓN: 60.33935° N, 5.24668° E · Bergen, Noruega",
        "tb_std": "NORMATIVA: NS-EN 1990/1991/1992/1993/1997 · TEK17 §10-2",
        "tb_ref": "REFERENCIAS: SINTEF Byggforsk 522.117 · NB Publ. 15 · EN 14933",
        "tb_stat": "ESTADO: ANTEPROYECTO (VERIFICADO 3D)",
        "tb_warn": "No apto para obra sin aprobación RIB",
        "tb_scale": "ESCALA / UNID.",
        "g01": {
            "title": "Planta General · Estructura Reforzada R8 y Paso Libre",
            "sub": "Columna maestra HEB 240 en X=0, esquina arriostrada en L, 4 vigas longitudinales continuas y escalera en X=-3,00 m",
            "scale": "1:100 · m / mm",
            "rear_rock": "TALUD DE ROCA / VALLA PERIMETRAL Y TANQUES POSTERIORES (IMG_0963 · VERIFICAR DESPEJE)",
            "exist_dock": "MUELLE EXISTENTE\n8,00 × 5,70 m\nCota prov. +1,05 m",
            "new_ext": "AMPLIACIÓN R8\n3,00 × 5,70 m (17,10 m²)\n4 vigas techo\n(incl. central Y=2,76)",
            "mid_beam": "Viga central prolongada Y=2,76 m",
            "stair_new": "Escalera\nREUBICADA\nX = -3,00",
            "thick_lbl": "THICK FRAME HEB 240\nColumna maestra X = 0",
            "dim_ext": "3,00 m (Ampliación)",
            "dim_exist": "8,00 m (Vano existente)",
            "dim_depth": "5,70 m",
            "notes": [
                ("1. VERIFICACIÓN ESTRUCTURAL 3D R8", "Sistema completo S355 verificado en 3D (PyNiteFEA): deriva longitudinal reducida un 94 % (a 8,6 mm) y utilización máxima de pilares η = 0,18 ≤ 1,00."),
                ("2. COLUMNA MAESTRA 'THICK FRAME' X=0", "En el nudo trasero (X=0,00, Y=5,60 m) se instala columna reforzada HEB 240 con placa base de gran rigidez apoyada sobre zapata ensanchada."),
                ("3. ESQUINA ARRIOSTRADA SIMÉTRICA", "• Una única cruz trasera (SHS 80×80×6) dentro del nuevo vano de 3,00 m, sin tocar el muro trasero existente.\n• Nuevo muro lateral X=-2,91 m igual al existente: poste intermedio, 2 correas continuas y 1 cruz en mitad trasera."),
                ("4. CONTINUIDAD DE CUBIERTA Y PUNTAL", "Se prolongan a ras las 4 vigas longitudinales (incluida central Y=2,76 m), más cruces de techo y nuevo puntal exterior inclinado en X=-2,91 m."),
            ],
        },
        "c01": {
            "title": "Planta de Cimentación, Corte de Asfalto y Ringmur (B35 M45)",
            "sub": "Corte con sierra, zapata corrida armada, muro perimetral en U (e = 250 mm), drenaje perimetral y anclajes M20",
            "scale": "1:50 · mm / m",
            "sawcut": "Línea de corte con sierra y demolición de asfalto (~24 m²)",
            "core": "NÚCLEO INTERIOR NETO\n2,75 × 5,20 m = 14,30 m²\n\nOpción E (Rec.): EPS S150\n(9,30 m³ + 2,86 m³ pukk)\n\nOpción M: Pukk 0/32\n(12,16 m³ / 24,8 t)",
            "drain": "Drenaje PE Ø110 + grava 16/32",
            "exist": "MUELLE\nEXISTENTE\n(Cala previa)",
            "joint": "J1 · Pasadores Ø20 c/c 300",
            "notes": [
                ("APOYO BAJO ASFALTO (TEK17 §10-2)", "Se prohíbe apoyar zapatas o ringmur sobre el asfalto existente. Cortar con sierra, excavar hasta estrato competente (cota prov. −0,45 m o roca) y verificar en H1."),
                ("ZAPATA CORRIDA Y RINGMUR EN U", "• Hormigón estructural B35 M45 (NS-EN 206, clase XD3/XF4 por hielo y sales).\n• Zapata corrida armada de 650–700 × 450 mm.\n• Ringmur perimetral e = 250 mm en los 3 bordes libres (11,7 m lineales)."),
                ("BASES B1–B6 (ANCLAJES DE ACERO)", "Pedestales reforzados con plantilla metálica pre-colado y 4× pernos M20 clase 8.8 galvanizados por pilar. Tolerancia ±3 mm."),
                ("DRENAJE PERIMETRAL Y SUBPRESIÓN", "Tubo ranurado PE 110/95 a cota de zapata en grava 16/32 y geotextil N2, conectado al drenaje del patio para evitar flotación del EPS."),
            ],
        },
        "c02": {
            "title": "Secciones Constructivas a +1,05 m · EPS S150 vs. Piedra 0/32",
            "sub": "Comparativa de capas según práctica noruega (SINTEF Byggforsk 522.117 · Statens vegvesen · EN 14933)",
            "scale": "1:25 · mm / kPa",
            "eps_hdr": "OPCIÓN E (RECOMENDADA) · RELLENO LIGERO EPS S150",
            "min_hdr": "OPCIÓN M (ALTERNATIVA) · RELLENO MINERAL PUKK 0/32",
            "subgrade": "ESTRATO PORTANTE VERIFICADO (Grava compactada / Roca)",
            "asphalt": "Asfalto\n±0,00 m",
            "pukk816": "200 mm · Cama granular drenante pukk 8/16",
            "eps_layer": "650 mm · Bloques EPS de ingeniería S150 (EN 14933)\n+ Lámina PE 0,20 mm anti-hidrocarburos",
            "eps_load": "Peso propio medio = 9,65 kPa (−56 % vs. Piedra)\nEmpuje lateral mínimo sobre ringmur",
            "min_layer": "850 mm · Piedra compactada pukk 0/32\n(tongadas de 250 mm + geotextil N2)",
            "min_load": "Peso propio medio = 22,0 kPa (2,3× EPS)\nMayor empuje lateral Ka/K0 sobre ringmur",
            "slab": "200 mm · Losa armada industrial B35 M45 (+1,05 m)",
            "exist_box": "Muelle\nexistente\n(verificar\ninterior)",
            "foot_hdr": "RESUMEN TÉCNICO DE ELECCIÓN:",
            "foot_body": "• EPS S150 reduce un 56 % la sobrecarga permanente sobre el suelo bajo el asfalto (9,65 vs. 22,0 kPa) y minimiza el riesgo de asiento diferencial junto al muelle existente.\n• En ambos sistemas el peso del nuevo pórtico metálico descarga en el ringmur/zapata cimentada bajo el asfalto, nunca sobre el relleno.",
        },
        "c03": {
            "title": "Detalles Constructivos · Junta Blindada J1 y Base de Pilar M20",
            "sub": "Detalles a escala para apiladores con ruedas de poliuretano y anclaje de pilares S355",
            "scale": "1:10 / 1:15 · mm",
            "d1_title": "D1 · JUNTA BLINDADA J1 PARA MONTACARGAS (L = 5 700 mm)",
            "d1_new": "LOSA NUEVA B35 M45 (200 mm)\nDoble malla K257 / Ø10 c/c 150",
            "d1_old": "LOSA EXISTENTE\nPerforación Ø24 + inyección epoxi",
            "d1_ang": "Doble perfil blindado L 80×80×8 galv.\n(protege arista contra ruedas PU 4–7 MPa)",
            "d1_dow": "Pasador liso Ø20 L=500 c/c 300 mm\n(manguito deslizable en lado nuevo)",
            "d1_gap": "Junta 10–15 mm\nsellado PU",
            "d2_title": "D2 · BASE DE PILAR SHS 160×160 Y ANCLAJES M20 EN RINGMUR",
            "d2_col": "Pilar SHS 160×160×8\nS355 galv. EN ISO 1461",
            "d2_bp": "Placa base 300×300×20 mm\n+ Mortero sin retracción 30 mm",
            "d2_anc": "4× Pernos anclaje M20 8.8\nhef ≥ 250 mm + plantilla",
            "d2_ped": "Pedestal integrado en Ringmur B35 M45 · Estribos Ø10 c/c 120 en zona de anclaje",
        },
        "s01": {
            "title": "Estructura Metálica R8 · Alzados Trasero y Lateral X = -2,91 m",
            "sub": "Esquina arriostrada en L (2 cruces X), columna maestra X=0, correas continuas y puntal exterior inclinado",
            "scale": "1:75 / 1:100 · m",
            "rear_title": "ALZADO INTERIOR MURO TRASERO (Y = 5,60 m · THICK FRAME Y CRUZ NUEVA)",
            "ext_base": "Ampliación 3,00 m\n(Ringmur + EPS)",
            "old_base": "Muelle existente (+1,05 m)",
            "old_post": "Poste exist.\nX = 2,12",
            "girts_lbl": "2 correas continuas\nZ = 2,09 y 3,40 m",
            "dim_new_bay": "2,91 m (1 cruz X trasera nueva)",
            "dim_old_bay": "2,12 m (Muro existente intacto)",
            "side_title": "NUEVO MURO LATERAL X = -2,91 m (IGUAL A EXISTENTE)",
            "prop_lbl": "Puntal exterior\n(igual a X = 0)",
            "front_clear": "Mitad frontal\ndespejada",
            "rear_x": "1 cruz X\ntrasera",
        },
        "s02": {
            "title": "Secuencia Constructiva Paso a Paso y Puntos de Parada (H1–H5)",
            "sub": "Orden obligatorio: primero cimentación y piso, después acero y cubierta, y por último apertura del muro X=0",
            "scale": "Diagrama de Fases (Pasos 1–4)",
            "phases": [
                ("PASO 1 · IMPLANTACIÓN Y CIMENTACIÓN", "Jornadas J01–J05 · Muelle DHL operativo",
                 "• Levantamiento, detección de cables y cala (H1).\n• Desmontaje de escalera X=0 y despeje patio.\n• Corte de asfalto, excavación y drenaje PE Ø110.\n• Zapata corrida armada y ringmur en U B35 M45.\n• El muro actual X=0 PERMANECE CERRADO E INTACTO."),
                ("PASO 2 · RELLENO, LOSA Y JUNTA J1", "Jornadas J06–J09 + Curado (~10 d) · H2–H3",
                 "• Relleno ligero EPS S150 + pukk 8/16 (o pukk 0/32).\n• Pasadores Ø20 epoxi y perfiles blindados junta J1.\n• Losa armada 200 mm (+1,05 m), fratasado y curado.\n• Reinstalación de escalera en nuevo borde X=-3,00 m.\n• Aceptación resistencia (≥70 % fck) y pernos M20 (H3)."),
                ("PASO 3 · MONTAJE DE ACERO Y CUBIERTA", "Jornadas J10–J13 · Hold Point H4 previo a apertura",
                 "• Izado con grúa de pilares, 4 vigas y puntal exterior.\n• Montaje de esquina arriostrada en L (2 cruces X).\n• Cubierta autoportante TRP 130 y nuevo muro lateral.\n• Inspección RIB (H4): confirma estabilidad 3D ANTES de tocar el muro X=0."),
                ("PASO 4 · APERTURA X=0 Y ENTREGA DHL", "Jornadas J14–J16 · Solo ~10 h cierre total · H5",
                 "• Electricista NEK 400 traslada cargadores y LED.\n• Retiro selectivo de chapa, correas, poste y cruz en X=0 (se conservan pilares principales).\n• Sellado J1, prueba de montacargas cargado y entrega FDV a DHL (H5)."),
            ],
            "hp_hdr": "PUNTOS DE PARADA OBLIGATORIOS (HOLD POINTS · RIB / CONTRATISTA):",
            "hp_body": "H1: Cala y estrato portante antes de excavar  |  H2: Armadura, anclajes M20 y J1 antes de colar  |  H3: Hormigón ≥70 % fck antes de acero  |  H4: Estabilidad 3D verificada antes de abrir X=0  |  H5: Prueba montacargas y FDV.",
        },
        "dxf_layers": {
            "AXES": "EJES", "ASPHALT": "ASFALTO_CORTE", "FOOT": "ZAPATA_CORRIDA", "RING": "RINGMUR_B35",
            "EPS": "RELLENO_EPS", "SLAB": "LOSA_B35", "JOINT": "JUNTA_BLINDADA_J1",
            "STEEL": "ACERO_S355", "THICK": "THICK_FRAME_R8", "STAIR": "ESCALERA_REUBICADA", "TEXT": "TEXTOS",
            "TITLE": "KJERREIDVIKA R8 · AMPLIACION 3000 x 5700 mm · COTA +1050 mm",
        },
    },
}


def setup_sheet(c: dict, sheet_code: str, title: str, subtitle: str, scale_note: str):
    fig = plt.figure(figsize=(A3_W, A3_H), facecolor="white")
    border = fig.add_axes([0.025, 0.035, 0.95, 0.93])
    border.set_xlim(0, 400)
    border.set_ylim(0, 276)
    border.axis("off")
    border.add_patch(Rectangle((0, 0), 400, 276, fill=False, edgecolor=C_DARK, lw=1.4))
    border.add_patch(Rectangle((0, 256), 400, 20, facecolor=C_DARK, edgecolor=C_DARK))
    border.text(8, 267.5, f"{c['banner_prefix']} · {title.upper()}", color="white", fontsize=11.6, fontweight="bold", va="center")
    border.text(8, 260.2, subtitle, color="#cde0eb", fontsize=8.4, va="center")
    border.text(392, 267.5, f"{c['sheet_lbl']} {sheet_code}", color="white", fontsize=11.6, fontweight="bold", ha="right", va="center")
    border.text(392, 260.2, c["rev_lbl"], color="#cde0eb", fontsize=7.9, ha="right", va="center")

    border.add_patch(Rectangle((0, 0), 400, 18, facecolor="#f3f6f8", edgecolor=C_DARK, lw=0.9))
    for x in (115, 232, 316, 360):
        border.plot([x, x], [0, 18], color=C_DARK, lw=0.8)
    border.text(5, 11.5, c["tb_proj"], fontsize=7.6, fontweight="bold", color=C_DARK)
    border.text(5, 4.5, c["tb_loc"], fontsize=7.1, color="#4a5d6b")
    border.text(120, 11.5, c["tb_std"], fontsize=7.3, fontweight="bold", color=C_DARK)
    border.text(120, 4.5, c["tb_ref"], fontsize=7.0, color="#4a5d6b")
    border.text(237, 11.5, c["tb_stat"], fontsize=7.2, fontweight="bold", color=C_ACCENT)
    border.text(237, 4.5, c["tb_warn"], fontsize=7.0, color="#4a5d6b")
    border.text(321, 11.5, c["tb_scale"], fontsize=7.1, fontweight="bold", color=C_DARK)
    border.text(321, 4.5, scale_note, fontsize=7.1, color="#4a5d6b")
    border.text(380, 9, sheet_code, fontsize=11, fontweight="bold", color=C_ACCENT, ha="center", va="center")
    return fig, border


def dim_h(ax, x1, x2, y, label, color=C_DARK, fontsize=7.8):
    ax.annotate("", xy=(x1, y), xytext=(x2, y), arrowprops=dict(arrowstyle="<->", color=color, lw=0.9))
    ax.text((x1 + x2) / 2, y + 0.14, label, ha="center", va="bottom", fontsize=fontsize, fontweight="bold", color=color)


def dim_v(ax, x, y1, y2, label, color=C_DARK, fontsize=7.8):
    ax.annotate("", xy=(x, y1), xytext=(x, y2), arrowprops=dict(arrowstyle="<->", color=color, lw=0.9))
    ax.text(x - 0.14, (y1 + y2) / 2, label, ha="right", va="center", rotation=90, fontsize=fontsize, fontweight="bold", color=color)


def draw_g01(pdf, c: dict):
    g = c["g01"]
    fig, _ = setup_sheet(c, "G-01", g["title"], g["sub"], g["scale"])
    ax = fig.add_axes([0.045, 0.14, 0.62, 0.72])
    ax.set_xlim(-5.5, 9.5)
    ax.set_ylim(-3.2, 7.6)
    ax.set_aspect("equal")
    ax.axis("off")

    ax.add_patch(Rectangle((-5.4, 5.75), 14.8, 1.75, facecolor="#edf1f4", edgecolor="#95a5b0", hatch="///", lw=0.7))
    ax.text(2.0, 6.65, g["rear_rock"], ha="center", va="center", fontsize=7.4, fontweight="bold", color=C_RED)

    ax.add_patch(Rectangle((0, 0), 8.0, 5.7, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.4))
    ax.text(4.2, 3.65, g["exist_dock"], ha="center", va="center", fontsize=8.8, fontweight="bold", color=C_DARK)

    ax.add_patch(Rectangle((-3.0, 0), 3.0, 5.7, facecolor="#dfeff6", edgecolor=C_ACCENT, lw=1.8))
    ax.text(-1.5, 3.72, g["new_ext"], ha="center", va="center", fontsize=7.9, fontweight="bold", color=C_ACCENT)

    ax.plot([-2.91, 8.0], [2.76, 2.76], color=C_STEEL, ls="-.", lw=1.5)
    ax.text(-1.45, 2.48, g["mid_beam"], ha="center", fontsize=6.6, fontweight="bold", color=C_STEEL)

    ax.add_patch(Rectangle((-3.45, -1.65), 0.90, 1.65, facecolor="#dcf2e7", edgecolor=C_GREEN, lw=1.2))
    ax.text(-3.0, -0.85, g["stair_new"], ha="center", va="center", fontsize=6.6, color=C_GREEN, fontweight="bold")
    ax.plot([0, 0], [0, 5.7], color=C_GOLD, lw=3.2)

    for cx, cy, sz, col in (
        (0.0, 5.58, 0.34, C_RED),
        (0.0, 0.05, 0.26, C_DARK),
        (2.12, 5.58, 0.20, C_DARK),
        (-2.91, 5.58, 0.24, C_ACCENT),
        (-2.91, 2.815, 0.20, C_ACCENT),
        (-2.91, 0.05, 0.24, C_ACCENT),
        (8.0, 0.05, 0.24, C_DARK),
        (8.0, 5.58, 0.24, C_DARK),
    ):
        ax.add_patch(Rectangle((cx - sz / 2, cy - sz / 2), sz, sz, facecolor=col, edgecolor="black", lw=0.8))

    ax.annotate(g["thick_lbl"], xy=(0.0, 5.58), xytext=(1.9, 4.55),
                fontsize=7.4, fontweight="bold", color=C_RED, arrowprops=dict(arrowstyle="->", color=C_RED, lw=1.2))

    dim_h(ax, -3.0, 0.0, 6.05, g["dim_ext"], C_ACCENT)
    dim_h(ax, 0.0, 8.0, 6.05, g["dim_exist"], C_DARK)
    dim_v(ax, -3.55, 0.0, 5.7, g["dim_depth"], C_DARK)

    notes = fig.add_axes([0.685, 0.14, 0.275, 0.72])
    notes.axis("off")
    y = 0.96
    for h, body in g["notes"]:
        notes.text(0.0, y, h, fontsize=8.3, fontweight="bold", color=C_ACCENT, va="top")
        y -= 0.044
        wrapped = "\n".join(textwrap.fill(line, width=54) for line in body.splitlines())
        notes.text(0.0, y, wrapped, fontsize=7.3, color="#1f2d36", va="top", linespacing=1.32)
        y -= 0.195

    pdf.savefig(fig)
    plt.close(fig)


def draw_c01(pdf, c: dict):
    t = c["c01"]
    fig, _ = setup_sheet(c, "C-01", t["title"], t["sub"], t["scale"])
    ax = fig.add_axes([0.045, 0.14, 0.60, 0.72])
    ax.set_xlim(-4.3, 2.2)
    ax.set_ylim(-1.2, 6.7)
    ax.set_aspect("equal")
    ax.axis("off")

    ax.add_patch(Rectangle((-3.55, -0.55), 3.60, 6.75, facecolor="#eef3f6", edgecolor=C_RED, ls="--", lw=1.2))
    ax.text(-1.75, -0.78, t["sawcut"], ha="center", fontsize=7.4, color=C_RED, fontweight="bold")

    ax.add_patch(Rectangle((-3.20, -0.25), 3.20, 0.70, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))
    ax.add_patch(Rectangle((-3.20, 0.45), 0.65, 4.80, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))
    ax.add_patch(Rectangle((-3.20, 5.25), 3.20, 0.65, facecolor=C_FOOT, edgecolor=C_DARK, lw=0.9))

    ax.add_patch(Rectangle((-3.00, 0.00), 2.98, 0.25, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))
    ax.add_patch(Rectangle((-3.00, 0.25), 0.25, 5.20, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))
    ax.add_patch(Rectangle((-3.00, 5.45), 2.98, 0.25, facecolor=C_CONC, edgecolor=C_DARK, lw=1.4, hatch="///"))

    ax.add_patch(Rectangle((-2.75, 0.25), 2.73, 5.20, facecolor="#e1f1f7", edgecolor=C_ACCENT, lw=1.0, ls=":"))
    ax.text(-1.38, 2.85, t["core"], ha="center", va="center", fontsize=7.8, fontweight="bold", color=C_DARK)

    ax.plot([-3.35, -3.35, -0.05], [-0.35, 6.05, 6.05], color=C_ACCENT, lw=2.2, ls="-.")
    ax.text(-3.45, 2.85, t["drain"], rotation=90, ha="right", va="center", fontsize=7.4, color=C_ACCENT, fontweight="bold")

    ax.add_patch(Rectangle((0.0, 0.0), 1.8, 5.7, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    ax.text(0.9, 2.85, t["exist"], ha="center", va="center", fontsize=8.2, color="#4a5d6b", fontweight="bold")

    ax.plot([0.0, 0.0], [0.0, 5.7], color=C_GOLD, lw=3.0)
    for y_d in [0.45, 1.05, 1.65, 2.25, 2.85, 3.45, 4.05, 4.65, 5.25]:
        ax.plot([-0.25, 0.25], [y_d, y_d], color="#8a5a00", lw=1.0)
    ax.text(0.15, 5.85, t["joint"], fontsize=7.4, color="#8a5a00", fontweight="bold")

    for lbl, (cx, cy) in (("B1", (-2.85, 0.15)), ("B2", (-2.85, 2.815)), ("B3", (-2.85, 5.55)), ("B5", (-0.18, 0.15)), ("B6", (-0.18, 5.55))):
        ax.add_patch(Rectangle((cx - 0.17, cy - 0.17), 0.34, 0.34, facecolor=C_STEEL, edgecolor="black", lw=0.9))
        ax.text(cx, cy, lbl, color="white", fontsize=6.6, fontweight="bold", ha="center", va="center")

    dim_h(ax, -3.0, 0.0, 6.32, "3 000 mm", C_ACCENT)
    dim_v(ax, -3.85, 0.0, 5.7, "5 700 mm", C_DARK)

    notes = fig.add_axes([0.665, 0.14, 0.295, 0.72])
    notes.axis("off")
    y = 0.96
    for h, b in t["notes"]:
        notes.text(0.0, y, h, fontsize=8.1, fontweight="bold", color=C_ACCENT, va="top")
        y -= 0.044
        wrapped = "\n".join(textwrap.fill(line, width=56) for line in b.splitlines())
        notes.text(0.0, y, wrapped, fontsize=7.2, color="#1f2d36", va="top", linespacing=1.32)
        y -= 0.195

    pdf.savefig(fig)
    plt.close(fig)


def draw_c02(pdf, c: dict):
    t = c["c02"]
    fig, _ = setup_sheet(c, "C-02", t["title"], t["sub"], t["scale"])

    for mode, title, left_x in (("eps", t["eps_hdr"], 0.05), ("mineral", t["min_hdr"], 0.52)):
        ax = fig.add_axes([left_x, 0.22, 0.43, 0.62])
        ax.set_xlim(-4.0, 1.3)
        ax.set_ylim(-0.85, 1.55)
        ax.set_aspect("equal")
        ax.axis("off")
        ax.set_title(title, fontsize=9.0, fontweight="bold", color=C_ACCENT if mode == "eps" else "#8a5a2b", pad=10)

        ax.add_patch(Rectangle((-3.9, -0.75), 5.1, 0.75, facecolor="#eff2f4", edgecolor="#aaa", lw=0.6))
        ax.text(-1.5, -0.60, t["subgrade"], ha="center", fontsize=7.0, color="#4a5d6b")
        ax.add_patch(Rectangle((-3.9, -0.08), 0.55, 0.08, facecolor=C_ASPHALT, edgecolor="black", lw=0.7))
        ax.text(-3.62, 0.06, t["asphalt"], ha="center", fontsize=6.6, color=C_ASPHALT, fontweight="bold")

        ax.add_patch(Rectangle((-3.20, -0.45), 0.65, 0.45, facecolor=C_FOOT, edgecolor=C_DARK, lw=1.0))
        ax.add_patch(Rectangle((-3.00, 0.00), 0.25, 0.85, facecolor=C_CONC, edgecolor=C_DARK, lw=1.2, hatch="///"))
        ax.add_patch(Circle((-3.28, -0.10), 0.07, facecolor=C_ACCENT, edgecolor="black", lw=0.7))
        ax.text(-3.28, -0.32, "PE Ø110", ha="center", fontsize=6.2, color=C_ACCENT, fontweight="bold")

        if mode == "eps":
            ax.add_patch(Rectangle((-2.75, 0.00), 2.73, 0.20, facecolor=C_STONE, edgecolor=C_DARK, lw=0.8))
            ax.add_patch(Rectangle((-2.75, 0.20), 2.73, 0.65, facecolor=C_EPS, edgecolor=C_ACCENT, lw=1.0, hatch=".."))
            ax.plot([-2.75, -0.02], [0.85, 0.85], color="black", lw=1.6)
            ax.text(-1.38, 0.10, t["pukk816"], ha="center", va="center", fontsize=7.0, fontweight="bold", color="#3b2610")
            ax.text(-1.38, 0.52, t["eps_layer"], ha="center", va="center", fontsize=7.2, fontweight="bold", color=C_DARK)
            load_txt = t["eps_load"]
        else:
            ax.add_patch(Rectangle((-2.75, 0.00), 2.73, 0.85, facecolor=C_STONE, edgecolor="#7a5229", lw=1.0, hatch="xx"))
            ax.text(-1.38, 0.42, t["min_layer"], ha="center", va="center", fontsize=7.3, fontweight="bold", color="#3b2610")
            load_txt = t["min_load"]

        ax.add_patch(Rectangle((-3.00, 0.85), 2.98, 0.20, facecolor=C_CONC, edgecolor=C_DARK, lw=1.3))
        ax.text(-1.50, 0.95, t["slab"], ha="center", va="center", fontsize=7.2, fontweight="bold", color=C_DARK)

        ax.add_patch(Rectangle((0.02, 0.00), 1.15, 1.05, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.1))
        ax.text(0.60, 0.52, t["exist_box"], ha="center", va="center", fontsize=7.0, color="#4a5d6b")
        ax.add_patch(Rectangle((-0.04, 1.00), 0.08, 0.06, facecolor=C_GOLD, edgecolor="black", lw=0.8))
        ax.text(0.0, 1.18, "J1", ha="center", fontsize=8.0, fontweight="bold", color="#9c6f0e")

        ax.text(-1.38, 1.32, load_txt, ha="center", va="center", fontsize=7.6, fontweight="bold",
                bbox=dict(boxstyle="round,pad=0.35", facecolor="#e6f2f7" if mode == "eps" else "#fdf3e7", edgecolor=C_ACCENT if mode == "eps" else "#b57c3a"))

    foot = fig.add_axes([0.05, 0.11, 0.90, 0.09])
    foot.axis("off")
    foot.add_patch(Rectangle((0, 0), 1, 1, facecolor="#f3f6f8", edgecolor="#ccd5dc", lw=0.8))
    foot.text(0.015, 0.72, t["foot_hdr"], fontsize=8.0, fontweight="bold", color=C_DARK)
    foot.text(0.015, 0.22, t["foot_body"], fontsize=7.4, color="#1f2d36")

    pdf.savefig(fig)
    plt.close(fig)


def draw_c03(pdf, c: dict):
    t = c["c03"]
    fig, _ = setup_sheet(c, "C-03", t["title"], t["sub"], t["scale"])

    ax1 = fig.add_axes([0.05, 0.18, 0.42, 0.65])
    ax1.set_xlim(-600, 600)
    ax1.set_ylim(-320, 260)
    ax1.set_aspect("equal")
    ax1.axis("off")
    ax1.set_title(t["d1_title"], fontsize=8.8, fontweight="bold", color=C_ACCENT, pad=8)

    ax1.add_patch(Rectangle((-560, -200), 552, 200, facecolor=C_CONC, edgecolor=C_DARK, lw=1.2))
    ax1.add_patch(Rectangle((8, -200), 552, 200, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    ax1.add_patch(Polygon([(-88, 0), (-8, 0), (-8, -80), (-18, -80), (-18, -10), (-88, -10)], facecolor=C_GOLD, edgecolor="black", lw=0.9))
    ax1.add_patch(Polygon([(8, 0), (88, 0), (88, -10), (18, -10), (18, -80), (8, -80)], facecolor=C_GOLD, edgecolor="black", lw=0.9))
    ax1.add_patch(Rectangle((-250, -110), 500, 20, facecolor=C_STEEL, edgecolor="black", lw=0.9))
    ax1.add_patch(Rectangle((-255, -114), 245, 28, fill=False, edgecolor=C_RED, ls="--", lw=1.1))
    ax1.plot([-540, -100], [-45, -45], color="#222", lw=1.6)
    ax1.plot([-540, -100], [-155, -155], color="#222", lw=1.6)

    ax1.text(-280, -242, t["d1_new"], ha="center", fontsize=7.4, fontweight="bold", color=C_DARK)
    ax1.text(280, -242, t["d1_old"], ha="center", fontsize=7.4, fontweight="bold", color="#4a5d6b")
    ax1.annotate(t["d1_ang"], xy=(-40, 0), xytext=(-40, 145), ha="center", fontsize=7.3, fontweight="bold", color="#8a5a00", arrowprops=dict(arrowstyle="->", color="#8a5a00"))
    ax1.annotate(t["d1_dow"], xy=(-120, -110), xytext=(-260, 55), ha="center", fontsize=7.1, fontweight="bold", color=C_STEEL, arrowprops=dict(arrowstyle="->", color=C_STEEL))
    ax1.text(0, 36, t["d1_gap"], ha="center", fontsize=6.8, color=C_RED, fontweight="bold")

    ax2 = fig.add_axes([0.53, 0.18, 0.42, 0.65])
    ax2.set_xlim(-450, 450)
    ax2.set_ylim(-500, 420)
    ax2.set_aspect("equal")
    ax2.axis("off")
    ax2.set_title(t["d2_title"], fontsize=8.8, fontweight="bold", color=C_ACCENT, pad=8)

    ax2.add_patch(Rectangle((-220, -450), 440, 420, facecolor=C_CONC, edgecolor=C_DARK, lw=1.3))
    ax2.add_patch(Rectangle((-160, -30), 320, 30, facecolor="#9da6a8", edgecolor=C_DARK, lw=0.8))
    ax2.add_patch(Rectangle((-150, 0), 300, 22, facecolor=C_STEEL, edgecolor="black", lw=1.0))
    ax2.add_patch(Rectangle((-80, 22), 160, 320, facecolor="#3f627a", edgecolor="black", lw=1.1))
    for bx in (-110, 110):
        ax2.add_patch(Rectangle((bx - 10, -280), 20, 330, facecolor=C_GOLD, edgecolor="black", lw=0.8))
        ax2.add_patch(Rectangle((bx - 22, -295), 44, 15, facecolor=C_GOLD, edgecolor="black", lw=0.8))
    ax2.add_patch(Rectangle((-175, -410), 350, 350, fill=False, edgecolor="#333", ls="--", lw=1.1))

    ax2.text(0, 200, t["d2_col"], ha="center", va="center", fontsize=7.4, color="white", fontweight="bold")
    ax2.annotate(t["d2_bp"], xy=(150, 10), xytext=(215, 110), fontsize=7.1, fontweight="bold", color=C_DARK, arrowprops=dict(arrowstyle="->", color=C_DARK))
    ax2.annotate(t["d2_anc"], xy=(110, -180), xytext=(210, -180), fontsize=7.1, fontweight="bold", color="#8a5a00", arrowprops=dict(arrowstyle="->", color="#8a5a00"))
    ax2.text(0, -480, t["d2_ped"], ha="center", fontsize=7.3, fontweight="bold", color=C_DARK)

    pdf.savefig(fig)
    plt.close(fig)


def draw_s01(pdf, c: dict):
    t = c["s01"]
    fig, _ = setup_sheet(c, "S-01", t["title"], t["sub"], t["scale"])

    ax1 = fig.add_axes([0.05, 0.17, 0.54, 0.66])
    ax1.set_xlim(-3.9, 4.8)
    ax1.set_ylim(-0.6, 7.0)
    ax1.set_aspect("equal")
    ax1.axis("off")
    ax1.set_title(t["rear_title"], fontsize=8.4, fontweight="bold", color=C_DARK)

    ax1.add_patch(Rectangle((-3.0, 0.0), 3.0, 1.05, facecolor=C_CONC, edgecolor=C_ACCENT, lw=1.3))
    ax1.add_patch(Rectangle((0.0, 0.0), 4.5, 1.05, facecolor=C_EXIST, edgecolor=C_DARK, lw=1.2))
    ax1.text(-1.5, 0.52, t["ext_base"], ha="center", va="center", fontsize=7.1, fontweight="bold", color=C_ACCENT)
    ax1.text(2.2, 0.52, t["old_base"], ha="center", va="center", fontsize=7.4, color="#4a5d6b")

    for px, w, col, lbl in (
        (-2.91, 0.16, C_STEEL, "C3 · SHS 160×8\n(H = 4 900)"),
        (0.00, 0.24, C_RED, "C1 · HEB 240\n(H = 4 900)"),
        (2.12, 0.14, "#4d5656", t["old_post"]),
        (4.29, 0.12, "#4d5656", ""),
    ):
        ax1.add_patch(Rectangle((px - w / 2, 1.05), w, 4.90, facecolor=col, edgecolor="black", lw=1.0))
        if lbl:
            ax1.text(px, 6.32 if px == 0 else 6.22, lbl, ha="center", va="bottom", fontsize=6.4, fontweight="bold", color=col)

    ax1.add_patch(Rectangle((-3.0, 5.95), 7.5, 0.22, facecolor=C_STEEL, edgecolor="black", lw=1.0))
    ax1.text(-1.45, 6.24, "B6 · IPE 220 (2 910)", ha="center", va="bottom", fontsize=6.4, fontweight="bold", color=C_STEEL)
    for zg in (2.09, 3.40):
        ax1.plot([-2.91, 4.5], [zg, zg], color=C_ACCENT, lw=2.4)
    ax1.text(3.35, 3.58, t["girts_lbl"], ha="center", fontsize=6.8, fontweight="bold", color=C_ACCENT)

    ax1.plot([-2.82, -0.12], [1.12, 5.90], color=C_RED, lw=2.3)
    ax1.plot([-2.82, -0.12], [5.90, 1.12], color=C_RED, lw=2.3)
    ax1.text(-1.48, 4.55, "X1 · SHS 80×80×6", ha="center", va="center", fontsize=6.3, fontweight="bold",
             color=C_RED, bbox=dict(facecolor="white", edgecolor=C_RED, pad=1.8))

    dim_h(ax1, -2.91, 0.0, -0.32, t["dim_new_bay"], C_RED, fontsize=7.2)
    dim_h(ax1, 0.0, 2.12, -0.32, t["dim_old_bay"], C_DARK, fontsize=7.2)
    dim_v(ax1, -3.35, 1.05, 5.95, "4 900 mm", C_DARK, fontsize=7.1)
    dim_v(ax1, -3.35, 0.00, 1.05, "1 050", C_ACCENT, fontsize=6.6)

    ax2 = fig.add_axes([0.62, 0.17, 0.34, 0.66])
    ax2.set_xlim(-4.7, 6.6)
    ax2.set_ylim(-0.6, 7.0)
    ax2.set_aspect("equal")
    ax2.axis("off")
    ax2.set_title(t["side_title"], fontsize=8.2, fontweight="bold", color=C_ACCENT)

    ax2.add_patch(Rectangle((0, 0), 5.7, 1.05, facecolor=C_CONC, edgecolor=C_ACCENT, lw=1.3))
    for py, w in ((0.0, 0.16), (2.815, 0.13), (5.58, 0.16)):
        ax2.add_patch(Rectangle((py - w / 2, 1.05), w, 5.00, facecolor=C_STEEL, edgecolor="black", lw=0.9))
    ax2.add_patch(Rectangle((-4.02, 6.05), 9.72, 0.28, facecolor=C_STEEL, edgecolor="black", lw=1.0))
    ax2.text(1.0, 6.45, "B1/B2 · IPE 300 (9 620 mm)", ha="center", va="bottom", fontsize=6.5, fontweight="bold", color=C_STEEL)
    ax2.plot([0.0, -1.45], [1.14, 6.05], color="#5d6d7e", lw=2.8)
    ax2.text(-2.35, 3.8, t["prop_lbl"], ha="center", fontsize=6.5, fontweight="bold", color="#34495e")
    for zg in (2.09, 3.40):
        ax2.plot([0.0, 5.58], [zg, zg], color=C_ACCENT, lw=2.2)
    ax2.plot([2.89, 5.49], [1.12, 5.98], color=C_RED, lw=2.1)
    ax2.plot([2.89, 5.49], [5.98, 1.12], color=C_RED, lw=2.1)
    ax2.text(1.4, 4.75, t["front_clear"], ha="center", fontsize=6.6, color="#4a5d6b")
    ax2.text(4.2, 4.75, t["rear_x"], ha="center", fontsize=6.6, fontweight="bold",
             color=C_RED, bbox=dict(facecolor="white", edgecolor=C_RED, pad=2.0))
    dim_h(ax2, -4.02, 0.0, -0.32, "4 020 mm", C_ACCENT, fontsize=6.9)
    dim_h(ax2, 0.0, 5.60, -0.32, "5 600 mm", C_DARK, fontsize=6.9)
    dim_v(ax2, 6.25, 1.05, 6.05, "5 140 / 4 900 mm", C_DARK, fontsize=6.9)

    pdf.savefig(fig)
    plt.close(fig)


def draw_s02(pdf, c: dict):
    t = c["s02"]
    fig, _ = setup_sheet(c, "S-02", t["title"], t["sub"], t["scale"])
    ax = fig.add_axes([0.04, 0.14, 0.92, 0.72])
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 70)
    ax.axis("off")

    palette = [("#edf5f9", C_ACCENT), ("#ebf6f0", C_GREEN), ("#fdf5e6", "#b07219"), ("#fcedec", C_RED)]
    for i, ((ph_title, ph_sub, ph_body), (bg, ec)) in enumerate(zip(t["phases"], palette)):
        x0 = 1 + i * 24.7
        ax.add_patch(Rectangle((x0, 20), 23.0, 46, facecolor=bg, edgecolor=ec, lw=1.6))
        ax.add_patch(Rectangle((x0, 58), 23.0, 8, facecolor=ec, edgecolor=ec))
        ax.text(x0 + 11.5, 62, ph_title, color="white", fontsize=7.4, fontweight="bold", ha="center", va="center")
        ax.text(x0 + 1.0, 55.2, textwrap.fill(ph_sub, width=32), color=ec, fontsize=6.7, fontweight="bold", va="top")
        wrapped_body = "\n".join(textwrap.fill(line, width=34, subsequent_indent="  ") for line in ph_body.splitlines())
        ax.text(x0 + 1.0, 47.8, wrapped_body, color="#1f2d36", fontsize=6.8, va="top", linespacing=1.35)
        if i < 3:
            ax.annotate("", xy=(x0 + 24.5, 43), xytext=(x0 + 23.2, 43), arrowprops=dict(arrowstyle="->", color=C_DARK, lw=2.0))

    ax.add_patch(Rectangle((1, 2), 97.5, 14, facecolor="#f3f6f8", edgecolor=C_DARK, lw=1.0))
    ax.text(2.5, 12.2, t["hp_hdr"], fontsize=7.9, fontweight="bold", color=C_DARK)
    ax.text(2.5, 5.2, t["hp_body"], fontsize=7.1, color="#1f2d36")

    pdf.savefig(fig)
    plt.close(fig)


def build_dxf(c: dict, dxf_out: Path):
    ly = c["dxf_layers"]
    doc = ezdxf.new("R2010")
    doc.units = ezdxf.units.MM
    msp = doc.modelspace()
    for name, color in (
        (ly["AXES"], 8), (ly["ASPHALT"], 1), (ly["FOOT"], 9), (ly["RING"], 7),
        (ly["EPS"], 4), (ly["SLAB"], 3), (ly["JOINT"], 2), (ly["STEEL"], 5),
        (ly["THICK"], 1), (ly["STAIR"], 6), (ly["TEXT"], 7),
    ):
        doc.layers.add(name, color=color)

    msp.add_lwpolyline([(0, 0), (8000, 0), (8000, 5700), (0, 5700), (0, 0)], dxfattribs={"layer": ly["AXES"]})
    msp.add_lwpolyline([(-3550, -550), (50, -550), (50, 6200), (-3550, 6200), (-3550, -550)], dxfattribs={"layer": ly["ASPHALT"]})
    msp.add_lwpolyline([(-3200, -250), (0, -250), (0, 450), (-2550, 450), (-2550, 5250), (0, 5250), (0, 5900), (-3200, 5900), (-3200, -250)], dxfattribs={"layer": ly["FOOT"]})
    msp.add_lwpolyline([(-3000, 0), (0, 0), (0, 250), (-2750, 250), (-2750, 5450), (0, 5450), (0, 5700), (-3000, 5700), (-3000, 0)], dxfattribs={"layer": ly["RING"]})
    msp.add_lwpolyline([(-2750, 250), (-20, 250), (-20, 5450), (-2750, 5450), (-2750, 250)], dxfattribs={"layer": ly["EPS"]})
    msp.add_line((0, 0), (0, 5700), dxfattribs={"layer": ly["JOINT"]})
    for cx, cy in ((-2910, 50), (-2910, 2815), (-2910, 5580), (0, 50), (8000, 50), (8000, 5580)):
        msp.add_lwpolyline([(cx - 80, cy - 80), (cx + 80, cy - 80), (cx + 80, cy + 80), (cx - 80, cy + 80), (cx - 80, cy - 80)], dxfattribs={"layer": ly["STEEL"]})
    msp.add_lwpolyline([(-140, 5460), (140, 5460), (140, 5700), (-140, 5700), (-140, 5460)], dxfattribs={"layer": ly["THICK"]})
    msp.add_line((-2910, 2760), (0, 2760), dxfattribs={"layer": ly["STEEL"]})
    msp.add_lwpolyline([(-3450, -1650), (-2550, -1650), (-2550, 0), (-3450, 0), (-3450, -1650)], dxfattribs={"layer": ly["STAIR"]})
    msp.add_text(ly["TITLE"], dxfattribs={"layer": ly["TEXT"], "height": 220}).set_placement((-3000, 6450))
    doc.saveas(str(dxf_out))


def build_all_drawings() -> dict:
    DRAW_DIR.mkdir(parents=True, exist_ok=True)
    results = {}
    for lang, (pdf_name, dxf_name) in OUTPUT_NAMES.items():
        c = COPY[lang]
        pdf_out = DRAW_DIR / pdf_name
        dxf_out = DRAW_DIR / dxf_name
        with PdfPages(pdf_out) as pdf:
            draw_g01(pdf, c)
            draw_c01(pdf, c)
            draw_c02(pdf, c)
            draw_c03(pdf, c)
            draw_s01(pdf, c)
            draw_s02(pdf, c)
        build_dxf(c, dxf_out)
        results[lang] = {"pdf": pdf_out.name, "pdf_bytes": pdf_out.stat().st_size, "dxf": dxf_out.name, "dxf_bytes": dxf_out.stat().st_size}

    # Sync legacy ES alias
    shutil.copy2(DRAW_DIR / OUTPUT_NAMES["es"][0], DRAW_DIR / "Kjerreidvika-R8-Planos-Ampliacion.pdf")
    shutil.copy2(DRAW_DIR / OUTPUT_NAMES["es"][1], DRAW_DIR / "Kjerreidvika-R8-Planos-Ampliacion.dxf")
    return results


if __name__ == "__main__":
    import json
    print(json.dumps(build_all_drawings(), indent=2))
