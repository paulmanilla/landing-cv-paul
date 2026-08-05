import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { abrirGaleria } from '../lib/galeria-route';
import { linkWhatsApp } from '../lib/motion';
import { BotonIconoEnergia, IconoWA } from '../lib/ui';
import HeroArco from './HeroArco';
import PalabraMercurio from './PalabraMercurio';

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
      <div className="contenedor relative z-10 pb-[30vh]">
        <p className="hero-anim mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-azul600">
          AI &amp; Automation Engineer · Zapopan, MX
        </p>

        {/* El titular es la palabra que cambia: "Construye ___" con el término dibujado
            en mercurio, y debajo la promesa fija. Centrado, porque la palabra se
            recompone desde el centro y descentrarla rompe el gesto. */}
        <h1 className="hero-anim mx-auto max-w-[20ch] text-center font-display text-[clamp(2.4rem,5.4vw,4.9rem)] font-normal leading-[1.02] tracking-[-0.02em] text-marfil">
          Construye
        </h1>

        <div className="hero-anim mx-auto w-full max-w-[22ch]">
          <PalabraMercurio />
        </div>

        <p className="hero-anim mx-auto mt-2 max-w-[24ch] text-center font-display text-[clamp(1.5rem,3vw,2.6rem)] font-normal leading-[1.1] tracking-[-0.015em] text-marfil">
          IA que <span className="text-azul">opera negocios reales</span>.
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
