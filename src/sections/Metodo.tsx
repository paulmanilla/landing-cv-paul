import { motion } from 'framer-motion';
import { aparecer, enVista, escalonar } from '../lib/motion';

const PASOS = [
  { t: 'Entender el negocio', d: 'Antes de escribir código, defino qué costo, cierre o conversión mueve la aguja. Si no lo mueve, no se construye.' },
  { t: 'De la idea al producto', d: 'Voy directo a producción: nada de demos que no se conectan. Fuentes únicas de verdad, providers mock/real y tests desde el día uno.' },
  { t: 'Aterrizar lo que la IA no puede sola', d: 'Donde el modelo aún no llega, pongo automatización de navegador, integraciones y pipelines deterministas. El sistema, no solo el prompt.' },
  { t: 'Operar y medir', d: 'El trabajo no termina en el deploy: mido gasto, ROI y resultados, y el sistema mejora con cada corrida.' },
];

export default function Metodo() {
  return (
    <section id="metodo" className="py-24 md:py-32">
      <div className="contenedor grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div variants={aparecer} {...enVista} className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker mb-4">Cómo trabajo</p>
          <h2 className="titulo-seccion">
            Disciplina de ingeniería, <span className="italic text-oro">criterio de negocio</span>.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-humo">
            Trabajo principalmente sobre Claude Code + MCP. Diseño con la misma seriedad con la que
            operaría mi propio dinero — porque en varios de estos proyectos, así es.
          </p>
        </motion.div>

        <motion.ol variants={escalonar} {...enVista} className="space-y-8">
          {PASOS.map((p, i) => (
            <motion.li key={p.t} variants={aparecer} className="flex gap-5 border-b border-borde/60 pb-8 last:border-0">
              <span className="font-display text-2xl text-oro/40">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-xl text-marfil">{p.t}</h3>
                <p className="mt-1.5 leading-relaxed text-humo">{p.d}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
