import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { BotonWAEpico } from '../lib/ui';
import { CONTACTO } from '../lib/motion';

/**
 * Cierre cinematográfico: el video de Paul avanza con el scroll (scrub) y, al
 * final, se revela un CTA de WhatsApp épico con motion graphics.
 */
export default function Contacto() {
  const ref = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const objetivo = useRef(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    objetivo.current = v;
  });

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const primar = () => v.play().then(() => v.pause()).catch(() => v.pause());
    v.addEventListener('loadeddata', primar, { once: true });
    let raf = 0;
    const tick = () => {
      if (v.duration) {
        const meta = Math.min(objetivo.current, 0.999) * v.duration;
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

  const overlayOp = useTransform(scrollYProgress, [0, 0.45, 1], [0.3, 0.45, 0.82]);
  const escala = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const ctaOp = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.42, 0.66], [44, 0]);
  const ctaScale = useTransform(scrollYProgress, [0.42, 0.66], [0.94, 1]);

  return (
    <section id="contacto" ref={ref} className="relative h-[190vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-tinta">
        {/* Video de Paul — scrubbeado por scroll */}
        <motion.video
          ref={vidRef}
          src="media/web/paul-scrub.mp4"
          poster="media/web/paul-scrub.jpg"
          muted
          playsInline
          preload="auto"
          style={{ scale: escala }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <motion.div style={{ opacity: overlayOp }} className="absolute inset-0 bg-tinta" />
        <div className="absolute inset-0 bg-gradient-to-t from-tinta via-transparent to-tinta/30" />

        {/* CTA épico */}
        <motion.div
          style={{ opacity: ctaOp, y: ctaY, scale: ctaScale }}
          className="contenedor absolute inset-0 z-10 flex flex-col items-center justify-center text-center"
        >
          <p className="kicker mb-5">¿Tienes algo que construir?</p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.08] text-marfil sm:text-5xl md:text-6xl">
            Cuéntame el problema. Te digo si la IA lo{' '}
            <span className="italic text-oro">resuelve de verdad</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-humo">
            Sin humo ni demos que no se conectan: un sistema que resuelve un costo, un cierre o una
            conversión concreta.
          </p>
          <div className="mt-12">
            <BotonWAEpico />
          </div>
          <a
            href={`mailto:${CONTACTO.correo}`}
            className="mt-7 text-sm text-humo/80 underline decoration-borde underline-offset-4 transition-colors hover:text-marfil"
          >
            o escríbeme por correo
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-borde/60 bg-tinta py-10">
      <div className="contenedor flex flex-col items-center justify-between gap-4 text-sm text-humo sm:flex-row">
        <div className="flex items-center gap-2.5">
          <img src="media/logo/paul.png" alt="" className="h-6 w-6 object-contain opacity-80" />
          <span className="font-display text-marfil">Paul Manilla</span>
        </div>
        <p className="text-xs text-humo/70">Constructor de IA · México · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
