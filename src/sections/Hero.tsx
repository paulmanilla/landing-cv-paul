import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { BotonWA } from '../lib/ui';

/**
 * Hero cinematográfico con scroll-scrubbing:
 * el video de Tlaloc avanza (invoca la orbe de agua) conforme haces scroll.
 * La sección mide 300vh; su interior es sticky y el currentTime del video
 * se ata al progreso del scroll con un lerp (rAF) para que sea suave.
 */
export default function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const objetivo = useRef(0);

  const { scrollYProgress } = useScroll({
    target: seccionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    objetivo.current = v;
  });

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    // Primar el render de frames y luego pausar para controlar por currentTime.
    const primar = () => {
      vid.play().then(() => vid.pause()).catch(() => vid.pause());
    };
    vid.addEventListener('loadeddata', primar, { once: true });

    let raf = 0;
    const tick = () => {
      if (vid.duration) {
        const meta = Math.min(objetivo.current, 0.999) * vid.duration;
        const actual = vid.currentTime;
        const delta = meta - actual;
        if (Math.abs(delta) > 0.008) {
          try {
            vid.currentTime = actual + delta * 0.18; // lerp → scrub fluido
          } catch {
            /* seek en curso */
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      vid.removeEventListener('loadeddata', primar);
    };
  }, []);

  // Coreografía del contenido según el progreso del scroll.
  const textoY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-45%']);
  const textoOp = useTransform(scrollYProgress, [0, 0.32, 0.46], [1, 1, 0]);
  const overlayOp = useTransform(scrollYProgress, [0, 0.55], [0.82, 0.42]);
  const escala = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const hintOp = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const revelarOp = useTransform(scrollYProgress, [0.62, 0.82, 0.97], [0, 1, 1]);
  const revelarY = useTransform(scrollYProgress, [0.62, 0.82], [30, 0]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="top" ref={seccionRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-tinta">
        {/* Video Tlaloc — scrubbeado por scroll */}
        <motion.video
          ref={videoRef}
          src="media/tlaltipac/hero-scrub.mp4"
          poster="media/tlaltipac/hero-scrub.jpg"
          muted
          playsInline
          preload="auto"
          style={{ scale: escala }}
          className="absolute inset-0 h-full w-full object-cover object-[58%_22%]"
        />

        {/* Overlays de legibilidad (se aclaran al avanzar) */}
        <motion.div style={{ opacity: overlayOp }} className="absolute inset-0 bg-tinta" />
        <div className="absolute inset-0 bg-gradient-to-r from-tinta via-tinta/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-tinta via-transparent to-tinta/50" />

        {/* Barra de progreso sutil */}
        <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-borde/40">
          <motion.div style={{ width: barra }} className="h-full bg-oro" />
        </div>

        {/* Contenido principal */}
        <div className="contenedor absolute inset-0 z-10 flex items-center">
          <motion.div style={{ y: textoY, opacity: textoOp }} className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="kicker mb-5"
            >
              Paul Manilla · Constructor de IA
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[40px] font-normal leading-[1.05] text-marfil sm:text-6xl md:text-[68px]"
            >
              Construyo sistemas de IA que{' '}
              <span className="italic text-oro">operan negocios reales</span>, no demos.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-humo"
            >
              De la idea al producto en producción: agentes que controlan un CRM, apps SaaS con cobro
              y pipelines audiovisuales que se publican solos.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <BotonWA etiqueta="Hablemos de tu proyecto" grande />
              <a href="#proyectos" className="text-sm text-humo underline decoration-borde underline-offset-4 transition-colors hover:text-marfil">
                Ver proyectos
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Payoff al completar el scrub */}
        <motion.div style={{ opacity: revelarOp, y: revelarY }} className="absolute inset-x-0 bottom-28 z-10 text-center">
          <p className="font-display text-2xl italic text-oro sm:text-3xl">Del mito al producto.</p>
          <p className="mx-auto mt-2 max-w-xs text-xs uppercase tracking-widest2 text-humo/70">
            Tlaloc · universo Tlaltipac
          </p>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div style={{ opacity: hintOp }} className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-center">
          <div className="mx-auto h-9 w-5 rounded-full border border-humo/30 p-1">
            <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-humo/60" />
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-widest2 text-humo/50">Desliza</p>
        </motion.div>
      </div>
    </section>
  );
}
