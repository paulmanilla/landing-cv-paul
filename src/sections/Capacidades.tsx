import { motion } from 'framer-motion';
import { aparecer, enVista, escalonar } from '../lib/motion';

const CAPS = [
  {
    t: 'Agentes (Claude + MCP)',
    d: 'Agentes sobre Claude Code donde el CLAUDE.md es un contrato, con memoria persistente y skills reutilizables. Conectados a herramientas externas por MCP —GHL, n8n, Playwright— con fallback a REST y guardrails anti-alucinación.',
  },
  {
    t: 'Automatización sin API (Playwright)',
    d: 'Cuando un servicio no tiene API decente, lo automatizo con un patrón Playwright probado: login persistente, ejecución headless e IPC JSON para llamarlo desde código como si fuera una API. Aplicado a cotización GNP y a proveedores de generación.',
  },
  {
    t: 'Imagen, video y voz con IA',
    d: 'Pipelines audiovisuales end-to-end: guion → imagen → video → morph → voz → lip-sync → ensamble. Identidad consistente (Higgsfield Soul), Kling/Seedance, ElevenLabs y masters por canal con ffmpeg. Costo-consciente por diseño.',
  },
  {
    t: 'Grafos de conocimiento (graphify)',
    d: 'Convierto código, notas y documentos en grafos navegables: god nodes, comunidades e hiperaristas que reconstruyen pipelines reales, con consulta por MCP. Un ecosistema entero mapeado sin costo de LLM.',
  },
  {
    t: 'Integraciones al stack real',
    d: 'GoHighLevel, Meta Graph API/Ads, Notion, n8n, Stripe (webhooks HMAC idempotentes), Supabase, Telegram y Vercel. Patrones: idempotencia, fallback memoria↔DB y sesiones firmadas.',
  },
  {
    t: 'Rigor de ingeniería',
    d: 'Fuente única de verdad, providers mock/real conmutables por env var, dominio de dinero con valores congelados, suites de 350+ tests y cumplimiento (sin claims médicos/financieros, sin inventar cifras).',
  },
];

export default function Capacidades() {
  return (
    <section id="capacidades" className="py-24 md:py-32">
      <div className="contenedor">
        <motion.div variants={escalonar} {...enVista} className="max-w-2xl">
          <motion.p variants={aparecer} className="kicker mb-4">Qué hago</motion.p>
          <motion.h2 variants={aparecer} className="titulo-seccion">
            No conecto un chatbot. Diseño el sistema que{' '}
            <span className="italic text-oro">hace el trabajo</span>.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={escalonar}
          {...enVista}
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-borde bg-borde sm:grid-cols-2 lg:grid-cols-3"
        >
          {CAPS.map((c, i) => (
            <motion.div key={c.t} variants={aparecer} className="group bg-tinta p-7 transition-colors hover:bg-carbon">
              <div className="mb-4 font-display text-2xl text-oro/40 transition-colors group-hover:text-oro">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mb-2.5 font-display text-xl text-marfil">{c.t}</h3>
              <p className="text-sm leading-relaxed text-humo">{c.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
