import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionTemplate } from 'framer-motion';

/**
 * Hero limpio y cinematográfico (scroll-scrubbed):
 *  1) Arranca cerrado en la cabeza de Tlaloc; "PAUL MANILLA" queda DETRÁS de la
 *     cabeza (dos copias sincronizadas del video: la de fondo lleva el nombre
 *     encima, la delantera enmascarada sobre la cabeza lo ocluye).
 *  2) Al scrollear, la toma "baja" (object-position) revelando el cuerpo completo.
 *  3) Al final, el video se encoge en forma de card y sube hacia la siguiente página.
 *  Sin más textos. Overlay mínimo para que Tlaloc se vea claro.
 */
export default function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const fgRef = useRef<HTMLVideoElement>(null);
  const objetivo = useRef(0);

  const { scrollYProgress } = useScroll({
    target: seccionRef,
    offset: ['start start', 'end end'],
  });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    objetivo.current = v;
  });

  // Scrub: ambas copias siguen el scroll (mismo currentTime) con lerp.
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
        const meta = Math.min(objetivo.current, 0.999) * dur;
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

  // Coreografía por progreso de scroll (p 0→1).
  const posY = useTransform(scrollYProgress, [0, 0.5, 1], ['15%', '62%', '62%']); // baja la toma → cuerpo
  const objPos = useMotionTemplate`50% ${posY}`;
  const escala = useTransform(scrollYProgress, [0, 0.5, 0.62, 1], [1.08, 1, 1, 0.5]); // encoge en card
  const y = useTransform(scrollYProgress, [0, 0.62, 1], ['0vh', '0vh', '-15vh']); // sube
  const radio = useTransform(scrollYProgress, [0, 0.6, 0.82], ['0px', '0px', '24px']);
  const sombra = useTransform(scrollYProgress, [0.6, 0.82], [0, 1]);
  const overlayOp = useTransform(scrollYProgress, [0, 0.5], [0.28, 0.14]); // capa mínima → Tlaloc claro
  const nombreOp = useTransform(scrollYProgress, [0, 0.24, 0.36], [1, 1, 0]);
  const nombreY = useTransform(scrollYProgress, [0, 0.5], ['2%', '-4%']);
  const hintOp = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Máscara sobre el rostro: ocluye el CENTRO del nombre en una sola línea.
  const mascara = 'radial-gradient(ellipse 23% 34% at 50% 50%, #000 58%, transparent 82%)';

  return (
    <section id="top" ref={seccionRef} className="relative h-[240vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-tinta">
        <motion.div
          style={{ scale: escala, y, borderRadius: radio }}
          className="relative h-full w-full overflow-hidden"
        >
          {/* Copia de FONDO */}
          <motion.video
            ref={bgRef}
            src="media/tlaltipac/hero-scrub.mp4"
            poster="media/tlaltipac/hero-scrub.jpg"
            muted
            playsInline
            preload="auto"
            style={{ objectPosition: objPos }}
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />

          {/* Capa oscura mínima + degradado inferior para el nombre */}
          <motion.div style={{ opacity: overlayOp }} className="absolute inset-0 z-[1] bg-tinta" />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-tinta/70 via-transparent to-transparent" />

          {/* NOMBRE — detrás de la cabeza */}
          <motion.div
            style={{ y: nombreY, opacity: nombreOp }}
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
          >
            <h1 className="select-none whitespace-nowrap text-center font-display font-normal leading-none [text-shadow:0_2px_40px_rgba(0,0,0,0.8)]">
              <span className="text-[12.5vw] tracking-[0.02em] text-marfil sm:text-[11vw]">PAUL </span>
              <span className="text-[12.5vw] tracking-[0.02em] text-oro sm:text-[11vw]">MANILLA</span>
            </h1>
          </motion.div>

          {/* Copia DELANTERA enmascarada — la cabeza ocluye el nombre */}
          <motion.video
            ref={fgRef}
            src="media/tlaltipac/hero-scrub.mp4"
            muted
            playsInline
            preload="auto"
            style={{ objectPosition: objPos, WebkitMaskImage: mascara, maskImage: mascara }}
            className="absolute inset-0 z-[3] h-full w-full object-cover"
          />

          {/* Sombra/borde de card cuando se encoge */}
          <motion.div
            style={{ opacity: sombra, borderRadius: radio }}
            className="pointer-events-none absolute inset-0 z-[4] ring-1 ring-white/10 [box-shadow:0_40px_120px_-20px_rgba(0,0,0,0.9)]"
          />
        </motion.div>

        {/* Barra de progreso */}
        <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-borde/30">
          <motion.div style={{ width: barra }} className="h-full bg-oro/80" />
        </div>

        {/* Indicador de scroll (sin texto) */}
        <motion.div style={{ opacity: hintOp }} className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
          <div className="h-9 w-5 rounded-full border border-humo/40 p-1">
            <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-humo/70" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
