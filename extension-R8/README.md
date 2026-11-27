# Kjerreidvika R8 · Paquete Estructuralmente Reforzado y Oferta DHL

**Fecha:** 26 de noviembre de 2026 · **Madurez:** `conceptual-calculated` (`AACE Clase 4`) · **Cota provisional:** `+1,05 m`

`R8` reemplaza el armazón conceptual ligero de `R4`–`R7` por una estructura metálica `S355` completa verificada en 3D (`PyNiteFEA`), integrando los **7 refuerzos estructurales** requeridos para abrir con seguridad el muro existente `X = 0,00 m`:

1. **`Thick Frame` trasero (`HEB 240` acoplado) en `(X = 0,00, Y = 5,60 m)`** + pórtico frontal/transversal reforzado en `X = 0,00 m`.
2. **Cruz de San Andrés trasera derecha (`SHS 80×80×6`)** en el primer paño existente (`X = 0,00` a `2,12 m`).
3. **Poste intermedio trasero (`X = -1,48 m`) + doble cruz trasera izquierda (`SHS 80×80×6`)** flanqueando el `Thick Frame`.
4. **Dos líneas continuas de correas horizontales (`Z = 2,09 m` y `Z = 3,40 m`)** en pared trasera y cierre lateral `X = -2,91 m`.
5. **Prolongación de las 4 vigas longitudinales de techo** (incluida la **viga central `Y = 2,76 m`** que antes quedaba cortada).
6. **Cierre lateral `X = -2,91 m` completo** (pilares esquineros `SHS 180×180×8`, poste intermedio `Y = 2,81 m` y doble cruz transversal).
7. **Nuevo puntal inclinado exterior en `X = -2,91 m`** + cruces de cubierta + luminarias LED industriales.

## Entregables `R8`

- **Visor 3D interactivo:** `http://127.0.0.1:8766/viewer/?revision=R8&stage=finished`
- **Modelos 3D editables:** [Actual (.blend)](model/Kjerreidvika-R8-Actual.blend) · [Ampliación (.blend)](model/Kjerreidvika-R8-Ampliacion.blend) · [STEP (mm)](model/Kjerreidvika-R8-Ampliacion.step) · [IFC4 (m)](model/Kjerreidvika-R8-Ampliacion.ifc)
- **Verificación estructural 3D (`PyNiteFEA`):** [verify_r8_frame.py](structural/verify_r8_frame.py) · [R8-structural-verification.json](structural/R8-structural-verification.json) (*deriva longitudinal reducida un `94,4 %`: de `144,1 mm` a `8,0 mm`*)
- **Planos técnicos `A3` (`PDF` + `DXF`):** [Kjerreidvika-R8-Planos-Ampliacion.pdf](drawings/Kjerreidvika-R8-Planos-Ampliacion.pdf) · [Kjerreidvika-R8-Planos-Ampliacion.dxf](drawings/Kjerreidvika-R8-Planos-Ampliacion.dxf)
- **Excel Maestro (`~2.550 kg S355`, `0` celdas vacías):** [Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx](Kjerreidvika-R8-Presupuesto-Cronograma-DHL.xlsx)
- **Oferta Preliminar para DHL:** [Oferta PDF](Oferta-Preliminar-DHL-Kjerreidvika-R8.pdf) · [Oferta Markdown](Oferta-Preliminar-DHL-Kjerreidvika-R8.md) (**`1.384.398 NOK` sin IVA** / **`1.730.497 NOK` con IVA** en opción recomendada `EPS S150`)
