import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Preloader de energía: la "P" de Paul en el centro mientras un anillo dorado se
 * carga como una batería (ondas de energía pulsando). Al llegar al 100% estalla
 * en partículas y se desvanece para revelar el sitio. Cubre el arranque pesado
 * (video del hero + media). Respeta prefers-reduced-motion (corte breve, sin loops).
 */
const R = 70;
const CIRC = 2 * Math.PI * R;

export default function Preloader() {
  const reducir = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progreso, setProgreso] = useState(0);
  const [fase, setFase] = useState<'cargando' | 'listo' | 'fin'>('cargando');
  const progRef = useRef(0);

  // Bloquea el scroll SOLO mientras el preloader es visible. Va ligado a `visible`
  // (no a []): el componente nunca se desmonta, así que hay que SOLTAR el body al
  // ocultarse — si no, el scroll táctil de iPad queda bloqueado para siempre.
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  // Motor del progreso: sube orgánico y se completa al `load` (o a los 2.4 s tope).
  useEffect(() => {
    if (reducir) {
      setProgreso(100);
      const t = setTimeout(() => setFase('listo'), 300);
      return () => clearTimeout(t);
    }
    let cargado = document.readyState === 'complete';
    const onLoad = () => {
      cargado = true;
    };
    window.addEventListener('load', onLoad);

    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const dt = t - t0;
      const base = Math.min(92, (dt / 1600) * 92); // llega ~92% en 1.6 s
      const objetivo = cargado || dt > 2400 ? 100 : base;
      progRef.current += (objetivo - progRef.current) * 0.09;
      if (progRef.current > 99.5) progRef.current = 100;
      setProgreso(progRef.current);
      if (progRef.current >= 100) {
        setFase('listo');
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
    };
  }, [reducir]);

  // Listo → deja ver el estallido, luego cierra.
  useEffect(() => {
    if (fase !== 'listo') return;
    const t = setTimeout(() => setFase('fin'), reducir ? 250 : 700);
    return () => clearTimeout(t);
  }, [fase, reducir]);

  useEffect(() => {
    if (fase === 'fin') setVisible(false);
  }, [fase]);

  const listo = fase === 'listo';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-tinta"
          aria-hidden
        >
          <div className="relative grid h-52 w-52 place-items-center">
            {/* Glow que crece con la carga y estalla al terminar */}
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-full bg-oro/20 blur-3xl"
              animate={
                reducir
                  ? undefined
                  : { opacity: listo ? [0.6, 0.95, 0] : 0.25 + (progreso / 100) * 0.45, scale: listo ? 1.9 : 1 }
              }
              transition={{ duration: listo ? 0.7 : 0.25, ease: 'easeOut' }}
            />

            {/* Ondas de energía: pulsan al cargar, explotan al estar listo */}
            {!reducir &&
              [0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-oro/40"
                  animate={listo ? { scale: [1, 2.7], opacity: [0.6, 0] } : { scale: [1, 1.5, 1], opacity: [0.5, 0.12, 0.5] }}
                  transition={
                    listo
                      ? { duration: 0.7, ease: 'easeOut', delay: i * 0.06 }
                      : { duration: 2, ease: 'easeInOut', repeat: Infinity, delay: i * 0.5 }
                  }
                />
              ))}

            {/* Partículas del estallido final */}
            {!reducir &&
              listo &&
              Array.from({ length: 14 }).map((_, i) => {
                const a = (i / 14) * Math.PI * 2;
                return (
                  <motion.span
                    key={`p${i}`}
                    className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-oro2"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: Math.cos(a) * 130, y: Math.sin(a) * 130, opacity: 0, scale: 0.4 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                );
              })}

            {/* Anillo de progreso (se llena como batería de energía) */}
            <svg viewBox="0 0 160 160" className="absolute h-40 w-40 -rotate-90">
              <circle cx="80" cy="80" r={R} fill="none" stroke="#20242f" strokeWidth="3" />
              <motion.circle
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke="#c9a86a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={CIRC}
                animate={{ strokeDashoffset: CIRC * (1 - progreso / 100) }}
                transition={{ duration: 0.1, ease: 'linear' }}
                style={{ filter: 'drop-shadow(0 0 6px rgba(201,168,106,0.7))' }}
              />
            </svg>

            {/* La P */}
            <motion.span
              className="relative font-kinetic text-7xl leading-none text-oro"
              animate={
                reducir
                  ? undefined
                  : listo
                    ? { scale: [1, 1.2, 1], color: ['#c9a86a', '#fff1cf', '#c9a86a'] }
                    : { scale: [1, 1.05, 1] }
              }
              transition={listo ? { duration: 0.6 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ textShadow: '0 0 22px rgba(201,168,106,0.5)' }}
            >
              P
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
