import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { BotonWAEpico } from '../lib/ui';
import { CONTACTO } from '../lib/motion';

/**
 * Finale: tipografía cinética gigante "HABLEMOS." + CTA de WhatsApp,
 * con el video de Paul en loop tenue de fondo (cierra el círculo del hero).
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
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-t border-borde/60 bg-tinta"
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

      <div className="contenedor relative z-10 py-28 text-center">
        <p className="kicker mb-6">¿Tienes un proyecto?</p>

        <h2 className="finale-titulo select-none font-kinetic uppercase leading-[0.84] text-marfil">
          <span className="sr-only">Hablemos</span>
          <span aria-hidden className="inline-flex overflow-hidden pb-[0.06em] text-[17vw] sm:text-[13vw]">
            {'HABLEMOS'.split('').map((l, i) => (
              <span key={i} className="finale-letra inline-block will-change-transform">
                {l}
              </span>
            ))}
            <span className="finale-letra inline-block text-oro">.</span>
          </span>
        </h2>

        <div className="finale-resto mt-10 flex flex-col items-center gap-9">
          <BotonWAEpico etiqueta="Hablemos por WhatsApp" />

          <div className="flex flex-col items-center gap-2 text-[15px] text-humo">
            <a
              href={`mailto:${CONTACTO.correo}`}
              className="rounded transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              {CONTACTO.correo}
            </a>
            <a
              href="tel:+523313301238"
              className="rounded transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              +52 331 330 1238
            </a>
          </div>

          <div className="flex items-center gap-7 text-sm text-humo">
            <a
              href="https://linkedin.com/in/ingpaulmanilla"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded transition-colors hover:text-oro focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              LinkedIn
            </a>
            <span aria-hidden className="h-1 w-1 rounded-full bg-oro/50" />
            <a
              href="https://paulmanilla.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded transition-colors hover:text-oro focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              paulmanilla.com
            </a>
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
