import { useEffect, useRef } from 'react';

/**
 * La última palabra de la frase, dibujada con partículas que fluyen como metal
 * líquido: al cambiar de palabra no hay corte, el mercurio se desarma y vuelve a
 * cuajar en la forma nueva.
 *
 * Cómo funciona: la palabra se rasteriza en un canvas fuera de pantalla, se
 * muestrean sus píxeles opacos y cada uno se vuelve el DESTINO de una partícula.
 * Las partículas van hacia él con resorte + amortiguación, y el lienzo no se
 * borra del todo cada frame — se cubre con un velo translúcido, y esa estela es
 * lo que produce la sensación de fluido y no de puntos sueltos.
 */

const PALABRAS = [
  'agentes',
  'cotizadores',
  'automatizaciones',
  'asistentes',
  'grafos',
  'cobros',
  'tableros',
];

const PARTICULAS = 1600;
const MS_POR_PALABRA = 2600;

type Particula = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  brillo: number;
};

export default function PalabraMercurio() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const contenedor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const caja = contenedor.current;
    if (!canvas || !caja) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let ancho = 0;
    let alto = 0;
    let tamFuente = 0;

    const medir = () => {
      const r = caja.getBoundingClientRect();
      ancho = Math.max(280, Math.floor(r.width));
      alto = Math.max(70, Math.floor(r.height));
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      canvas.style.width = `${ancho}px`;
      canvas.style.height = `${alto}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // La palabra más larga debe caber: se ajusta el cuerpo al ancho disponible.
      tamFuente = Math.min(alto * 0.78, (ancho / 'automatizaciones'.length) * 1.72);
    };
    medir();

    /** Rasteriza la palabra y devuelve los píxeles opacos como puntos destino. */
    const puntosDe = (palabra: string): { x: number; y: number }[] => {
      const off = document.createElement('canvas');
      off.width = ancho;
      off.height = alto;
      const octx = off.getContext('2d', { willReadFrequently: true });
      if (!octx) return [];
      octx.fillStyle = '#fff';
      octx.font = `600 ${tamFuente}px "DM Sans", system-ui, sans-serif`;
      octx.textBaseline = 'middle';
      octx.textAlign = 'left';
      octx.fillText(palabra, 2, alto / 2);

      const datos = octx.getImageData(0, 0, ancho, alto).data;
      const puntos: { x: number; y: number }[] = [];
      // Muestreo cada 3 px: suficiente densidad sin ahogar el bucle de animación.
      for (let y = 0; y < alto; y += 3) {
        for (let x = 0; x < ancho; x += 3) {
          if (datos[(y * ancho + x) * 4 + 3] > 128) puntos.push({ x, y });
        }
      }
      return puntos;
    };

    const particulas: Particula[] = Array.from({ length: PARTICULAS }, () => ({
      x: Math.random() * ancho,
      y: alto / 2 + (Math.random() - 0.5) * 12,
      vx: 0,
      vy: 0,
      tx: Math.random() * ancho,
      ty: alto / 2,
      brillo: 0.4 + Math.random() * 0.6,
    }));

    let indice = 0;
    const asignarDestinos = () => {
      const puntos = puntosDe(PALABRAS[indice % PALABRAS.length]);
      if (!puntos.length) return;
      for (let i = 0; i < particulas.length; i++) {
        const p = puntos[i % puntos.length];
        // Pequeño jitter: dos partículas en el mismo píxel se ven como un punto muerto.
        particulas[i].tx = p.x + (Math.random() - 0.5) * 1.6;
        particulas[i].ty = p.y + (Math.random() - 0.5) * 1.6;
      }
    };
    asignarDestinos();

    if (reducido) {
      // Sin animación: se pinta la palabra una vez, quieta.
      ctx.clearRect(0, 0, ancho, alto);
      ctx.fillStyle = '#5b6478';
      for (const p of particulas) ctx.fillRect(p.tx, p.ty, 1.6, 1.6);
      return;
    }

    let raf = 0;
    let ultimoCambio = performance.now();
    let vivo = true;

    const frame = (ahora: number) => {
      if (!vivo) return;

      if (ahora - ultimoCambio > MS_POR_PALABRA) {
        indice++;
        asignarDestinos();
        // Empujón radial al cambiar: el metal "estalla" antes de recomponerse.
        for (const p of particulas) {
          p.vx += (Math.random() - 0.5) * 5.5;
          p.vy += (Math.random() - 0.5) * 5.5;
        }
        ultimoCambio = ahora;
      }

      // Velo en vez de borrado: deja la estela que hace ver el fluido.
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 0, ancho, alto);
      ctx.globalCompositeOperation = 'source-over';

      for (const p of particulas) {
        // Resorte hacia el destino + amortiguación = asentamiento viscoso, no rebote.
        p.vx += (p.tx - p.x) * 0.026;
        p.vy += (p.ty - p.y) * 0.026;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        const rapidez = Math.abs(p.vx) + Math.abs(p.vy);
        // En movimiento se aclara (reflejo del metal); asentada, gris azulado.
        const luz = Math.min(1, 0.34 + rapidez * 0.16) * p.brillo;
        const canal = Math.round(90 + luz * 150);
        ctx.fillStyle = `rgba(${canal},${canal + 6},${canal + 20},${0.5 + luz * 0.5})`;
        const r = rapidez > 1.2 ? 1.9 : 1.35;
        ctx.fillRect(p.x, p.y, r, r);
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const alRedimensionar = () => {
      medir();
      asignarDestinos();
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
      ref={contenedor}
      className="relative inline-block h-[1.15em] w-full max-w-[9.5em] align-baseline"
      // Lectores de pantalla y buscadores necesitan el texto de verdad, no el canvas.
      aria-label={`Por ejemplo: ${PALABRAS.join(', ')}`}
    >
      <canvas ref={lienzo} className="absolute left-0 top-0" aria-hidden />
    </span>
  );
}
