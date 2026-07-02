import { motion } from 'framer-motion';
import { aparecer, enVista } from '../lib/motion';

const STACK = [
  'Claude · Anthropic SDK · MCP',
  'Next.js · React · TypeScript',
  'Python · FastAPI · Supabase',
  'Higgsfield · ElevenLabs · Kling · ffmpeg',
  'Playwright · n8n · Stripe · Notion',
  'GoHighLevel · Meta Ads · Vercel',
];

export default function About() {
  return (
    <section id="sobre-mi" className="border-t border-borde/60 bg-carbon/30 py-24 md:py-32">
      <div className="contenedor grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-borde">
            <img src="media/paul/retrato.jpg" alt="Paul Manilla" className="h-full w-full object-cover" />
          </div>
        </motion.div>

        <motion.div variants={aparecer} {...enVista}>
          <p className="kicker mb-4">Sobre mí</p>
          <h2 className="titulo-seccion">
            Construyo sistemas, no <span className="italic text-oro">promesas</span>.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-humo">
            <p>
              Soy Paul Manilla. Llevo IA a producción en seis dominios distintos —seguros, ceremonias,
              contabilidad, inventarios, contenido y trabajo para clientes— varios con negocios propios
              en operación.
            </p>
            <p>
              Mi ventaja no es saber prompts: es cerrar la distancia entre lo que la IA promete y lo que
              un negocio necesita para funcionar. Diseño el sistema completo y lo dejo corriendo.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span key={s} className="rounded-full border border-borde bg-tinta px-3 py-1.5 text-xs text-humo">
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
