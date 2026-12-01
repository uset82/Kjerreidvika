"""Generate clean, toner-friendly, print-ready 4-page A4/A3 Landscape PDF packages
in English (EN), Norwegian Bokmål (NO), and Spanish (ES) directly answering Omar Heymans's 3 items:
  1. Relevant site photos & R8 3D reference (Page 1)
  2. Complete noted dimensions schedule of steel pillars, beams, cantilevers & bracing (Page 2)
  3. Most relevant fully dimensioned structural steel drawings: Roof/Framing Plan S-101 (Page 3)
     and Cross-Section / Rear Elevation S-102 (Page 4)
"""

from __future__ import annotations

import json
import textwrap
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages
from matplotlib.patches import FancyBboxPatch, Polygon, Rectangle
from PIL import Image, ImageDraw, ImageOps

HERE = Path(__file__).resolve().parent
R8_DIR = HERE.parent
PROJECT_DIR = R8_DIR.parent
PREVIEWS_DIR = PROJECT_DIR / "references" / "previews"
MODEL_DIR = R8_DIR / "model"
QA_DIR = PROJECT_DIR / "viewer" / "qa"

# ISO A4 Landscape in inches (297 x 210 mm) — scales 1:1 to A3 Landscape (420 x 297 mm)
PAGE_W, PAGE_H = 297.0 / 25.4, 210.0 / 25.4

# Print-first palette on pure white paper (#FFFFFF)
C_INK = "#0F1D26"
C_SUB = "#3B4F5E"
C_MUTED = "#5D7180"
C_BLUE = "#0E4F6E"
C_STEEL = "#1E4363"
C_RED = "#B52B22"
C_AMBER = "#9A6408"
C_GREEN = "#1B6947"
C_LINE = "#C8D4DE"
C_LIGHT = "#F4F7FA"
C_TINT_BLUE = "#EAF2F7"
C_TINT_RED = "#FCEEEB"
C_TINT_CONC = "#E3E9EE"
C_TINT_EXIST = "#F1F4F6"

OUTPUT_FILES = {
    "en": "Kjerreidvika-R8-Steel-Dimensions-Brief-EN.pdf",
    "no": "Kjerreidvika-R8-Stalkonstruksjon-Mal-NO.pdf",
    "es": "Kjerreidvika-R8-Dimensiones-Acero-ES.pdf",
}

