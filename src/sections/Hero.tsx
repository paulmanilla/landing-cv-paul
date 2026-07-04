import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Hero. El video de Tlaloc está PAUSADO y se reproduce/rebobina con el scroll
 * (scrub): el video se re-encodeó all-intra (cada frame es keyframe) para que el
 * seek sea instantáneo y NO parpadee. "PAUL MANILLA" en Helvetica limpia, con
 * revelación LATERAL: cada palabra emerge desde su orilla interior mientras una
 * línea de luz viaja con el frente de revelación (motion graphics). El nombre es
 * el protagonista: permanece todo el hero y solo se despide al final.
 */

export default function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: seccionRef, offset: ['start start', 'end end'] });

  const escala = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);
  // El nombre permanece TODO el hero y solo se desvanece al final (0.92 → 1).
  const nombreOp = useTransform(scrollYProgress, [0, 0.92, 1], [1, 1, 0]);
  const nombreY = useTransform(scrollYProgress, [0, 1], ['0px', '-26px']);
  const hintOp = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // SCRUB: el scroll controla el tiempo del video (con lerp suave). Como el video
  // es all-intra, cada seek cae exacto en su frame → reproducción fluida sin flicker.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    // Primar el decoder (necesario en algunos navegadores para permitir seek).
    v.play().then(() => v.pause()).catch(() => {});

    let raf = 0;
    const dur = () => (Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 8);
    const tick = () => {
      const p = Math.min(1, Math.max(0, scrollYProgress.get()));
      const objetivo = p * dur();
      const actual = v.currentTime;
      const delta = objetivo - actual;
      if (Math.abs(delta) > 0.002) v.currentTime = actual + delta * 0.2;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  const rev = { duration: 1.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.4 };

  /** Palabra Helvetica con revelación lateral (clip) + línea de luz que viaja. */
  function Palabra({
    texto,
    clipDesde,
    lineaDesde,
    lineaHasta,
  }: {
    texto: string;
    clipDesde: string;
    lineaDesde: string;
    lineaHasta: string;
  }) {
    return (
      <div className="relative">
        <motion.div
          initial={{ clipPath: clipDesde }}
          animate={{ clipPath: 'inset(0 0% 0 0%)' }}
          transition={rev}
          className="block whitespace-nowrap font-marca text-[8.4vw] font-bold uppercase leading-[0.9] tracking-[0.005em] text-white"
        >
          {texto}
        </motion.div>

        {/* Línea de luz que viaja con el frente de revelación (motion graphics) */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-1/2 z-[3] h-[6.6vw] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white [box-shadow:0_0_26px_9px_rgba(255,255,255,0.85),0_0_64px_22px_rgba(120,200,255,0.35)]"
          initial={{ left: lineaDesde, opacity: 0 }}
          animate={{ left: [lineaDesde, lineaHasta], opacity: [0, 1, 1, 0] }}
          transition={{ duration: rev.duration, delay: rev.delay, ease: rev.ease, times: [0, 0.12, 0.82, 1] }}
        />
      </div>
    );
  }

  return (
    <section id="top" ref={seccionRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-tinta">
        {/* Video de Tlaloc — PAUSADO, controlado por el scroll (scrub all-intra) */}
        <motion.video
          ref={videoRef}
          src="media/tlaltipac/hero-scrub.mp4"
          poster="media/tlaltipac/hero-scrub.jpg"
          muted
          playsInline
          preload="auto"
          style={{ scale: escala, objectPosition: '50% 16%' }}
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* NOMBRE — Helvetica, a la altura del torso, revelación lateral */}
        <motion.div
          style={{ opacity: nombreOp, y: nombreY }}
          className="pointer-events-none absolute inset-x-0 top-[62%] z-[2] flex -translate-y-1/2 items-center justify-center"
        >
          <div className="flex items-center justify-center">
            {/* PAUL — se revela desde su orilla derecha (interior) hacia la izquierda */}
            <Palabra texto="Paul" clipDesde="inset(0 0 0 100%)" lineaDesde="100%" lineaHasta="-1%" />

            {/* Hueco central para el torso de Tlaloc */}
            <span className="w-[24vw] shrink-0" aria-hidden />

            {/* MANILLA — se revela desde su orilla izquierda (interior) hacia la derecha */}
            <Palabra texto="Manilla" clipDesde="inset(0 100% 0 0)" lineaDesde="0%" lineaHasta="101%" />
          </div>
        </motion.div>

        {/* Barra de progreso */}
        <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-borde/30">
          <motion.div style={{ width: barra }} className="h-full bg-oro/80" />
        </div>

        {/* Indicador de scroll */}
        <motion.div style={{ opacity: hintOp }} className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
          <div className="h-9 w-5 rounded-full border border-white/40 p-1">
            <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-white/70" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
