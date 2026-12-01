import { useEffect, useRef } from 'react';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Proyectos from './sections/Proyectos';
import Finale from './sections/Finale';
import GaleriaArchivo from './sections/GaleriaArchivo';
import { gsap, useGSAP } from './lib/gsap';
import { initSmoothScroll } from './lib/smooth';

export default function App() {
  const raiz = useRef<HTMLDivElement>(null);

  // Lenis + ScrollTrigger: una sola inicialización en la raíz.
  useEffect(() => {
    initSmoothScroll();
  }, []);

  // Kickers con scramble ("se van escribiendo") al entrar en vista.
  // Corre después de que las secciones montan sus pines (efectos hijo → padre).
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.kicker').forEach((el) => {
          if (el.children.length > 0) return; // no pisar kickers con spans anidados
          const texto = el.textContent ?? '';
          if (!texto.trim()) return;
          // Los kickers dentro de un head con fade propio deben scramblear DESPUÉS
          // de que el head sea visible, o el efecto ocurre en opacity 0.
          const head = el.closest<HTMLElement>('.quehago-head, .metodo-head, .proy-head');
          gsap.to(el, {
            duration: 1.1,
            ease: 'none',
            delay: head ? 0.15 : 0,
            scrambleText: { text: texto, chars: 'upperCase', speed: 0.4 },
            scrollTrigger: head
              ? { trigger: head.closest('section') ?? head, start: 'clamp(top 65%)', once: true }
              : { trigger: el, start: 'clamp(top 92%)', once: true },
          });
        });
      });
    },
    { scope: raiz }
  );

  return (
    /* v3 (2026-08-03): fuera el Preloader (existía solo para tapar la carga del video
       del hero, que ya no está: sin él eran 3.7 s de pantalla negra), fuera QueHago
       (decía lo mismo que Servicios, gastando 2 pantallas de scroll congelado) y fuera
       el AsistenteRobot (decía "en línea" pero eran respuestas enlatadas — en el sitio
       de alguien que vende sistemas de IA, un asistente falso resta credibilidad). */
    <div ref={raiz} className="relative">
      <Nav />
      {/* v3.1: solo lo necesario — hero, cifras, proyectos, cierre. Servicios (6 tarjetas
          de venta que repetían el pitch) y Método (pin de 3 pantallas) fuera: este sitio
          es un portafolio para reclutadores, la venta de servicios vive en el cierre. */}
      <main>
        <Hero />
        <Stats />
        <Proyectos />
        <Finale />
      </main>
      <GaleriaArchivo />
    </div>
  );
}
