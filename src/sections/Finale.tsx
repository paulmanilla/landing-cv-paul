import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { abrirGaleria } from "../lib/galeria-route";
import { linkWhatsApp } from "../lib/motion";
import { BotonIconoEnergia, IconoWA } from "../lib/ui";

/**
 * Cierre v3: limpio y directo. Fuera el video de fondo al 25% de opacidad
 * (5.6 MB decodificándose para algo casi invisible) y fuera el "campo de
 * energía" de partículas — chocaba con la preferencia registrada de Paul:
 * CTAs limpios, sin anillos pulsantes ni glow.
 */
export default function Finale() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".finale-anim",
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 72%",
              once: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    /* v3.2 (pedido de Paul): la foto va DE FONDO a pantalla completa, no en card.
       Es paul-sentado-pensativo (toma desde abajo, pared crema): Paul queda a la
       izquierda y el texto vive a la derecha sobre la pared lisa, con un velo
       blanco degradado para que el slate y el azul pasen contraste. */
    <section
      ref={ref}
      id="contacto"
      className="relative overflow-hidden border-t border-borde"
    >
      <img
        src="media/paul/sentado-pensativo.jpg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "32% 42%" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-l from-white/85 via-white/35 to-transparent"
      />

      <div className="contenedor relative grid items-center py-28 md:min-h-[78svh] md:grid-cols-2 md:py-36">
        <div aria-hidden className="hidden md:block" />

        <div className="text-left">
          <h2 className="finale-anim font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.02em] text-marfil">
            Hagámoslo <span className="text-azul">real</span>.
          </h2>

          {/* Botones-ícono con anillo de energía, sin caja alrededor.
              El párrafo que había aquí se quitó: el titular ya lo dice todo. */}
          <div className="finale-anim mt-8 flex flex-wrap items-start gap-7">
            <BotonIconoEnergia href="/Paul_Manilla_CV.pdf" etiqueta="CV" titulo="Descargar mi CV" descarga>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" />
              </svg>
            </BotonIconoEnergia>

            <BotonIconoEnergia href={linkWhatsApp()} etiqueta="WhatsApp" titulo="Escríbeme por WhatsApp" externo>
              <IconoWA clase="h-6 w-6" />
            </BotonIconoEnergia>

            <BotonIconoEnergia onClick={() => abrirGaleria()} etiqueta="Galería" titulo="Ver la galería de trabajo">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 5h16v14H4zM4 15l4.5-4.5 4 4L16 11l4 4M9 9h.01" />
              </svg>
            </BotonIconoEnergia>
          </div>
        </div>
      </div>

      <footer className="relative border-t border-borde bg-white py-7">
        <div className="contenedor flex items-center justify-between text-xs text-humo">
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-azul" />
            Paul Manilla Bello
          </span>
          <span>Zapopan, Jalisco, MX · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </section>
  );
}
