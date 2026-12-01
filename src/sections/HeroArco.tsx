import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { abrirGaleria } from '../lib/galeria-route';
import { POOL_GALERIA } from '../data/galeria';

/**
 * El arco: un fragmento del anillo de la galería asomando por el borde inferior
 * del hero. Gira solo, muy lento, y al tocarlo abre la galería completa.
 *
 * Por qué un arco y no el anillo entero como portada: la escena de la galería
 * declara `cursor:none`, `touchAction:none` y `overscrollBehavior:none` — la
 * rueda del mouse ahí GIRA el anillo en vez de scrollear. Si fuera la portada,
 * quien aterriza no podría bajar. Además el anillo completo monta ~56 imágenes.
 * El arco enseña el efecto sin robarse el scroll y con una fracción del peso.
 *
 * Usa la MISMA geometría que GaleriaArchivo (mismo TILT de 58°, misma
 * perspectiva de 1600px), para que al abrirse se lea como la misma pieza.
 */

const TILT = 58; // grados de inclinación del círculo → lo que lo vuelve elipse
const DEG = Math.PI / 180;
const COS_T = Math.cos(TILT * DEG);
const SIN_T = Math.sin(TILT * DEG);
const CARDS = 34; // vs. 56 del anillo completo; solo ~13 quedan en el arco visible
/** Solo se dibuja la parte baja del círculo: por encima de esto el arco tapaba los botones. */
const CORTE = 0.44;
const VEL = 0.055; // grados por frame ≈ una vuelta cada ~110 s

/** Ángulo actual del arco, para que la galería arranque donde el arco iba. */
export const anguloArco = { valor: 0 };

/**
 * Ruta de la miniatura de 220px (`scripts/generar-miniaturas.mjs`).
 *
 * Cada card del arco se pinta a 66×112 px, pero antes se descargaba el JPG
 * ORIGINAL de la galería (~203 KB): 6.8 MB antes de ver nada. Con las miniaturas
 * son ~270 KB. La galería sigue usando los originales — ahí la calidad importa
 * y la descarga ocurre al abrirla, no al entrar al sitio.
 */
