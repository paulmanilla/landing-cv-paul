import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { DESTACADOS } from '../data/proyectos';
import type { IconoCap, ProyectoDestacado } from '../data/proyectos';
import { Chip, Etiqueta, PantallaInstagramFeed } from '../lib/ui';

/** Trazos de cada ícono de capacidad (24×24, stroke 1.5 — mismo lenguaje que Servicios). */
const TRAZOS_CAP: Record<IconoCap, JSX.Element> = {
  voz: <path d="M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4" />,
  telefono: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  ),
  correo: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  agenda: <path d="M5 5h14v15H5zM5 9h14M9 3v4M15 3v4M9 13h.01M12 13h.01M15 13h.01" />,
  archivo: <path d="M13 3H7v18h10V7l-4-4zM13 3v4h4M9 12h6M9 16h6" />,
  grafo: (
    <path d="M6 7a2 2 0 100-4 2 2 0 000 4zM18 9a2 2 0 100-4 2 2 0 000 4zM12 21a2 2 0 100-4 2 2 0 000 4zM7.5 8.5l3.5 8M16.5 10.5l-3.5 6.5M7.9 6.4l8.2 1.2" />
  ),
  ia: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z" />,
  dinero: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM15 9.5A2.5 2.5 0 0012.5 7h-1a2.5 2.5 0 000 5h1a2.5 2.5 0 010 5h-1A2.5 2.5 0 019 14.5M12 5.5V7M12 17v1.5" />,
  documento: <path d="M13 3H7v18h10V7l-4-4zM13 3v4h4M9.5 14.5l2 2 3.5-4" />,
  escudo: <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9.5 12l2 2 3.5-4" />,
  chat: <path d="M4 5h16v11H9l-5 4V5zM8 9h8M8 12h5" />,
  publicar: <path d="M21 3L10 14M21 3l-7 18-3-7-7-3 17-8z" />,
  musica: <path d="M9 18V6l10-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM19 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />,
  check: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 12.5l2.5 2.5 4.5-5.5" />,
  local: <path d="M6 11h12v9H6zM8 11V8a4 4 0 018 0v3M12 15v2" />,
  medidor: <path d="M4 19a8 8 0 1116 0M12 19l3.5-5.5M12 19h.01" />,
};

function IconoDeCap({ tipo }: { tipo: IconoCap }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-[15px] w-[15px] shrink-0 text-azul"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {TRAZOS_CAP[tipo]}
    </svg>
  );
}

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
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
  );
}

function Tarjeta({ p, i }: { p: ProyectoDestacado; i: number }) {
  const invertida = i % 2 === 1;

  return (
    <article className="proy-card group grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
      {/* Media (+ mockup del producto si el proyecto tiene).
          Si el proyecto está publicado, TODA la media es un enlace: la gente hace clic
          en la imagen antes que en un link de texto debajo. */}
      <div className={`relative lg:col-span-7 ${invertida ? 'lg:order-2' : ''}`}>
        {p.enlace && (
          <a
            href={p.enlace}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${p.nombre} en una pestaña nueva`}
            className="absolute inset-0 z-20 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/50 focus-visible:ring-offset-2"
          />
        )}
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
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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

        {p.capacidades && (
          <ul className="mt-5 grid max-w-md grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {p.capacidades.map((c) => (
              <li key={c.texto} className="flex items-start gap-2 text-[13.5px] leading-snug text-secundario">
                <IconoDeCap tipo={c.icono} />
                <span>{c.texto}</span>
              </li>
            ))}
          </ul>
        )}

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
