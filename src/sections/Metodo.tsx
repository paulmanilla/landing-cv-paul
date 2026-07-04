import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const PASOS = [
  { t: 'Entender el negocio', d: 'Antes de escribir código, defino qué costo, cierre o conversión mueve la aguja. Si no lo mueve, no se construye.' },
  { t: 'De la idea al producto', d: 'Voy directo a producción: nada de demos que no se conectan. Fuentes únicas de verdad, providers mock/real y tests desde el día uno.' },
  { t: 'Aterrizar lo que la IA no puede sola', d: 'Donde el modelo aún no llega, pongo automatización de navegador, integraciones y pipelines deterministas. El sistema, no solo el prompt.' },
  { t: 'Operar y medir', d: 'El trabajo no termina en el deploy: mido gasto, ROI y resultados, y el sistema mejora con cada corrida.' },
] as const;

/**
 * Método: título sticky a la izquierda; a la derecha los pasos se revelan
 * mientras una línea dorada se dibuja con el scroll (scrub).
 */
export default function Metodo() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.metodo-head',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
          }
        );

        // Línea dorada que se dibuja con el scroll
        gsap.fromTo(
          '.metodo-linea',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.metodo-lista',
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>('.metodo-paso').forEach((paso) => {
          gsap.fromTo(
            paso,
            { opacity: 0, x: 36 },
            {
              opacity: 1,
              x: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: paso, start: 'top 80%', once: true },
            }
          );
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="metodo" className="border-t border-borde/60 bg-carbon/30 py-24 md:py-32">
      <div className="contenedor grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="metodo-head lg:sticky lg:top-28 lg:self-start">
          <p className="kicker mb-4">Cómo trabajo</p>
          <h2 className="titulo-seccion">
            Disciplina de ingeniería, <span className="italic text-oro">criterio de negocio</span>.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-humo">
            Trabajo principalmente sobre Claude Code + MCP. Diseño con la misma seriedad con la que
            operaría mi propio dinero — porque en varios de estos proyectos, así es.
          </p>
        </div>

        <ol className="metodo-lista relative space-y-10 pl-10">
          {/* Línea dorada dibujada con el scroll */}
          <span
            aria-hidden
            className="metodo-linea absolute left-[9px] top-1 h-full w-px origin-top bg-gradient-to-b from-oro/70 via-oro/40 to-oro/10"
          />
          {PASOS.map((p, i) => (
            <li key={p.t} className="metodo-paso relative border-b border-borde/60 pb-10 last:border-0">
              <span
                aria-hidden
                className="absolute -left-10 top-1.5 grid h-5 w-5 place-items-center rounded-full border border-oro/50 bg-tinta"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-oro" />
              </span>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl text-oro/40">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl text-marfil md:text-2xl">{p.t}</h3>
              </div>
              <p className="mt-2.5 leading-relaxed text-humo">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
