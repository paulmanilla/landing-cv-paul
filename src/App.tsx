import { useEffect } from 'react';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import QueHago from './sections/QueHago';
import Proyectos from './sections/Proyectos';
import Metodo from './sections/Metodo';
import SobreMi from './sections/SobreMi';
import Finale from './sections/Finale';
import { initSmoothScroll } from './lib/smooth';

export default function App() {
  // Lenis + ScrollTrigger: una sola inicialización en la raíz.
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <div className="relative">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <QueHago />
        <Proyectos />
        <Metodo />
        <SobreMi />
        <Finale />
      </main>
    </div>
  );
}
