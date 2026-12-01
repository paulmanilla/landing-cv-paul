import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const PILARES = [
  {
    n: '01',
    t: 'Automatización con IA',
    d: 'Flujos con n8n y LLMs (Claude, GPT, Gemini) conectados a WhatsApp y CRM: captación de leads, seguimiento y procesos que corren solos.',
  },
  {
    n: '02',
    t: 'Apps y herramientas web a medida',
    d: 'React/Next, dashboards y agentes construidos sobre tu operación real — de la idea a producción, no demos.',
  },
  {
    n: '03',
    t: 'Contenido con IA: música, voz y video',
    d: 'Cantos y música generada, voz clonada y avatares con lip-sync que hablan y cantan, de guion a video. Como Tlaltipac (música) y Chuen (voz).',
  },
  {
    n: '04',
    t: 'Ingeniería y dirección de obra + IA',
    d: 'Más de una década dirigiendo obra, hoy potenciada con IA: renders, documentación y presentación de proyecto.',
  },
] as const;

/**
 * Tres pilares revelados UNO a la vez: en desktop la sección se pinea y el
 * scroll enciende cada pilar en secuencia; en móvil o reduced-motion cae a
 * una revelación simple apilada.
 */
export default function QueHago() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop con movimiento: pin + secuencia scrubbed.
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const pilares = gsap.utils.toArray<HTMLElement>('.pilar');
        gsap.set(pilares, { opacity: 0.14, y: 44 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.6,
          },
        });
        pilares.forEach((p, i) => {
          tl.to(p, { opacity: 1, y: 0, duration: 1 }, i * 1.1);
        });
        tl.to({}, { duration: 0.5 }); // respiro al final del pin
      });

      // Móvil con movimiento: reveals apilados sin pin.
      mm.add('(max-width: 767.98px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.pilar').forEach((p) => {
          gsap.fromTo(
            p,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: p, start: 'top 85%', once: true },
            }
          );
        });
      });

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.quehago-head',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="quehago"
      className="flex min-h-[100svh] items-center py-24 md:py-0"
    >
      <div className="contenedor w-full">
        <div className="quehago-head max-w-2xl">
          <p className="kicker mb-4">Qué hago</p>
          <h2 className="titulo-seccion">
            No conecto un chatbot. Diseño el sistema que{' '}
            <span className="italic text-oro">hace el trabajo por ti</span>.
          </h2>
        </div>

        <div className="mt-14 space-y-10 md:mt-16 md:space-y-12">
          {PILARES.map((p) => (
            <article
              key={p.n}
              className="pilar grid gap-3 border-b border-borde/60 pb-10 last:border-0 md:grid-cols-[80px_1fr_1.1fr] md:gap-8 md:pb-12"
            >
              <div className="font-display text-2xl text-oro/50 md:text-3xl">{p.n}</div>
              <h3 className="font-display text-2xl leading-tight text-marfil md:text-4xl">
                {p.t}
              </h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-humo md:text-base">{p.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
