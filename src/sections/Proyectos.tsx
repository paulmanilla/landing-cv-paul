import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { DESTACADOS, GRID } from '../data/proyectos';
import type { ProyectoDestacado } from '../data/proyectos';
import { Chip, Etiqueta } from '../lib/ui';

/**
 * Trabajo seleccionado: tarjetas cinematográficas de los proyectos reales
 * (datos de proyectos.ts). El video de cada proyecto se reproduce al hover;
 * cada tarjeta se revela al entrar y su media tiene un parallax interno sutil.
 */

function Tarjeta({ p, i }: { p: ProyectoDestacado; i: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const invertida = i % 2 === 1;

  const reproducir = () => videoRef.current?.play().catch(() => {});
  const pausar = () => videoRef.current?.pause();

  return (
    <article
      className="proy-card group grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
      onMouseEnter={reproducir}
      onMouseLeave={pausar}
      onFocus={reproducir}
      onBlur={pausar}
    >
      {/* Media */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-borde bg-carbon lg:col-span-7 ${
          invertida ? 'lg:order-2' : ''
        }`}
      >
        <div className="proy-media aspect-video will-change-transform">
          {p.media.tipo === 'video' ? (
            <video
              ref={videoRef}
              src={p.media.src}
              poster={p.media.poster}
              muted
              loop
              playsInline
              preload="metadata"
              style={{ objectPosition: p.media.objPos ?? '50% 50%' }}
              className="h-full w-full scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.16]"
            />
          ) : (
            <img
              src={p.media.src}
              alt={p.nombre}
              loading="lazy"
              style={{ objectPosition: p.media.objPos ?? '50% 50%' }}
              className="h-full w-full scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.16]"
            />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>

      {/* Texto */}
      <div className={`lg:col-span-5 ${invertida ? 'lg:order-1' : ''}`}>
        <Etiqueta>{p.etiqueta}</Etiqueta>
        <h3 className="mt-3 font-display text-3xl leading-[1.05] text-marfil md:text-4xl">
          {p.nombre}
        </h3>
        <p className="mt-3 font-display text-lg italic text-oro/90 md:text-xl">{p.tagline}</p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-humo">{p.descripcion}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Proyectos() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Encabezado
        gsap.fromTo(
          '.proy-head',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.proy-head', start: 'top 85%', once: true },
          }
        );

        // Revelado cinematográfico de cada tarjeta
        gsap.utils.toArray<HTMLElement>('.proy-card').forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 64, clipPath: 'inset(8% 4% 8% 4% round 16px)' },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 82%', once: true },
            }
          );

          // Parallax interno de la media mientras la tarjeta cruza el viewport
          const media = card.querySelector('.proy-media');
          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
              }
            );
          }
        });

        // Grid compacto: reveals por lotes
        gsap.set('.proy-mini', { opacity: 0 });
        ScrollTrigger.batch('.proy-mini', {
          start: 'top 88%',
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out' }
            ),
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="proyectos" className="py-24 md:py-32">
      <div className="contenedor">
        <div className="proy-head flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="kicker mb-4">Proyectos</p>
            <h2 className="titulo-seccion">Trabajo seleccionado.</h2>
          </div>
          <p className="text-sm text-humo">
            {DESTACADOS.length + GRID.length} proyectos · {DESTACADOS.length} destacados
          </p>
        </div>

        <div className="mt-16 space-y-20 md:space-y-28">
          {DESTACADOS.map((p, i) => (
            <Tarjeta key={p.id} p={p} i={i} />
          ))}
        </div>

        {/* Más trabajo (grid compacto) */}
        <div className="mt-24 md:mt-32">
          <p className="kicker mb-8">Más trabajo</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GRID.map((p) => (
              <article
                key={p.nombre}
                className="proy-mini flex flex-col rounded-xl border border-borde bg-tinta p-6 transition-colors duration-300 hover:border-oro/30 hover:bg-carbon"
              >
                <Etiqueta>{p.etiqueta}</Etiqueta>
                <h3 className="mt-2.5 font-display text-xl text-marfil">{p.nombre}</h3>
                <p className="mt-1.5 text-sm italic text-oro/80">{p.tagline}</p>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-humo">{p.descripcion}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
