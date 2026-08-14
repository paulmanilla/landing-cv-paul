# Handoff - Landing CV Paul

## 2026-08-07 - Codex

### Cambio

- Se agrego `public/Paul_Manilla_CV_IA_Oracle.pdf`.
- Los botones de CV en `src/sections/Hero.tsx` y `src/sections/Finale.tsx`
  ahora descargan el nuevo CV de IA/Oracle.
- Se conserva `public/Paul_Manilla_CV.pdf` como archivo anterior; no fue borrado.
- Se creo `AGENTS.md` y se agrego esta regla de handoff a `CLAUDE.md`.

### Motivo

El CV nuevo presenta la experiencia de Paul en IA aplicada, operaciones de seguros,
Ombu School, JARVIS, Kontly y liderazgo de ingenieria civil.

### Siguiente paso

`npx tsc --noEmit` y el build de Vite pasaron el 2026-08-07.

Despliegue de produccion completado el 2026-08-07:

- URL de Vercel: `https://landing-cv-paul-btdhoivbc-paulmanillabello-6291s-projects.vercel.app`
- Alias publico: `https://landing-cv-paul.vercel.app`
- El PDF publico respondio con HTTP 200 y tipo `application/pdf`.
