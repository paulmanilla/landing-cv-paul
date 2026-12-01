import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from '../lib/gsap';
import { IMAGENES, VIDEOS, PROYECTOS } from '../data/galeria';
import { useGaleriaAbierta, cerrarGaleria } from '../lib/galeria-route';
import { pausarScroll } from '../lib/smooth';

// Constantes fieles al STUDIO 3D archive (app de referencia).
const TILT = 58;
const PERSPECTIVE = 1600;
const RING_SCALE = 0.88;
const PARALLAX = 4;
const DEG = Math.PI / 180;

/** Tope de cards en el anillo (nunca mas, para que no se vea saturado). */
const N_MAX = 56;
/** Piso: por debajo de esto el anillo se ve roto/vacio. */
const N_MIN = 22;
/**
 * Cuantas cards poner en el anillo para un pool de tamaño `n`.
 * Antes era fijo en 84: con un proyecto de 2 fotos, el anillo repetia la MISMA
 * imagen 42 veces y se veia pobre. Ahora se adapta: hasta ~3 vueltas del pool,
 * acotado entre N_MIN y N_MAX.
 */
function cardsParaPool(n: number): number {
  if (n <= 0) return N_MIN;
  const objetivo = n <= 4 ? n * 5 : n <= 10 ? n * 3 : n * 2;
  return Math.max(N_MIN, Math.min(N_MAX, objetivo));
}

const BG = '#f4f3f1';
const INK = '#0d0d0d';
const MUTED = '#8a8a86';

/** Dos ejes independientes: la disposición (anillo/cuadrícula) y el contenido (imágenes/video). */
type Vista = 'anillo' | 'cuadricula';
type Tipo = 'imagenes' | 'video';

/** Card del anillo: `src` = lo que orbita (imagen o poster); `video` = clip para el centro. */
type Card = { src: string; titulo: string; nota: string; video?: string };

/**
 * Arma las cards del anillo repitiendo + barajando el pool filtrado.
 * La CANTIDAD depende del pool (ver cardsParaPool), y al repetir baraja cada
 * vuelta por separado para que dos copias de la misma foto no queden vecinas.
 */
function construirAnillo(pool: Card[], filtro: string): Card[] {
  const base = filtro === 'todos' ? pool : pool.filter((p) => p.titulo === filtro);
  const src = base.length ? base : pool;
  const n = cardsParaPool(src.length);
  const revolver = (a: Card[]) => {
    const c = [...a];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };
  const arr: Card[] = [];
  while (arr.length < n) arr.push(...revolver(src));
  return arr.slice(0, n);
}

/**
 * Archivo circular 3D — reproducción fiel del STUDIO 3D archive: cards de canto
 * (transform-origin orbit) revueltas en una elipse plana (rotateX 58°), fondo
 * off-white, preview grande del proyecto enfocado al centro, etiquetas de
 * categoría alrededor y cursor de punto.
 *
 * DOS TOGGLES independientes (esquina inferior derecha):
 *   · Contenido: Imágenes ↔ Video  (el video orbita por su poster; el centro lo reproduce)
 *   · Vista:     Anillo   ↔ Cuadrícula (la "otra vista": masonry)
 * → las 4 combinaciones funcionan igual. Filtro por proyecto compartido.
 */