function mini(src: string): string {
  return 'media/mini/' + src.replace(/^media\//, '').split('/').join('-');
}

/** Toma una muestra repartida del pool, para que el arco no sea todo del mismo proyecto. */
function muestra(): { src: string; titulo: string }[] {
  const paso = Math.max(1, Math.floor(POOL_GALERIA.length / CARDS));
  const out: { src: string; titulo: string }[] = [];
  for (let i = 0; i < POOL_GALERIA.length && out.length < CARDS; i += paso) {
    out.push({ src: mini(POOL_GALERIA[i].src), titulo: POOL_GALERIA[i].titulo });
  }
  return out;
}

export default function HeroArco() {
  const escena = useRef<HTMLDivElement>(null);
  const piezas = useRef<(HTMLDivElement | null)[]>([]);
  const hover = useRef(false);
  const items = useRef(muestra()).current;

  useEffect(() => {
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // @ts-expect-error saveData no está tipado en todos los navegadores
    const ahorro = navigator.connection?.saveData === true;
    if (reducido || ahorro) return; // el fallback estático del CSS se queda quieto

    const est = { cur: 0, vel: VEL };
    let radio = 0;

    // El radio se acota por la ALTURA de la banda, no solo por el ancho: el círculo se
    // proyecta aplastado a cos(58°)=0.53, así que su alto en pantalla es 2·R·0.53.
    //
    // Y el ancla vertical se CALCULA en vez de fijarse en un %: se coloca el centro del
    // círculo de modo que la cresta del arco (el punto más bajo, a=90°) quede siempre a
    // una distancia fija del borde inferior — así el arco asoma cortado en cualquier
    // pantalla, en vez de caerse fuera en las bajas y anchas.
    // OJO: la banda lleva `overflow-hidden`, así que la cresta tiene que quedar DENTRO de
    // ella — y no basta con el CENTRO de la pieza: las del frente llevan z positivo, y la
    // perspectiva de 1600px las agranda, así que su mitad inferior sobresale. Si no se
    // descuenta, la card del frente aparece cortada por abajo y se pierde el flujo del arco.
    const ALTO_PIEZA = window.innerWidth < 768 ? 112 : 132;
    const RESPIRO = 14;

    /**
     * Alto real que ocupa el arco desde el centro del círculo hasta el borde inferior de la
     * card del frente, YA PROYECTADO.
     *
     * La trampa: con `perspective`, un z positivo no solo agranda la card — también empuja
     * su POSICIÓN y hacia afuera del origen, por el mismo factor. Compensar solo el tamaño
     * dejaba ~114 px de arco fuera de la banda y la card del frente salía cortada.
     */
    const alcance = (r: number) => {
      const persp = 1600 / (1600 - r * SIN_T);
      return (r * COS_T + ALTO_PIEZA / 2) * persp + RESPIRO;
    };

    const medir = () => {
      const banda = escena.current?.parentElement;
      const alto = banda?.offsetHeight ?? window.innerHeight * 0.4;

      // Se parte del radio que da el ancho y se REDUCE hasta que el arco quepa completo en
      // la banda. Antes esto se resolvía con un Math.max(0, …) que silenciaba el desbordo:
      // el arco se salía por abajo y la card del frente aparecía cortada.
      radio = Math.min(window.innerWidth * 0.4, 620);
      while (radio > 180 && alcance(radio) > alto) radio -= 8;

      if (escena.current) escena.current.style.top = `${alto - alcance(radio)}px`;
    };
    medir();
    window.addEventListener('resize', medir);

    const tick = () => {
      // Al pasar el cursor, el arco acelera: la invitación es que se mueve hacia ti.
      const objetivo = hover.current ? VEL * 2.6 : VEL;
      est.vel += (objetivo - est.vel) * 0.06;
      est.cur += est.vel;

      const inc = 360 / items.length;
      for (let i = 0; i < items.length; i++) {
        const el = piezas.current[i];
        if (!el) continue;
        const a = (i * inc - 90 + est.cur) * DEG;
        const sin = Math.sin(a);

        // Solo el arco DELANTERO y bajo: es el tramo que se ve grande y no estorba al texto.
        if (sin < CORTE) {
          el.style.opacity = '0';
          continue;
        }

        const x = radio * Math.cos(a);
        const yr = radio * sin;
        const y = yr * COS_T; // componente vertical, aplastada → esto hace la elipse
        const zz = yr * SIN_T; // componente de profundidad
        const t = Math.max(0, zz / (radio * SIN_T));
        const ry = -(x / radio) * (30 + 26 * t);
        // Las que acaban de entrar por el corte aparecen con un fundido, no de golpe.
        const entrada = Math.min(1, (sin - CORTE) / 0.18);

        el.style.transform = `translate3d(${x}px, ${y}px, ${zz}px) rotateY(${ry}deg) translate(-50%, -50%)`;
        el.style.opacity = String((0.4 + 0.6 * t) * entrada);
        el.style.zIndex = String(1000 + Math.round(zz));
      }
      anguloArco.valor = est.cur;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', medir);
    };
  }, [items.length]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] select-none overflow-hidden md:h-[46vh]"
      aria-hidden={false}
    >
      {/* Toda la banda del arco es un solo botón. Las piezas no capturan el puntero. */}
      <button
        type="button"
        onClick={() => abrirGaleria()}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        className="group pointer-events-auto absolute inset-0 cursor-pointer focus:outline-none"
        aria-label="Abrir la galería de trabajo — 187 piezas"
      >
        <div
          ref={escena}
          className="absolute left-1/2 h-0 w-0 transition-transform duration-500 ease-out group-hover:-translate-y-3"
          style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
        >
          {items.map((it, i) => (
            <div
              key={`${it.src}-${i}`}
              ref={(el) => (piezas.current[i] = el)}
              className="absolute h-[112px] w-[66px] overflow-hidden rounded-[3px] bg-carbon2 shadow-[0_2px_10px_rgba(16,24,40,.10)] ring-1 ring-white md:h-[132px] md:w-[78px]"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <img
                src={it.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Difuminado inferior: el arco se funde con la página en vez de cortarse en seco. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </button>
    </div>
  );
}
