import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { DESTACADOS, GRID } from '../data/proyectos';

/** Número de proyectos digitales — derivado de los datos reales, no inventado. */
const PROYECTOS_DIGITALES = DESTACADOS.length + GRID.length;

const DATOS = [
  { valor: 10, sufijo: '+', label: 'años en gestión y dirección de proyectos' },
  { valor: 6, sufijo: '+', label: 'años aplicando IA y automatización' },
  { valor: 63, sufijo: '', label: 'departamentos entregados (torre residencial de lujo)' },
  { valor: PROYECTOS_DIGITALES, sufijo: '', label: 'proyectos digitales, de la idea al deploy' },
] as const;

/** Franja de cifras honestas con count-up al entrar en vista. */
export default function Stats() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
          const meta = Number(el.dataset.valor ?? '0');
          const sufijo = el.dataset.sufijo ?? '';
          const contador = { v: 0 };
          gsap.to(contador, {
            v: meta,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(contador.v)}${sufijo}`;
            },
          });
        });

        gsap.fromTo(
          '.stat-item',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-label="Cifras" className="border-y border-borde/60 bg-carbon/40">
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-4">
        {DATOS.map((d) => (
          <div key={d.label} className="stat-item text-center md:text-left">
            <div className="font-display text-5xl text-marfil md:text-6xl">
              <span className="stat-num" data-valor={d.valor} data-sufijo={d.sufijo}>
                {d.valor}
                {d.sufijo}
              </span>
            </div>
            <div className="mt-2.5 text-sm leading-snug text-humo">{d.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
