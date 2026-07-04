import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/**
 * HERO cinematográfico. Paul es el protagonista: su video (all-intra) está
 * PAUSADO y el scroll controla video.currentTime con un lerp en gsap.ticker
 * (mantequilla, sin parpadeo). La sección se PINEA con ScrollTrigger mientras
 * el nombre gigante (Anton) se revela letra por letra y deriva cinéticamente.
 * Respeta prefers-reduced-motion vía gsap.matchMedia().
 */

function Palabra({ texto, clase }: { texto: string; clase: string }) {
  return (
    <span aria-hidden className={`inline-flex overflow-hidden pb-[0.06em] ${clase}`}>
      {texto.split('').map((letra, i) => (
        <span key={i} className="hero-letra inline-block will-change-transform">
          {letra}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const seccionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          ok: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (ctx) => {
          const { ok } = ctx.conditions as { ok: boolean };

          if (!ok) {
            // Sin movimiento: todo visible y estático, sin pin ni scrub.
            gsap.set('.hero-letra, .hero-sub, .hero-hint, .hero-nombre', {
              clearProps: 'all',
              opacity: 1,
              yPercent: 0,
            });
            return;
          }

          // ——— Entrada (una vez, al cargar) ———
          gsap
            .timeline({ defaults: { ease: 'power4.out' } })
            .fromTo(
              '.hero-letra',
              { yPercent: 118 },
              { yPercent: 0, duration: 1.25, stagger: 0.05, delay: 0.3 }
            )
            .fromTo('.hero-sub', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.65')
            .fromTo('.hero-hint', { opacity: 0 }, { opacity: 1, duration: 0.7 }, '-=0.4');

          // ——— Scrub del video: el scroll manda, un lerp lo suaviza ———
          video.pause();
          video.play().then(() => video.pause()).catch(() => {});
          const duracion = () =>
            Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 8;

          let objetivo = 0;
          const tick = () => {
            const delta = objetivo - video.currentTime;
            if (Math.abs(delta) > 0.002) video.currentTime = video.currentTime + delta * 0.16;
          };
          gsap.ticker.add(tick);

          // ——— Pin + timeline cinética atada al scroll ———
          gsap
            .timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: seccionRef.current,
                start: 'top top',
                end: '+=260%',
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                  objetivo = self.progress * duracion();
                },
              },
            })
            .fromTo('.hero-video', { scale: 1.05 }, { scale: 1.14 }, 0)
            .to('.hero-palabra-a', { xPercent: -7 }, 0)
            .to('.hero-palabra-b', { xPercent: 7 }, 0)
            .to('.hero-sub, .hero-hint', { opacity: 0, y: -16, duration: 0.16 }, 0.02)
            .fromTo(
              '.hero-titulos',
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' },
              0.4
            )
            .to('.hero-titulos', { opacity: 0, y: -28, duration: 0.14 }, 0.74)
            .to('.hero-nombre', { opacity: 0, duration: 0.12 }, 0.86);

          return () => {
            gsap.ticker.remove(tick);
          };
        }
      );
    },
    { scope: seccionRef }
  );

  return (
    <section
      ref={seccionRef}
      id="top"
      aria-label="Portada"
      className="relative h-[100svh] overflow-hidden bg-tinta"
    >
      {/* Video de Paul — pausado, el scroll lo reproduce (scrub) */}
      <video
        ref={videoRef}
        src="media/web/paul-scrub.mp4"
        poster="media/web/paul-scrub.jpg"
        muted
        playsInline
        preload="auto"
        className="hero-video absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ objectPosition: '50% 28%' }}
      />

      {/* Legibilidad: viñeta baja, sin ensuciar el rostro */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tinta/90 via-tinta/10 to-tinta/40" />

      {/* Títulos que aparecen a mitad del scrub */}
      <div className="hero-titulos pointer-events-none absolute inset-x-0 top-[30%] z-10 px-6 text-center opacity-0">
        <p className="text-[11px] font-medium uppercase tracking-widest2 text-oro sm:text-xs">
          Ingeniero Civil · IA &amp; Automatización · Consultor de Soluciones Digitales
        </p>
      </div>

      {/* NOMBRE gigante — protagonista junto a Paul */}
      <div className="hero-nombre absolute inset-x-0 bottom-[9vh] z-10 select-none px-3 text-center">
        <h1 className="font-kinetic uppercase leading-[0.84] text-marfil">
          <span className="sr-only">Paul Manilla</span>
          <span aria-hidden className="block text-[19vw] sm:text-[16vw]">
            <Palabra texto="PAUL" clase="hero-palabra-a" />
          </span>
          <span aria-hidden className="texto-contorno block text-[19vw] sm:text-[16vw]">
            <Palabra texto="MANILLA" clase="hero-palabra-b" />
            <span className="hero-palabra-b inline-flex overflow-hidden pb-[0.06em]">
              <span className="hero-letra inline-block text-oro [-webkit-text-stroke:0]">.</span>
            </span>
          </span>
        </h1>
        <p className="hero-sub mx-auto mt-5 max-w-xl text-sm leading-snug text-marfil/85 sm:text-base">
          Construyo herramientas de IA y automatización que resuelven problemas reales de negocio.
        </p>
      </div>

      {/* Indicador de scroll */}
      <div className="hero-hint absolute bottom-5 left-1/2 z-10 -translate-x-1/2">
        <div className="h-9 w-5 rounded-full border border-white/40 p-1">
          <div className="mx-auto h-2 w-0.5 animate-bounce rounded-full bg-white/70" />
        </div>
      </div>
    </section>
  );
}
