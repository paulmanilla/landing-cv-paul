import { motion } from 'framer-motion';
import { BotonWA } from '../lib/ui';
import { aparecer, escalonar } from '../lib/motion';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* Fondo: video atmosférico Tlaltipac, muy atenuado */}
      <div className="absolute inset-0 z-0">
        <video
          src="media/tlaltipac/hero-4k.mp4"
          poster="media/tlaltipac/hero-4k.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-tinta/70 via-tinta/85 to-tinta" />
        <div className="absolute inset-0 bg-gradient-to-r from-tinta via-tinta/40 to-transparent" />
      </div>

      <div className="contenedor relative z-10 flex min-h-screen items-center pt-24">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Texto */}
          <motion.div variants={escalonar} initial="oculto" animate="visible">
            <motion.p variants={aparecer} className="kicker mb-5">
              Paul Manilla · Constructor de IA
            </motion.p>
            <motion.h1
              variants={aparecer}
              className="font-display text-[40px] font-normal leading-[1.05] text-marfil sm:text-6xl md:text-[68px]"
            >
              Construyo sistemas de IA que{' '}
              <span className="italic text-oro">operan negocios reales</span>, no demos.
            </motion.h1>
            <motion.p variants={aparecer} className="mt-6 max-w-xl text-lg leading-relaxed text-humo">
              De la idea al producto en producción: agentes que controlan un CRM, apps SaaS con cobro
              y pipelines audiovisuales que se publican solos. Con disciplina de ingeniería y criterio
              de negocio.
            </motion.p>
            <motion.div variants={aparecer} className="mt-9 flex flex-wrap items-center gap-4">
              <BotonWA etiqueta="Hablemos de tu proyecto" grande />
              <a href="#proyectos" className="text-sm text-humo underline decoration-borde underline-offset-4 transition-colors hover:text-marfil">
                Ver proyectos
              </a>
            </motion.div>
          </motion.div>

          {/* Retrato */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-borde">
              <img src="media/paul/oficina.jpg" alt="Paul Manilla" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-tinta/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-humo/50">
        <div className="mx-auto h-9 w-5 rounded-full border border-humo/30 p-1">
          <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-humo/50" />
        </div>
      </div>
    </section>
  );
}
