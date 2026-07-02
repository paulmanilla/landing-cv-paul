import { motion } from 'framer-motion';
import { GRID } from '../data/proyectos';
import { Chip, Etiqueta } from '../lib/ui';
import { aparecer, enVista, escalonar } from '../lib/motion';

export default function MasTrabajo() {
  return (
    <section className="border-t border-borde/60 bg-carbon/30 py-24 md:py-28">
      <div className="contenedor">
        <motion.div variants={aparecer} {...enVista} className="mb-12 max-w-2xl">
          <p className="kicker mb-4">Más trabajo</p>
          <h2 className="titulo-seccion">Del CRM al juego 3D, pasando por el SAT.</h2>
        </motion.div>

        <motion.div variants={escalonar} {...enVista} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GRID.map((p) => (
            <motion.div
              key={p.nombre}
              variants={aparecer}
              className="flex flex-col rounded-xl border border-borde bg-tinta p-6 transition-colors hover:border-oro/30 hover:bg-carbon"
            >
              <Etiqueta>{p.etiqueta}</Etiqueta>
              <h3 className="mt-2.5 font-display text-xl text-marfil">{p.nombre}</h3>
              <p className="mt-1.5 text-sm italic text-oro/80">{p.tagline}</p>
              <p className="mt-3 flex-1 text-[13px] leading-relaxed text-humo">{p.descripcion}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
