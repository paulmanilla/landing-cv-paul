import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { DESTACADOS } from '../data/proyectos';
import type { ProyectoDestacado } from '../data/proyectos';
import { Chip, Etiqueta, MockupProducto } from '../lib/ui';

const N = DESTACADOS.length;

/** Un panel a pantalla completa dentro del riel horizontal. */
function Panel({ p, index, activo }: { p: ProyectoDestacado; index: number; activo: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (activo) v.play().catch(() => {});
    else v.pause();
  }, [activo]);

  return (
    <div className="relative h-screen w-screen shrink-0 overflow-hidden bg-tinta">
      {/* Media de fondo */}
      {p.media.tipo === 'video' ? (
        <video
          ref={videoRef}
          src={p.media.src}
          poster={p.media.poster}
          muted
          loop
          playsInline
          preload="metadata"
          style={{ objectPosition: p.media.objPos ?? '50% 50%' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <img
          src={p.media.src}
          alt=""
          style={{ objectPosition: p.media.objPos ?? '50% 50%' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Degradados SOLO donde va el texto (abajo-izquierda); el resto respira */}
      <div className="absolute inset-0 bg-gradient-to-r from-tinta/95 via-tinta/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-tinta/80 via-transparent to-transparent" />

      {/* Mockup del producto (si hay captura) */}
      {p.mockup && <MockupProducto mockup={p.mockup} />}

      {/* Número de panel */}
      <div className="absolute right-8 top-24 z-10 font-display text-sm text-humo/60 sm:right-14">
        <span className="text-oro">{String(index + 1).padStart(2, '0')}</span>
        <span className="mx-1.5 text-humo/30">/</span>
        {String(N).padStart(2, '0')}
      </div>

      {/* Contenido */}
      <div className="contenedor absolute inset-0 z-10 flex items-end pb-20 sm:items-center sm:pb-0">
        <motion.div
          initial={false}
          animate={activo ? { opacity: 1, y: 0 } : { opacity: 0.15, y: 24 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <Etiqueta>{p.etiqueta}</Etiqueta>
          <h3 className="mt-3 font-display text-4xl leading-[1.05] text-marfil sm:text-5xl md:text-6xl">
            {p.nombre}
          </h3>
          <p className="mt-4 font-display text-xl italic text-oro/90 sm:text-2xl">{p.tagline}</p>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-humo">{p.descripcion}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Destacados() {
  const ref = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // El riel se desplaza horizontalmente conforme scrolleas (cámara hacia la derecha).
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', `-${(N - 1) * 100}vw`]);
  const barra = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(N - 1, Math.max(0, Math.round(v * (N - 1))));
    setActivo(idx);
  });

  return (
    <section id="proyectos" ref={ref} className="relative" style={{ height: `${N * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Encabezado flotante */}
        <div className="pointer-events-none absolute left-0 right-0 top-16 z-20">
          <div className="contenedor">
            <p className="kicker">Proyectos destacados</p>
          </div>
        </div>

        {/* Riel horizontal */}
        <motion.div style={{ x, width: `${N * 100}vw` }} className="flex h-full">
          {DESTACADOS.map((p, i) => (
            <Panel key={p.id} p={p} index={i} activo={activo === i} />
          ))}
        </motion.div>

        {/* Barra de progreso horizontal */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-0.5 bg-borde/30">
          <motion.div style={{ width: barra }} className="h-full bg-oro/80" />
        </div>
      </div>
    </section>
  );
}
