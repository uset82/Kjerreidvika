# Kjerreidvika · Ampliación Muelle de Carga (+3,00 m · DHL)

**Revisión activa:** **`R8`** · **Ubicación:** `60.33935° N, 5.24668° E` (Bergen, Noruega) · **Fecha:** 26 de noviembre de 2026

Las revisiones conceptuales previas (`R0`–`R7`) han sido retiradas para mantener únicamente el paquete definitivo **`R8`** y las 28 fotografías originales de sitio en `images/` + `references/`.

## Entregables `R8`

- **Visor 3D interactivo:** [http://127.0.0.1:8766/viewer/](http://127.0.0.1:8766/viewer/)
  ```powershell
  uv run --locked -- python projects/Kjerreidvika/serve_viewer.py
  ```
- **Resumen del paquete `R8`:** [extension-R8/README.md](extension-R8/README.md)
- **Modelos 3D editables:** [Actual (.blend)](extension-R8/model/Kjerreidvika-R8-Actual.blend) · [Ampliación (.blend)](extension-R8/model/Kjerreidvika-R8-Ampliacion.blend) · [STEP (mm)](extension-R8/model/Kjerreidvika-R8-Ampliacion.step) · [IFC4 (m)](extension-R8/model/Kjerreidvika-R8-Ampliacion.ifc)
- **Planos técnicos `A3` (6 láminas):** [Planos PDF](extension-R8/drawings/Kjerreidvika-R8-Planos-Ampliacion.pdf) · [Plano editable DXF](extension-R8/drawings/Kjerreidvika-R8-Planos-Ampliacion.dxf)
- **Presupuesto, cronograma y riesgo:** [Excel Maestro R8 (.xlsx)](extension-R8/Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx)
- **Oferta preliminar para DHL:** [Oferta PDF](extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf) · [Oferta Markdown](extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8.md)
- **Verificación estructural 3D (`PyNiteFEA`):** [verify_r8_frame.py](extension-R8/structural/verify_r8_frame.py) · [Resultados JSON](extension-R8/structural/R8-structural-verification.json)
- **Fotografías originales del sitio (inmutables):** `images/` (28 fotos HEIC) · [Hoja de contacto](references/contact-sheet.jpg)
