import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { BotonWACirculoEnergia } from '../lib/aura-wa';

/**
 * Finale: afirmación cinética gigante "HAGÁMOSLO REAL." (letra a letra) y un
 * único CTA — el círculo dorado de WhatsApp con su campo de energía — sobre el
 * video de Paul en loop tenue (cierra el círculo del hero). Sin más texto.
 */
export default function Finale() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        videoRef.current?.pause();
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Letras gigantes: suben desde su máscara al entrar
        gsap.fromTo(
          '.finale-letra',
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.045,
            ease: 'power4.out',
            scrollTrigger: { trigger: '.finale-titulo', start: 'top 78%', once: true },
          }
        );

        gsap.fromTo(
          '.finale-resto > *',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.finale-titulo', start: 'top 70%', once: true },
          }
        );

        // Deriva cinética sutil del título con el scroll
        gsap.fromTo(
          '.finale-titulo',
          { scale: 0.97 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'center center',
              scrub: true,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="contacto"
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-t border-borde/60 bg-tinta"
    >
      {/* Video de Paul en loop, tenue */}
      <video
        ref={videoRef}
        src="media/web/paul-scrub.mp4"
        poster="media/web/paul-scrub.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        style={{ objectPosition: '50% 28%' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-tinta via-tinta/60 to-tinta" />

      {/* my-auto centra el contenido y deja el footer pegado al fondo real */}
      <div className="contenedor relative z-10 my-auto py-28 text-center">
        {/* Solo la afirmación, gigante y cinética — nada más de texto */}
        <h2 className="finale-titulo select-none font-kinetic uppercase leading-[0.92] text-marfil">
          <span className="sr-only">Hagámoslo real.</span>
          <span aria-hidden className="block">
            <span className="inline-flex overflow-hidden pb-[0.04em] text-[12vw] sm:text-[9vw]">
              {'HAGÁMOSLO'.split('').map((l, i) => (
                <span key={i} className="finale-letra inline-block will-change-transform">
                  {l === ' ' ? ' ' : l}
                </span>
              ))}
            </span>
          </span>
          <span aria-hidden className="block">
            <span className="inline-flex overflow-hidden pb-[0.06em] text-[12vw] sm:text-[9vw]">
              {'REAL'.split('').map((l, i) => (
                <span key={i} className="finale-letra inline-block will-change-transform">
                  {l}
                </span>
              ))}
              <span className="finale-letra inline-block text-oro">.</span>
            </span>
          </span>
        </h2>

        <div className="finale-resto mt-6 flex flex-col items-center">
          {/* Wrapper plano: GSAP anima este div y el canvas/Framer viven adentro */}
          <div>
            <BotonWACirculoEnergia />
          </div>
        </div>
      </div>

      <footer className="relative z-10 border-t border-borde/60 py-7">
        <div className="contenedor flex items-center justify-between text-xs text-humo">
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-oro" />
            Paul Manilla Bello
          </span>
          <span>Zapopan, Jalisco, MX · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </section>
  );
}
