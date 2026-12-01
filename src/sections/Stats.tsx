import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { DESTACADOS } from '../data/proyectos';

/**
 * Franja de cifras. v4 (2026-08-05): fuera "63 departamentos entregados" — inclinaba
 * el mensaje hacia la obra civil justo donde hay que hablar de IA, producto y diseño.
 *
 * Cada columna ROTA entre varias cifras verificables, así que la franja cuenta mucho
 * más de lo que cabría en cuatro números fijos. Todas salen de trabajo real: nodos
 * indexados de los grafos, pruebas de las suites, piezas de la galería.
 */

const PROYECTOS = DESTACADOS.length;

type Cifra = { valor: string; label: string };

/** Cada grupo es una columna; va alternando entre sus cifras. */
const COLUMNAS: Cifra[][] = [
  [
    { valor: '51,802', label: 'nodos indexados en 4 grafos de conocimiento' },
    { valor: '187', label: 'piezas de arte y video dirigidas con IA' },
    { valor: '367', label: 'preguntas validadas contra su fuente' },
  ],
  [
    { valor: `${PROYECTOS}`, label: 'productos en vivo, de la idea al despliegue' },
    { valor: '18', label: 'rutas de API en la plataforma de agentes' },
    { valor: '33', label: 'planes comparados desde documentos oficiales' },
  ],
  [
    { valor: '614', label: 'pruebas automatizadas en los proyectos insignia' },
    { valor: '2,800', label: 'líneas de bots que operan portales ajenos' },
    { valor: '16 h → 2 h', label: 'cierre contable de un despacho, por cliente' },
  ],
  [
    { valor: '10+', label: 'modelos y herramientas de IA en producción' },
    { valor: '6', label: 'proveedores integrados: Claude, GPT, Whisper, Suno…' },
    { valor: '24/7', label: 'agentes corriendo sin intervención humana' },
  ],
];

const MS = 3400;

function Columna({ cifras, retraso }: { cifras: Cifra[]; retraso: number }) {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let intervalo: ReturnType<typeof setInterval>;
    // El retraso escalona las columnas: si cambiaran a la vez, la franja parpadearía.
    const arranque = setTimeout(() => {
      intervalo = setInterval(() => {
        setVisible(false);
        setTimeout(() => {
          setI((n) => (n + 1) % cifras.length);
          setVisible(true);
        }, 340);
      }, MS);
    }, retraso);
    return () => {
      clearTimeout(arranque);
      clearInterval(intervalo);
    };
  }, [cifras.length, retraso]);

  const c = cifras[i];
  const fundido = visible ? 'opacity-100' : 'opacity-0';

  return (
    <div className="stat-item text-center md:text-left">
      <div
        className={`font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-none text-marfil transition-opacity duration-300 ${fundido}`}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {c.valor}
      </div>
      <div
        className={`mx-auto mt-2.5 max-w-[26ch] text-[13.5px] leading-snug text-humo transition-opacity duration-300 md:mx-0 ${fundido}`}
      >
        {c.label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.stat-item',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-label="Cifras" className="border-y border-borde/60 bg-carbon/40">
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-4">
        {COLUMNAS.map((cifras, n) => (
          <Columna key={n} cifras={cifras} retraso={n * 850} />
        ))}
      </div>
    </section>
  );
}
