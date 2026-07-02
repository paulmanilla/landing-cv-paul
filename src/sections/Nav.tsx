import { useEffect, useState } from 'react';
import { BotonWA } from '../lib/ui';

export default function Nav() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const on = () => setVisible(window.scrollY > 120);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      className={
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ' +
        (visible ? 'border-b border-borde/70 bg-tinta/80 backdrop-blur-md' : 'border-b border-transparent')
      }
    >
      <div className="contenedor flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="media/logo/paul.png" alt="Paul Manilla" className="h-7 w-7 object-contain" />
          <span className="font-display text-[15px] text-marfil">Paul Manilla</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-humo md:flex">
          <a href="#capacidades" className="transition-colors hover:text-marfil">Qué hago</a>
          <a href="#proyectos" className="transition-colors hover:text-marfil">Proyectos</a>
          <a href="#metodo" className="transition-colors hover:text-marfil">Método</a>
          <a href="#sobre-mi" className="transition-colors hover:text-marfil">Sobre mí</a>
        </nav>
        <BotonWA etiqueta="Hablemos" />
      </div>
    </header>
  );
}
