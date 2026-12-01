import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const PASOS = [
  { t: 'Entender el negocio', d: 'Antes de escribir código, defino qué costo, cierre o conversión mueve la aguja. Si no lo mueve, no se construye.' },
  { t: 'De la idea al producto', d: 'Voy directo a producción: nada de demos que no se conectan. Fuentes únicas de verdad, providers mock/real y tests desde el día uno.' },
  { t: 'Aterrizar lo que la IA no puede sola', d: 'Donde el modelo aún no llega, pongo automatización de navegador, integraciones y pipelines deterministas. El sistema, no solo el prompt.' },
  { t: 'Operar y medir', d: 'El trabajo no termina en el deploy: mido gasto, ROI y resultados, y el sistema mejora con cada corrida.' },
] as const;

const ORO = '#c9a86a';

const num = (i: number) => String(i + 1).padStart(2, '0');

/**
 * Método: en desktop la sección se pinea y los pasos giran UNO a la vez en un
 * tambor 3D vertical (tipo revólver) controlado por el scroll, con rail de
 * progreso dorado. En móvil o reduced-motion cae a la lista apilada simple.
 */
export default function Metodo() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Encabezado (cualquier ancho con movimiento)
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
      });

      // Desktop: tambor revólver pineado, scrubbed.
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const pasos = gsap.utils.toArray<HTMLElement>('.metodo-rev-paso');
        const puntos = gsap.utils.toArray<HTMLElement>('.metodo-punto');

        // Eje del cilindro detrás del plano: al rotar en X se siente el tambor.
        gsap.set(pasos, { transformOrigin: '50% 50% -240px', transformStyle: 'preserve-3d' });
        gsap.set(pasos.slice(1), { rotateX: -85, opacity: 0 });
        gsap.set(puntos[0], { borderColor: ORO, color: ORO });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.6,
          },
        });

        pasos.forEach((paso, i) => {
          if (i === 0) return;
          const pos = (i - 1) * 1.4;
          tl.to(pasos[i - 1], { rotateX: 85, opacity: 0, duration: 1 }, pos);
          tl.to(paso, { rotateX: 0, opacity: 1, duration: 1 }, pos + 0.15);
          tl.to(puntos[i], { borderColor: ORO, color: ORO, duration: 0.3 }, pos + 0.5);
        });
        tl.to({}, { duration: 0.5 }); // respiro al final del pin
        tl.fromTo(
          '.metodo-rail-progreso',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', duration: tl.duration() },
          0
        );
      });

      // Móvil: lista apilada con reveals simples (sin pin).
      mm.add('(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)', () => {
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
    <section
      ref={ref}
      id="metodo"
      className="border-t border-borde/60 bg-carbon/30 py-24 md:py-32 lg:motion-safe:flex lg:motion-safe:min-h-[100svh] lg:motion-safe:items-center lg:motion-safe:py-0"
    >
      <div className="contenedor grid w-full gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="metodo-head">
          <p className="kicker mb-4">Cómo trabajo</p>
          <h2 className="titulo-seccion">
            Disciplina de ingeniería, <span className="italic text-oro">criterio de negocio</span>.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-humo">
            Trabajo principalmente sobre Claude Code + MCP. Diseño con la misma seriedad con la que
            operaría mi propio dinero — porque en varios de estos proyectos, así es.
          </p>
        </div>

        {/* Tambor revólver (desktop con movimiento) */}
        <div className="hidden items-center gap-10 lg:motion-safe:flex">
          {/* Rail de progreso */}
          <div className="relative flex h-72 shrink-0 flex-col items-center justify-between">
            <span aria-hidden className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-borde" />
            <span
              aria-hidden
              className="metodo-rail-progreso absolute inset-y-3 left-1/2 w-px -translate-x-1/2 origin-top scale-y-0 bg-oro"
            />
            {PASOS.map((_, i) => (
              <span
                key={i}
                className="metodo-punto relative z-10 grid h-8 w-8 place-items-center rounded-full border border-borde bg-tinta text-[10px] font-medium text-humo"
              >
                {num(i)}
              </span>
            ))}
          </div>

          {/* Cilindro: los pasos giran en X alrededor de un eje detrás del plano */}
          <div className="relative min-h-[380px] flex-1" style={{ perspective: '1100px' }}>
            {PASOS.map((p, i) => (
              <article key={p.t} className="metodo-rev-paso absolute inset-0 flex flex-col justify-center will-change-transform">
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-kinetic text-[11rem] leading-none text-oro/[0.07]"
                >
                  {num(i)}
                </span>
                <p className="kicker mb-4">
                  Paso {num(i)} <span className="text-humo">/ {num(PASOS.length - 1)}</span>
                </p>
                <h3 className="max-w-lg font-display text-3xl leading-tight text-marfil md:text-4xl">{p.t}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-humo">{p.d}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Lista apilada (móvil y reduced-motion) */}
        <ol className="metodo-lista relative space-y-10 pl-10 lg:motion-safe:hidden">
          {PASOS.map((p, i) => (
            <li key={p.t} className="metodo-paso relative border-b border-borde/60 pb-10 last:border-0">
              <span
                aria-hidden
                className="absolute -left-10 top-1.5 grid h-5 w-5 place-items-center rounded-full border border-oro/50 bg-tinta"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-oro" />
              </span>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl text-oro/40">{num(i)}</span>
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
