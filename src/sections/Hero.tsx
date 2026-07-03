import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

/**
 * Hero limpio con scroll-scrubbing, SIEMPRE enfocado en el rostro de Tlaloc.
 * El nombre emerge de un PORTAL (línea blanca difuminada al centro, tras la
 * cabeza): "PAUL" sale hacia la izquierda y "MANILLA" hacia la derecha, dejando
 * a Tlaloc al centro. Sin máscaras ni degradados sucios. Al terminar el video,
 * la escena desciende a la siguiente sección.
 */
const FIN = 0.9;

export default function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const objetivo = useRef(0);

  const { scrollYProgress } = useScroll({ target: seccionRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    objetivo.current = v;
  });

  useEffect(() => {
    const v = bgRef.current;
    if (!v) return;
    const primar = () => v.play().then(() => v.pause()).catch(() => v.pause());
    v.addEventListener('loadeddata', primar, { once: true });
    let raf = 0;
    const tick = () => {
      if (v.duration) {
        const t = Math.min(objetivo.current / FIN, 1);
        const meta = t * (v.duration - 0.05);
        const d = meta - v.currentTime;
        if (Math.abs(d) > 0.008) {
          try {
            v.currentTime = v.currentTime + d * 0.2;
          } catch {
            /* seek en curso */
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const objPos = '50% 18%';
  const escala = useTransform(scrollYProgress, [0, FIN, 1], [1.06, 1, 1.02]);
  const descenderY = useTransform(scrollYProgress, [FIN, 1], ['0vh', '9vh']);
  const overlayOp = useTransform(scrollYProgress, [0, 0.5, FIN, 1], [0.24, 0.12, 0.12, 0.42]);
  const nombreOp = useTransform(scrollYProgress, [0, 0.7, 0.9], [1, 1, 0]);
  const hintOp = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const salida = { duration: 1.15, ease: [0.16, 1, 0.3, 1] as const, delay: 0.4 };

  return (
    <section id="top" ref={seccionRef} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-tinta">
        <motion.div style={{ y: descenderY }} className="absolute inset-0">
          {/* Video de Tlaloc — foco fijo en el rostro */}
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
          {/* Oscurecido mínimo → Tlaloc claro */}
          <motion.div style={{ opacity: overlayOp }} className="absolute inset-0 z-[1] bg-tinta" />

          {/* NOMBRE que emerge de un portal (línea blanca difuminada al centro) */}
          <motion.div
            style={{ opacity: nombreOp }}
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Portal */}
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: [0, 1, 1, 0.85], opacity: [0, 0.9, 0.5, 0] }}
                transition={{ duration: 1.9, times: [0, 0.22, 0.6, 1], ease: 'easeOut' }}
                className="absolute left-1/2 top-1/2 h-[44vh] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[3px] [box-shadow:0_0_46px_14px_rgba(255,255,255,0.45)]"
              />
              {/* PAUL — emerge hacia la izquierda */}
              <motion.span
                initial={{ x: '22vw', opacity: 0, filter: 'blur(20px)' }}
                animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={salida}
                className="whitespace-nowrap font-sans text-[8.5vw] font-semibold uppercase tracking-[0.05em] text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.5)]"
              >
                Paul
              </motion.span>
              {/* Hueco central para la cabeza de Tlaloc */}
              <span className="w-[26vw] shrink-0" aria-hidden />
              {/* MANILLA — emerge hacia la derecha */}
              <motion.span
                initial={{ x: '-22vw', opacity: 0, filter: 'blur(20px)' }}
                animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={salida}
                className="whitespace-nowrap font-sans text-[8.5vw] font-semibold uppercase tracking-[0.05em] text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.5)]"
              >
                Manilla
              </motion.span>
            </div>
          </motion.div>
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
