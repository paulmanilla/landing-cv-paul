# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Landing CV / portafolio de Paul Manilla ("Construyo sistemas de IA que operan negocios reales"). SPA de una sola página, scroll-cinemática, en español. Vite + React 18 + TypeScript + Tailwind, animada con GSAP 3.15 (ScrollTrigger, ScrambleText) + Lenis (smooth scroll) + Framer Motion, y un robot 3D de Spline.

## Comandos

- `npm run dev` — dev server en http://127.0.0.1:4400 (puerto fijo en vite.config.ts; si está ocupado es que ya hay uno corriendo — reúsalo, no levantes otro).
- `npm run build` — build a `dist/` (vite build; NO corre tsc).
- `npx tsc --noEmit` — type-check (córrelo siempre; el build no tipa).
- `npm run preview` — sirve `dist/` en 4400.

No hay tests ni linter configurados.

## Handoff obligatorio

Antes de modificar este proyecto, lee `HANDOFF.md` si existe y revisa `git diff --stat`.
El handoff es la bitacora de cambios entre arneses. No reviertas cambios de otro
arnes sin entenderlos y sin consultar a Paul cuando haya duda.

Lee tambien `AGENTS.md` si existe para las reglas compartidas con Codex.

## Arquitectura

- **`src/App.tsx`** — raíz: inicializa Lenis una sola vez (`initSmoothScroll`), monta las secciones en orden (Nav, Hero, Stats, QueHago, Proyectos, Metodo, Finale, AsistenteRobot) y aplica el scramble global a los `.kicker`. El efecto del padre corre después de los pines de las secciones (hijo → padre), y de eso depende que ScrollTrigger calcule bien los offsets.
- **`src/lib/gsap.ts`** — punto ÚNICO de registro de GSAP/plugins. Toda sección importa `{ gsap, ScrollTrigger, useGSAP }` de aquí, nunca de `gsap` directo.
- **`src/lib/smooth.ts`** — Lenis cableado a ScrollTrigger (patrón oficial: `lenis.on('scroll', ScrollTrigger.update)` + raf en `gsap.ticker`). `scrollToId()` para las anclas del nav. Lenis NO se inicializa con reduced-motion.
- **`src/lib/ui.tsx`** — componentes compartidos: `BotonWAIcono` (nav), `BotonWACirculo` (Finale), `PantallaInstagramFeed` (feed falso que se "publica solo", usado por la card de redes), `Chip`, `Etiqueta`.
- **`src/lib/motion.ts`** — `CONTACTO` (WhatsApp) y `linkWhatsApp()`. Único lugar donde se edita el contacto.
- **`src/data/proyectos.ts`** — fuente de verdad de las cards: `DESTACADOS` (con `media` y `mockup` opcional) y `GRID`. Las stats del sitio se derivan de aquí.
- **`src/sections/*`** — una sección = un archivo. Secciones pineadas con scrub: Hero (`+=260%`), QueHago (`+=220%`), Metodo (tambor revólver 3D, `+=300%`). `Proyectos` renderiza los mockups según `mockup.tipo`: `'telefono'` flota al lado de la card (solo lg+), `'instagram-feed'` reemplaza la media de la card.
- **`src/sections/AsistenteRobot.tsx`** — widget fijo (esquina inferior derecha): escena Spline lazy (React.lazy + Suspense + `LimiteSpline` ErrorBoundary), aparece tras el hero (trigger `#quehago`), se aparta cuando el footer entra, y abre un mini-chat con respuestas prediseñadas.

## Reglas del proyecto (se rompen fácil si no las conoces)

- **Reduced motion es ley**: TODO GSAP va dentro de `gsap.matchMedia()` con la media query correspondiente; lo de Framer usa `useReducedMotion()` (nota: `MotionConfig reducedMotion="user"` NO cubre `useSpring`, por eso se gatea a mano). Las secciones pineadas tienen fallback estático (clases `lg:motion-safe:*` para elegir markup).
- **GSAP y Framer nunca animan el MISMO elemento** (ambos escriben `transform` inline y se pisan por frame). Patrón: GSAP anima un `<div>` wrapper, Framer el elemento interno. Por eso el CTA del Finale va envuelto en un div plano.
- **No pongas `clip-path` en un contenedor cuyos hijos deban sobresalir** (mockups flotantes): el reveal de las cards anima `clipPath` solo sobre `.proy-marco` (el marco de la media), no sobre el `article`.
- **Overlays scrolleables necesitan `data-lenis-prevent`** (p. ej. la lista de mensajes del chat) o Lenis se roba el wheel.
- **La escena de Spline es third-party** (`prod.spline.design`): cualquier render de `<Spline>` debe vivir dentro de `LimiteSpline` — react-spline relanza errores de carga EN RENDER y sin boundary desmonta toda la app. El 3D solo se monta con `puede3d()` (pointer fine + ≥768px + sin saveData) y nunca con reduced-motion.
- **El robot congela su WebGL al ocultarse** (`app.stop()`/`play()` vía `appRef`): si tocas su show/hide, conserva ese par o queda renderizando invisible.

## Media (`public/media/`)

Pipeline documentado en `INDICE-MEDIA.json`: videos MP4 H.264 muted `-movflags +faststart` CRF 24 máx 1080px lado largo; imágenes máx 1600px; posters JPG del segundo 1 (`ffmpeg -ss 1 -frames:v 1 -q:v 3`). Al agregar media nueva sigue ese formato y — CRÍTICO — **`git add` de los assets en el MISMO commit que el código que los referencia** (`git add -u` no incluye untracked; un deploy sin ellos deja cards en negro/404).

Desambiguación de proyectos de Paul: "Medicina que resuena"/Wirikuta = proyecto **Kuranderos**; "la de los hongos" = **kuranderos-scroll** (sitio del chocolate, clips en `~/Documents/IA bots/kuranderos-scroll`); el personaje de Ombu School es **Aru** (`personaje-aru.mp4`), no el del árbol.

## Preferencias de diseño de Paul (pedidas explícitamente)

- En las cards: **el producto funcionando, no fotos suyas** (mockups vivos: teléfono, feed publicándose, video de la app).
- CTAs limpios y armónicos: **sin anillos pulsantes, sin glow, sin shimmer**. El cierre es solo la pregunta gigante + el círculo dorado de WhatsApp; le quitó todo el texto extra ("HABLEMOS" le parecía intimidante).
- Tokens: `tinta` (fondo), `carbon`/`carbon2` (paneles), `borde`, `marfil` (texto), `humo` (texto tenue), `oro`/`oro2` (acento). Fuentes: `font-display` (Fraunces), `font-kinetic` (Anton, titulares gigantes), `font-marca` (Space Grotesk).
