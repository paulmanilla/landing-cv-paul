import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const STACK = [
  'Claude · Anthropic SDK · MCP',
  'Next.js · React · TypeScript',
  'Python · FastAPI · Supabase',
  'Higgsfield · ElevenLabs · Kling · ffmpeg',
  'Playwright · n8n · Stripe · Notion',
  'GoHighLevel · Meta Ads · Vercel',
] as const;

/** Sobre mí: retrato con parallax interno + bio real. */
export default function SobreMi() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Parallax del retrato (la imagen viaja dentro de su marco)
        gsap.fromTo(
          '.sobremi-foto',
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sobremi-marco',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          '.sobremi-marco',
          { opacity: 0, scale: 1.04 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
          }
        );

        gsap.fromTo(
          '.sobremi-texto > *',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="sobre-mi" className="py-24 md:py-32">
      <div className="contenedor grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="sobremi-marco relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-borde">
          <img
            src="media/paul/retrato.jpg"
            alt="Paul Manilla Bello, retrato"
            className="sobremi-foto h-full w-full scale-[1.15] object-cover will-change-transform"
          />
        </div>

        <div className="sobremi-texto">
          <p className="kicker mb-4">Sobre mí</p>
          <h2 className="titulo-seccion">
            Construyo sistemas, no <span className="italic text-oro">promesas</span>.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-humo">
            <p>
              Soy Paul Manilla Bello — Ingeniero Civil por la Universidad de Guadalajara (CUCEI),
              con carrera técnica en Diseño Publicitario (UNIVA). Más de 10 años dirigiendo obra,
              incluida una torre residencial de lujo de 63 departamentos.
            </p>
            <p>
              Desde 2018 construyo soluciones digitales con IA: agentes, automatización y productos
              que operan negocios reales. Mi ventaja no es saber prompts: es cerrar la distancia
              entre lo que la IA promete y lo que un negocio necesita para funcionar.
            </p>
            <p className="text-base">Zapopan, Jalisco, MX · Inglés B2</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span
                key={s}
                className="rounded-full border border-borde bg-tinta px-3 py-1.5 text-xs text-humo"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
