# Royi · web

Dos sitios estáticos, sin compilación:

- `app/` — la demo de la app (con la landing en `app/landing/`).
- `presentacion/` — la presentación para inversores (lleva su propia copia de la app para la lámina 10).

## Publicar

En Vercel o Cloudflare Pages crea un proyecto por carpeta desde este repositorio:

- Root directory: `app` (o `presentacion`)
- Framework: ninguno / Other
- Build command: vacío
- Output directory: `.` (Vercel) o `/` (Cloudflare)
