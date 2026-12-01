import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * La palabra que cambia en el titular: "Construye tus ___".
 *
 * Reemplaza a la versión de partículas (PalabraMercurio): dibujar la letra punto
 * a punto se veía pixeleada al tamaño del titular y la palabra no se leía — y una
 * portada cuyo sustantivo no se lee no dice nada. Aquí la letra es TEXTO real
 * (nítido en cualquier pantalla, seleccionable, indexable), y el movimiento lo
 * pone la columna que rueda.
 *
 * La forma viene de la referencia que eligió Paul: una pila donde asoman las
 * palabras vecinas desvanecidas arriba y abajo, con la activa marcada. Eso dice
 * "hay más" sin obligar a esperar el ciclo completo.
 *
 * Dos detalles que costaron y no hay que deshacer:
 *
 * 1. El ciclo sin costura: la lista se renderiza con la ÚLTIMA palabra al principio
 *    y las dos PRIMERAS al final, para que siempre haya vecina que asomar. Al llegar
 *    al clon se vuelve al índice 0 con la transición apagada un par de frames.
 *
 * 2. El ancho se MIDE y se anima. Reservar el ancho de la palabra más larga dejaba
 *    el titular descentrado hasta 38 px con las palabras cortas ("ideas." contra
 *    "proyectos."), y centrar la palabra dentro de esa caja hacía respirar el
 *    espacio después de "tus". Midiendo, la línea queda siempre centrada y el
 *    espacio siempre igual.
 */

const PALABRAS = ['ideas.', 'proyectos.', 'agentes.', 'sistemas.', 'procesos.', 'sueños.'];

const MS = 2200; // cuánto dura cada palabra
const DUR = 700; // cuánto tarda el rodado
/** Alto de cada renglón y de la ventana, en `em` del propio titular. */
const RENGLON = 1.12;
const VENTANA = 2.2;
/** Desplazamiento que deja centrada a la palabra activa dentro de la ventana. */
const CENTRADO = (VENTANA - RENGLON) / 2;

/** Con la última al frente y las dos primeras al final, siempre hay vecina visible. */
const LISTA = [PALABRAS[PALABRAS.length - 1], ...PALABRAS, PALABRAS[0], PALABRAS[1]];

export default function PalabraApilada() {
  const [i, setI] = useState(0);
  const [suave, setSuave] = useState(true);
  const [ancho, setAncho] = useState<number | null>(null);
  const medidor = useRef<HTMLSpanElement>(null);
  const [quieto] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (quieto) return;
    const id = setInterval(() => setI((n) => n + 1), MS);
    return () => clearInterval(id);
  }, [quieto]);

  // Al llegar al clon, esperar a que termine el rodado y regresar al 0 SIN animar.
  useEffect(() => {
    if (i < PALABRAS.length) return;
    const t = setTimeout(() => {
      setSuave(false);
      setI(0);
    }, DUR);
    return () => clearTimeout(t);
  }, [i]);

  // Dos frames después del salto se vuelve a animar. Con uno solo, el navegador
  // alcanza a agrupar los dos cambios y el siguiente rodado sale seco.
  useEffect(() => {
    if (suave) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setSuave(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [suave]);

  const medir = () => {
    const m = medidor.current;
    if (m) setAncho(m.offsetWidth);
  };
  useLayoutEffect(medir, [i]);

  // La primera medición cae con la serif de respaldo si la real no ha llegado:
  // el ancho quedaría mal y la línea saldría descentrada hasta el primer cambio.
  useEffect(() => {
    document.fonts?.ready.then(medir);
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, []);

  const activa = i + 1; // índice dentro de LISTA

  return (
    <span
      className="palabra-apilada relative inline-block overflow-hidden"
      style={{
        height: `${VENTANA}em`,
        width: ancho ? `${ancho}px` : undefined,
        transition: suave ? `width ${DUR}ms cubic-bezier(.16,1,.3,1)` : 'none',
      }}
      aria-label={`Construye tus ${PALABRAS.map((p) => p.replace('.', '')).join(', ')}`}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 block"
        style={{
          transform: `translateY(${CENTRADO - activa * RENGLON}em)`,
          transition: suave ? `transform ${DUR}ms cubic-bezier(.16,1,.3,1)` : 'none',
        }}
      >
        {LISTA.map((palabra, k) => {
          const dist = Math.abs(k - activa);
          return (
            <span
              key={k}
              className="block whitespace-nowrap"
              style={{
                height: `${RENGLON}em`,
                lineHeight: `${RENGLON}em`,
                color: dist === 0 ? '#0057ff' : '#1a1f2e',
                opacity: dist === 0 ? 1 : dist === 1 ? 0.1 : 0,
                transition: suave ? `opacity ${DUR}ms ease` : 'none',
              }}
            >
              {palabra}
            </span>
          );
        })}
      </span>

      {/* Sólo para medir: invisible y fuera del flujo, con la palabra activa. */}
      <span
        ref={medidor}
        aria-hidden
        className="invisible absolute left-0 top-0 whitespace-nowrap"
        style={{ lineHeight: `${RENGLON}em` }}
      >
        {PALABRAS[i % PALABRAS.length]}
      </span>
    </span>
  );
}