COPY = {
    "en": {
        "doc_tag": "PRINTABLE STRUCTURAL STEEL BRIEF · REV. R8",
        "proj_line": "Kjerreidvika +3.00 m Dock Extension · DHL Bergen (60.33935° N, 5.24668° E)",
        "date_line": "01 Dec 2026 · Prepared by Carlos Carpio (ELINGE)",
        "foot_left": "KJERREIDVIKA R8 · S355J2 STRUCTURAL STEEL DIMENSIONS, PHOTOS & DRAWINGS · NS-EN 1993-1-1 / NS-EN 1090-2 EXC2 / ISO 1461",
        "foot_mid": "Preliminary 3D-verified geometry (+1,050 mm prov. dock) — verify site dimensions & RIB sign-off before fabrication",
        "page_fmt": "Page {p} of 4",
        "p1": {
            "badge": "SECTION 1 OF 3 · SITE & 3D PHOTOS",
            "title": "1. Relevant Site Photographs & Proposed R8 Steel Structure",
            "sub": "Existing dock framing at X = 0.00 m, roof beam alignment, laser height check (5.138 m), and matching R8 +3.00 m steel extension",
            "cards": [
                (
                    "PHOTO 01 · IMG_0971",
                    "Existing Front Elevation & Left End (X = 0.00 m)",
                    [
                        "Raised concrete dock (+1,050 mm prov. above asphalt).",
                        "4,020 mm front roof overhang with exterior prop.",
                        "Access stair relocated to new outer end X = -3,000 mm.",
                        "Left cladding opened only in Phase 4 after R8 erection.",
                    ],
                ),
                (
                    "PHOTO 02 · IMG_0949",
                    "Existing Open Loading Edge & Roof Steel Lines",
                    [
                        "Shows all 4 longitudinal roof beams (eave, front, mid, rear).",
                        "Existing roof-plane X-bracing under corrugated sheets.",
                        "Inclined prop supporting the 4,020 mm front cantilever.",
                        "All 4 beams extend 2,910 mm flush across the new bay.",
                    ],
                ),
                (
                    "PHOTO 03 · IMG_0954 + IMG_0977",
                    "Interior Wall Framing & Laser Height (5.138 m)",
                    [
                        "Laser meter (inset): 5.138 m / 5.136 m front clear height.",
                        "Existing gable: corner pillars + mid-post (Y = 2,815 mm).",
                        "Two horizontal wall girts at Z = +2,090 & +3,400 mm.",
                        "Rear-half X-brace only — replicated at X = -2,910 mm.",
                    ],
                ),
                (
                    "MODEL 04 · R8 3D STEEL",
                    "Proposed R8 +3.00 m Reinforced Steel Extension",
                    [
                        "Master column C1 (HEB 240, H = 4,900 mm) at rear X = 0.",
                        "Symmetric L-corner bracing: 2 X-braces (SHS 80×80×6).",
                        "New gable (X = -2,910): SHS 160×160×8 + IPE 300 rafter.",
                        "5,600 mm clear forklift opening over armored joint J1.",
                    ],
                ),
            ],
            "laser_lbl": "Laser: 5.138 m",
        },
        "p2": {
            "badge": "SECTION 2 OF 3 · NOTED STEEL DIMENSIONS",
            "title": "2. Noted Dimensions of Steel Pillars, Beams & Bracing (S355J2)",
            "sub": "Complete member schedule cross-referenced by Mark (C1–X3) to Drawings S-101 & S-102 · Hot-dip galvanized ISO 1461 · EXC2",
            "kpis": [
                ("EXTENSION BAY WIDTH", "2,910 mm c/c", "3,000 mm concrete slab (+17.10 m²) · Existing bay: 8,000 mm"),
                ("TOTAL STEEL ROOF DEPTH", "9,620 mm", "5,600 mm main bay + 4,020 mm front cantilever (9,800 mm sheet)"),
                ("CLEAR PILLAR HEIGHTS", "5,140 / 4,900 mm", "Front H = 5,140 mm · Mid H = 5,010 mm · Rear H = 4,900 mm (above +1,050)"),
                ("STEEL GRADE & EST. MASS", "S355J2 · ~2,150 kg", "NS-EN 10025-2 · Hot-dip galv. ISO 1461 · M20 8.8 / 10.9 bolts (BOQ P18)"),
            ],
            "headers": [
                "Mark",
                "Structural Member & Position",
                "Steel Profile",
                "Section (h×b×t mm)",
                "Length / Height",
                "Qty",
                "Elevation & Connection / Base Plate",
            ],
            "rows": [
                ("C1", "Master rear column ('Thick Frame', X=0, Y=5,600)", "HEB 240", "240 × 240 × 10/17", "H = 4,900 mm", "1", "Z=+1,050..+5,950 · Plate 340×340×30, 4×M20", "col_main"),
                ("C1-E", "Existing front corner pillar (X=0, Y=0 — retained)", "SHS 150×150*", "150 × 150 × 8*", "H = 5,140 mm", "(1 ex.)", "Retained in place · Bolted splice for B3/B4", "exist"),
                ("C2", "New front corner pillar (gable X=-2,910, Y=0)", "SHS 160×160×8", "160 × 160 × 8", "H = 5,140 mm", "1", "Z=+1,050..+6,190 · Plate 300×300×20, 4×M20", "col"),
                ("C3", "New rear corner pillar (gable X=-2,910, Y=5,600)", "SHS 160×160×8", "160 × 160 × 8", "H = 4,900 mm", "1", "Z=+1,050..+5,950 · Plate 300×300×20, 4×M20", "col"),
                ("C4", "New gable intermediate post (X=-2,910, Y=2,815)", "SHS 130×130×6.3", "130 × 130 × 6.3", "H = 5,010 mm", "1", "Z=+1,050..+6,060 · Plate 260×260×20, 4×M20", "col"),
                ("B1", "New transverse gable roof rafter (X=-2,910)", "IPE 300", "300 × 150 × 7.1/10.7", "L = 5,600 mm", "1", "Spans Y = 0..5,600 mm (2.6° roof slope)", "beam"),
                ("B2", "New front overhang cantilever rafter (X=-2,910)", "IPE 300 / 270", "300/270 × 150", "L = 4,020 mm", "1", "Cantilevers Y = 0..-4,020 mm · Propped by P1", "beam"),
                ("B3", "Extended front eave longitudinal beam (Y=-4,020)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2,910 mm", "1", "Z=+6,610 · Flush splice to existing eave beam", "beam"),
                ("B4", "Extended front main longitudinal beam (Y=+60)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2,910 mm", "1", "Z=+6,390 · Continuous across X = 0..-2,910", "beam"),
                ("B5", "Extended middle longitudinal roof beam (Y=+2,760)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2,910 mm", "1", "Z=+6,260 · Supports TRP 130 mid-span", "beam"),
                ("B6", "Extended rear longitudinal roof beam (Y=+5,600)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2,910 mm", "1", "Z=+6,150 · Framed between C1 and C3", "beam"),
                ("P1", "New exterior inclined cantilever prop (X=-2,910)", "SHS 100×100×6.3", "100 × 100 × 6.3", "L = 5,240 mm", "1", "Base Y = 0 to Y = -1,450 mm (16.0° angle)", "brace"),
                ("G1", "New rear wall horizontal girts (2 levels, Y=5,560)", "RHS 70×55×4", "70 × 55 × 4", "L = 2,990 mm", "2", "Levels Z = +2,090 & +3,400 mm (+1,040/+2,350)", "sec"),
                ("G2", "New left gable horizontal girts (2 levels, X=-2,910)", "RHS 70×55×4", "70 × 55 × 4", "L = 5,460 mm", "2", "Levels Z = +2,090 & +3,400 mm across gable", "sec"),
                ("X1 / X2", "Wall X-bracing: rear bay (X1) + gable rear half (X2)", "SHS 80×80×6", "80 × 80 × 6", "5,460 / 5,430 mm", "2 + 2", "2 X-braces (4 bars) · Gable front half clear", "brace"),
                ("X3 / J1", "Roof X-brace (X3) + Armored floor joint (J1, X=0)", "SHS 50×4 / 2×L80×8", "50×50×4 / 80×80×8", "6,130 / 5,700 mm", "2 + 1", "Roof diaphragm + Ø20 epoxy dowels @ 300 mm", "sec"),
            ],
            "note": "* Existing steel sections at X = 0 (C1-E, existing rafter & longitudinal beams) to be caliper-verified on site prior to shop splice fabrication.",
        },
        "p3": {
            "badge": "SECTION 3A OF 3 · DRAWING S-101 (PLAN)",
            "title": "3A. Structural Steel Roof & Column Framing Plan (Sheet S-101 · Scale ~1:75)",
            "sub": "All dimensions in mm · Shows new 2,910 mm steel extension (3,000 mm slab), 4,020 mm front cantilever, and adjacent 8,000 mm bay",
            "new_slab": "NEW CONCRETE DOCK\n3,000 × 5,700 mm (+1,050)",
            "old_slab": "EXISTING CONCRETE DOCK\n8,000 × 5,700 mm (+1,050)",
            "cant_zone": "FRONT ROOF CANTILEVER OVERHANG (4,020 mm CLEAR OVER TRUCK APRON)",
            "stair": "Stair\n900×1,650\n(X=-3,000)",
            "open_lbl": "CLEAR OPENING X = 0\n5,600 mm (Joint J1)",
            "dim_ext_slab": "3,000 mm (New Slab)",
            "dim_exist_bay": "8,000 mm (Existing Bay 1)",
            "dim_steel_bay": "2,910 mm (Steel c/c)",
            "dim_cant": "4,020 mm (Cantilever)",
            "dim_b1": "2,760 mm",
            "dim_b2": "2,840 mm",
            "dim_tot_y": "9,620 mm (Total Steel Frame Depth)",
            "key_hdr": "KEY TO STEEL MARKS (S355J2)",
            "key_items": [
                ("C1", "HEB 240 (H = 4,900 mm)", "Master rear column at X = 0"),
                ("C1-E", "Exist. SHS 150 (H = 5,140)", "Retained front post at X = 0"),
                ("C2 / C3", "2× SHS 160×160×8", "New gable corners (5,140 / 4,900)"),
                ("C4", "SHS 130×130×6.3 (H = 5,010)", "New gable mid-post (Y = 2,815)"),
                ("B1", "IPE 300 (L = 5,600 mm)", "New transverse gable rafter"),
                ("B2", "IPE 300/270 (L = 4,020 mm)", "New front overhang cantilever"),
                ("B3 / B6", "2× IPE 220 (L = 2,910 mm)", "Eave & rear roof beams"),
                ("B4 / B5", "2× IPE 270 (L = 2,910 mm)", "Front & middle roof beams"),
                ("P1", "SHS 100×100×6.3 (L = 5,240)", "Exterior inclined prop (dY = 1,450)"),
                ("X1 / X2", "4× SHS 80×80×6 (2 X-braces)", "L-corner wind bracing core"),
                ("X3", "2× SHS 50×50×4 (L = 6,130)", "New roof diaphragm X-brace"),
                ("J1", "2× L 80×80×8 (L = 5,700)", "Armored forklift slab joint"),
            ],
            "verif_hdr": "3D STRUCTURAL CHECK (R8)",
            "verif_body": "• Longitudinal wind drift: 8.6 mm (-94% vs unbraced)\n• Max column utilization (C1): η = 0.18 ≤ 1.00\n• Roof cladding: Self-supporting TRP 130 (t = 0.9 mm)",
        },
        "p4": {
            "badge": "SECTION 3B OF 3 · DRAWING S-102 (ELEVATIONS)",
            "title": "3B. Dimensioned Gable Cross-Section (X = -2,910) & Rear Elevation (Y = 5,600)",
            "sub": "All dimensions in mm · Elevations referenced to yard asphalt (±0 mm) and provisional dock surface (+1,050 mm)",
            "sec_title": "TRANSVERSE SECTION A–A · NEW LEFT GABLE (X = -2,910 mm)",
            "rear_title": "INTERIOR ELEVATION B–B · REAR WALL (Y = 5,600 mm)",
            "asphalt": "Yard Asphalt ±0",
            "dock_fill": "B35 Slab (200) + EPS S150 (650)\n+ Ringmur (250) · Dock +1,050",
            "foot_lbl": "Strip Footing -450",
            "front_open": "FRONT HALF\nCLEAR / OPEN\n(2,815 mm)",
            "rear_braced": "X2 · SHS 80×80×6\nL = 5,430 mm",
            "prop_call": "P1 · SHS 100×100×6.3\nL = 5,240 mm (16°)",
            "b2_call": "B2 · IPE 300/270 (L = 4,020)",
            "b1_call": "B1 · IPE 300 (L = 5,600 mm · 2.6°) + TRP 130",
            "girt_call": "Girts G1 · RHS 70×55×4\nZ = +2,090 & +3,400 mm",
            "x1_call": "X1 · 2× SHS 80×80×6\nL = 5,460 mm",
            "untouched": "Existing Rear Wall\n(Untouched)",
            "dim_front_c2": "5,140 mm (Front C2)",
            "dim_rear_c3": "4,900 mm (Rear C3)",
            "dim_new_bay": "2,910 mm (New Bay)",
            "dim_exist_bay": "2,120 mm (Exist.)",
            "c1_lbl": "C1 · HEB 240\n(Thick Frame)",
            "base_hdr": "ANCHORAGE & BASE PLATE SPECIFICATION (BASES C1–C4 ON B35 M45 RINGMUR)",
            "base_lines": [
                "• Master Column C1 (HEB 240): Base plate 340 × 340 × 30 mm S355J2 + 30 mm non-shrink grout + 4× M20 grade 8.8 galv. anchors (hef ≥ 250 mm).",
                "• Corner Pillars C2 & C3 (SHS 160×160×8): Base plate 300 × 300 × 20 mm S355J2 + 30 mm grout + 4× M20 8.8 anchors on reinforced pedestal.",
                "• Gable Mid-Post C4 (SHS 130×130×6.3): Base plate 260 × 260 × 20 mm S355J2 + 4× M20 8.8 anchors · All bolts set in steel template pre-pour (±3 mm).",
            ],
        },
    },
    "no": {
        "doc_tag": "UTSKRIFTSVENNLIG STÅLOVERSIKT · REV. R8",
        "proj_line": "Kjerreidvika +3,00 m rampeutvidelse · DHL Bergen (60.33935° N, 5.24668° E)",
        "date_line": "01. des. 2026 · Utarbeidet av Carlos Carpio (ELINGE)",
        "foot_left": "KJERREIDVIKA R8 · STÅLKONSTRUKSJON S355J2 MÅL, BILDER OG TEGNINGER · NS-EN 1993-1-1 / NS-EN 1090-2 EXC2 / ISO 1461",
        "foot_mid": "Foreløpig 3D-verifisert geometri (rampekote +1 050 mm) — kontrollmåles på plassen og godkjennes av RIB før produksjon",
        "page_fmt": "Side {p} av 4",
        "p1": {
            "badge": "DEL 1 AV 3 · BILDER OG 3D-MODELL",
            "title": "1. Relevante bilder fra stedet og foreslått stålbygg (R8)",
            "sub": "Eksisterende bæresystem ved X = 0,00 m, takbjelker, lasermåling av fri høyde (5,138 m) og ny 3,00 m stålkonstruksjon",
            "cards": [
                (
                    "BILDE 01 · IMG_0971",
                    "Eksisterende front og venstre gavl (X = 0,00 m)",
                    [
                        "Opphøyd betongrampe (+1 050 mm foreløpig over asfalt).",
                        "4 020 mm takutstikk i front med utvendig skråstiver.",
                        "Adkomsttrapp flyttes til ny yttergavl X = -3 000 mm.",
                        "Kledning i X = 0 åpnes først i Fase 4 etter stålmontasje.",
                    ],
                ),
                (
                    "BILDE 02 · IMG_0949",
                    "Åpen lasterampekant og eksisterende takbjelker",
                    [
                        "Viser alle 4 langsgående takbjelker (forkant, front, midt, bak).",
                        "Eksisterende takvindkryss under profilerte takplater.",
                        "Utvendig skråstiver som bærer 4 020 mm takutkraging.",
                        "Alle 4 bjelker forlenges 2 910 mm i flukt over nytt felt.",
                    ],
                ),
                (
                    "BILDE 03 · IMG_0954 + IMG_0977",
                    "Innvendig gavlvegg og lasermåling (5,138 m)",
                    [
                        "Lasermåler (innfelt): 5,138 m / 5,136 m fri høyde i front.",
                        "Eksisterende gavl: hjørnesøyler + mellomsøyle (Y = 2 815).",
                        "To gjennomgående veggåser på Z = +2 090 og +3 400 mm.",
                        "Kun ett vindkryss bak — kopieres eksakt ved X = -2 910.",
                    ],
                ),
                (
                    "MODELL 04 · R8 STÅLBYGG",
                    "Foreslått +3,00 m forsterket stålkonstruksjon (R8)",
                    [
                        "Hovedsøyle C1 (HEB 240, H = 4 900 mm) bak i X = 0.",
                        "Symmetrisk L-avstivning: 2 vindkryss (SHS 80×80×6).",
                        "Ny gavl (X = -2 910): SHS 160×160×8 + IPE 300 takbjelke.",
                        "5 600 mm fri gjennomkjøring over pansret fuge J1.",
                    ],
                ),
            ],
            "laser_lbl": "Laser: 5,138 m",
        },
        "p2": {
            "badge": "DEL 2 AV 3 · MÅLSATT STÅLTABELL",
            "title": "2. Målsatte dimensjoner for stålsøyler, bjelker og avstivning (S355J2)",
            "sub": "Komplett profil- og kappliste med posisjonsnummer (C1–X3) knyttet til tegning S-101 og S-102 · Varmforsinket ISO 1461 · EXC2",
            "kpis": [
                ("NYTT STÅLFELT (BREDDE)", "2 910 mm c/c", "3 000 mm betongdekke (+17,10 m²) · Eksisterende felt: 8 000 mm"),
                ("TOTAL TAKDYBDE STÅL", "9 620 mm", "5 600 mm hovedspenn + 4 020 mm takutkraging (9 800 mm takplate)"),
                ("FRI SØYLEHØYDE", "5 140 / 4 900 mm", "Front H = 5 140 mm · Midt H = 5 010 mm · Bak H = 4 900 mm (over +1 050)"),
                ("STÅLKVALITET OG VEKT", "S355J2 · ~2 150 kg", "NS-EN 10025-2 · Varmforsinket ISO 1461 · Bolter M20 8.8 / 10.9 (Post P18)"),
            ],
            "headers": [
                "Pos.",
                "Bygningsdel og plassering",
                "Stålprofil",
                "Tverrsnitt (h×b×t mm)",
                "Lengde / Høyde",
                "Ant.",
                "Kote og knutepunkt / fotplate",
            ],
            "rows": [
                ("C1", "Hovedsøyle bak ('Thick Frame', X=0, Y=5 600)", "HEB 240", "240 × 240 × 10/17", "H = 4 900 mm", "1", "Z=+1 050..+5 950 · Fotpl. 340×340×30, 4×M20", "col_main"),
                ("C1-E", "Eksisterende fremre søyle (X=0, Y=0 — beholdes)", "SHS 150×150*", "150 × 150 × 8*", "H = 5 140 mm", "(1 eks.)", "Beholdes på plass · Boltet skjøt for B3/B4", "exist"),
                ("C2", "Ny fremre hjørnesøyle (gavl X=-2 910, Y=0)", "SHS 160×160×8", "160 × 160 × 8", "H = 5 140 mm", "1", "Z=+1 050..+6 190 · Fotpl. 300×300×20, 4×M20", "col"),
                ("C3", "Ny bakre hjørnesøyle (gavl X=-2 910, Y=5 600)", "SHS 160×160×8", "160 × 160 × 8", "H = 4 900 mm", "1", "Z=+1 050..+5 950 · Fotpl. 300×300×20, 4×M20", "col"),
                ("C4", "Ny mellomsøyle i gavlvegg (X=-2 910, Y=2 815)", "SHS 130×130×6.3", "130 × 130 × 6.3", "H = 5 010 mm", "1", "Z=+1 050..+6 060 · Fotpl. 260×260×20, 4×M20", "col"),
                ("B1", "Ny tverrgående hovedtakbjelke i gavl (X=-2 910)", "IPE 300", "300 × 150 × 7.1/10.7", "L = 5 600 mm", "1", "Spenn Y = 0..5 600 mm (takfall ca. 2,6°)", "beam"),
                ("B2", "Ny utkraget takbjelke i front (X=-2 910)", "IPE 300 / 270", "300/270 × 150", "L = 4 020 mm", "1", "Utkraging Y = 0..-4 020 mm · Støttes av P1", "beam"),
                ("B3", "Forlenget forkantbjelke ved takutstikk (Y=-4 020)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2 910 mm", "1", "Z=+6 610 · Skjøtes i flukt ved X = 0", "beam"),
                ("B4", "Forlenget fremre langsgående takbjelke (Y=+60)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2 910 mm", "1", "Z=+6 390 · Kontinuerlig over X = 0..-2 910", "beam"),
                ("B5", "Forlenget midtre langsgående takbjelke (Y=+2 760)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2 910 mm", "1", "Z=+6 260 · Bærer TRP 130 takplater i midtfelt", "beam"),
                ("B6", "Forlenget bakre langsgående takbjelke (Y=+5 600)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2 910 mm", "1", "Z=+6 150 · Innspent mellom C1 og C3", "beam"),
                ("P1", "Ny utvendig skråstiver for takutstikk (X=-2 910)", "SHS 100×100×6.3", "100 × 100 × 6.3", "L = 5 240 mm", "1", "Fra fot Y = 0 til Y = -1 450 mm (16,0° vinkel)", "brace"),
                ("G1", "Nye horisontale veggåser bak (2 høyder, Y=5 560)", "RHS 70×55×4", "70 × 55 × 4", "L = 2 990 mm", "2", "Kote Z = +2 090 og +3 400 mm (+1 040/+2 350)", "sec"),
                ("G2", "Nye horisontale veggåser gavl (2 høyder, X=-2 910)", "RHS 70×55×4", "70 × 55 × 4", "L = 5 460 mm", "2", "Kote Z = +2 090 og +3 400 mm langs ny gavl", "sec"),
                ("X1 / X2", "Vindkryss i vegg: bakfelt (X1) + bakre gavl (X2)", "SHS 80×80×6", "80 × 80 × 6", "5 460 / 5 430 mm", "2 + 2", "2 vindkryss (4 stenger) · Fremre gavl åpen", "brace"),
                ("X3 / J1", "Takvindkryss (X3) + Pansret truckfuge (J1, X=0)", "SHS 50×4 / 2×L80×8", "50×50×4 / 80×80×8", "6 130 / 5 700 mm", "2 + 1", "Takskive + glatte dybler Ø20 c/c 300 mm", "sec"),
            ],
            "note": "* Eksisterende profiler ved X = 0 (C1-E, eksisterende takbjelke og langsgående bjelker) kontrollmåles med skyvelære før verkstedproduksjon.",
        },
        "p3": {
            "badge": "DEL 3A AV 3 · TEGNING S-101 (PLAN)",
            "title": "3A. Målsatt tak- og søyleplan for stålkonstruksjon (Tegning S-101 · Målestokk ~1:75)",
            "sub": "Alle mål i mm · Viser nytt 2 910 mm stålfelt (3 000 mm dekke), 4 020 mm takutkraging i front og tilstøtende 8 000 mm felt",
            "new_slab": "NYTT BETONGDEKKE\n3 000 × 5 700 mm (+1 050)",
            "old_slab": "EKSISTERENDE RAMPE\n8 000 × 5 700 mm (+1 050)",
            "cant_zone": "FRITT TAKUTSTIKK / UTKRAGING I FRONT (4 020 mm OVER KJØREAREAL)",
            "stair": "Trapp\n900×1 650\n(X=-3 000)",
            "open_lbl": "FRI KJØREÅPNING X = 0\n5 600 mm (Fuge J1)",
            "dim_ext_slab": "3 000 mm (Nytt dekke)",
            "dim_exist_bay": "8 000 mm (Eksisterende felt 1)",
            "dim_steel_bay": "2 910 mm (Stål c/c)",
            "dim_cant": "4 020 mm (Utkrager)",
            "dim_b1": "2 760 mm",
            "dim_b2": "2 840 mm",
            "dim_tot_y": "9 620 mm (Total dybde stålramme)",
            "key_hdr": "POSISJONSLISTE STÅL (S355J2)",
            "key_items": [
                ("C1", "HEB 240 (H = 4 900 mm)", "Forsterket hovedsøyle bak X = 0"),
                ("C1-E", "Eksist. SHS 150 (H = 5 140)", "Beholdes fremre hjørne X = 0"),
                ("C2 / C3", "2× SHS 160×160×8", "Nye hjørnesøyler (5 140 / 4 900)"),
                ("C4", "SHS 130×130×6.3 (H = 5 010)", "Ny mellomsøyle gavl (Y = 2 815)"),
                ("B1", "IPE 300 (L = 5 600 mm)", "Ny tverrgående takbjelke gavl"),
                ("B2", "IPE 300/270 (L = 4 020 mm)", "Ny utkraget takbjelke i front"),
                ("B3 / B6", "2× IPE 220 (L = 2 910 mm)", "Forkant- og bakre takbjelke"),
                ("B4 / B5", "2× IPE 270 (L = 2 910 mm)", "Fremre og midtre takbjelke"),
                ("P1", "SHS 100×100×6.3 (L = 5 240)", "Utvendig skråstiver (dY = 1 450)"),
                ("X1 / X2", "4× SHS 80×80×6 (2 kryss)", "L-avstivningshjørne i vegg"),
                ("X3", "2× SHS 50×50×4 (L = 6 130)", "Nytt takvindkryss"),
                ("J1", "2× L 80×80×8 (L = 5 700)", "Pansret truckfuge i dekke"),
            ],
            "verif_hdr": "3D-KONTROLL AV STÅLRAMME (R8)",
            "verif_body": "• Horisontalforskyvning vind: 8,6 mm (-94 %)\n• Maks. utnyttelse hovedsøyle C1: η = 0,18 ≤ 1,00\n• Taktekking: Selvbærende TRP 130 (t = 0,9 mm)",
        },
        "p4": {
            "badge": "DEL 3B AV 3 · TEGNING S-102 (SNITT / OPPRISS)",
            "title": "3B. Målsatt tverrsnitt gavl (X = -2 910) og oppriss bakvegg (Y = 5 600)",
            "sub": "Alle mål i mm · Høyder referert til eksisterende asfalt (±0 mm) og foreløpig rampekote (+1 050 mm)",
            "sec_title": "TVERRSNITT A–A · NY VENSTRE GAVLVEGG (X = -2 910 mm)",
            "rear_title": "INNVENDIG OPPRISS B–B · BAKVEGG (Y = 5 600 mm)",
            "asphalt": "Asfalt ±0",
            "dock_fill": "B35 gulv (200) + EPS S150 (650)\n+ Ringmur (250) · Kote +1 050",
            "foot_lbl": "Stripefundament -450",
            "front_open": "FREMRE HALVDEL\nÅPEN / UTEN KRYSS\n(2 815 mm)",
            "rear_braced": "X2 · SHS 80×80×6\nL = 5 430 mm",
            "prop_call": "P1 · SHS 100×100×6.3\nL = 5 240 mm (16°)",
            "b2_call": "B2 · IPE 300/270 (L = 4 020)",
            "b1_call": "B1 · IPE 300 (L = 5 600 mm · 2,6°) + TRP 130",
            "girt_call": "Veggåser G1 · RHS 70×55×4\nZ = +2 090 og +3 400 mm",
            "x1_call": "X1 · 2× SHS 80×80×6\nL = 5 460 mm",
            "untouched": "Eksisterende bakvegg\n(Urørt)",
            "dim_front_c2": "5 140 mm (Fremre C2)",
            "dim_rear_c3": "4 900 mm (Bakre C3)",
            "dim_new_bay": "2 910 mm (Nytt felt)",
            "dim_exist_bay": "2 120 mm (Eksist.)",
            "c1_lbl": "C1 · HEB 240\n(Hovedsøyle)",
            "base_hdr": "SPESIFIKASJON AV SØYLEFØTTER OG FORANKRING (C1–C4 PÅ B35 M45 RINGMUR)",
            "base_lines": [
                "• Hovedsøyle C1 (HEB 240): Fotplate 340 × 340 × 30 mm S355J2 + 30 mm krympfri understøping + 4× M20 kl. 8.8 varmforsinkede ankerbolter (hef ≥ 250 mm).",
                "• Hjørnesøyler C2 og C3 (SHS 160×160×8): Fotplate 300 × 300 × 20 mm S355J2 + 30 mm mørtel + 4× M20 8.8 ankerbolter i armert sokkel.",
                "• Mellomsøyle C4 (SHS 130×130×6.3): Fotplate 260 × 260 × 20 mm S355J2 + 4× M20 8.8 bolter · Alle boltegrupper støpes inn med stålmal (±3 mm).",
            ],
        },
    },
    "es": {
        "doc_tag": "DOSSIER IMPRIMIBLE DE ACERO · REV. R8",
        "proj_line": "Ampliación Muelle Kjerreidvika +3,00 m · DHL Bergen (60.33935° N, 5.24668° E)",
        "date_line": "01 dic 2026 · Preparado por Carlos Carpio (ELINGE)",
        "foot_left": "KJERREIDVIKA R8 · DIMENSIONES DE ACERO S355J2, FOTOS Y PLANOS · NS-EN 1993-1-1 / NS-EN 1090-2 EXC2 / ISO 1461",
        "foot_mid": "Geometría preliminar verificada en 3D (cota muelle +1.050 mm) — verificar en obra y visar por RIB antes de fabricar",
        "page_fmt": "Página {p} de 4",
        "p1": {
            "badge": "SECCIÓN 1 DE 3 · FOTOS DE OBRA Y 3D",
            "title": "1. Fotografías Relevantes del Sitio y Estructura Metálica Propuesta (R8)",
            "sub": "Estructura actual en X = 0,00 m, vigas de cubierta, medición láser (5,138 m) y ampliación metálica R8 de +3,00 m",
            "cards": [
                (
                    "FOTO 01 · IMG_0971",
                    "Alzado Frontal Actual y Cierre Izquierdo (X = 0,00 m)",
                    [
                        "Muelle elevado de hormigón (+1.050 mm prov. sobre asfalto).",
                        "Voladizo frontal de 4.020 mm con puntal inclinado exterior.",
                        "Escalera reubicada al nuevo extremo X = -3.000 mm.",
                        "Chapa X = 0 retirada solo en Fase 4 tras izar acero R8.",
                    ],
                ),
                (
                    "FOTO 02 · IMG_0949",
                    "Borde Abierto de Carga y 4 Vigas Longitudinales",
                    [
                        "Muestra las 4 líneas de vigas de techo (alero, frente, centro, fondo).",
                        "Cruces diagonales en cubierta bajo chapa autoportante.",
                        "Puntal exterior sosteniendo el voladizo de 4.020 mm.",
                        "Las 4 vigas se prolongan 2.910 mm a ras en el nuevo vano.",
                    ],
                ),
                (
                    "FOTO 03 · IMG_0954 + IMG_0977",
                    "Entramado Interior y Lectura Láser (5,138 m)",
                    [
                        "Medidor láser (recuadro): 5,138 m / 5,136 m de altura libre.",
                        "Muro actual: pilares esquineros + poste central (Y = 2.815).",
                        "Dos correas horizontales en Z = +2.090 y +3.400 mm.",
                        "Cruz única en mitad trasera — replicada en X = -2.910.",
                    ],
                ),
                (
                    "MODELO 04 · ACERO R8",
                    "Ampliación Estructural Reforzada +3,00 m (R8)",
                    [
                        "Columna maestra C1 (HEB 240, H = 4.900 mm) en fondo X = 0.",
                        "Esquina arriostrada en L: 2 cruces X (SHS 80×80×6).",
                        "Nuevo cierre (X = -2.910): SHS 160×160×8 + viga IPE 300.",
                        "Paso libre de 5.600 mm sobre junta blindada J1.",
                    ],
                ),
            ],
            "laser_lbl": "Láser: 5,138 m",
        },
        "p2": {
            "badge": "SECCIÓN 2 DE 3 · CUADRO DE PERFILES",
            "title": "2. Dimensiones Acotadas de Pilares, Vigas y Arriostramientos (S355J2)",
            "sub": "Despiece completo referenciado por marca (C1–X3) con los planos S-101 y S-102 · Galvanizado EN ISO 1461 · EXC2",
            "kpis": [
                ("ANCHO NUEVO VANO ACERO", "2.910 mm e/e", "Losa hormigón 3.000 mm (+17,10 m²) · Vano actual: 8.000 mm"),
                ("FONDO TOTAL CUBIERTA", "9.620 mm", "5.600 mm nave cubierta + 4.020 mm voladizo frontal (9.800 mm chapa)"),
                ("ALTURA LIBRE PILARES", "5.140 / 4.900 mm", "Frente H = 5.140 mm · Medio H = 5.010 mm · Fondo H = 4.900 mm (s/+1.050)"),
                ("CALIDAD Y PESO ESTIMADO", "S355J2 · ~2.150 kg", "NS-EN 10025-2 · Galv. ISO 1461 · Pernos M20 8.8 / 10.9 (Partida P18)"),
            ],
            "headers": [
                "Marca",
                "Elemento Estructural y Ubicación",
                "Perfil Acero",
                "Sección (h×b×t mm)",
                "Longitud / Altura",
                "Ud.",
                "Cota y Unión / Placa Base",
            ],
            "rows": [
                ("C1", "Columna maestra trasera ('Thick Frame', X=0, Y=5.600)", "HEB 240", "240 × 240 × 10/17", "H = 4.900 mm", "1", "Z=+1.050..+5.950 · Placa 340×340×30, 4×M20", "col_main"),
                ("C1-E", "Pilar frontal existente (X=0, Y=0 — conservado)", "SHS 150×150*", "150 × 150 × 8*", "H = 5.140 mm", "(1 ex.)", "Se conserva en sitio · Empalme B3/B4", "exist"),
                ("C2", "Pilar esquinero frontal nuevo (X=-2.910, Y=0)", "SHS 160×160×8", "160 × 160 × 8", "H = 5.140 mm", "1", "Z=+1.050..+6.190 · Placa 300×300×20, 4×M20", "col"),
                ("C3", "Pilar esquinero trasero nuevo (X=-2.910, Y=5.600)", "SHS 160×160×8", "160 × 160 × 8", "H = 4.900 mm", "1", "Z=+1.050..+5.950 · Placa 300×300×20, 4×M20", "col"),
                ("C4", "Poste intermedio lateral nuevo (X=-2.910, Y=2.815)", "SHS 130×130×6.3", "130 × 130 × 6.3", "H = 5.010 mm", "1", "Z=+1.050..+6.060 · Placa 260×260×20, 4×M20", "col"),
                ("B1", "Viga transversal principal de cubierta (X=-2.910)", "IPE 300", "300 × 150 × 7.1/10.7", "L = 5.600 mm", "1", "Luz Y = 0..5.600 mm (pendiente 2,6°)", "beam"),
                ("B2", "Viga en voladizo frontal de cubierta (X=-2.910)", "IPE 300 / 270", "300/270 × 150", "L = 4.020 mm", "1", "Vuelo Y = 0..-4.020 mm · Apoyada en P1", "beam"),
                ("B3", "Viga longitudinal de alero prolongada (Y=-4.020)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2.910 mm", "1", "Z=+6.610 · Empalme a ras en X = 0", "beam"),
                ("B4", "Viga longitudinal frontal prolongada (Y=+60)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2.910 mm", "1", "Z=+6.390 · Continua entre X = 0 y -2.910", "beam"),
                ("B5", "Viga longitudinal central prolongada (Y=+2.760)", "IPE 270", "270 × 135 × 6.6/10.2", "L = 2.910 mm", "1", "Z=+6.260 · Apoyo central chapa TRP 130", "beam"),
                ("B6", "Viga longitudinal trasera prolongada (Y=+5.600)", "IPE 220", "220 × 110 × 5.9/9.2", "L = 2.910 mm", "1", "Z=+6.150 · Conectada entre C1 y C3", "beam"),
                ("P1", "Puntal exterior inclinado de voladizo (X=-2.910)", "SHS 100×100×6.3", "100 × 100 × 6.3", "L = 5.240 mm", "1", "Base Y = 0 a Y = -1.450 mm (ángulo 16,0°)", "brace"),
                ("G1", "Correas horizontales traseras (2 niveles, Y=5.560)", "RHS 70×55×4", "70 × 55 × 4", "L = 2.990 mm", "2", "Cotas Z = +2.090 y +3.400 mm (+1.040/+2.350)", "sec"),
                ("G2", "Correas horizontales laterales (2 niveles, X=-2.910)", "RHS 70×55×4", "70 × 55 × 4", "L = 5.460 mm", "2", "Cotas Z = +2.090 y +3.400 mm en hastial", "sec"),
                ("X1 / X2", "Cruces San Andrés: fondo (X1) + lateral (X2)", "SHS 80×80×6", "80 × 80 × 6", "5.460 / 5.430 mm", "2 + 2", "2 cruces X (4 barras) · Frente lateral libre", "brace"),
                ("X3 / J1", "Cruz de techo (X3) + Junta blindada piso (J1)", "SHS 50×4 / 2×L80×8", "50×50×4 / 80×80×8", "6.130 / 5.700 mm", "2 + 1", "Diafragma techo + pasadores Ø20 c/c 300 mm", "sec"),
            ],
            "note": "* Verificar con calibre en obra las secciones existentes en X = 0 (C1-E y vigas actuales) antes de fabricar las placas de empalme.",
        },
        "p3": {
            "badge": "SECCIÓN 3A DE 3 · PLANO S-101 (PLANTA)",
            "title": "3A. Planta Acotada de Cubierta y Pilares de Acero (Plano S-101 · Escala ~1:75)",
            "sub": "Cotas en mm · Muestra vano nuevo de 2.910 mm (losa 3.000 mm), voladizo frontal de 4.020 mm y vano adyacente de 8.000 mm",
            "new_slab": "NUEVA LOSA HORMIGÓN\n3.000 × 5.700 mm (+1.050)",
            "old_slab": "MUELLE EXISTENTE\n8.000 × 5.700 mm (+1.050)",
            "cant_zone": "VOLADIZO FRONTAL DE CUBIERTA (4.020 mm LIBRES SOBRE PATIO DE MANIOBRA)",
            "stair": "Escalera\n900×1.650\n(X=-3.000)",
            "open_lbl": "PASO LIBRE X = 0\n5.600 mm (Junta J1)",
            "dim_ext_slab": "3.000 mm (Nueva losa)",
            "dim_exist_bay": "8.000 mm (Vano existente 1)",
            "dim_steel_bay": "2.910 mm (Acero e/e)",
            "dim_cant": "4.020 mm (Voladizo)",
            "dim_b1": "2.760 mm",
            "dim_b2": "2.840 mm",
            "dim_tot_y": "9.620 mm (Fondo total pórtico acero)",
            "key_hdr": "LEYENDA DE MARCAS (S355J2)",
            "key_items": [
                ("C1", "HEB 240 (H = 4.900 mm)", "Columna maestra trasera X = 0"),
                ("C1-E", "Exist. SHS 150 (H = 5.140)", "Pilar frontal conservado X = 0"),
                ("C2 / C3", "2× SHS 160×160×8", "Nuevas esquinas (5.140 / 4.900)"),
                ("C4", "SHS 130×130×6.3 (H = 5.010)", "Poste intermedio lateral (Y = 2.815)"),
                ("B1", "IPE 300 (L = 5.600 mm)", "Nueva viga transversal lateral"),
                ("B2", "IPE 300/270 (L = 4.020 mm)", "Nuevo voladizo frontal"),
                ("B3 / B6", "2× IPE 220 (L = 2.910 mm)", "Vigas de alero y trasera"),
                ("B4 / B5", "2× IPE 270 (L = 2.910 mm)", "Vigas frontal y central"),
                ("P1", "SHS 100×100×6.3 (L = 5.240)", "Puntal inclinado (dY = 1.450)"),
                ("X1 / X2", "4× SHS 80×80×6 (2 cruces)", "Núcleo arriostrado en L"),
                ("X3", "2× SHS 50×50×4 (L = 6.130)", "Cruz diafragma cubierta"),
                ("J1", "2× L 80×80×8 (L = 5.700)", "Junta blindada montacargas"),
            ],
            "verif_hdr": "VERIFICACIÓN 3D (R8)",
            "verif_body": "• Deriva longitudinal viento: 8,6 mm (-94 %)\n• Utilización pilar maestro C1: η = 0,18 ≤ 1,00\n• Cubierta: Chapa autoportante TRP 130 (e = 0,9 mm)",
        },
        "p4": {
            "badge": "SECCIÓN 3B DE 3 · PLANO S-102 (SECCIONES)",
            "title": "3B. Sección Transversal (X = -2.910) y Alzado Trasero Acotado (Y = 5.600)",
            "sub": "Cotas en mm · Niveles referidos al asfalto actual (±0 mm) y rasante provisional del muelle (+1.050 mm)",
            "sec_title": "SECCIÓN TRANSVERSAL A–A · NUEVO HASTIAL (X = -2.910 mm)",
            "rear_title": "ALZADO INTERIOR B–B · MURO TRASERO (Y = 5.600 mm)",
            "asphalt": "Asfalto ±0",
            "dock_fill": "Losa B35 (200) + EPS S150 (650)\n+ Ringmur (250) · Cota +1.050",
            "foot_lbl": "Zapata corrida -450",
            "front_open": "MITAD FRONTAL\nLIBRE / ABIERTA\n(2.815 mm)",
            "rear_braced": "X2 · SHS 80×80×6\nL = 5.430 mm",
            "prop_call": "P1 · SHS 100×100×6.3\nL = 5.240 mm (16°)",
            "b2_call": "B2 · IPE 300/270 (L = 4.020)",
            "b1_call": "B1 · IPE 300 (L = 5.600 mm · 2,6°) + TRP 130",
            "girt_call": "Correas G1 · RHS 70×55×4\nZ = +2.090 y +3.400 mm",
            "x1_call": "X1 · 2× SHS 80×80×6\nL = 5.460 mm",
            "untouched": "Muro trasero actual\n(Sin intervención)",
            "dim_front_c2": "5.140 mm (Frente C2)",
            "dim_rear_c3": "4.900 mm (Fondo C3)",
            "dim_new_bay": "2.910 mm (Nuevo)",
            "dim_exist_bay": "2.120 mm (Exist.)",
            "c1_lbl": "C1 · HEB 240\n(Thick Frame)",
            "base_hdr": "ESPECIFICACIÓN DE PLACAS BASE Y ANCLAJES (BASES C1–C4 SOBRE RINGMUR B35 M45)",
            "base_lines": [
                "• Columna maestra C1 (HEB 240): Placa base 340 × 340 × 30 mm S355J2 + 30 mm mortero sin retracción + 4× pernos M20 8.8 galv. (hef ≥ 250 mm).",
                "• Pilares esquineros C2 y C3 (SHS 160×160×8): Placa base 300 × 300 × 20 mm S355J2 + 30 mm mortero + 4× pernos M20 8.8 en pedestal armado.",
                "• Poste intermedio C4 (SHS 130×130×6.3): Placa base 260 × 260 × 20 mm S355J2 + 4× pernos M20 8.8 · Plantilla metálica previa al hormigonado (±3 mm).",
            ],
        },
    },
}


