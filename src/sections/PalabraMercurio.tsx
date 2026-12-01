import { useEffect, useRef } from 'react';

/**
 * La palabra grande del titular, dibujada con partículas que fluyen como metal
 * líquido: al cambiar no hay corte, el mercurio se desarma y vuelve a cuajar.
 *
 * Cómo funciona: la palabra se rasteriza en un canvas fuera de pantalla con la
 * MISMA serif del titular, se muestrean sus píxeles opacos y cada uno se vuelve
 * el DESTINO de una partícula. Van hacia él con resorte + amortiguación, y el
 * lienzo no se borra del todo cada frame — se cubre con un velo, y esa estela es
 * lo que hace ver un fluido y no puntos sueltos.
 *
 * Dos cosas que costaron y no hay que deshacer:
 * 1. Hay que ESPERAR a `document.fonts.ready`. Si se rasteriza antes, el navegador
 *    usa la serif de respaldo y la palabra sale con otra forma.
 * 2. El muestreo va cada 2 px, no cada 3: a este cuerpo de letra, 3 px dejaba
 *    huecos dentro de los trazos y la palabra no se leía.
 */

const PALABRAS = [
  'agentes',
  'cotizadores',
  'asistentes',
  'automatizaciones',
  'cobros',
  'tableros',
  'grafos',
];

const PARTICULAS = 4200;
const MS_POR_PALABRA = 2800;
/** La más larga manda el cuerpo de letra: si cabe ésta, caben todas. */
const MAS_LARGA = PALABRAS.reduce((a, b) => (b.length > a.length ? b : a));

type Particula = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; b: number };

export default function PalabraMercurio() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const cont = caja.current;
    if (!canvas || !cont) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let ancho = 0;
    let alto = 0;
    let cuerpo = 0;
    let vivo = true;
    let raf = 0;

    const medir = () => {
      const r = cont.getBoundingClientRect();
      ancho = Math.max(320, Math.floor(r.width));
      alto = Math.max(80, Math.floor(r.height));
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      canvas.style.width = `${ancho}px`;
      canvas.style.height = `${alto}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cuerpo = Math.min(alto * 0.92, (ancho / MAS_LARGA.length) * 1.95);
    };

    const puntosDe = (palabra: string) => {
      const off = document.createElement('canvas');
      off.width = ancho;
      off.height = alto;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return [] as { x: number; y: number }[];
      o.fillStyle = '#000';
      o.font = `400 ${cuerpo}px "DM Serif Display", Georgia, serif`;
      o.textBaseline = 'middle';
      o.textAlign = 'center';
      o.fillText(palabra, ancho / 2, alto / 2);
      const d = o.getImageData(0, 0, ancho, alto).data;
      const pts: { x: number; y: number }[] = [];
      for (let y = 0; y < alto; y += 2) {
        for (let x = 0; x < ancho; x += 2) {
          if (d[(y * ancho + x) * 4 + 3] > 128) pts.push({ x, y });
        }
      }
      return pts;
    };

    const ps: Particula[] = Array.from({ length: PARTICULAS }, () => ({
      x: Math.random() * ancho,
      y: alto / 2 + (Math.random() - 0.5) * 20,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      b: 0.55 + Math.random() * 0.45,
    }));

    let i = 0;
    const repartir = () => {
      const pts = puntosDe(PALABRAS[i % PALABRAS.length]);
      if (!pts.length) return;
      for (let k = 0; k < ps.length; k++) {
        const p = pts[k % pts.length];
        ps[k].tx = p.x + (Math.random() - 0.5) * 1.3;
        ps[k].ty = p.y + (Math.random() - 0.5) * 1.3;
      }
    };

    const arrancar = () => {
      if (!vivo) return;
      medir();
      repartir();

      if (reducido) {
        ctx.clearRect(0, 0, ancho, alto);
        ctx.fillStyle = '#1a1f2e';
        for (const p of ps) ctx.fillRect(p.tx, p.ty, 2, 2);
        return;
      }

      let ultimo = performance.now();
      const frame = (ahora: number) => {
        if (!vivo) return;
        if (ahora - ultimo > MS_POR_PALABRA) {
          i++;
          repartir();
          for (const p of ps) {
            p.vx += (Math.random() - 0.5) * 7;
            p.vy += (Math.random() - 0.5) * 7;
          }
          ultimo = ahora;
        }

        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,0.26)';
        ctx.fillRect(0, 0, ancho, alto);
        ctx.globalCompositeOperation = 'source-over';

        for (const p of ps) {
          p.vx += (p.tx - p.x) * 0.03;
          p.vy += (p.ty - p.y) * 0.03;
          p.vx *= 0.85;
          p.vy *= 0.85;
          p.x += p.vx;
          p.y += p.vy;

          const v = Math.abs(p.vx) + Math.abs(p.vy);
          // Quieto: casi negro (se lee como texto). En movimiento: gris metálico.
          const gris = Math.round(Math.min(150, 20 + v * 42) * p.b);
          ctx.fillStyle = `rgba(${gris},${gris + 4},${gris + 14},${0.72 + p.b * 0.28})`;
          ctx.fillRect(p.x, p.y, v > 1.4 ? 2.3 : 1.9, v > 1.4 ? 2.3 : 1.9);
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    // Sin esperar la fuente, se rasteriza con la de respaldo y la palabra cambia de forma.
    if (document.fonts?.ready) document.fonts.ready.then(arrancar);
    else arrancar();

    const alRedimensionar = () => {
      medir();
      repartir();
    };
    window.addEventListener('resize', alRedimensionar);
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', alRedimensionar);
    };
  }, []);

  return (
    <span
      ref={caja}
      className="relative block h-[clamp(4.2rem,11vw,9rem)] w-full"
      aria-label={`Por ejemplo: ${PALABRAS.join(', ')}`}
    >
      <canvas ref={lienzo} className="absolute left-0 top-0" aria-hidden />
    </span>
  );
}
