import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * "El ecosistema": réplica del estilo de graphify — cada proyecto es un NODO y las
 * aristas muestran cómo se conectan. En desktop es un grafo animado (aristas que se
 * dibujan, nodos que flotan y pulsan, tooltip al pasar el cursor). En móvil cae a una
 * lista limpia. Cada nodo grande = uno de los proyectos.
 */

type Nodo = {
  id: string;
  label: string;
  tag: string;
  x: number; // %
  y: number; // %
  r: number; // radio px
  hub?: boolean;
};

const NODOS: Nodo[] = [
  { id: 'hub', label: 'IA que opera', tag: 'Todo esto lo construí yo — y conecta entre sí', x: 50, y: 50, r: 33, hub: true },
  { id: 'hermes', label: 'Hermes', tag: 'Agentes que trabajan 24/7', x: 19, y: 21, r: 21 },
  { id: 'auto', label: 'Automatizaciones', tag: 'Procesos que corren mientras duermes', x: 50, y: 12, r: 23 },
  { id: 'crm', label: 'Agente de CRM', tag: 'Opera GoHighLevel solo · 417 chats', x: 81, y: 21, r: 23 },
  { id: 'funnel', label: 'Funnel de seguros', tag: 'Visitas → cotizaciones automáticas', x: 89, y: 50, r: 21 },
  { id: 'juego', label: 'Ruta de Protección', tag: 'Videojuego 3D que capta leads', x: 76, y: 78, r: 23 },
  { id: 'inv', label: 'Inventarios IA', tag: 'SaaS de consignación con chat', x: 50, y: 84, r: 20 },
  { id: 'web', label: 'Constructor de Páginas', tag: 'CMS visual drag-and-drop', x: 24, y: 78, r: 20 },
  { id: 'graphify', label: 'graphify', tag: 'Grafos de conocimiento navegables', x: 11, y: 50, r: 22 },
];

const ARISTAS: [string, string][] = [
  ['hub', 'hermes'], ['hub', 'auto'], ['hub', 'crm'], ['hub', 'funnel'],
  ['hub', 'juego'], ['hub', 'inv'], ['hub', 'web'], ['hub', 'graphify'],
  ['crm', 'funnel'], ['hermes', 'auto'], ['auto', 'crm'], ['graphify', 'web'], ['inv', 'crm'],
];

const pos = (id: string) => NODOS.find((n) => n.id === id)!;

function Nodo({ n, i, activo, setActivo }: { n: Nodo; i: number; activo: string | null; setActivo: (id: string | null) => void }) {
  const encendido = activo === n.id || (n.hub && activo === null);
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center"
        onMouseEnter={() => setActivo(n.id)}
        onMouseLeave={() => setActivo(null)}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.09, type: 'spring', stiffness: 180, damping: 16 }}
          whileHover={{ scale: 1.12 }}
          className="relative grid cursor-default place-items-center rounded-full"
          style={{ width: n.r * 2, height: n.r * 2 }}
        >
          {/* Halo pulsante */}
          <motion.span
            className={`absolute inset-0 rounded-full ${n.hub ? 'bg-oro/25' : 'bg-oro/15'} blur-md`}
            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.15, 0.5] }}
            transition={{ duration: 3.2 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Disco */}
          <span
            className={`relative rounded-full ${
              n.hub
                ? 'bg-gradient-to-br from-oro2 to-oro ring-2 ring-oro2/60'
                : 'bg-gradient-to-br from-carbon2 to-carbon ring-1 ring-oro/40'
            }`}
            style={{ width: n.r * 2 - 8, height: n.r * 2 - 8 }}
          />
          {/* Punto central */}
          <span className={`absolute rounded-full ${n.hub ? 'h-2.5 w-2.5 bg-tinta' : 'h-1.5 w-1.5 bg-oro'}`} />
        </motion.div>

        {/* Etiqueta */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.09 }}
          className="mt-2.5 max-w-[130px] text-center"
        >
          <div className={`font-display leading-tight ${n.hub ? 'text-[15px] text-marfil' : 'text-[13px] text-marfil/90'}`}>
            {n.label}
          </div>
          <div
            className="mt-1 text-[11px] leading-tight text-humo transition-opacity duration-300"
            style={{ opacity: encendido ? 1 : 0 }}
          >
            {n.tag}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Grafo() {
  const [activo, setActivo] = useState<string | null>(null);

  return (
    <section id="ecosistema" className="border-t border-borde/60 bg-carbon/30 py-24 md:py-28">
      <div className="contenedor">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 max-w-2xl"
        >
          <p className="kicker mb-4">Más trabajo · el ecosistema</p>
          <h2 className="titulo-seccion">Cada proyecto, un nodo. Todo conectado.</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-humo">
            Agentes, automatizaciones y productos que construí — y cómo se enlazan entre sí. Pasa el cursor por un nodo.
          </p>
        </motion.div>

        {/* GRAFO (desktop) */}
        <div className="relative mx-auto hidden h-[540px] w-full max-w-5xl md:block">
          {/* Aristas */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            {ARISTAS.map(([a, b], i) => {
              const na = pos(a);
              const nb = pos(b);
              const on = activo === a || activo === b || activo === null;
              return (
                <motion.line
                  key={`${a}-${b}`}
                  x1={`${na.x}%`}
                  y1={`${na.y}%`}
                  x2={`${nb.x}%`}
                  y2={`${nb.y}%`}
                  stroke="currentColor"
                  className="text-oro"
                  strokeWidth={activo === a || activo === b ? 1.6 : 1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: on ? 0.45 : 0.12 }}
                  viewport={{ once: true }}
                  transition={{ pathLength: { delay: 0.1 + i * 0.05, duration: 0.9, ease: 'easeInOut' }, opacity: { duration: 0.3 } }}
                />
              );
            })}
          </svg>

          {/* Nodos */}
          {NODOS.map((n, i) => (
            <Nodo key={n.id} n={n} i={i} activo={activo} setActivo={setActivo} />
          ))}
        </div>

        {/* LISTA (móvil) */}
        <div className="mt-6 grid gap-3 md:hidden">
          {NODOS.filter((n) => !n.hub).map((n) => (
            <div key={n.id} className="flex items-start gap-3 rounded-xl border border-borde bg-tinta p-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-oro" />
              <div>
                <div className="font-display text-[15px] text-marfil">{n.label}</div>
                <div className="text-[13px] text-humo">{n.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