def setup_print_page(c: dict, page_num: int, badge: str, title: str, subtitle: str):
    fig = plt.figure(figsize=(PAGE_W, PAGE_H), facecolor="white")
    bg = fig.add_axes([0, 0, 1, 1], facecolor="white")
    bg.set_xlim(0, 1)
    bg.set_ylim(0, 1)
    bg.axis("off")

    # Subtle print-safe outer hairline border inside 10 mm safe zone
    bg.add_patch(Rectangle((0.034, 0.048), 0.932, 0.908, fill=False, edgecolor="#D5DFE7", lw=0.7))

    # Dynamic-width section badge
    pill_w = max(0.240, 0.0056 * len(badge) + 0.024)
    bg.add_patch(
        FancyBboxPatch(
            (0.044, 0.919),
            pill_w,
            0.023,
            boxstyle="round,pad=0.002,rounding_size=0.004",
            facecolor=C_TINT_BLUE,
            edgecolor=C_BLUE,
            lw=0.6,
        )
    )
    bg.text(0.044 + 0.5 * pill_w, 0.9305, badge, ha="center", va="center", fontsize=6.9, fontweight="bold", color=C_BLUE)

    bg.text(0.044, 0.892, title, ha="left", va="center", fontsize=11.6, fontweight="bold", color=C_INK)
    bg.text(0.044, 0.866, subtitle, ha="left", va="center", fontsize=7.4, color=C_SUB)

    # Top-right metadata stamp (wider & positioned above subtitle baseline)
    bg.add_patch(Rectangle((0.662, 0.876), 0.294, 0.068, facecolor=C_LIGHT, edgecolor=C_LINE, lw=0.7))
    bg.text(0.670, 0.930, c["doc_tag"], ha="left", va="center", fontsize=6.8, fontweight="bold", color=C_BLUE)
    bg.text(0.670, 0.909, c["proj_line"], ha="left", va="center", fontsize=6.0, color=C_INK)
    bg.text(0.670, 0.889, c["date_line"], ha="left", va="center", fontsize=6.0, color=C_MUTED)

    # Header divider line
    bg.plot([0.044, 0.956], [0.851, 0.851], color=C_BLUE, lw=1.15)

    # Bottom footer divider & text
    bg.plot([0.044, 0.956], [0.092, 0.092], color=C_LINE, lw=0.8)
    bg.text(0.044, 0.072, c["foot_left"], ha="left", va="center", fontsize=6.3, fontweight="bold", color=C_INK)
    bg.text(0.044, 0.056, c["foot_mid"], ha="left", va="center", fontsize=6.2, color=C_MUTED)
    bg.text(
        0.956,
        0.065,
        c["page_fmt"].format(p=page_num),
        ha="right",
        va="center",
        fontsize=8.2,
        fontweight="bold",
        color=C_BLUE,
    )
    return fig, bg


