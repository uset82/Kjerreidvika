"""Master reproducible builder for the Kjerreidvika R8 trilingual (NO, EN, ES) deliverable suite."""

from __future__ import annotations

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

import r8_i18n_data as i18n
import build_r8_multilingual_drawings as drawings
import build_r8_multilingual_excel_offer as excel_offer
import build_r8_multilingual_cad_bim as cad_bim
import build_r8_steel_print_brief as steel_brief


def main():
    json_path = i18n.export_viewer_i18n_json()
    draw_res = drawings.build_all_drawings()
    brief_res = steel_brief.build_all_steel_briefs(save_qa_pngs=False)
    doc_res = excel_offer.build_all_excel_and_offers()
    cad_res = cad_bim.build_all_cad_bim()
    summary = {
        "viewer_i18n_json": str(json_path.relative_to(i18n.PROJECT_DIR)),
        "drawings": draw_res,
        "steel_print_briefs": brief_res,
        "excel_and_offers": doc_res,
        "cad_and_bim": cad_res,
    }
    print(json.dumps(summary, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
