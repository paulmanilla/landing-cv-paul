import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { abrirGaleria } from '../lib/galeria-route';
import { linkWhatsApp } from '../lib/motion';
import HeroArco from './HeroArco';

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
        <p className="hero-anim mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-azul600">
          AI &amp; Automation Engineer · Zapopan, MX
        </p>

        <h1 className="hero-anim max-w-[17ch] font-display text-[clamp(2.4rem,5.4vw,4.9rem)] font-normal leading-[1.02] tracking-[-0.02em] text-marfil">
          Construyo sistemas de IA que <span className="text-azul">operan negocios reales</span>.
        </h1>

        <p className="hero-anim mt-5 max-w-[56ch] text-[16px] leading-relaxed text-secundario">
          Agentes con LLM, automatización de procesos y producto full-stack — de la idea al
          despliegue. Doce productos en vivo, con clientes reales, pagos y datos regulados de por
          medio.
        </p>

        <div className="hero-anim mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => abrirGaleria()}
            className="rounded-full bg-azul px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-azul600 hover:shadow-[0_8px_24px_-8px_rgba(0,87,255,.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40 focus-visible:ring-offset-2"
          >
            Ver la galería
          </button>
          <a
            href="/Paul_Manilla_CV.pdf"
            className="rounded-full border border-borde px-7 py-3.5 text-sm font-semibold text-marfil transition-colors duration-300 hover:border-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40 focus-visible:ring-offset-2"
          >
            Descargar CV
          </a>
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-5 py-3.5 text-sm font-semibold text-secundario transition-colors duration-300 hover:text-azul focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40"
          >
            Hablemos
          </a>
        </div>
      </div>

      <HeroArco />
    </section>
  );
}
