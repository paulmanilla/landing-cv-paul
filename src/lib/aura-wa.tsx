import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { linkWhatsApp } from './motion';
import { IconoWA } from './ui';

/**
 * CTA de WhatsApp con "campo de energía": el círculo dorado vive dentro de una
 * aura de puntos que orbitan (energía del Wirikuta). Al hover/clic el botón se
 * *expande en puntos de energía* — la aura estalla hacia afuera y regresa, con
 * ondas de choque doradas. Todo en canvas, aditivo (glow) sobre el fondo tinta.
 * Respeta prefers-reduced-motion (aura estática, sin loop).
 */
type Punto = {
  ang: number; // ángulo orbital
  angVel: number; // rad/s (± para que unas giren al revés)
  r: number; // radio actual
  r0: number; // radio de reposo (la aura al que regresa)
  rVel: number; // px/s radial — el "estallido" vive aquí
  size: number;
  tw: number; // fase de titileo
  twVel: number;
  bright: number; // 0..1 mezcla oro→oro2 base
};

// oro #c9a86a → oro2 #e0c48a
const A = [201, 168, 106];
const B = [224, 196, 138];

export function BotonWACirculoEnergia() {
  const reducir = useReducedMotion();
  const [hover, setHover] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  // Imán del botón (igual que BotonWACirculo)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 16 });
  const sy = useSpring(my, { stiffness: 180, damping: 16 });

  // Puente render → motor (refs, no state, para no re-montar el canvas)
  const excitedTarget = useRef(0);
  const burst = useRef<(power: number) => void>(() => {});

  useEffect(() => {
    if (reducir) return;
    const wrapEl = wrapRef.current;
    const canvasEl = canvasRef.current;
    if (!wrapEl || !canvasEl) return;
    const ctxRaw = canvasEl.getContext('2d');
    if (!ctxRaw) return;
    // Tipos no-nulos explícitos: TS pierde el narrowing dentro de closures anidadas.
    const wrap: HTMLDivElement = wrapEl;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = ctxRaw;

    let raf = 0;
    let corriendo = false;
    let last = 0;
    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let excited = 0;
    const puntos: Punto[] = [];
    const ondas: { r: number; a: number }[] = [];

    function medir() {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H / 2;
    }

    function construir() {
      puntos.length = 0;
      const min = Math.min(W, H);
      if (min === 0) return;
      const n = Math.round(Math.min(120, Math.max(52, min * 0.3)));
      const btnR = min * 0.15; // radio aproximado del círculo del botón
      for (let i = 0; i < n; i++) {
        const interno = Math.random() < 0.55;
        const r0 = interno
          ? btnR + Math.random() * (min * 0.1) // anillo apretado (la "aura")
          : btnR + min * 0.1 + Math.random() * (min * 0.3); // flotantes lejanos
        puntos.push({
          ang: Math.random() * Math.PI * 2,
          angVel: (0.14 + Math.random() * 0.3) * (Math.random() < 0.5 ? -1 : 1),
          r0,
          r: r0,
          rVel: (Math.random() - 0.5) * 20,
          size: (interno ? 1.1 : 0.8) + Math.random() * (interno ? 2 : 1.5),
          tw: Math.random() * Math.PI * 2,
          twVel: 1 + Math.random() * 2.2,
          bright: Math.random(),
        });
      }
    }

    burst.current = (power: number) => {
      const min = Math.min(W, H) || 1;
      for (const p of puntos) {
        p.rVel += power * (120 + Math.random() * 210) * (0.55 + p.r0 / min);
        p.angVel += (Math.random() - 0.5) * 0.5 * power;
      }
      ondas.push({ r: min * 0.12, a: 0.55 * Math.min(1, power) });
    };

    function frame(t: number) {
      if (!corriendo) return;
      if (!last) last = t;
      let dt = (t - last) / 1000;
      last = t;
      if (dt > 0.05) dt = 0.05; // clamp tras pestaña oculta

      excited += (excitedTarget.current - excited) * Math.min(1, dt * 6);
      const ex = excited;
      const min = Math.min(W, H) || 1;
      const maxR = min * 0.52;

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      // Núcleo: el "corazón" de energía del botón, respira y brilla al hover
      const coreR = min * (0.13 + 0.05 * ex) * (1 + 0.03 * Math.sin(t * 0.004));
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
      cg.addColorStop(0, `rgba(${B[0]},${B[1]},${B[2]},${0.14 + 0.22 * ex})`);
      cg.addColorStop(0.5, `rgba(${A[0]},${A[1]},${A[2]},${0.05 + 0.1 * ex})`);
      cg.addColorStop(1, `rgba(${A[0]},${A[1]},${A[2]},0)`);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Ondas de choque (el estallido)
      for (let i = ondas.length - 1; i >= 0; i--) {
        const w = ondas[i];
        w.r += (150 + 90 * ex) * dt * (min / 320);
        w.a -= dt * 0.85;
        if (w.a <= 0 || w.r > maxR * 1.1) {
          ondas.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${B[0]},${B[1]},${B[2]},${w.a})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, w.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Puntos de energía
      for (const p of puntos) {
        p.ang += p.angVel * (1 + 1.4 * ex) * dt;
        p.rVel += (p.r0 - p.r) * 55 * dt; // resorte hacia la aura
        p.rVel *= Math.pow(0.86, dt * 60); // amortiguación estable por fps
        p.r += p.rVel * dt;
        if (p.r > maxR) {
          p.r = maxR;
          p.rVel *= -0.3;
        }
        if (p.r < 2) p.r = 2;
        p.tw += p.twVel * dt;

        const x = cx + Math.cos(p.ang) * p.r;
        const y = cy + Math.sin(p.ang) * p.r;
        const tw = 0.55 + 0.45 * Math.sin(p.tw);
        const veloc = Math.min(1, Math.abs(p.rVel) / 200); // brilla al volar
        const a = Math.min(1, (0.2 + 0.5 * tw) * (0.6 + 0.4 * ex) + 0.35 * veloc);
        const s = p.size * (1 + 0.4 * ex + 0.7 * veloc);
        const glow = s * 4;
        const br = Math.min(1, p.bright * 0.5 + ex * 0.4 + veloc);
        const cr = Math.round(A[0] + (B[0] - A[0]) * br);
        const cgc = Math.round(A[1] + (B[1] - A[1]) * br);
        const cb = Math.round(A[2] + (B[2] - A[2]) * br);
        const g = ctx.createRadialGradient(x, y, 0, x, y, glow);
        g.addColorStop(0, `rgba(${cr},${cgc},${cb},${a})`);
        g.addColorStop(0.4, `rgba(${cr},${cgc},${cb},${a * 0.5})`);
        g.addColorStop(1, `rgba(${cr},${cgc},${cb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, glow, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    }

    function arrancar() {
      if (corriendo) return;
      corriendo = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    }
    function parar() {
      corriendo = false;
      cancelAnimationFrame(raf);
    }

    medir();
    construir();

    const ro = new ResizeObserver(() => {
      medir();
      construir();
    });
    ro.observe(wrap);

    // Solo corre cuando la sección está a la vista (está al pie de la página)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) arrancar();
        else parar();
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVis = () => {
      if (document.hidden) parar();
      else arrancar();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      parar();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reducir]);

  function mover(e: React.MouseEvent) {
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }
  function salir() {
    mx.set(0);
    my.set(0);
    excitedTarget.current = 0;
    setHover(false);
  }
  function entrar() {
    excitedTarget.current = 1;
    burst.current(0.7);
    setHover(true);
  }

  return (
    <div
      ref={wrapRef}
      className="relative grid h-[300px] w-[300px] max-w-full place-items-center md:h-[380px] md:w-[380px]"
    >
      {reducir ? (
        // Aura estática (sin loop) para reduce-motion
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle, rgba(224,196,138,0.16) 0%, rgba(201,168,106,0.06) 38%, rgba(201,168,106,0) 62%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0" />
      )}

      <motion.a
        ref={btnRef}
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbeme por WhatsApp"
        onMouseMove={reducir ? undefined : mover}
        onMouseEnter={reducir ? undefined : entrar}
        onMouseLeave={reducir ? undefined : salir}
        onClick={reducir ? undefined : () => burst.current(1.5)}
        style={reducir ? undefined : { x: sx, y: sy }}
        whileTap={reducir ? undefined : { scale: 0.95 }}
        className="relative z-10 grid h-20 w-20 place-items-center md:h-24 md:w-24"
      >
        {/* Disco dorado: en reposo ES el botón; al hover se disuelve/encoge
            — el sólido "se expande en puntitos" y no deja sombra debajo. */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-oro"
          animate={reducir ? undefined : hover ? { opacity: 0.1, scale: 0.68 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Ícono: es el que se expande, y se vuelve dorado al disolverse el disco. */}
        <motion.span
          className="relative grid place-items-center text-tinta"
          animate={reducir ? undefined : hover ? { scale: 1.42, color: '#e0c48a' } : { scale: 1, color: '#06070b' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <IconoWA clase="h-9 w-9 md:h-10 md:w-10" />
        </motion.span>
      </motion.a>
    </div>
  );
}
