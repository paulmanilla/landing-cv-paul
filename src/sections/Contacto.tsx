import { CTAincreible } from '../lib/ui';

/**
 * Cierre minimalista: el video de Paul en loop (sin scroll-scrub → sin parpadeo),
 * sin ningún texto, solo el CTA increíble (sin contornos ni rellenos) al centro.
 */
export default function Contacto() {
  return (
    <section id="contacto" className="relative h-screen w-full overflow-hidden bg-tinta">
      {/* Video de Paul — loop suave */}
      <video
        src="media/web/paul-scrub.mp4"
        poster="media/web/paul-scrub.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Vignette suave SOLO para legibilidad del botón (no oscurece todo) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_52%,rgba(6,7,11,0.7),transparent_75%)]" />

      {/* Solo el botón */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <CTAincreible />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-borde/60 bg-tinta py-8">
      <div className="contenedor flex items-center justify-center">
        <img src="media/logo/paul.png" alt="Paul Manilla" className="h-7 w-7 object-contain opacity-70" />
      </div>
    </footer>
  );
}
