import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BotonWAIcono } from '../lib/ui';

/**
 * Nav ultra-mínima: NADA sobre el hero (el hero ya tiene el nombre gigante).
 * Al pasar el hero aparecen suavemente el logo y el botón de WhatsApp.
 */
export default function Nav() {
  const [pasoHero, setPasoHero] = useState(false);
  useEffect(() => {
    const on = () => setPasoHero(window.scrollY > window.innerHeight * 0.9);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ opacity: pasoHero ? 1 : 0, y: pasoHero ? 0 : -12, pointerEvents: pasoHero ? 'auto' : 'none' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="contenedor relative flex h-16 items-center justify-end">
        <BotonWAIcono />
      </div>
    </motion.header>
  );
}
