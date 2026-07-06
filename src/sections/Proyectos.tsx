import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { DESTACADOS } from '../data/proyectos';
import type { ProyectoDestacado } from '../data/proyectos';
import { Chip, Etiqueta, PantallaInstagramFeed } from '../lib/ui';

/**
 * Trabajo seleccionado: tarjetas cinematográficas de los proyectos reales
 * (datos de proyectos.ts). El video de cada proyecto se reproduce SOLO cuando
 * entra en el viewport (autoplay muted loop) y se pausa al salir — así nunca se
 * ve congelado y funciona igual en móvil (donde no hay hover). Cada tarjeta se
 * revela al entrar y su media tiene un parallax interno sutil.
 */

/** Video que arranca al entrar en vista y se pausa al salir (ahorra CPU/batería). */
function VideoEnVista({ src, poster, objPos }: { src: string; poster?: string; objPos?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      style={{ objectPosition: objPos ?? '50% 50%' }}
      className="h-full w-full scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.16]"
    />
  );
}

function Tarjeta({ p, i }: { p: ProyectoDestacado; i: number }) {
  const invertida = i % 2 === 1;

  return (
    <article className="proy-card group grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
      {/* Media (+ mockup del producto si el proyecto tiene) */}
      <div className={`relative lg:col-span-7 ${invertida ? 'lg:order-2' : ''}`}>
        <div className="proy-marco relative overflow-hidden rounded-2xl border border-borde bg-carbon">
          <div className="proy-media aspect-video will-change-transform">
            {p.mockup?.tipo === 'instagram-feed' ? (
              /* El producto ES el feed: teléfono con el Instagram publicándose en automático */
              <div className="relative h-full w-full">
                {/* Fondo sobredimensionado: cubre el ±5% del parallax sin exponer costura */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 -inset-y-[7%] bg-[radial-gradient(130%_120%_at_75%_0%,#171a22_0%,#0b0c10_65%)]"
                />
                <div
                  aria-hidden
                  className="absolute left-[10%] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-oro/10 blur-3xl"
                />
                <div className="absolute left-1/2 top-[7%] h-[165%] -translate-x-1/2">
                  <div className="relative aspect-[9/19] h-full overflow-hidden rounded-[2rem] border-[6px] border-[#0f1118] bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]">
                    <PantallaInstagramFeed usuario={p.mockup.usuario} imagenes={p.mockup.imagenes} />
                    <div className="pointer-events-none absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
                  </div>
                </div>
                {/* En <md la píldora se enciman al teléfono: solo md+ */}
                <div className="absolute left-4 top-4 hidden items-center gap-1.5 rounded-full bg-tinta/90 px-3 py-1.5 text-[11px] font-medium text-oro ring-1 ring-oro/30 backdrop-blur md:flex">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-oro motion-reduce:animate-none" />
                  Publicando en automático
                </div>
              </div>
            ) : p.media.tipo === 'video' ? (
              <VideoEnVista src={p.media.src} poster={p.media.poster} objPos={p.media.objPos} />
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

        {/* Teléfono flotando al lado de la card (p. ej. Tlaltipac cambiando de deidad) */}
        {p.mockup?.tipo === 'telefono' && (
          <div className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden h-[110%] -translate-y-1/2 lg:block xl:-right-6">
            <div className="relative aspect-[9/19] h-full overflow-hidden rounded-[2rem] border-[6px] border-[#0f1118] bg-black shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]">
              <video
                src={p.mockup.src}
                poster={p.mockup.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
            </div>
          </div>
        )}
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

        {p.enlace && (
          <a
            href={p.enlace}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-oro/40 px-5 py-2.5 text-sm font-medium text-oro transition-colors hover:border-oro hover:bg-oro/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
          >
            Ver el proyecto en vivo
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        )}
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

        // Revelado cinematográfico: fade/slide en el article, pero el clip-path
        // solo en el marco de la media — así nunca recorta al mockup flotante
        // (que sobresale del article) ni hace "pop" al liberarse.
        gsap.utils.toArray<HTMLElement>('.proy-card').forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 64 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 82%', once: true },
            }
          );

          const marco = card.querySelector('.proy-marco');
          if (marco) {
            gsap.fromTo(
              marco,
              { clipPath: 'inset(8% 4% 8% 4% round 16px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
                duration: 1.1,
                ease: 'power3.out',
                clearProps: 'clipPath',
                scrollTrigger: { trigger: card, start: 'top 82%', once: true },
              }
            );
          }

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

      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="proyectos" className="py-24 md:py-32">
      <div className="contenedor">
        <div className="proy-head max-w-2xl">
          <p className="kicker mb-4">Proyectos</p>
          <h2 className="titulo-seccion">Trabajo que ya está funcionando.</h2>
        </div>

        <div className="mt-16 space-y-20 md:space-y-28">
          {DESTACADOS.map((p, i) => (
            <Tarjeta key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
