import { motion } from 'framer-motion';
import { BotonWA } from '../lib/ui';
import { CONTACTO } from '../lib/motion';
import { aparecer, enVista } from '../lib/motion';

export default function Contacto() {
  return (
    <section id="contacto" className="relative overflow-hidden py-28 md:py-36">
      {/* Textura de fondo */}
      <div className="absolute inset-0 z-0">
        <img src="media/tlaltipac/arte-mictlantecuhtli.jpg" alt="" aria-hidden className="h-full w-full object-cover opacity-[0.12]" />
        <div className="absolute inset-0 bg-gradient-to-b from-tinta via-tinta/90 to-tinta" />
      </div>

      <motion.div variants={aparecer} {...enVista} className="contenedor relative z-10 text-center">
        <p className="kicker mb-5">¿Tienes algo que construir?</p>
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-marfil sm:text-5xl md:text-6xl">
          Cuéntame el problema. Te digo si la IA lo{' '}
          <span className="italic text-oro">resuelve de verdad</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-humo">
          Sin humo ni demos que no se conectan: un sistema que resuelve un costo, un cierre o una
          conversión concreta.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BotonWA etiqueta="Hablemos por WhatsApp" grande />
          <a
            href={`mailto:${CONTACTO.correo}`}
            className="text-sm text-humo underline decoration-borde underline-offset-4 transition-colors hover:text-marfil"
          >
            o escríbeme por correo
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-borde/60 py-10">
      <div className="contenedor flex flex-col items-center justify-between gap-4 text-sm text-humo sm:flex-row">
        <div className="flex items-center gap-2.5">
          <img src="media/logo/paul.png" alt="" className="h-6 w-6 object-contain opacity-80" />
          <span className="font-display text-marfil">Paul Manilla</span>
        </div>
        <p className="text-xs text-humo/70">Constructor de IA · México · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