def prepare_card_image(img_path: Path, target_size: tuple[int, int] = (1200, 900), inset_path: Path | None = None) -> Image.Image:
    im = Image.open(img_path).convert("RGB")
    fitted = ImageOps.fit(im, target_size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    if inset_path is not None and inset_path.exists():
        ins = Image.open(inset_path).convert("RGB")
        w, h = ins.size
        ins_crop = ins.crop((int(w * 0.10), int(h * 0.34), int(w * 0.72), int(h * 0.88)))
        ins_thumb = ImageOps.fit(ins_crop, (330, 360), method=Image.Resampling.LANCZOS)
        framed = Image.new("RGB", (346, 376), (255, 255, 255))
        draw = ImageDraw.Draw(framed)
        draw.rectangle([2, 2, 343, 373], outline=(14, 79, 110), width=4)
        framed.paste(ins_thumb, (8, 8))
        fitted.paste(framed, (target_size[0] - 364, target_size[1] - 394))
    return fitted


def dim_h(ax, x1: float, x2: float, y: float, text: str, color: str = C_INK, fontsize: float = 7.0, text_dy: float = 0.14, tick_y: tuple[float, float] | None = None):
    if tick_y is not None:
        ax.plot([x1, x1], [tick_y[0], y], color=color, lw=0.55, ls=":", alpha=0.75)
        ax.plot([x2, x2], [tick_y[1], y], color=color, lw=0.55, ls=":", alpha=0.75)
    ax.annotate("", xy=(x2, y), xytext=(x1, y), arrowprops=dict(arrowstyle="<->", color=color, lw=0.95, shrinkA=0, shrinkB=0))
    ax.text(
        0.5 * (x1 + x2),
        y + text_dy,
        text,
        ha="center",
        va="bottom" if text_dy >= 0 else "top",
        fontsize=fontsize,
        fontweight="bold",
        color=color,
        bbox=dict(boxstyle="square,pad=0.10", facecolor="white", edgecolor="none", alpha=0.92),
    )


def dim_v(ax, x: float, y1: float, y2: float, text: str, color: str = C_INK, fontsize: float = 7.0, side: str = "left", tick_x: tuple[float, float] | None = None):
    if tick_x is not None:
        ax.plot([tick_x[0], x], [y1, y1], color=color, lw=0.55, ls=":", alpha=0.75)
        ax.plot([tick_x[1], x], [y2, y2], color=color, lw=0.55, ls=":", alpha=0.75)
    ax.annotate("", xy=(x, y2), xytext=(x, y1), arrowprops=dict(arrowstyle="<->", color=color, lw=0.95, shrinkA=0, shrinkB=0))
    dx = -0.18 if side == "left" else 0.18
    ax.text(
        x + dx,
        0.5 * (y1 + y2),
        text,
        ha="center",
        va="center",
        rotation=90,
        fontsize=fontsize,
        fontweight="bold",
        color=color,
        bbox=dict(boxstyle="square,pad=0.10", facecolor="white", edgecolor="none", alpha=0.92),
    )


def draw_page1_photos(c: dict):
    t = c["p1"]
    fig, bg = setup_print_page(c, 1, t["badge"], t["title"], t["sub"])

    photos = [
        prepare_card_image(PREVIEWS_DIR / "IMG_0971.jpg"),
        prepare_card_image(PREVIEWS_DIR / "IMG_0949.jpg"),
        prepare_card_image(PREVIEWS_DIR / "IMG_0954.jpg", inset_path=PREVIEWS_DIR / "IMG_0977.jpg"),
        prepare_card_image(MODEL_DIR / "R8-finished-interior-framing.png"),
    ]

    card_positions = [
        (0.044, 0.482),
        (0.510, 0.482),
        (0.044, 0.108),
        (0.510, 0.108),
    ]
    cw, ch = 0.446, 0.354

    for idx, ((cx, cy), img, (tag, heading, bullets)) in enumerate(zip(card_positions, photos, t["cards"])):
        is_model = idx == 3
        bg.add_patch(
            Rectangle(
                (cx, cy),
                cw,
                ch,
                facecolor=C_TINT_BLUE if is_model else "white",
                edgecolor=C_BLUE if is_model else C_LINE,
                lw=1.0 if is_model else 0.8,
            )
        )

        img_w = 0.242
        img_h = ch - 0.024
        ax_img = fig.add_axes([cx + 0.009, cy + 0.012, img_w, img_h])
        ax_img.imshow(img)
        ax_img.set_xticks([])
        ax_img.set_yticks([])
        for sp in ax_img.spines.values():
            sp.set_edgecolor(C_BLUE if is_model else "#9FB0BE")
            sp.set_linewidth(0.8)

        if idx == 2:
            ax_img.text(
                0.97,
                0.04,
                t["laser_lbl"],
                transform=ax_img.transAxes,
                ha="right",
                va="bottom",
                fontsize=6.6,
                fontweight="bold",
                color="white",
                bbox=dict(boxstyle="round,pad=0.20", facecolor=C_BLUE, edgecolor="white", lw=0.7),
            )

        tx = cx + img_w + 0.018
        bg.add_patch(
            FancyBboxPatch(
                (tx, cy + ch - 0.038),
                0.174,
                0.023,
                boxstyle="round,pad=0.002,rounding_size=0.003",
                facecolor=C_BLUE if is_model else C_LIGHT,
                edgecolor=C_BLUE if is_model else C_LINE,
                lw=0.6,
            )
        )
        bg.text(
            tx + 0.087,
            cy + ch - 0.0265,
            tag,
            ha="center",
            va="center",
            fontsize=6.4,
            fontweight="bold",
            color="white" if is_model else C_BLUE,
        )

        wrapped_h = textwrap.fill(heading, width=29)
        bg.text(tx, cy + ch - 0.048, wrapped_h, ha="left", va="top", fontsize=7.9, fontweight="bold", color=C_INK, linespacing=1.15)

        cur_y = cy + ch - 0.098
        for b in bullets:
            lines = textwrap.wrap(b, width=32)
            bullet_txt = "• " + "\n  ".join(lines)
            bg.text(tx, cur_y, bullet_txt, ha="left", va="top", fontsize=6.5, color=C_INK, linespacing=1.16)
            cur_y -= 0.012 + 0.0165 * len(lines)

    return fig


def draw_page2_schedule(c: dict):
    t = c["p2"]
    fig, bg = setup_print_page(c, 2, t["badge"], t["title"], t["sub"])

    kpi_w = 0.220
    gap = (0.912 - 4 * kpi_w) / 3.0
    for i, (k_lbl, k_val, k_sub) in enumerate(t["kpis"]):
        kx = 0.044 + i * (kpi_w + gap)
        ky, kh = 0.752, 0.086
        bg.add_patch(Rectangle((kx, ky), kpi_w, kh, facecolor=C_LIGHT if i > 0 else C_TINT_BLUE, edgecolor=C_BLUE if i == 0 else C_LINE, lw=0.85))
        bg.text(kx + 0.009, ky + kh - 0.016, k_lbl, ha="left", va="center", fontsize=6.4, fontweight="bold", color=C_BLUE)
        bg.text(kx + 0.009, ky + 0.044, k_val, ha="left", va="center", fontsize=10.2, fontweight="bold", color=C_INK)
        bg.text(kx + 0.009, ky + 0.015, textwrap.fill(k_sub, width=38), ha="left", va="center", fontsize=6.0, color=C_SUB, linespacing=1.12)

    tx0, ty_top = 0.044, 0.736
    tw = 0.912
    col_fracs = [0.064, 0.292, 0.128, 0.128, 0.108, 0.050, 0.230]
    col_x = [tx0]
    for f in col_fracs:
        col_x.append(col_x[-1] + tw * f)

    hdr_h = 0.035
    bg.add_patch(Rectangle((tx0, ty_top - hdr_h), tw, hdr_h, facecolor=C_INK, edgecolor=C_INK, lw=0.8))
    aligns = ["center", "left", "left", "center", "right", "center", "left"]
    for j, (hdr_txt, al) in enumerate(zip(t["headers"], aligns)):
        x_pos = (
            0.5 * (col_x[j] + col_x[j + 1])
            if al == "center"
            else (col_x[j + 1] - 0.006 if al == "right" else col_x[j] + 0.006)
        )
        bg.text(x_pos, ty_top - 0.5 * hdr_h, hdr_txt, ha=al, va="center", fontsize=6.8, fontweight="bold", color="white")

    rows = t["rows"]
    row_h = (ty_top - hdr_h - 0.124) / len(rows)

    badge_colors = {
        "col_main": (C_RED, "white"),
        "col": (C_BLUE, "white"),
        "beam": (C_STEEL, "white"),
        "brace": (C_AMBER, "white"),
        "sec": (C_GREEN, "white"),
        "exist": ("#647684", "white"),
    }

    for r_idx, row in enumerate(rows):
        mark, desc, prof, sec, length_str, qty, note, kind = row
        ry = ty_top - hdr_h - (r_idx + 1) * row_h
        row_bg = "#F8FAFC" if r_idx % 2 == 1 else "white"
        if kind == "col_main":
            row_bg = C_TINT_RED
        bg.add_patch(Rectangle((tx0, ry), tw, row_h, facecolor=row_bg, edgecolor="#DCE5EC", lw=0.55))

        for cx_div in col_x[1:-1]:
            bg.plot([cx_div, cx_div], [ry, ry + row_h], color="#E3EBF1", lw=0.45)

        b_fg, b_txt = badge_colors[kind]
        mid_y = ry + 0.5 * row_h

        bw = (col_x[1] - col_x[0]) - 0.010
        bg.add_patch(
            FancyBboxPatch(
                (col_x[0] + 0.005, mid_y - 0.010),
                bw,
                0.020,
                boxstyle="round,pad=0.001,rounding_size=0.003",
                facecolor=b_fg,
                edgecolor="none",
            )
        )
        bg.text(0.5 * (col_x[0] + col_x[1]), mid_y, mark, ha="center", va="center", fontsize=6.4, fontweight="bold", color=b_txt)

        bg.text(col_x[1] + 0.005, mid_y, desc, ha="left", va="center", fontsize=6.45, color=C_INK, fontweight="bold" if kind == "col_main" else "normal")
        bg.text(col_x[2] + 0.005, mid_y, prof, ha="left", va="center", fontsize=6.6, fontweight="bold", color=C_BLUE if kind != "col_main" else C_RED)
        bg.text(0.5 * (col_x[3] + col_x[4]), mid_y, sec, ha="center", va="center", fontsize=6.4, color=C_INK)
        bg.text(col_x[5] - 0.005, mid_y, length_str, ha="right", va="center", fontsize=6.7, fontweight="bold", color=C_INK)
        bg.text(0.5 * (col_x[5] + col_x[6]), mid_y, qty, ha="center", va="center", fontsize=6.4, fontweight="bold", color=C_INK)
        bg.text(col_x[6] + 0.005, mid_y, note, ha="left", va="center", fontsize=6.25, color=C_SUB)

    bg.add_patch(Rectangle((tx0, ty_top - hdr_h - len(rows) * row_h), tw, hdr_h + len(rows) * row_h, fill=False, edgecolor=C_INK, lw=0.85))
    bg.text(tx0, 0.106, t["note"], ha="left", va="center", fontsize=6.4, style="italic", color=C_SUB)

    return fig


def draw_page3_plan(c: dict):
    t = c["p3"]
    fig, bg = setup_print_page(c, 3, t["badge"], t["title"], t["sub"])

    ax = fig.add_axes([0.040, 0.104, 0.684, 0.736])
    ax.set_xlim(-6.1, 10.0)
    ax.set_ylim(-5.6, 8.0)
    ax.set_aspect("equal")
    ax.axis("off")

    # 1. Front cantilever roof zone (Y = -4.02..0.00, X = -3.00..8.00)
    ax.add_patch(Rectangle((-3.00, -4.02), 11.00, 4.02, facecolor="#F7FAFC", edgecolor="#94A8B8", lw=0.9, ls="--"))
    ax.text(2.85, -2.55, t["cant_zone"], ha="center", va="center", fontsize=6.5, fontweight="bold", color=C_MUTED,
            bbox=dict(boxstyle="square,pad=0.14", facecolor="#F7FAFC", edgecolor="none"))

    # 2. Concrete docks
    ax.add_patch(Rectangle((-3.00, 0.00), 3.00, 5.70, facecolor=C_TINT_BLUE, edgecolor=C_BLUE, lw=1.3))
    ax.add_patch(Rectangle((0.00, 0.00), 8.00, 5.70, facecolor=C_TINT_EXIST, edgecolor=C_INK, lw=1.1))
    ax.text(-1.48, 1.55, t["new_slab"], ha="center", va="center", fontsize=6.4, fontweight="bold", color=C_BLUE,
            bbox=dict(boxstyle="round,pad=0.16", facecolor="white", edgecolor=C_BLUE, lw=0.5, alpha=0.94), zorder=6)
    ax.text(4.35, 1.55, t["old_slab"], ha="center", va="center", fontsize=6.8, fontweight="bold", color=C_SUB,
            bbox=dict(boxstyle="round,pad=0.16", facecolor="white", edgecolor=C_LINE, lw=0.5, alpha=0.94), zorder=6)

    # 3. Relocated steel stair at X = -3.00 m
    ax.add_patch(Rectangle((-3.45, -1.65), 0.90, 1.65, facecolor="#E2F0E9", edgecolor=C_GREEN, lw=1.1, zorder=4))
    ax.annotate(t["stair"], xy=(-3.45, -0.82), xytext=(-5.85, -0.82), ha="left", va="center",
                fontsize=6.1, fontweight="bold", color=C_GREEN,
                arrowprops=dict(arrowstyle="->", color=C_GREEN, lw=0.8), zorder=8)

    # 4. Armored forklift joint J1 at X = 0.00 m (L = 5,700 mm)
    ax.plot([0.00, 0.00], [0.00, 5.70], color="#D4941A", lw=3.2, zorder=4)
    ax.text(0.22, 3.85, t["open_lbl"], ha="left", va="center", fontsize=6.4, fontweight="bold", color=C_AMBER,
            bbox=dict(boxstyle="round,pad=0.18", facecolor="#FFFDF7", edgecolor="#D4941A", lw=0.7), zorder=7)

    # 5. Transverse rafters & cantilevers
    ax.plot([-2.91, -2.91], [0.00, 5.60], color=C_STEEL, lw=3.2, zorder=5)
    ax.plot([-2.91, -2.91], [-4.02, 0.00], color=C_BLUE, lw=2.8, zorder=5)
    ax.plot([0.00, 0.00], [-4.02, 5.60], color="#6C7D8C", lw=1.8, ls="-.", zorder=3)
    ax.plot([8.00, 8.00], [-4.02, 5.60], color="#6C7D8C", lw=2.2, zorder=3)

    # 6. Four longitudinal roof beams (B3..B6)
    for by, bcol in ((-4.02, C_BLUE), (0.06, C_STEEL), (2.76, C_STEEL), (5.60, C_BLUE)):
        ax.plot([-2.91, 0.00], [by, by], color=bcol, lw=2.8, zorder=5)
        ax.plot([0.00, 8.00], [by, by], color="#7C8D9B", lw=1.6, zorder=3)

    ax.text(-1.45, -4.30, "B3 · IPE 220 (2,910)", ha="center", va="top", fontsize=6.2, fontweight="bold", color=C_BLUE)
    ax.text(-1.45, 0.30, "B4 · IPE 270 (2,910)", ha="center", va="bottom", fontsize=6.2, fontweight="bold", color=C_STEEL,
            bbox=dict(boxstyle="square,pad=0.06", facecolor="white", edgecolor="none", alpha=0.88), zorder=6)
    ax.text(-1.45, 2.94, "B5 · IPE 270 (2,910)", ha="center", va="bottom", fontsize=6.2, fontweight="bold", color=C_STEEL,
            bbox=dict(boxstyle="square,pad=0.06", facecolor="white", edgecolor="none", alpha=0.88), zorder=6)
    ax.text(-1.45, 5.18, "B6 · IPE 220 (2,910)", ha="center", va="top", fontsize=6.1, fontweight="bold", color=C_BLUE,
            bbox=dict(boxstyle="square,pad=0.06", facecolor="white", edgecolor="none", alpha=0.88), zorder=6)

    ax.annotate("B1 · IPE 300\n(L = 5,600)", xy=(-2.91, 3.85), xytext=(-5.85, 3.85),
                ha="left", va="center", fontsize=6.2, fontweight="bold", color=C_STEEL,
                arrowprops=dict(arrowstyle="->", color=C_STEEL, lw=0.8))
    ax.annotate("B2 · IPE 300/270\n(L = 4,020)", xy=(-2.91, -3.15), xytext=(-5.85, -3.15),
                ha="left", va="center", fontsize=6.2, fontweight="bold", color=C_BLUE,
                arrowprops=dict(arrowstyle="->", color=C_BLUE, lw=0.8))

    # 7. Roof diaphragm X-bracing X3
    ax.plot([-2.85, -0.06], [0.10, 5.54], color=C_GREEN, lw=1.2, ls="--", zorder=4)
    ax.plot([-2.85, -0.06], [5.54, 0.10], color=C_GREEN, lw=1.2, ls="--", zorder=4)
    ax.text(-1.45, 4.30, "X3 (Roof)", ha="center", va="center", fontsize=5.9, fontweight="bold", color=C_GREEN,
            bbox=dict(boxstyle="round,pad=0.12", facecolor="white", edgecolor=C_GREEN, lw=0.5), zorder=6)

    ax.plot([0.08, 7.92], [0.10, 5.54], color="#9AA8B4", lw=0.9, ls=":", zorder=2)
    ax.plot([0.08, 7.92], [5.54, 0.10], color="#9AA8B4", lw=0.9, ls=":", zorder=2)

    # 8. L-corner wall X-braces X1 & X2 + Prop P1
    ax.plot([-2.82, -0.14], [5.74, 5.74], color=C_RED, lw=3.5, zorder=6)
    ax.plot([-3.04, -3.04], [2.85, 5.55], color=C_RED, lw=3.5, zorder=6)
    ax.text(-1.48, 5.95, "X1 · SHS 80×80×6", ha="center", va="bottom", fontsize=6.2, fontweight="bold", color=C_RED)
    ax.annotate("X2 · SHS 80×80×6", xy=(-3.04, 4.85), xytext=(-5.85, 4.85),
                ha="left", va="center", fontsize=6.2, fontweight="bold", color=C_RED,
                arrowprops=dict(arrowstyle="->", color=C_RED, lw=0.8))

    ax.plot([-2.91, -2.91], [0.00, -1.45], color=C_AMBER, lw=3.6, zorder=6)
    ax.scatter([-2.91], [-1.45], s=24, color=C_AMBER, zorder=7)
    ax.annotate("P1 (dY=1,450)", xy=(-2.91, -1.45), xytext=(-5.85, -2.05),
                ha="left", va="center", fontsize=6.2, fontweight="bold", color=C_AMBER,
                arrowprops=dict(arrowstyle="->", color=C_AMBER, lw=0.8))

    # 9. Pillars / Columns (zero overlapping callouts)
    pillars = [
        (0.00, 5.60, 0.34, C_RED, "C1 · HEB 240", (1.25, 6.22)),
        (0.00, 0.00, 0.24, "#546573", "C1-E (Exist.)", (1.25, -0.68)),
        (-2.91, 0.00, 0.26, C_INK, "C2 · SHS 160", (-1.35, -0.82)),
        (-2.91, 5.60, 0.26, C_INK, "C3 · SHS 160", (-5.85, 5.75)),
        (-2.91, 2.815, 0.21, C_BLUE, "C4 · SHS 130", (-5.85, 2.815)),
        (2.12, 5.60, 0.20, "#647684", "", None),
        (4.29, 5.60, 0.20, "#647684", "", None),
        (6.43, 5.60, 0.20, "#647684", "", None),
        (8.00, 0.00, 0.24, "#546573", "", None),
        (8.00, 5.60, 0.24, "#546573", "", None),
    ]
    for px, py, sz, pcol, plbl, lpos in pillars:
        ax.add_patch(Rectangle((px - sz / 2, py - sz / 2), sz, sz, facecolor=pcol, edgecolor="black", lw=0.9, zorder=8))
        if plbl and lpos is not None:
            ax.annotate(
                plbl,
                xy=(px, py),
                xytext=lpos,
                ha="center" if lpos[0] > -4.0 else "left",
                va="center",
                fontsize=6.2,
                fontweight="bold",
                color=pcol,
                arrowprops=dict(arrowstyle="->", color=pcol, lw=0.75),
                zorder=9,
            )

    # 10. Two-tier dimension chains
    dim_h(ax, -2.91, 0.00, 6.72, t["dim_steel_bay"], C_BLUE, fontsize=6.7, text_dy=0.10, tick_y=(5.78, 5.78))
    dim_h(ax, -3.00, 0.00, 7.36, t["dim_ext_slab"], C_INK, fontsize=6.9, text_dy=0.10, tick_y=(5.78, 5.78))
    dim_h(ax, 0.00, 8.00, 7.36, t["dim_exist_bay"], C_SUB, fontsize=6.9, text_dy=0.10, tick_y=(5.78, 5.78))

    dim_v(ax, 8.58, -4.02, 0.00, t["dim_cant"], C_BLUE, fontsize=6.6, side="right", tick_x=(8.02, 8.02))
    dim_v(ax, 8.58, 0.00, 2.76, t["dim_b1"], C_STEEL, fontsize=6.6, side="right", tick_x=(8.02, 8.02))
    dim_v(ax, 8.58, 2.76, 5.60, t["dim_b2"], C_STEEL, fontsize=6.6, side="right", tick_x=(8.02, 8.02))
    dim_v(ax, 9.32, -4.02, 5.60, t["dim_tot_y"], C_INK, fontsize=6.9, side="right", tick_x=(8.02, 8.02))
    dim_h(ax, 0.00, 8.00, -4.98, "8,000 mm", C_SUB, fontsize=6.6, text_dy=-0.12, tick_y=(-4.04, -4.04))
    dim_h(ax, -2.91, 0.00, -4.98, "2,910 mm", C_BLUE, fontsize=6.6, text_dy=-0.12, tick_y=(-4.04, -4.04))

    # Right-hand Legend & Key Box
    kx, ky, kw, kh = 0.734, 0.110, 0.222, 0.728
    bg.add_patch(Rectangle((kx, ky), kw, kh, facecolor=C_LIGHT, edgecolor=C_LINE, lw=0.85))
    bg.add_patch(Rectangle((kx, ky + kh - 0.035), kw, 0.035, facecolor=C_INK, edgecolor=C_INK))
    bg.text(kx + 0.010, ky + kh - 0.0175, t["key_hdr"], ha="left", va="center", fontsize=6.9, fontweight="bold", color="white")

    cur_y = ky + kh - 0.054
    for mk, spec_txt, role_txt in t["key_items"]:
        bg.text(kx + 0.009, cur_y, mk, ha="left", va="top", fontsize=6.5, fontweight="bold", color=C_RED if mk == "C1" else C_BLUE)
        bg.text(kx + 0.054, cur_y, spec_txt, ha="left", va="top", fontsize=6.4, fontweight="bold", color=C_INK)
        bg.text(kx + 0.054, cur_y - 0.0165, role_txt, ha="left", va="top", fontsize=5.95, color=C_SUB)
        cur_y -= 0.043

    bg.add_patch(Rectangle((kx + 0.008, ky + 0.010), kw - 0.016, 0.126, facecolor="white", edgecolor=C_BLUE, lw=0.75))
    bg.text(kx + 0.014, ky + 0.118, t["verif_hdr"], ha="left", va="center", fontsize=6.5, fontweight="bold", color=C_BLUE)
    bg.text(kx + 0.014, ky + 0.060, t["verif_body"], ha="left", va="center", fontsize=6.05, color=C_INK, linespacing=1.30)

    return fig


def draw_page4_elevations(c: dict):
    t = c["p4"]
    fig, bg = setup_print_page(c, 4, t["badge"], t["title"], t["sub"])

    # Draw section headings cleanly in figure coordinates so equal-aspect plots never collide with header
    bg.text(0.280, 0.824, t["sec_title"], ha="center", va="center", fontsize=7.8, fontweight="bold", color=C_INK)
    bg.text(0.742, 0.824, t["rear_title"], ha="center", va="center", fontsize=7.8, fontweight="bold", color=C_INK)

    # LEFT: Transverse Cross-Section A-A at X = -2,910 mm
    ax1 = fig.add_axes([0.044, 0.252, 0.472, 0.556])
    ax1.set_xlim(-5.25, 7.35)
    ax1.set_ylim(-1.60, 7.85)
    ax1.set_aspect("equal")
    ax1.axis("off")

    ax1.plot([-4.95, 6.20], [0.00, 0.00], color="#4D5B66", lw=1.3, ls="--")
    ax1.text(-4.15, 0.15, t["asphalt"], ha="left", va="bottom", fontsize=6.0, color=C_SUB)

    ax1.add_patch(Rectangle((-0.25, -0.45), 6.15, 0.45, facecolor="#BDC8D0", edgecolor=C_INK, lw=0.9))
    ax1.text(2.80, -0.23, t["foot_lbl"], ha="center", va="center", fontsize=5.9, fontweight="bold", color=C_INK)

    ax1.add_patch(Rectangle((0.00, 0.00), 5.70, 1.05, facecolor=C_TINT_CONC, edgecolor=C_INK, lw=1.1))
    ax1.add_patch(Rectangle((0.25, 0.20), 5.20, 0.65, facecolor="#CBE6F0", edgecolor=C_BLUE, lw=0.7))
    ax1.text(2.85, 0.52, t["dock_fill"], ha="center", va="center", fontsize=5.6, fontweight="bold", color=C_INK)

    # Columns C2, C4, C3
    ax1.add_patch(Rectangle((-0.08, 1.05), 0.16, 5.14, facecolor=C_STEEL, edgecolor="black", lw=0.9, zorder=5))
    ax1.add_patch(Rectangle((2.75, 1.05), 0.13, 5.01, facecolor=C_BLUE, edgecolor="black", lw=0.85, zorder=5))
    ax1.add_patch(Rectangle((5.52, 1.05), 0.16, 4.90, facecolor=C_STEEL, edgecolor="black", lw=0.9, zorder=5))

    rafter_poly = Polygon(
        [(-4.02, 6.53), (0.00, 6.19), (5.68, 5.95), (5.68, 6.23), (0.00, 6.49), (-4.02, 6.76)],
        facecolor=C_STEEL,
        edgecolor="black",
        lw=0.95,
        zorder=6,
    )
    ax1.add_patch(rafter_poly)
    ax1.plot([-4.10, 5.76], [6.83, 6.30], color=C_BLUE, lw=2.0, zorder=7)

    # Exterior Inclined Prop P1
    ax1.plot([0.00, -1.45], [1.13, 6.32], color=C_AMBER, lw=3.0, zorder=6)

    # Horizontal Girts G2 + Rear-half X-brace X2
    for zg in (2.09, 3.40):
        ax1.plot([0.08, 5.52], [zg, zg], color=C_GREEN, lw=1.9, zorder=4)
    ax1.plot([2.88, 5.50], [1.15, 5.88], color=C_RED, lw=2.0, zorder=4)
    ax1.plot([2.88, 5.50], [5.88, 1.15], color=C_RED, lw=2.0, zorder=4)

    # Clean non-overlapping callouts on Section A-A
    ax1.text(1.40, 4.35, t["front_open"], ha="center", va="center", fontsize=5.8, fontweight="bold", color=C_MUTED)
    ax1.text(4.20, 4.55, t["rear_braced"], ha="center", va="center", fontsize=5.7, fontweight="bold", color=C_RED,
             bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor=C_RED, lw=0.6), zorder=7)

    ax1.annotate(t["prop_call"], xy=(-0.82, 4.05), xytext=(-4.05, 3.35), ha="left", va="center",
                 fontsize=5.8, fontweight="bold", color=C_AMBER,
                 bbox=dict(boxstyle="round,pad=0.12", facecolor="white", edgecolor=C_AMBER, lw=0.5),
                 arrowprops=dict(arrowstyle="->", color=C_AMBER, lw=0.8), zorder=8)

    ax1.annotate(t["b2_call"], xy=(-2.20, 6.68), xytext=(-4.05, 7.35), ha="left", va="center",
                 fontsize=6.0, fontweight="bold", color=C_BLUE,
                 arrowprops=dict(arrowstyle="->", color=C_BLUE, lw=0.8), zorder=8)

    ax1.text(2.75, 6.85, t["b1_call"], ha="center", va="bottom", fontsize=6.0, fontweight="bold", color=C_STEEL)
    ax1.annotate("C2 · SHS 160", xy=(0.08, 5.55), xytext=(1.35, 5.55), ha="center", va="center",
                 fontsize=5.9, fontweight="bold", color=C_INK, arrowprops=dict(arrowstyle="->", color=C_INK, lw=0.75))
    ax1.text(5.60, 6.42, "C3 · SHS 160", ha="center", va="bottom", fontsize=5.9, fontweight="bold", color=C_INK)

    # Dimension chains for Section A-A
    dim_h(ax1, -4.02, 0.00, -1.05, "4,020 mm", C_BLUE, fontsize=6.3, text_dy=-0.12, tick_y=(6.45, -0.45))
    dim_h(ax1, 0.00, 2.815, -1.05, "2,815 mm", C_INK, fontsize=6.3, text_dy=-0.12, tick_y=(-0.45, -0.45))
    dim_h(ax1, 2.815, 5.60, -1.05, "2,785 mm", C_INK, fontsize=6.3, text_dy=-0.12, tick_y=(-0.45, -0.45))
    dim_h(ax1, -1.45, 0.00, 1.55, "1,450", C_AMBER, fontsize=5.9, text_dy=0.08)

    dim_v(ax1, 6.35, 0.00, 1.05, "1,050", C_SUB, fontsize=6.1, side="right", tick_x=(5.72, 5.72))
    dim_v(ax1, 6.35, 1.05, 5.95, t["dim_rear_c3"], C_INK, fontsize=6.3, side="right", tick_x=(5.72, 5.72))
    dim_v(ax1, -4.55, 1.05, 6.19, t["dim_front_c2"], C_BLUE, fontsize=6.3, side="left", tick_x=(-0.12, -0.12))

    # RIGHT: Rear Wall Interior Steel Elevation B-B at Y = 5,600 mm
    ax2 = fig.add_axes([0.530, 0.252, 0.426, 0.556])
    ax2.set_xlim(-4.45, 4.15)
    ax2.set_ylim(-1.60, 7.85)
    ax2.set_aspect("equal")
    ax2.axis("off")

    ax2.plot([-3.55, 2.85], [0.00, 0.00], color="#4D5B66", lw=1.3, ls="--")
    ax2.add_patch(Rectangle((-3.00, 0.00), 3.00, 1.05, facecolor=C_TINT_BLUE, edgecolor=C_BLUE, lw=1.1))
    ax2.add_patch(Rectangle((0.00, 0.00), 2.65, 1.05, facecolor=C_TINT_EXIST, edgecolor=C_INK, lw=1.0))
    ax2.add_patch(Rectangle((-0.45, -0.45), 0.90, 0.45, facecolor="#BDC8D0", edgecolor=C_RED, lw=0.95))

    # Columns: C3, C1, Exist Rear Post 01
    ax2.add_patch(Rectangle((-2.99, 1.05), 0.16, 4.90, facecolor=C_STEEL, edgecolor="black", lw=0.9, zorder=5))
    ax2.add_patch(Rectangle((-0.12, 1.05), 0.24, 4.90, facecolor=C_RED, edgecolor="black", lw=1.0, zorder=6))
    ax2.add_patch(Rectangle((2.06, 1.05), 0.12, 4.90, facecolor="#647684", edgecolor="black", lw=0.85, zorder=4))

    # Rear roof beam B6
    ax2.add_patch(Rectangle((-3.00, 5.95), 5.65, 0.22, facecolor=C_BLUE, edgecolor="black", lw=0.95, zorder=6))
    ax2.text(-1.48, 6.32, "B6 · IPE 220 (2,910)", ha="center", va="bottom", fontsize=6.0, fontweight="bold", color=C_BLUE)

    # Continuous Wall Girts G1
    for zg in (2.09, 3.40):
        ax2.plot([-2.91, 2.60], [zg, zg], color=C_GREEN, lw=2.0, zorder=4)
    ax2.annotate(t["girt_call"], xy=(1.08, 3.40), xytext=(1.12, 4.65), ha="center", va="bottom",
                 fontsize=5.7, fontweight="bold", color=C_GREEN,
                 bbox=dict(boxstyle="round,pad=0.12", facecolor="white", edgecolor=C_GREEN, lw=0.5),
                 arrowprops=dict(arrowstyle="->", color=C_GREEN, lw=0.8), zorder=8)

    # New Rear X-brace X1
    ax2.plot([-2.83, -0.12], [1.15, 5.88], color=C_RED, lw=2.2, zorder=5)
    ax2.plot([-2.83, -0.12], [5.88, 1.15], color=C_RED, lw=2.2, zorder=5)
    ax2.text(-1.48, 4.55, t["x1_call"], ha="center", va="center", fontsize=5.8, fontweight="bold", color=C_RED,
             bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor=C_RED, lw=0.6), zorder=7)
    ax2.text(1.08, 2.75, t["untouched"], ha="center", va="center", fontsize=5.8, color=C_MUTED)

    # Non-overlapping column callouts
    ax2.annotate("C3 · SHS 160×8", xy=(-2.91, 5.95), xytext=(-4.35, 6.85), ha="left", va="center",
                 fontsize=5.9, fontweight="bold", color=C_INK, arrowprops=dict(arrowstyle="->", color=C_INK, lw=0.75))
    ax2.annotate(t["c1_lbl"], xy=(0.00, 6.05), xytext=(0.95, 6.95), ha="center", va="center",
                 fontsize=6.0, fontweight="bold", color=C_RED, arrowprops=dict(arrowstyle="->", color=C_RED, lw=0.8))

    # Dimension chains on Elevation B-B
    dim_h(ax2, -2.91, 0.00, -1.05, t["dim_new_bay"], C_RED, fontsize=6.3, text_dy=-0.12, tick_y=(0.0, -0.45))
    dim_h(ax2, 0.00, 2.12, -1.05, t["dim_exist_bay"], C_SUB, fontsize=6.3, text_dy=-0.12, tick_y=(-0.45, 0.0))
    dim_v(ax2, -3.55, 0.00, 1.05, "1,050", C_SUB, fontsize=6.0, side="left", tick_x=(-3.02, -3.02))
    dim_v(ax2, -3.55, 1.05, 5.95, "4,900 mm (H)", C_INK, fontsize=6.3, side="left", tick_x=(-3.02, -3.02))
    dim_v(ax2, 3.05, 1.05, 2.09, "1,040", C_GREEN, fontsize=5.9, side="right", tick_x=(2.62, 2.62))
    dim_v(ax2, 3.05, 2.09, 3.40, "1,310", C_GREEN, fontsize=5.9, side="right", tick_x=(2.62, 2.62))

    # BOTTOM FULL-WIDTH BASE PLATE & ANCHORAGE BAR
    bx, by, bw, bh = 0.044, 0.108, 0.912, 0.130
    bg.add_patch(Rectangle((bx, by), bw, bh, facecolor=C_LIGHT, edgecolor=C_BLUE, lw=0.85))
    bg.add_patch(Rectangle((bx, by + bh - 0.031), bw, 0.031, facecolor=C_BLUE, edgecolor=C_BLUE))
    bg.text(bx + 0.010, by + bh - 0.0155, t["base_hdr"], ha="left", va="center", fontsize=6.8, fontweight="bold", color="white")

    for i, line in enumerate(t["base_lines"]):
        bg.text(bx + 0.010, by + bh - 0.049 - i * 0.0275, line, ha="left", va="center", fontsize=6.35, color=C_INK)

    return fig


def build_all_steel_briefs(save_qa_pngs: bool = True) -> dict:
    QA_DIR.mkdir(parents=True, exist_ok=True)
    results = {}
    for lang, fname in OUTPUT_FILES.items():
        c = COPY[lang]
        out_pdf = R8_DIR / fname
        page_builders = (
            draw_page1_photos,
            draw_page2_schedule,
            draw_page3_plan,
            draw_page4_elevations,
        )
        with PdfPages(out_pdf) as pdf:
            for p_idx, fn in enumerate(page_builders, 1):
                fig = fn(c)
                pdf.savefig(fig, dpi=300)
                if save_qa_pngs and lang in ("en", "no"):
                    fig.savefig(QA_DIR / f"omar-brief-{lang}-p{p_idx}.png", dpi=180)
                plt.close(fig)
        results[lang] = {
            "pdf": out_pdf.name,
            "bytes": out_pdf.stat().st_size,
            "pages": 4,
        }
    return results


if __name__ == "__main__":
    print(json.dumps(build_all_steel_briefs(save_qa_pngs=True), indent=2, ensure_ascii=False))
