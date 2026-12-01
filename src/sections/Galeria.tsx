import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { IMAGENES, VIDEOS, type ItemGaleria } from '../data/galeria';
import { useGaleriaAbierta, cerrarGaleria } from '../lib/galeria-route';

type Pestana = 'imagenes' | 'video';

/**
 * Galería a pantalla completa (página aparte en #galeria). Dos pestañas —
 * Imágenes y Video— en grid masonry, con visor (lightbox) navegable por flechas,
 * teclado y swipe. Pensada para presentar el trabajo, incluso en un iPad.
 */
export default function Galeria() {
  const abierto = useGaleriaAbierta();
  const reducir = !!useReducedMotion();
  const [pestana, setPestana] = useState<Pestana>('imagenes');
  const [visor, setVisor] = useState<number | null>(null);

  const items = pestana === 'imagenes' ? IMAGENES : VIDEOS;

  // Bloquear el scroll del fondo mientras la galería está abierta.
  useEffect(() => {
    if (!abierto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [abierto]);

  // Cerrar el visor al cambiar de pestaña o al cerrar la galería.
  useEffect(() => setVisor(null), [pestana, abierto]);

  // Teclado: Esc cierra el visor (o la galería); flechas navegan el visor.
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (visor !== null) setVisor(null);
        else cerrarGaleria();
      } else if (visor !== null && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        setVisor((v) =>
          v === null ? v : (v + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto, visor, items.length]);

  const mover = (paso: number) =>
    setVisor((v) => (v === null ? v : (v + paso + items.length) % items.length));

  return (
    <AnimatePresence>
      {abierto && (
        <motion.section
          key="galeria"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          data-lenis-prevent
          className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-tinta text-marfil"
          aria-label="Galería de trabajo"
        >
          {/* Header pegajoso */}
          <div className="sticky top-0 z-20 border-b border-borde/60 bg-tinta/80 backdrop-blur-md">
            <div className="contenedor flex h-16 items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-widest2 text-oro">
                  Trabajo selecto
                </p>
                <h2 className="font-display text-lg leading-none text-marfil">Galería</h2>
              </div>

              <div className="flex items-center gap-1 rounded-full border border-borde bg-carbon p-1">
                {(['imagenes', 'video'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPestana(p)}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest2 transition-colors ${
                      pestana === p ? 'bg-oro text-tinta' : 'text-marfil/70 hover:text-marfil'
                    }`}
                  >
                    {p === 'imagenes' ? 'Imágenes' : 'Video'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={cerrarGaleria}
                aria-label="Cerrar galería"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-borde text-marfil/80 transition-colors hover:bg-carbon hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Grid masonry */}
          <div className="contenedor py-8">
            <div className="columns-2 gap-3 sm:columns-3 xl:columns-4 [&>*]:mb-3">
              {items.map((it, i) => (
                <Tarjeta key={it.src} item={it} indice={i} reducir={reducir} onAbrir={() => setVisor(i)} />
              ))}
            </div>
            <p className="mt-10 text-center text-xs text-humo">
              Trabajo de Paul Manilla · IA, automatización y diseño
            </p>
          </div>

          {/* Visor / lightbox */}
          <Visor
            item={visor === null ? null : items[visor]}
            indice={visor}
            total={items.length}
            reducir={reducir}
            onCerrar={() => setVisor(null)}
            onMover={mover}
          />
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function Tarjeta({
  item,
  indice,
  reducir,
  onAbrir,
}: {
  item: ItemGaleria;
  indice: number;
  reducir: boolean;
  onAbrir: () => void;
}) {
  const esVideo = item.tipo === 'video';
  const [hover, setHover] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onAbrir}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={reducir ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: (indice % 12) * 0.035 }}
      className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-borde/60 bg-carbon focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
    >
      <img
        src={esVideo ? item.poster : item.src}
        alt={item.titulo}
        loading="lazy"
        className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {esVideo && hover && !reducir && (
        <video
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          autoPlay
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {esVideo && (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-tinta/55 text-marfil ring-1 ring-white/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      )}

      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-tinta/90 via-tinta/20 to-transparent p-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="text-[13px] font-semibold text-marfil">{item.titulo}</span>
        <span className="text-[11px] text-marfil/75">{item.nota}</span>
      </span>
    </motion.button>
  );
}

function Visor({
  item,
  indice,
  total,
  reducir,
  onCerrar,
  onMover,
}: {
  item: ItemGaleria | null;
  indice: number | null;
  total: number;
  reducir: boolean;
  onCerrar: () => void;
  onMover: (paso: number) => void;
}) {
  return (
    <AnimatePresence>
      {item && indice !== null && (
        <motion.div
          key="visor"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onCerrar}
          className="fixed inset-0 z-[80] flex flex-col bg-tinta/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between p-4">
            <span className="text-xs text-humo">
              {indice + 1} / {total}
            </span>
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="grid h-10 w-10 place-items-center rounded-full border border-borde text-marfil/80 transition-colors hover:bg-carbon hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6">
            <button
              type="button"
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                onMover(-1);
              }}
              className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-borde bg-tinta/60 text-marfil transition-colors hover:bg-carbon"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={(e) => {
                e.stopPropagation();
                onMover(1);
              }}
              className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-borde bg-tinta/60 text-marfil transition-colors hover:bg-carbon"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <motion.div
              key={item.src}
              onClick={(e) => e.stopPropagation()}
              drag={reducir || item.tipo === 'video' ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info: PanInfo) => {
                if (info.offset.x < -80) onMover(1);
                else if (info.offset.x > 80) onMover(-1);
              }}
              initial={reducir ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex max-h-full max-w-5xl flex-col items-center"
            >
              {item.tipo === 'imagen' ? (
                <img
                  src={item.src}
                  alt={item.titulo}
                  draggable={false}
                  className="max-h-[76vh] w-auto rounded-lg object-contain shadow-2xl"
                />
              ) : (
                <video
                  src={item.src}
                  poster={item.poster}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[76vh] w-auto rounded-lg shadow-2xl"
                />
              )}
              <div className="mt-4 text-center">
                <p className="font-display text-lg text-marfil">{item.titulo}</p>
                <p className="text-xs uppercase tracking-widest2 text-oro">{item.nota}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
