/**
 * Scroll suave con Lenis, cableado a ScrollTrigger (patrón oficial):
 * lenis.on('scroll', ScrollTrigger.update) + gsap.ticker maneja el raf.
 * Se inicializa UNA vez en la raíz de la app. Respeta prefers-reduced-motion.
 */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

export function initSmoothScroll(): void {
  if (lenis) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

/**
 * Pausa/reanuda el scroll suave. Necesario con overlays a pantalla completa
 * (la galería): si Lenis sigue vivo, en iPad el arrastre se filtra a la página
 * de atrás y la pantalla "brinca" y colapsa la barra de Safari.
 */
export function pausarScroll(pausar: boolean): void {
  if (!lenis) return;
  if (pausar) lenis.stop();
  else lenis.start();
}

/** Navegación por anclas que respeta el scroll suave (y los pines de ScrollTrigger). */
export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
