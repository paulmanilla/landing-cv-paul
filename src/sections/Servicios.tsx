import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { SERVICIOS } from '../data/proyectos';
import type { Servicio } from '../data/proyectos';
import { BotonWACirculo, Chip } from '../lib/ui';

/**
 * La oferta: lo que Paul construye para tu negocio. Tarjetas de servicio con
 * ícono, beneficio y "qué incluye" — sin etiquetas de propio/cliente. Cierra con
 * un CTA directo a WhatsApp. Reveal por lotes con GSAP (consistente con el sitio).
 */

/** Íconos de línea, coherentes con el estilo editorial dorado. */
function IconoServicio({ tipo }: { tipo: Servicio['icono'] }) {
  const comun = 'h-6 w-6';
  switch (tipo) {
    case 'agente':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="4" y="8" width="16" height="12" rx="2.5" />
          <path d="M12 4v4M9 14h.01M15 14h.01M8 3.5h8" />
        </svg>
      );
    case 'automatizar':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 12a8 8 0 0113.7-5.6L20 8M20 4v4h-4M20 12a8 8 0 01-13.7 5.6L4 16M4 20v-4h4" />
        </svg>
      );
    case 'app':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
    case 'captar':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
        </svg>
      );
    case 'chat':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 5h16v11H8l-4 3V5z" />
          <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" />
        </svg>
      );
    case 'datos':
      return (
        <svg viewBox="0 0 24 24" className={comun} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="6" cy="7" r="2.2" /><circle cx="18" cy="7" r="2.2" /><circle cx="12" cy="17" r="2.2" />
          <path d="M8 8.2l3.2 6.6M16 8.2l-3.2 6.6M8 7h8" />
        </svg>
      );
  }
}

function TarjetaServicio({ s }: { s: Servicio }) {
  return (
    <article className="servicio-card group relative flex flex-col overflow-hidden rounded-2xl border border-borde bg-carbon/40 p-7 transition-colors duration-300 hover:border-oro/40">
      {/* Glow dorado que aparece al hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-oro/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <span className="relative grid h-12 w-12 place-items-center rounded-xl border border-oro/30 bg-gradient-to-br from-oro/15 to-transparent text-oro transition-transform duration-300 group-hover:scale-110">
        <IconoServicio tipo={s.icono} />
      </span>

      <h3 className="relative mt-6 font-display text-2xl leading-tight text-marfil">{s.titulo}</h3>
      <p className="relative mt-1.5 font-display text-[15px] italic text-oro/90">{s.gancho}</p>
      <p className="relative mt-4 flex-1 text-[14px] leading-relaxed text-humo">{s.descripcion}</p>

      <div className="relative mt-6 flex flex-wrap gap-1.5">
        {s.incluye.map((x) => (
          <Chip key={x}>{x}</Chip>
        ))}
      </div>
    </article>
  );
}

export default function Servicios() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.serv-head',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.serv-head', start: 'top 85%', once: true },
          }
        );

        gsap.set('.servicio-card', { opacity: 0 });
        ScrollTrigger.batch('.servicio-card', {
          start: 'top 88%',
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 32 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
            ),
        });

        gsap.fromTo(
          '.serv-cta',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.serv-cta', start: 'top 90%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="servicios" className="border-t border-borde/60 bg-carbon/20 py-24 md:py-32">
      <div className="contenedor">
        <div className="serv-head max-w-2xl">
          <p className="kicker mb-4">Lo que construyo para ti</p>
          <h2 className="titulo-seccion">
            Instalo IA que <span className="italic text-oro">trabaja para tu negocio</span>.
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-humo">
            No vendo horas ni promesas: monto sistemas que operan solos. Esto es lo que puedo
            construir para el tuyo — cada uno respaldado por proyectos que ya están corriendo.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((s) => (
            <TarjetaServicio key={s.titulo} s={s} />
          ))}
        </div>

        {/* CTA */}
        <div className="serv-cta mt-16 flex flex-col items-center gap-6 text-center md:mt-20">
          <h3 className="max-w-2xl font-display text-2xl leading-snug text-marfil md:text-3xl">
            ¿Cuál mueve tu negocio? Lo aterrizamos en una llamada.
          </h3>
          <BotonWACirculo />
        </div>
      </div>
    </section>
  );
}
