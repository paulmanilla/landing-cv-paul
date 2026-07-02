import { motion } from 'framer-motion';
import { aparecer, enVista, escalonar } from '../lib/motion';

const DATOS = [
  { n: '6', l: 'dominios de negocio en producción' },
  { n: '15+', l: 'proyectos construidos, de la idea al deploy' },
  { n: '417', l: 'conversaciones triadas por un agente' },
  { n: '16→2 h', l: 'cierre contable automatizado por cliente' },
];

export default function Prueba() {
  return (
    <section className="border-y border-borde/60 bg-carbon/40">
      <motion.div
        variants={escalonar}
        {...enVista}
        className="contenedor grid grid-cols-2 gap-x-6 gap-y-8 py-14 md:grid-cols-4"
      >
        {DATOS.map((d) => (
          <motion.div key={d.l} variants={aparecer} className="text-center md:text-left">
            <div className="font-display text-4xl text-marfil md:text-5xl">{d.n}</div>
            <div className="mt-2 text-sm leading-snug text-humo">{d.l}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
