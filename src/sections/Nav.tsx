import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BotonWA } from '../lib/ui';

/**
 * Nav mínima: solo marca + una acción (WhatsApp). Sin menú de links —
 * la página es una experiencia de scroll, no se navega por menú.
 * Flotante y transparente; el CTA aparece con suavidad al pasar el hero.
 */
export default function Nav() {
  const [pasoHero, setPasoHero] = useState(false);
  useEffect(() => {
    const on = () => setPasoHero(window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scrim sutil para legibilidad del logo sobre video claro */}
      <div className="pointer-events-none absolute inset-0 h-24 bg-gradient-to-b from-tinta/50 to-transparent" />
      <div className="contenedor relative flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="media/logo/paul.png" alt="Paul Manilla" className="h-7 w-7 object-contain" />
          <span className="font-display text-[15px] tracking-tight text-marfil">Paul Manilla</span>
        </a>

        {/* El CTA aparece al pasar el hero, para no ensuciar la entrada */}
        <motion.div
          initial={false}
          animate={{ opacity: pasoHero ? 1 : 0, y: pasoHero ? 0 : -8, pointerEvents: pasoHero ? 'auto' : 'none' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <BotonWA etiqueta="Hablemos" />
        </motion.div>
      </div>
    </header>
  );
}
