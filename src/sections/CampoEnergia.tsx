import { useEffect, useRef } from 'react';

/**
 * Campo de energía del hero: luz que fluye detrás del titular y reacciona al cursor.
 *
 * Dos capas, cada una con el trabajo que mejor hace:
 *
 *  · Las AURORAS son divs con gradiente radial y `blur` — las mueve el compositor
 *    de CSS, cuestan 0 de JS por frame y dan el halo grande que un canvas solo
 *    lograría repintando gradientes enormes 60 veces por segundo.
 *
 *  · Las PARTÍCULAS sí van en canvas, porque tienen que responder al mouse.
 *    Fluyen por tres cauces y el cursor las hace explotar con el mismo modelo que
 *    la banda dorada de Kuranderos (`HeroGlobos.tsx`): impulso f² alejándose,
 *    resorte de regreso a su cauce, fricción. Las que van rápido brillan más y
 *    sueltan un destello en cruz — eso es lo que hace ver energía y no puntos.
 *
 * Dos cosas que NO hay que deshacer:
 * 1. Sobre blanco está prohibida la composición aditiva (`'lighter'`): satura a
 *    blanco y el efecto desaparece. Aquí el brillo se hace con alfa y radio.
 * 2. El reciclado de una partícula que llega al final del cauce la reposiciona
 *    con velocidad CERO. Si no, el resorte la arrastra cruzando toda la pantalla
 *    y se ve un remolino de reinicio.
 */

/** Azul eléctrico del sistema de diseño + sus vecinos, para que la luz tenga temperatura. */
const LUCES = ['#0057ff', '#3b7bff', '#6b4dff', '#00a8ff'];

/** Cauces por donde corre la energía. `y` es fracción del alto; viven en la mitad
 *  de arriba porque abajo empieza el arco de la galería. */
const CAUCES = [
  { y: 0.24, amp: 0.085, frec: 1.6, fase: 0.0 },
  { y: 0.44, amp: 0.115, frec: 1.15, fase: 2.1 },
  { y: 0.62, amp: 0.075, frec: 2.0, fase: 4.2 },
];

const RADIO_MOUSE = 130; // radio de explosión

type Particula = {
  c: number; // índice de cauce
  u: number; // avance 0..1 por el cauce
  jit: number; // desvío propio dentro del cauce
  flujo: number;
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  tw: number;
  tws: number;
};

export default function CampoEnergia() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const movil = window.matchMedia('(max-width: 768px)').matches;
    let W = 0;
    let H = 0;
    let ps: Particula[] = [];

    const cauceY = (i: number, u: number, t: number) => {
      const c = CAUCES[i];
      return H * (c.y + c.amp * Math.sin(u * Math.PI * c.frec + c.fase + t * 0.11));
    };

    const medir = () => {
      // Son puntos de 2 px: por encima de 1.5 el DPR solo cuesta relleno.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const N = movil ? 210 : 520;
      ps = Array.from({ length: N }, (_, k) => {
        const c = k % CAUCES.length;
        const u = Math.random();
        // Suma de tres aleatorios ≈ campana: la mayoría cerca del cauce y
        // unas pocas sueltas. Repartir plano se ve como una franja sólida.
        const jit = (Math.random() + Math.random() + Math.random() - 1.5) * H * 0.06;
        const x = u * W;
        const y = cauceY(c, u, 0) + jit;
        return {
          c,
          u,
          jit,
          flujo: 0.00012 + Math.random() * 0.0003,
          hx: x,
          hy: y,
          x,
          y,
          vx: 0,
          vy: 0,
          r: 0.7 + Math.random() * 2.1,
          color: LUCES[(Math.random() * LUCES.length) | 0],
          tw: Math.random() * Math.PI * 2,
          tws: 0.008 + Math.random() * 0.03,
        };
      });
    };
    // Estático y fuera: quien pidió menos movimiento ve la luz, no el motor.
    // Tiene que repintarse en cada `medir`, porque asignar canvas.width BORRA el
    // lienzo: sin esto, al redimensionar el campo simplemente desaparecía.
    const pintarEstatico = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 0.4;
      for (const p of ps) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const alRedimensionar = () => {
      medir();
      if (reducido) pintarEstatico();
    };
    medir();
    window.addEventListener('resize', alRedimensionar);

    if (reducido) {
      pintarEstatico();
      return () => window.removeEventListener('resize', alRedimensionar);
    }

    let mx = -9999;
    let my = -9999;
    const alMover = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const alSalir = () => {
      mx = -9999;
      my = -9999;
    };
    // En `window`, no en el canvas: el canvas es pointer-events:none (si no,
    // se comería los clics de los botones y del arco).
    window.addEventListener('mousemove', alMover, { passive: true });
    window.addEventListener('mouseleave', alSalir);

    let enPantalla = true;
    let raf = 0;
    let t = 0;
    const bucle = () => {
      if (!enPantalla) {
        raf = 0;
        return;
      }
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      for (const p of ps) {
        p.u += p.flujo;
        if (p.u > 1.04) {
          // Reciclado LIMPIO: reaparece a la izquierda ya en su sitio y quieto.
          p.u = -0.04;
          p.hx = p.u * W;
          p.hy = cauceY(p.c, 0, t) + p.jit;
          p.x = p.hx;
          p.y = p.hy;
          p.vx = 0;
          p.vy = 0;
        }
        p.hx = p.u * W;
        p.hy =
          cauceY(p.c, Math.max(0, Math.min(1, p.u)), t) +
          p.jit +
          Math.sin(t * 1.3 + p.tw * 3) * 3;

        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.hypot(dx, dy);
        if (d < RADIO_MOUSE) {
          const f = 1 - d / RADIO_MOUSE;
          const imp = f * f * 8.5;
          p.vx += (dx / (d || 1)) * imp;
          p.vy += (dy / (d || 1)) * imp;
        }

        p.vx += (p.hx - p.x) * 0.02;
        p.vy += (p.hy - p.y) * 0.02;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;

        p.tw += p.tws;
        const base = 0.14 + 0.34 * (0.5 + 0.5 * Math.sin(p.tw));
        const excitada = Math.min(1, Math.hypot(p.vx, p.vy) / 4);
        ctx.globalAlpha = Math.min(0.95, base + excitada * 0.55);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + excitada * 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (excitada > 0.4) {
          ctx.globalAlpha = excitada * 0.45;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.8;
          const s = p.r * 3.5;
          ctx.beginPath();
          ctx.moveTo(p.x - s, p.y);
          ctx.lineTo(p.x + s, p.y);
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x, p.y + s);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(bucle);
    };
    raf = requestAnimationFrame(bucle);

    // Fuera de pantalla no se dibuja: el hero se pierde apenas se scrollea, y
    // seguir corriendo 520 partículas ahí sólo gasta batería.
    const io = new IntersectionObserver(
      ([e]) => {
        enPantalla = e.isIntersecting;
        if (enPantalla && !raf) raf = requestAnimationFrame(bucle);
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', alRedimensionar);
      window.removeEventListener('mousemove', alMover);
      window.removeEventListener('mouseleave', alSalir);
    };
  }, []);

  return (
    <div className="campo-energia pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
      <canvas ref={lienzo} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
