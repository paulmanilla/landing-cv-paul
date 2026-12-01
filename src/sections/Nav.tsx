import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { scrollToId } from '../lib/smooth';
import { abrirGaleria } from '../lib/galeria-route';
import { BotonWAIcono } from '../lib/ui';

const ITEMS = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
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
        // Barra SÓLIDA al scrollear, sin translucidez: con `bg-white/85 + blur` el titular
        // gigante del hero se transparentaba por detrás y la barra se veía sucia.
        solida
          ? 'border-b border-borde bg-white shadow-[0_1px_3px_rgba(26,31,46,.05)]'
          : 'border-b border-transparent bg-white'
      }`}
    >
      <div className="contenedor flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={(e) => irA(e, 'top')}
          className="flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40"
          aria-label="Ir al inicio"
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-azul" />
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
              className="rounded text-[13px] text-secundario transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40"
            >
              {it.label}
            </a>
          ))}
        </nav>

        {/* La galería es la pieza más fuerte del sitio y hasta ahora solo se podía abrir desde
            un enlace dentro del nav `hidden md:flex` — en móvil era inalcanzable. Va fuera del
            nav, como píldora visible en TODOS los anchos. */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => abrirGaleria()}
            className="rounded-full bg-azul px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-azul600 focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40 focus-visible:ring-offset-2"
          >
            Galería
          </button>
          <div className="md:hidden">
            <BotonWAIcono />
          </div>
        </div>
      </div>
    </header>
  );
}
