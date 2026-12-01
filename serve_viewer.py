"""Serve the Kjerreidvika R8 trilingual (NO, EN, ES) viewer and published R8 assets on loopback."""

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


PROJECT = Path(__file__).resolve().parent
FILES = {
    "/viewer/index.html",
    "/viewer/styles.css",
    "/viewer/assets/viewer.js",
    "/viewer/assets/THREE-LICENSE.txt",
    # 3D WebGL stage models & renders
    "/extension-R8/model/Kjerreidvika-Extension-R8-existing.glb",
    "/extension-R8/model/Kjerreidvika-Extension-R8-civil-eps.glb",
    "/extension-R8/model/Kjerreidvika-Extension-R8-civil-mineral.glb",
    "/extension-R8/model/Kjerreidvika-Extension-R8-steel.glb",
    "/extension-R8/model/Kjerreidvika-Extension-R8-finished.glb",
    "/extension-R8/model/Kjerreidvika-R8-Actual.glb",
    "/extension-R8/model/R8-existing.png",
    "/extension-R8/model/R8-civil-eps.png",
    "/extension-R8/model/R8-civil-mineral.png",
    "/extension-R8/model/R8-steel.png",
    "/extension-R8/model/R8-finished.png",
    "/extension-R8/model/R8-finished-interior-framing.png",
    "/extension-R8/model/Kjerreidvika-R8-Actual.blend",
    "/extension-R8/model/Kjerreidvika-R8-Ampliacion.blend",
    # Multilingual CAD STEP & BIM IFC4 (NO primary, EN, ES + legacy aliases)
    "/extension-R8/model/Kjerreidvika-R8-Utvidelse-NO.step",
    "/extension-R8/model/Kjerreidvika-R8-Utvidelse-NO.ifc",
    "/extension-R8/model/Kjerreidvika-R8-Extension-EN.step",
    "/extension-R8/model/Kjerreidvika-R8-Extension-EN.ifc",
    "/extension-R8/model/Kjerreidvika-R8-Ampliacion-ES.step",
    "/extension-R8/model/Kjerreidvika-R8-Ampliacion-ES.ifc",
    "/extension-R8/model/Kjerreidvika-R8-Ampliacion.step",
    "/extension-R8/model/Kjerreidvika-R8-Ampliacion.ifc",
    # Multilingual 6-sheet A3 Engineering Drawings (PDF + DXF)
    "/extension-R8/drawings/Kjerreidvika-R8-Tegninger-NO.pdf",
    "/extension-R8/drawings/Kjerreidvika-R8-Tegninger-NO.dxf",
    "/extension-R8/drawings/Kjerreidvika-R8-Drawings-EN.pdf",
    "/extension-R8/drawings/Kjerreidvika-R8-Drawings-EN.dxf",
    "/extension-R8/drawings/Kjerreidvika-R8-Planos-ES.pdf",
    "/extension-R8/drawings/Kjerreidvika-R8-Planos-ES.dxf",
    "/extension-R8/drawings/Kjerreidvika-R8-Planos-Ampliacion.pdf",
    "/extension-R8/drawings/Kjerreidvika-R8-Planos-Ampliacion.dxf",
    # Multilingual Master Excel Workbooks (6 formula sheets)
    "/extension-R8/Kjerreidvika-R8-Kalkyle-Fremdrift-DHL-NO.xlsx",
    "/extension-R8/Kjerreidvika-R8-Budget-Schedule-DHL-EN.xlsx",
    "/extension-R8/Kjerreidvika-R8-Presupuesto-Cronograma-DHL-ES.xlsx",
    "/extension-R8/Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx",
    # Multilingual 4-page Printable Steel Dimensions, Photos & Drawings Briefs (PDF)
    "/extension-R8/Kjerreidvika-R8-Stalkonstruksjon-Mal-NO.pdf",
    "/extension-R8/Kjerreidvika-R8-Steel-Dimensions-Brief-EN.pdf",
    "/extension-R8/Kjerreidvika-R8-Dimensiones-Acero-ES.pdf",
    # Multilingual 2-page Executive Proposals (PDF + Markdown)
    "/extension-R8/Tilbud-DHL-Kjerreidvika-R8-NO.pdf",
    "/extension-R8/Tilbud-DHL-Kjerreidvika-R8-NO.md",
    "/extension-R8/Proposal-DHL-Kjerreidvika-R8-EN.pdf",
    "/extension-R8/Proposal-DHL-Kjerreidvika-R8-EN.md",
    "/extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.pdf",
    "/extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.md",
    "/extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf",
    "/extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8.md",
}


class ViewerHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".glb": "model/gltf-binary"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PROJECT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_head(self):
        path = urlsplit(self.path).path
        if path in ("/", "/viewer"):
            self.send_response(302)
            self.send_header("Location", "/viewer/")
            self.end_headers()
            return None
        if path == "/viewer/":
            path = "/viewer/index.html"
        if path not in FILES:
            self.send_error(404)
            return None
        self.path = path
        return super().send_head()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8766, help="Local TCP port")
    options = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", options.port), ViewerHandler) as server:
        print(f"Kjerreidvika viewer at http://127.0.0.1:{server.server_port}/viewer/", flush=True)
        server.serve_forever()
