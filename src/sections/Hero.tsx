import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { abrirGaleria } from '../lib/galeria-route';
import { linkWhatsApp } from '../lib/motion';
import { BotonIconoEnergia, IconoWA } from '../lib/ui';
import HeroArco from './HeroArco';
import CampoEnergia from './CampoEnergia';
import PalabraApilada from './PalabraApilada';

/**
 * Portada v3 (2026-08-03): fondo blanco, sin video, sin pin y sin scrub.
 *
 * El hero anterior pineaba +=260% y cargaba un mp4 de 5.65 MB con preload="auto"
 * antes de la primera palabra — eso era buena parte de la sensación de "saturado".
 * Ahora el peso visual lo llevan la tipografía y el arco de la galería.
 *
 * Alto 92svh a propósito, no 100: que se asome el borde de lo siguiente es lo que
 * produce la sensación de flujo vertical.
 */
export default function Hero() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-anim', {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.15,
        });
      });
    },
    { scope: raiz }
  );

  return (
    /* Altura FIJA, no min-h: con min-h el contenido estiraba la sección a ~1050px en una
       pantalla de 888, y como el arco va anclado a `bottom-0` terminaba debajo del pliegue.
       Aquí el hero es exactamente una pantalla y el arco siempre entra. */
    <section
      ref={raiz}
      id="top"
      className="relative flex h-[94svh] min-h-[560px] flex-col justify-center overflow-hidden bg-white pt-16"
    >
      {/* La luz va DETRÁS de todo (z-0) y no recibe puntero: los botones y el arco
          siguen siendo lo clicable. */}
      <CampoEnergia />

      <div className="contenedor relative z-10 pb-[26vh]">
        <p className="hero-anim mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-azul600">
          AI &amp; Automation Engineer · Zapopan, MX
        </p>

        {/* "Construye tus ___": el sustantivo rueda en una columna donde asoman las
            palabras vecinas. `items-center` y no `items-baseline` a propósito — la
            columna recorta con overflow, y la línea base de una caja recortada es su
            borde inferior, así que alinear por base dispararía el resto del titular
            hacia arriba. */}
        <h1 className="hero-anim mx-auto flex max-w-[22ch] flex-wrap items-center justify-center gap-x-[0.26em] font-display text-[clamp(2.2rem,5.6vw,5rem)] font-normal leading-[1.02] tracking-[-0.02em] text-marfil">
          <span>Construye tus</span>
          <PalabraApilada />
        </h1>

        <p className="hero-anim mx-auto mt-1 max-w-[46ch] text-center font-display text-[clamp(1rem,2.1vw,1.7rem)] font-normal leading-[1.25] tracking-[-0.01em] text-secundario">
          Inteligencia Artificial para negocios reales.
        </p>
      </div>

      {/* Los botones van en el CENTRO del arco, no encima: el carrusel gira a su
          alrededor. Mismo lenguaje que el cierre — ícono con anillo de energía,
          sin caja. */}
      <div className="hero-anim pointer-events-none absolute inset-x-0 bottom-[22vh] z-20 flex justify-center md:bottom-[24vh]">
        <div className="pointer-events-auto flex items-start gap-7 rounded-full bg-white/70 px-7 py-3 backdrop-blur-md">
          <BotonIconoEnergia onClick={() => abrirGaleria()} etiqueta="Galería" titulo="Ver la galería de trabajo">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 5h16v14H4zM4 15l4.5-4.5 4 4L16 11l4 4M9 9h.01" />
            </svg>
          </BotonIconoEnergia>

          <BotonIconoEnergia href="/Paul_Manilla_CV.pdf" etiqueta="CV" titulo="Descargar mi CV" descarga>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" />
            </svg>
          </BotonIconoEnergia>

          <BotonIconoEnergia href={linkWhatsApp()} etiqueta="Hablemos" titulo="Escríbeme por WhatsApp" externo>
            <IconoWA clase="h-6 w-6" />
          </BotonIconoEnergia>
        </div>
      </div>

      <HeroArco />
    </section>
  );
}