export default function GaleriaArchivo() {
  const abierto = useGaleriaAbierta();
  const [vista, setVista] = useState<Vista>('anillo');
  const [tipo, setTipo] = useState<Tipo>('imagenes');
  const [filtro, setFiltro] = useState('todos');
  const [active, setActive] = useState(0);
  const [expandido, setExpandido] = useState<Card | null>(null);
  // Medidas del viewport: las etiquetas se colocan a partir de la geometría REAL
  // del anillo (no de porcentajes fijos), si no se encimaban o se cortaban.
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  /**
   * Índice que REALMENTE se muestra en el centro. Va detrás de `active` con un
   * pequeño retardo: al girar, la selección cambia cada ~90ms y si le pasáramos
   * cada cambio al crossfade, éste se saturaba y se quedaba congelado en la
   * primera imagen (era el bug de "el preview no cambia").
   */
  const [mostrado, setMostrado] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setMostrado(active), 130);
    return () => clearTimeout(t);
  }, [active]);

  const sceneRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dotRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const prevActive = useRef(-1);
  const reducir = !!useReducedMotion();
  const expandidoRef = useRef<Card | null>(null);
  useEffect(() => {
    expandidoRef.current = expandido;
  }, [expandido]);
  // Al cerrar la galería, olvida el visor abierto (o reabre sobre un lightbox viejo).
  useEffect(() => {
    if (!abierto) setExpandido(null);
  }, [abierto]);

  /**
   * Viewport VISIBLE en vivo. Usa visualViewport, no innerHeight: en Safari de
   * iPad la barra del navegador aparece/desaparece y con `fixed inset-0` la barra
   * inferior (toggles) quedaba DEBAJO del área visible → "desaparecieron los
   * menús y no puedo salir". Midiendo el viewport visual el chrome siempre cabe.
   */
  useEffect(() => {
    if (!abierto) return;
    const vv = window.visualViewport;
    const medir = () =>
      setVp({
        w: Math.round(vv?.width ?? window.innerWidth),
        h: Math.round(vv?.height ?? window.innerHeight),
      });
    medir();
    window.addEventListener('resize', medir);
    window.addEventListener('orientationchange', medir);
    vv?.addEventListener('resize', medir);
    vv?.addEventListener('scroll', medir);
    return () => {
      window.removeEventListener('resize', medir);
      window.removeEventListener('orientationchange', medir);
      vv?.removeEventListener('resize', medir);
      vv?.removeEventListener('scroll', medir);
    };
  }, [abierto]);

  const imagePool = useMemo<Card[]>(
    () => IMAGENES.map((i) => ({ src: i.src, titulo: i.titulo, nota: i.nota })),
    []
  );
  const videoPool = useMemo<Card[]>(
    () => VIDEOS.map((v) => ({ src: v.poster ?? v.src, titulo: v.titulo, nota: v.nota, video: v.src })),
    []
  );
  const pool = tipo === 'video' ? videoPool : imagePool;
  const cards = useMemo(() => construirAnillo(pool, filtro), [pool, filtro]);

  // Pool para la cuadrícula (mosaico vivo) — SIEMPRE todas las del tipo activo
  // (sin filtro por proyecto): es una sola cuadrícula general que va pasando fotos.
  const gridPool = useMemo<Card[]>(() => {
    const fuente = tipo === 'video' ? VIDEOS : IMAGENES;
    return fuente.map((it) =>
      tipo === 'video'
        ? { src: it.poster ?? it.src, titulo: it.titulo, nota: it.nota, video: it.src }
        : { src: it.src, titulo: it.titulo, nota: it.nota }
    );
  }, [tipo]);

  // Conteo por proyecto DEL TIPO ACTIVO (imágenes o video).
  const counts = useMemo(() => {
    const fuente = tipo === 'video' ? VIDEOS : IMAGENES;
    const m: Record<string, number> = {};
    for (const it of fuente) m[it.titulo] = (m[it.titulo] || 0) + 1;
    return m;
  }, [tipo]);

  // Proyectos que tienen items del tipo activo (para etiquetas del anillo y chips de la cuadrícula).
  const proyectosTipo = useMemo(() => PROYECTOS.filter((p) => (counts[p] ?? 0) > 0), [counts]);

  /**
   * Bloqueo de scroll del fondo + Esc cierra.
   * En iOS/iPadOS `overflow:hidden` en el body NO detiene el scroll táctil: el
   * arrastre se filtraba a la página, la pantalla "brincaba" y Safari colapsaba
   * su barra. La única forma fiable es FIJAR el body (position:fixed) guardando
   * la posición del scroll, y restaurarla al cerrar. También hay que parar Lenis.
   */
  useEffect(() => {
    if (!abierto) return;
    const y = window.scrollY;
    const b = document.body.style;
    const previo = {
      overflow: b.overflow,
      position: b.position,
      top: b.top,
      left: b.left,
      right: b.right,
      width: b.width,
    };
    b.overflow = 'hidden';
    b.position = 'fixed';
    b.top = `-${y}px`;
    b.left = '0';
    b.right = '0';
    b.width = '100%';
    pausarScroll(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Esc cierra primero el visor expandido; si no hay, cierra la galería.
      if (expandidoRef.current) setExpandido(null);
      else cerrarGaleria();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      b.overflow = previo.overflow;
      b.position = previo.position;
      b.top = previo.top;
      b.left = previo.left;
      b.right = previo.right;
      b.width = previo.width;
      pausarScroll(false);
      window.scrollTo(0, y); // volver exactamente a donde estaba
      window.removeEventListener('keydown', onKey);
    };
  }, [abierto]);

  useEffect(() => setActive(0), [filtro, tipo, vista]);

  // Si el filtro apunta a un proyecto sin items del nuevo tipo, vuelve a "todos".
  useEffect(() => {
    if (filtro !== 'todos' && (counts[filtro] ?? 0) === 0) setFiltro('todos');
  }, [counts, filtro]);

  // Elevar la card activa (hover): la abre de frente + la jala hacia arriba/afuera.
  useEffect(() => {
    activeRef.current = active;
    if (!abierto || vista !== 'anillo') return;
    const set = (i: number, on: boolean) => {
      const el = itemRefs.current[i];
      const cardEl = el?.firstElementChild as HTMLElement | null;
      if (!cardEl) return;
      gsap.to(cardEl, {
        z: on ? 90 : 0,
        y: on ? -34 : 0,
        scale: on ? 1.5 : 1,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: true,
      });
    };
    if (prevActive.current >= 0 && prevActive.current !== active) set(prevActive.current, false);
    set(active, true);
    prevActive.current = active;
  }, [active, abierto, vista]);

  // Motor del anillo (transform-origin orbit) — idéntico para imágenes y video.
  useEffect(() => {
    if (!abierto || vista !== 'anillo') return;
    const scene = sceneRef.current;
    const gallery = galleryRef.current;
    if (!scene || !gallery) return;

    const radius = Math.min(window.innerWidth * 0.36, window.innerHeight * 0.62);
    const cosT = Math.cos(TILT * DEG);
    const sinT = Math.sin(TILT * DEG);
    const maxZ = radius * sinT || 1;

    // Cards de frente a la cámara (billboard, verticales) — sin giro radial.
    itemRefs.current.forEach((el) => {
      if (!el) return;
      const cardEl = el.firstElementChild as HTMLElement | null;
      if (cardEl) gsap.set(cardEl, { rotationX: 0, rotationY: 0, z: 0, y: 0, scale: 1 });
    });

    const s = { cur: -300, target: 0 };
    const par = { x: 0, y: 0, tx: 0, ty: 0 };
    const dot = { x: window.innerWidth / 2, y: window.innerHeight / 2, tx: 0, ty: 0 };
    let dragging = false;
    let lastX = 0;
    let downX = 0;
    let downY = 0;
    let arrastro = false; // ¿hubo desplazamiento? (distingue clic de drag)
    // Última posición conocida del puntero: el anillo sigue girando por inercia
    // aunque el mouse esté quieto, así que hay que re-resolver por frame (si no,
    // la card elevada se queda atrás y parece que "falla").
    let ptrX = -1;
    let ptrY = -1;
    let tactil = false; // en touch no hay hover: manda la card del frente
    let frenteIdx = 0;

    const applyGallery = () => {
      par.x += (par.tx - par.x) * 0.06;
      par.y += (par.ty - par.y) * 0.06;
      gallery.style.transform = `rotateX(${par.y * 0.4}deg) rotateY(${par.x * 0.4}deg) scale(${RING_SCALE})`;
    };

    // Hit-test 3D: índice de la card cuyo centro está más cerca del punto.
    let lastResolve = 0;
    const resolveIndex = (px: number, py: number) => {
      const stack = document.elementsFromPoint(px, py);
      let best = -1;
      let bestDist = Infinity;
      for (const node of stack) {
        const hit = (node as HTMLElement).closest?.('[data-idx]') as HTMLElement | null;
        if (!hit) continue;
        const r = hit.getBoundingClientRect();
        const dx = r.left + r.width / 2 - px;
        const dy = r.top + r.height / 2 - py;
        const d = dx * dx + dy * dy;
        if (d < bestDist) {
          bestDist = d;
          best = Number(hit.dataset.idx);
        }
      }
      return best;
    };

    // El anillo ya no tiene un tamaño fijo: se reparte sobre las cards que haya.
    const total = cards.length || 1;
    const inc = 360 / total;

    const tick = () => {
      s.cur += (s.target - s.cur) * 0.06;
      let maxFrente = -Infinity;
      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const a = (i * inc - 90 + s.cur) * DEG;
        const yr = radius * Math.sin(a);
        const x = radius * Math.cos(a);
        const y = yr * cosT;
        const zz = yr * sinT;
        // card más al frente = la que "toca" el centro (selección en touch)
        if (zz > maxFrente) {
          maxFrente = zz;
          frenteIdx = i;
        }
        // Giro en el eje vertical → efecto 3D coverflow; más fuerte al frente (profundidad).
        const t = Math.max(0, zz / maxZ); // 0 atrás · 1 al frente
        const ry = i === activeRef.current ? 0 : -(x / radius) * (30 + 26 * t);
        el.style.transform = `translate3d(${x}px, ${y}px, ${zz}px) rotateY(${ry}deg) translate(-50%, -50%)`;
        el.style.opacity = String(i === activeRef.current ? 1 : 0.4 + 0.6 * ((zz / maxZ + 1) / 2));
        el.style.zIndex = String(i === activeRef.current ? 9999 : 1000 + Math.round(zz));
      }
      applyGallery();
      dot.x += (dot.tx - dot.x) * 0.2;
      dot.y += (dot.ty - dot.y) * 0.2;
      if (dotRef.current) dotRef.current.style.transform = `translate(${dot.x}px, ${dot.y}px) translate(-50%, -50%)`;

      // Selección continua (throttled): con mouse sigue al cursor aunque el anillo
      // gire solo; en touch (sin hover) manda la card del frente, así al arrastrar
      // en el iPad el centro va cambiando y se ve cuál está seleccionada.
      const ahora = performance.now();
      if (ahora - lastResolve > 90 && !expandidoRef.current) {
        lastResolve = ahora;
        if (tactil || ptrX < 0) {
          if (frenteIdx !== activeRef.current) setActive(frenteIdx);
        } else {
          const b = resolveIndex(ptrX, ptrY);
          if (b >= 0 && b !== activeRef.current) setActive(b);
        }
      }
    };
    gsap.ticker.add(tick);

    // onMove solo REGISTRA el puntero; quien resuelve la selección es el tick
    // (así sigue actualizando aunque el mouse esté quieto y el anillo gire).
    const onMove = (e: PointerEvent) => {
      dot.tx = e.clientX;
      dot.ty = e.clientY;
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (e.pointerType && e.pointerType !== 'mouse') tactil = true;
      par.tx = (e.clientX / window.innerWidth - 0.5) * PARALLAX * 2;
      par.ty = (e.clientY / window.innerHeight - 0.5) * PARALLAX;
      if (dragging) {
        s.target += (e.clientX - lastX) * 0.25;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) arrastro = true;
      }
      lastX = e.clientX;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      s.target += e.deltaY * 0.14;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      downX = e.clientX;
      downY = e.clientY;
      arrastro = false;
      if (e.pointerType && e.pointerType !== 'mouse') tactil = true;
    };
    const onUp = () => {
      // Clic sin arrastre → expande la card BAJO el punto de contacto (síncrono,
      // exacto en touch/tap; no depende del activeRef throttled del hover).
      if (dragging && !arrastro) {
        const idx = resolveIndex(downX, downY);
        const c = cards[idx >= 0 ? idx : activeRef.current];
        if (c) setExpandido(c);
      }
      dragging = false;
    };

    // iOS: además de touch-action, hay que cancelar el touchmove para que Safari
    // no arrastre la página ni colapse su barra al girar el anillo.
    const onTouchMove = (e: TouchEvent) => e.preventDefault();

    scene.addEventListener('wheel', onWheel, { passive: false });
    scene.addEventListener('touchmove', onTouchMove, { passive: false });
    scene.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    return () => {
      gsap.ticker.remove(tick);
      scene.removeEventListener('wheel', onWheel);
      scene.removeEventListener('touchmove', onTouchMove);
      scene.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [abierto, vista, filtro, cards]);

  /**
   * Caja real que ocupa el anillo en pantalla. Antes las etiquetas usaban
   * porcentajes fijos (47% / 39%) y eso fallaba por los dos lados: horizontalmente
   * quedaban MÁS lejos que el anillo (se cortaban en iPad) y verticalmente MÁS
   * cerca (se encimaban con las cards de abajo, que la perspectiva agranda ~25%).
   */
  const ring = useMemo(() => {
    const radius = Math.min(vp.w * 0.36, vp.h * 0.62);
    const cosT = Math.cos(TILT * DEG);
    const sinT = Math.sin(TILT * DEG);
    const maxZ = radius * sinT * RING_SCALE;
    const cx = vp.w / 2;
    const cy = vp.h * 0.41; // el anillo vive en top-[41%]
    const persp = (z: number) => PERSPECTIVE / (PERSPECTIVE - z); // z>0 = al frente = más grande
    const medioAlto = radius * cosT * RING_SCALE;
    const cardH = 92 * RING_SCALE;
    const cardW = 54 * RING_SCALE;
    return {
      cx,
      cy,
      // extremos laterales: ahí z≈0, la perspectiva no escala
      halfW: radius * RING_SCALE + cardW / 2,
      // arriba las cards están al fondo (encogen); abajo al frente (crecen, y la activa ×1.5)
      top: cy - (medioAlto + cardH / 2) * persp(-maxZ),
      bottom: cy + (medioAlto + (cardH / 2) * 1.5) * persp(maxZ),
    };
  }, [vp]);

  // Etiquetas sobre una elipse que envuelve al anillo con holgura, nunca encima.
  const labels = useMemo(() => {
    const n = proyectosTipo.length || 1;
    // Holgura lateral: aprovecha el espacio libre que quede a los lados (en
    // pantallas anchas el anillo lo limita el ALTO, así que sobra mucho a los lados),
    // pero sin pasarse: hay que dejar sitio para que quepa el nombre más largo.
    const libre = vp.w / 2 - ring.halfW;
    const gapX = Math.max(26, Math.min(96, libre * 0.5));
    const ANCHO_TEXTO = 165; // reserva para "Web cinematográfica (3)"
    const rx = Math.min(ring.halfW + gapX, Math.max(ring.halfW + 26, vp.w / 2 - ANCHO_TEXTO));
    const medio = (ring.top + ring.bottom) / 2;
    const ry = (ring.bottom - ring.top) / 2 + 30;
    return proyectosTipo.map((p, i) => {
      const a = (-90 + (i / n) * 360) * DEG;
      const cos = Math.cos(a);
      return {
        p,
        x: ring.cx + rx * cos,
        y: medio + ry * Math.sin(a),
        // el lado decide hacia dónde crece el texto para que no se salga de pantalla
        lado: cos < -0.25 ? ('izq' as const) : cos > 0.25 ? ('der' as const) : ('centro' as const),
      };
    });
  }, [proyectosTipo, ring, vp]);

  // En pantallas angostas la elipse no cabe: las etiquetas pasan a una fila de chips.
  const etiquetasEnFila = vp.w < 700;

  // El centro usa el índice retardado; el resto (elevación) usa `active` al instante.
  const activo = cards[mostrado] ?? cards[active] ?? cards[0];

  return (
    <AnimatePresence>
      {abierto && (
        <motion.section
          key="archivo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed left-0 top-0 z-[70] overflow-hidden"
          style={{
            background: BG,
            color: INK,
            fontFamily: 'var(--font-sans, Inter, sans-serif)',
            overscrollBehavior: 'none',
            WebkitOverflowScrolling: 'auto',
            // Alto = viewport VISIBLE (no 100vh): así la barra de Safari en iPad
            // nunca tapa el chrome inferior y siempre se puede salir.
            width: '100%',
            height: vp.h ? `${vp.h}px` : '100dvh',
          }}
          aria-label="Archivo de trabajo"
        >
          {/* Chrome superior (degradado inocuo en anillo; separa los controles al scrollear la cuadrícula) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between bg-gradient-to-b from-[#f4f3f1] via-[#f4f3f1]/85 to-transparent px-6 py-5 pb-10 sm:px-10"
            style={{ paddingTop: 'calc(1.25rem + env(safe-area-inset-top, 0px))' }}
          >
            <div className="pointer-events-auto">
              <span className="text-sm font-semibold tracking-tight" style={{ color: INK }}>
                Paul Manilla
              </span>
              <span style={{ color: '#9C7B3A' }}>°</span>
            </div>
            <button
              type="button"
              onClick={cerrarGaleria}
              aria-label="Cerrar"
              className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-black/5"
              style={{ border: `1px solid ${MUTED}66`, color: INK, background: `${BG}cc` }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* ---- VISTA ANILLO (imágenes o video) ---- */}
          {vista === 'anillo' && (
            <>
              {/* Etiquetas de categoría — z-50 para quedar SIEMPRE sobre las cards */}
              {etiquetasEnFila ? (
                /* Pantalla angosta: fila de chips deslizable (la elipse no cabe) */
                <div className="pointer-events-none absolute inset-x-0 top-16 z-50 px-3">
                  <div className="pointer-events-auto flex gap-3 overflow-x-auto pb-1 text-[13px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {labels.map((l) => (
                      <button
                        key={l.p}
                        type="button"
                        onClick={() => setFiltro(filtro === l.p ? 'todos' : l.p)}
                        className="shrink-0 whitespace-nowrap"
                        style={{
                          color: INK,
                          opacity: filtro === l.p ? 1 : 0.75,
                          fontWeight: filtro === l.p ? 600 : 400,
                        }}
                      >
                        <span className={filtro === l.p ? 'underline underline-offset-4' : ''}>{l.p}</span>
                        <sup className="ml-0.5" style={{ color: MUTED }}>
                          ({counts[l.p] ?? 0})
                        </sup>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="pointer-events-none absolute inset-0 z-50">
                  {labels.map((l) => {
                    // Izquierda: el texto crece hacia la izquierda (anclado por su borde derecho).
                    // Derecha: crece hacia la derecha. Así los nombres largos nunca se salen.
                    const pos =
                      l.lado === 'izq'
                        ? { right: `${Math.max(8, vp.w - l.x)}px`, textAlign: 'right' as const }
                        : l.lado === 'der'
                          ? { left: `${Math.min(vp.w - 8, l.x)}px`, textAlign: 'left' as const }
                          : { left: `${l.x}px`, transform: 'translateX(-50%)' };
                    return (
                      <button
                        key={l.p}
                        type="button"
                        onClick={() => setFiltro(filtro === l.p ? 'todos' : l.p)}
                        className="pointer-events-auto absolute max-w-[26vw] text-[13px] leading-tight transition-opacity hover:opacity-100"
                        style={{
                          ...pos,
                          top: `${l.y}px`,
                          marginTop: '-0.6em',
                          color: INK,
                          opacity: filtro === l.p ? 1 : 0.8,
                          fontWeight: filtro === l.p ? 600 : 400,
                        }}
                      >
                        <span className={filtro === l.p ? 'underline underline-offset-4' : ''}>{l.p}</span>
                        <sup className="ml-0.5" style={{ color: MUTED }}>
                          ({counts[l.p] ?? 0})
                        </sup>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Escena 3D */}
              {/* touchAction:'none' = el navegador NO se queda el gesto; el arrastre
                  gira el anillo en vez de scrollear la página (bug del iPad). */}
              <div
                ref={sceneRef}
                className="absolute inset-0 touch-none"
                style={{
                  perspective: `${PERSPECTIVE}px`,
                  cursor: 'none',
                  touchAction: 'none',
                  overscrollBehavior: 'none',
                }}
              >
                <div ref={galleryRef} className="absolute left-1/2 top-[41%] h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
                  {cards.map((c, i) => (
                    <div
                      key={i}
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      data-idx={i}
                      className="absolute left-0 top-0"
                      style={{ width: 54, height: 92, transformStyle: 'preserve-3d' }}
                    >
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ transformStyle: 'preserve-3d', border: '1px solid rgba(255,255,255,0.65)' }}
                      >
                        <img src={c.src} alt="" draggable={false} className="h-full w-full object-cover" />
                        {c.video && (
                          <span className="pointer-events-none absolute inset-0 grid place-items-center">
                            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="#fff" style={{ opacity: 0.85, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }} aria-hidden>
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Centro: proyecto enfocado (video se reproduce; imagen fija) */}
              <div
                className="pointer-events-none absolute left-1/2 top-[36%] z-30 grid -translate-x-1/2 -translate-y-1/2 grid-cols-1 grid-rows-1 text-center"
                style={{ width: 'clamp(216px, 30vw, 360px)' }}
              >
                {/* Sin mode="wait": con cambios rápidos se bloqueaba y congelaba el preview */}
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activo?.src}
                    className="col-start-1 row-start-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div
                      className="mx-auto overflow-hidden"
                      style={{ width: 'clamp(180px, 25vw, 300px)', aspectRatio: '16 / 10', background: '#e7e6e3' }}
                    >
                      {activo?.video ? (
                        <PreviewVideo src={activo.video} poster={activo.src} />
                      ) : (
                        <PreviewImagen src={activo?.src ?? ''} titulo={activo?.titulo} />
                      )}
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.28em]" style={{ color: MUTED }}>
                      {activo?.nota}
                    </p>
                    <p className="mt-1 text-[clamp(20px,2vw,26px)] font-medium" style={{ color: INK }}>
                      {activo?.titulo}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Cursor de punto (se oculta cuando el visor expandido está abierto) */}
              {!expandido && (
                <div
                  ref={dotRef}
                  className="pointer-events-none absolute left-0 top-0 z-[99999] rounded-full"
                  style={{ width: 13, height: 13, background: INK, willChange: 'transform' }}
                />
              )}
            </>
          )}

          {/* ---- VISTA CUADRÍCULA: una sola cuadrícula general que va pasando fotos ---- */}
          {vista === 'cuadricula' && (
            <div
              data-lenis-prevent
              className="absolute inset-0 z-10 overflow-y-auto overscroll-contain px-6 pb-28 pt-24 sm:px-10"
            >
              <MosaicoVivo pool={gridPool} onAbrir={setExpandido} />
            </div>
          )}

          {/* Chrome inferior — z-[85] para quedar SOBRE el visor expandido también */}
          <div
            className="absolute inset-x-0 bottom-0 z-40 flex items-end justify-between bg-gradient-to-t from-[#f4f3f1] via-[#f4f3f1]/85 to-transparent px-6 py-5 pt-10 sm:px-10"
            style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
          >
            {/* Estado del filtro (izquierda) — solo en anillo; la cuadrícula es general */}
            {vista === 'anillo' ? (
              <span className="text-[13px]" style={{ color: filtro === 'todos' ? MUTED : INK }}>
                {filtro === 'todos' ? 'Filtrar por proyecto ↑' : filtro}
                {filtro !== 'todos' && (
                  <button type="button" onClick={() => setFiltro('todos')} className="ml-2 underline underline-offset-4">
                    ✕
                  </button>
                )}
              </span>
            ) : (
              <span />
            )}

            {/* Toggles: contenido + vista (derecha) */}
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-3 text-[13px]">
                <TogBtn activo={tipo === 'imagenes'} onClick={() => setTipo('imagenes')}>
                  Imágenes <sup style={{ color: MUTED }}>({IMAGENES.length})</sup>
                </TogBtn>
                <span style={{ color: MUTED }}>·</span>
                <TogBtn activo={tipo === 'video'} onClick={() => setTipo('video')}>
                  Video <sup style={{ color: MUTED }}>({VIDEOS.length})</sup>
                </TogBtn>
              </div>
              <div className="flex items-center gap-3 text-[13px]">
                <TogBtn activo={vista === 'anillo'} onClick={() => setVista('anillo')}>
                  Anillo
                </TogBtn>
                <span style={{ color: MUTED }}>·</span>
                <TogBtn activo={vista === 'cuadricula'} onClick={() => setVista('cuadricula')}>
                  Cuadrícula
                </TogBtn>
              </div>
            </div>
          </div>

          {/* Visor expandido: clic en una card la abre a detalle (imagen/video completos) */}
          <AnimatePresence>
            {expandido && (
              <motion.div
                key="expandido"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setExpandido(null)}
                className="fixed inset-0 z-[80] flex flex-col bg-black/92 backdrop-blur-md"
                style={{ cursor: 'auto' }}
              >
                <div
                  className="flex justify-end p-4"
                  style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandido(null)}
                    aria-label="Cerrar"
                    className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-black/40 text-white/90 transition-colors hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-1 items-center justify-center overflow-hidden px-4 pb-10">
                  <motion.div
                    onClick={(e) => e.stopPropagation()}
                    initial={reducir ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    animate={reducir ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex max-w-5xl flex-col items-center"
                  >
                    {expandido.video ? (
                      <video
                        src={expandido.video}
                        poster={expandido.src}
                        controls
                        autoPlay
                        loop
                        playsInline
                        className="max-h-[82vh] w-auto max-w-full rounded-lg shadow-2xl"
                      />
                    ) : (
                      <img
                        src={expandido.src}
                        alt={expandido.titulo}
                        className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                      />
                    )}
                    <div className="mt-4 text-center">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">{expandido.nota}</p>
                      <p className="mt-1 text-lg font-medium text-white">{expandido.titulo}</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/**
 * Video de preview del centro del anillo. Patrón estándar (igual que las
 * tarjetas de la cuadrícula): autoPlay muted loop + un nudge play() al cargar
 * el primer frame. Si el navegador bloqueara el autoplay, degrada al poster.
 */
function PreviewVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onLoadedData={(e) => {
        const v = e.currentTarget;
        v.muted = true;
        void v.play().catch(() => {});
      }}
      className="h-full w-full object-cover"
    />
  );
}

/**
 * Imagen del centro con encuadre inteligente: al cargar mide su orientación y,
 * si es vertical, sube el object-position hacia el rostro/sujeto (parte alta)
 * sin pegarse al borde. El contenedor 16:10 no cambia; solo el recorte.
 */
function PreviewImagen({ src, titulo }: { src: string; titulo?: string }) {
  const [pos, setPos] = useState('50% 50%');
  return (
    <img
      src={src}
      alt={titulo}
      onLoad={(e) => {
        const img = e.currentTarget;
        // Vertical (alto notablemente > ancho) → encuadra hacia arriba (rostro), prudente.
        setPos(img.naturalHeight > img.naturalWidth * 1.15 ? '50% 26%' : '50% 50%');
      }}
      className="h-full w-full object-cover"
      style={{ objectPosition: pos }}
    />
  );
}

/** Botón de toggle (activo = tinta + subrayado; inactivo = apagado). */
function TogBtn({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`underline-offset-4 transition-opacity hover:opacity-100 ${activo ? 'underline' : ''}`}
      style={{ color: activo ? INK : MUTED, fontWeight: activo ? 600 : 400, opacity: activo ? 1 : 0.85 }}
    >
      {children}
    </button>
  );
}

/**
 * Mosaico vivo (estilo "Galería viva" de Ombu): grid mosaico con piezas grandes
 * y anchas; cada ~2 s dos celdas hacen crossfade a otra foto del pool que no esté
 * visible. Hover: la celda crece y las hermanas se apagan. Clic: abre a detalle.
 * Respeta prefers-reduced-motion (sin rotación). Scrollea (data-lenis-prevent lo
 * pone el contenedor padre).
 */
function MosaicoVivo({ pool, onAbrir }: { pool: Card[]; onAbrir: (c: Card) => void }) {
  const reducir = !!useReducedMotion();
  const N = Math.min(pool.length, 24);
  const [slots, setSlots] = useState<Card[]>(() => pool.slice(0, N));

  // Rehacer el mosaico cuando cambia el pool (filtro/tipo).
  useEffect(() => {
    setSlots(pool.slice(0, Math.min(pool.length, 24)));
  }, [pool]);

  // Rotación: cada 2 s, dos celdas cambian a una foto no visible del pool.
  useEffect(() => {
    if (reducir || pool.length <= N) return; // sin fotos extra no hay a dónde rotar
    const id = setInterval(() => {
      if (document.hidden) return;
      setSlots((prev) => {
        const vis = new Set(prev.map((c) => c.src));
        const fuera = pool.filter((c) => !vis.has(c.src));
        if (!fuera.length) return prev;
        const next = prev.slice();
        for (let k = 0; k < 2 && fuera.length; k++) {
          const slot = Math.floor(Math.random() * next.length);
          const nuevo = fuera.splice(Math.floor(Math.random() * fuera.length), 1)[0];
          next[slot] = nuevo;
        }
        return next;
      });
    }, 2000);
    return () => clearInterval(id);
  }, [pool, N, reducir]);

  // Patrón de tamaños (algunas altas, algunas anchas) — flujo denso rellena huecos.
  const span = (i: number) => {
    const m = i % 6;
    if (m === 0) return 'sm:row-span-2';
    if (m === 3) return 'sm:col-span-2';
    return '';
  };

  return (
    <div
      className="group/mos mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      style={{ gridAutoRows: '190px', gridAutoFlow: 'dense' }}
    >
      {slots.map((c, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onAbrir(c)}
          style={{ border: `1px solid ${MUTED}22` }}
          className={`group/tile relative block overflow-hidden rounded-lg bg-black/5 transition-[transform,opacity,box-shadow] duration-500 hover:z-10 hover:scale-[1.03] hover:!opacity-100 hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70 group-hover/mos:opacity-[0.72] ${span(i)}`}
        >
          <AnimatePresence>
            <motion.img
              key={c.src}
              src={c.src}
              alt={c.titulo}
              loading="lazy"
              initial={reducir ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          {c.video && (
            <span className="pointer-events-none absolute inset-0 grid place-items-center">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white ring-1 ring-white/25 backdrop-blur-sm">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          )}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-black/75 to-transparent p-3 text-left opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100">
            <span className="text-[12px] font-semibold text-white">{c.titulo}</span>
            <span className="text-[10px] text-white/75">{c.nota}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
