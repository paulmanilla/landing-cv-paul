import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DESTACADOS } from '../data/proyectos';
import type { ProyectoDestacado } from '../data/proyectos';
import { Chip, Etiqueta, Marco } from '../lib/ui';
import { aparecer, enVista } from '../lib/motion';

function Fila({ p, i }: { p: ProyectoDestacado; i: number }) {
  const invertido = i % 2 === 1;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const parallax = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <motion.article
      ref={ref}
      variants={aparecer}
      {...enVista}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
    >
      {/* Media con parallax sutil */}
      <div className={invertido ? 'md:order-2' : ''}>
        <motion.div style={{ y: parallax }} className={p.vertical ? 'mx-auto max-w-[300px]' : ''}>
          <Marco media={p.media} vertical={p.vertical} />
        </motion.div>
      </div>

      {/* Texto */}
      <div className={invertido ? 'md:order-1' : ''}>
        <Etiqueta>{p.etiqueta}</Etiqueta>
        <h3 className="mt-3 font-display text-3xl leading-tight text-marfil md:text-[34px]">{p.nombre}</h3>
        <p className="mt-3 font-display text-lg italic text-oro/90">{p.tagline}</p>
        <p className="mt-4 max-w-xl leading-relaxed text-humo">{p.descripcion}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Destacados() {
  return (
    <section id="proyectos" className="border-t border-borde/60 py-24 md:py-32">
      <div className="contenedor">
        <motion.div variants={aparecer} {...enVista} className="mb-16 max-w-2xl">
          <p className="kicker mb-4">Proyectos destacados</p>
          <h2 className="titulo-seccion">
            Cada proyecto resuelve un costo, un cierre o una{' '}
            <span className="italic text-oro">conversión concreta</span>.
          </h2>
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {DESTACADOS.map((p, i) => (
            <Fila key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
