import { useEffect, useRef } from 'react';
import Preloader from './sections/Preloader';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import QueHago from './sections/QueHago';
import Proyectos from './sections/Proyectos';
import Servicios from './sections/Servicios';
import Metodo from './sections/Metodo';
import Finale from './sections/Finale';
import AsistenteRobot from './sections/AsistenteRobot';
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
    <div ref={raiz} className="relative">
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <QueHago />
        <Proyectos />
        <Servicios />
        <Metodo />
        <Finale />
      </main>
      <AsistenteRobot />
      <GaleriaArchivo />
    </div>
  );
}
