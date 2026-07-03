import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { linkWhatsApp } from './motion';
import type { Media, Mockup } from '../data/proyectos';

/**
 * Mockup de producto (teléfono o navegador) con una captura real, flotando a la
 * derecha del panel. Si la imagen aún no existe, se oculta con gracia (onError).
 */
export function MockupProducto({ mockup }: { mockup: Mockup }) {
  const [oculto, setOculto] = useState(false);
  if (oculto) return null;

  const esVideo = mockup.src.endsWith('.mp4');
  const Contenido = ({ clase }: { clase: string }) =>
    esVideo ? (
      <video src={mockup.src} poster={mockup.poster} muted loop autoPlay playsInline className={clase} />
    ) : (
      <img src={mockup.src} alt="" onError={() => setOculto(true)} className={clase} />
    );

  if (mockup.tipo === 'telefono') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="pointer-events-none absolute right-[7vw] top-1/2 z-[6] hidden -translate-y-1/2 lg:block"
      >
        <div className="relative aspect-[9/19] h-[70vh] overflow-hidden rounded-[2.4rem] border-[7px] border-[#0f1118] bg-black shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)]">
          <Contenido clase="h-full w-full object-cover object-top" />
          <div className="absolute left-1/2 top-2.5 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="pointer-events-none absolute right-[5vw] top-1/2 z-[6] hidden w-[46vw] max-w-2xl -translate-y-1/2 lg:block"
    >
      <div className="overflow-hidden rounded-xl border border-borde bg-carbon shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-2 border-b border-borde bg-carbon2 px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          {mockup.titulo && (
            <span className="ml-3 rounded bg-tinta px-2.5 py-0.5 text-[10px] text-humo">{mockup.titulo}</span>
          )}
        </div>
        <Contenido clase="block w-full" />
      </div>
    </motion.div>
  );
}

/** Ícono de WhatsApp. */
function IconoWA({ clase }: { clase: string }) {
  return (
    <svg viewBox="0 0 24 24" className={clase} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.74-.86-2-.96-.27-.1-.47-.15-.66.15-.2.3-.77.96-.94 1.15-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.18-.24-.57-.48-.5-.66-.5l-.56-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.74-.71 1.98-1.4.24-.68.24-1.27.17-1.4-.07-.13-.27-.2-.56-.35z M12 2a10 10 0 00-8.6 15.06L2 22l5.05-1.32A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.18-1.15l-.3-.18-3 .78.8-2.92-.2-.3A8.2 8.2 0 1112 20.2z" />
    </svg>
  );
}

/** Botón principal (WhatsApp). */
export function BotonWA({ etiqueta = 'Hablemos por WhatsApp', grande = false }: { etiqueta?: string; grande?: boolean }) {
  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      className={
        'group inline-flex items-center gap-2.5 rounded-full bg-oro font-medium text-tinta transition-all hover:bg-oro2 ' +
        (grande ? 'px-7 py-3.5 text-[15px]' : 'px-5 py-2.5 text-sm')
      }
    >
      <IconoWA clase={grande ? 'h-5 w-5' : 'h-4 w-4'} />
      {etiqueta}
    </a>
  );
}

/**
 * CTA de WhatsApp ÉPICO con motion graphics: anillos pulsantes, glow que respira,
 * shimmer y efecto magnético (sigue al cursor). Limpio, sin contornos duros.
 */
export function BotonWAEpico({ etiqueta = 'Hablemos por WhatsApp' }: { etiqueta?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 14 });
  const sy = useSpring(my, { stiffness: 160, damping: 14 });

  function mover(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }
  function salir() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Anillos pulsantes */}
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute inset-0 rounded-full border border-oro/50"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 1.3, ease: 'easeOut' }}
        />
      ))}
      {/* Glow que respira */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full bg-oro blur-2xl"
        animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.15, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Botón magnético */}
      <motion.a
        ref={ref}
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={mover}
        onMouseLeave={salir}
        style={{ x: sx, y: sy }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="relative z-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-br from-oro2 to-oro px-9 py-5 text-lg font-semibold text-tinta shadow-[0_20px_60px_-15px_rgba(201,168,106,0.7)]"
      >
        {/* Shimmer */}
        <motion.span
          className="pointer-events-none absolute inset-0 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent"
          initial={{ x: '-130%' }}
          animate={{ x: '130%' }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
        />
        <IconoWA clase="relative h-6 w-6" />
        <span className="relative">{etiqueta}</span>
      </motion.a>
    </div>
  );
}

/** Chip de stack. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-borde bg-carbon2/60 px-2.5 py-1 text-[11px] text-humo">
      {children}
    </span>
  );
}

/** Etiqueta pequeña (Propio / Cliente / …). */
export function Etiqueta({ children }: { children: ReactNode }) {
  return (
    <span className="text-[10px] font-medium uppercase tracking-widest2 text-oro/90">{children}</span>
  );
}

/** Marco de media: video (autoplay muted loop al hover / en vista) o imagen. */
export function Marco({ media, vertical, alto }: { media: Media; vertical?: boolean; alto?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [cargado, setCargado] = useState(false);
  const aspecto = vertical ? 'aspect-[9/16]' : alto ? 'aspect-[4/3]' : 'aspect-video';

  if (media.tipo === 'video') {
    return (
      <div className={`relative overflow-hidden rounded-xl border border-borde bg-carbon ${aspecto}`}>
        {media.poster && (
          <img
            src={media.poster}
            alt=""
            aria-hidden
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${cargado ? 'opacity-0' : 'opacity-100'}`}
          />
        )}
        <video
          ref={ref}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          onPlaying={() => setCargado(true)}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden rounded-xl border border-borde bg-carbon ${aspecto}`}>
      <img src={media.src} alt="" className="h-full w-full object-cover" loading="lazy" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
    </div>
  );
}
