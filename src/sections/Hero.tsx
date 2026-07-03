import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

/**
 * Hero limpio con scroll-scrubbing, SIEMPRE enfocado en el rostro de Tlaloc:
 *  - Los primeros scrolls reproducen el video (Tlaloc invoca la orbe) sin mover
 *    el encuadre: el foco se queda en la cara todo el tiempo (nada de revelar el
 *    cuerpo).
 *  - "PAUL MANILLA" queda DETRÁS de la cabeza (dos copias sincronizadas del video;
 *    la delantera enmascarada sobre el rostro ocluye el centro del nombre).
 *  - Cuando el video termina, la escena desciende suavemente a la siguiente sección.
 */
const FIN = 0.9; // fracción del scroll en la que termina el video

export default function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const fgRef = useRef<HTMLVideoElement>(null);
  const objetivo = useRef(0);

  const { scrollYProgress } = useScroll({ target: seccionRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    objetivo.current = v;
  });

  useEffect(() => {
    const bg = bgRef.current;
    const fg = fgRef.current;
    if (!bg || !fg) return;
    const primar = (v: HTMLVideoElement) => v.play().then(() => v.pause()).catch(() => v.pause());
    bg.addEventListener('loadeddata', () => primar(bg), { once: true });
    fg.addEventListener('loadeddata', () => primar(fg), { once: true });
    let raf = 0;
    const tick = () => {
      const dur = bg.duration || fg.duration;
      if (dur) {
        const t = Math.min(objetivo.current / FIN, 1); // el video termina en FIN
        const meta = t * (dur - 0.05);
        for (const v of [bg, fg]) {
          const d = meta - v.currentTime;
          if (Math.abs(d) > 0.008) {
            try {
              v.currentTime = v.currentTime + d * 0.2;
            } catch {
              /* seek en curso */
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Encuadre FIJO en el rostro (no se mueve mientras corre el video).
  const objPos = '50% 18%';
  // Zoom mínimo de asentamiento; al terminar el video, la escena desciende y se atenúa.
  const escala = useTransform(scrollYProgress, [0, FIN, 1], [1.06, 1, 1.02]);
  const descenderY = useTransform(scrollYProgress, [FIN, 1], ['0vh', '9vh']);
  const overlayOp = useTransform(scrollYProgress, [0, 0.5, FIN, 1], [0.26, 0.13, 0.13, 0.45]);
  const nombreOp = useTransform(scrollYProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const nombreY = useTransform(scrollYProgress, [0, 0.5], ['2%', '-4%']);
  const hintOp = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const mascara = 'radial-gradient(ellipse 23% 34% at 50% 50%, #000 58%, transparent 82%)';

  return (
    <section id="top" ref={seccionRef} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-tinta">
        <motion.div style={{ y: descenderY }} className="absolute inset-0">
          {/* Copia de FONDO */}
          <motion.video
            ref={bgRef}
            src="media/tlaltipac/hero-scrub.mp4"
            poster="media/tlaltipac/hero-scrub.jpg"
            muted
            playsInline
            preload="auto"
            style={{ scale: escala, objectPosition: objPos }}
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />

          {/* Capa oscura mínima → Tlaloc claro; degradado inferior para el nombre */}
          <motion.div style={{ opacity: overlayOp }} className="absolute inset-0 z-[1] bg-tinta" />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-tinta/60 via-transparent to-transparent" />

          {/* NOMBRE — detrás de la cabeza (una línea; el rostro ocluye el centro) */}
          <motion.div
            style={{ y: nombreY, opacity: nombreOp }}
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
          >
            <h1 className="select-none whitespace-nowrap text-center font-display font-normal leading-none [text-shadow:0_2px_40px_rgba(0,0,0,0.8)]">
              <span className="text-[12.5vw] tracking-[0.02em] text-marfil sm:text-[11vw]">PAUL </span>
              <span className="text-[12.5vw] tracking-[0.02em] text-oro sm:text-[11vw]">MANILLA</span>
            </h1>
          </motion.div>

          {/* Copia DELANTERA enmascarada — el rostro ocluye el nombre */}
          <motion.video
            ref={fgRef}
            src="media/tlaltipac/hero-scrub.mp4"
            muted
            playsInline
            preload="auto"
            style={{ scale: escala, objectPosition: objPos, WebkitMaskImage: mascara, maskImage: mascara }}
            className="absolute inset-0 z-[3] h-full w-full object-cover"
          />
        </motion.div>

        {/* Barra de progreso */}
        <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-borde/30">
          <motion.div style={{ width: barra }} className="h-full bg-oro/80" />
        </div>

        {/* Indicador de scroll */}
        <motion.div style={{ opacity: hintOp }} className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
          <div className="h-9 w-5 rounded-full border border-humo/40 p-1">
            <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-humo/70" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
