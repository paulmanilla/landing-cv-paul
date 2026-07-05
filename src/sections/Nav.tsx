import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { scrollToId } from '../lib/smooth';
import { abrirGaleria } from '../lib/galeria-route';
import { BotonWAIcono } from '../lib/ui';

const ITEMS = [
  { id: 'quehago', label: 'Qué hago' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'metodo', label: 'Método' },
] as const;

/**
 * Nav mínima y fija: transparente sobre el hero, sólida al hacer scroll.
 * Las anclas navegan con Lenis (scroll suave) respetando los pines.
 */
export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [solida, setSolida] = useState(false);

  useEffect(() => {
    const on = () => setSolida(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current,
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 1.1, ease: 'power3.out' }
        );
      });
    },
    { scope: ref }
  );

  function irA(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    scrollToId(id);
  }

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solida ? 'border-b border-borde/60 bg-tinta/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="contenedor flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={(e) => irA(e, 'top')}
          className="flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
          aria-label="Ir al inicio"
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-oro" />
          <span className="font-marca text-sm font-semibold tracking-wide text-marfil">
            Paul Manilla
          </span>
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-7 md:flex">
          {ITEMS.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              onClick={(e) => irA(e, it.id)}
              className="rounded text-[13px] text-marfil/75 transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
            >
              {it.label}
            </a>
          ))}
          <a
            href="#galeria"
            onClick={(e) => {
              e.preventDefault();
              abrirGaleria();
            }}
            className="rounded text-[13px] text-marfil/75 transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
          >
            Galería
          </a>
          <a
            href="#contacto"
            onClick={(e) => irA(e, 'contacto')}
            className="rounded text-[13px] font-medium text-oro transition-colors hover:text-oro2 focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
          >
            Contacto
          </a>
        </nav>

        <div className="md:hidden">
          <BotonWAIcono />
        </div>
      </div>
    </header>
  );
}
