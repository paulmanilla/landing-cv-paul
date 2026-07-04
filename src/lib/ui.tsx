import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { linkWhatsApp } from './motion';
import type { Media, Mockup } from '../data/proyectos';

/**
 * Mockup de producto (teléfono, navegador o post de Instagram) con una captura o
 * video real, flotando a la derecha del panel. El centrado vertical lo hace un
 * contenedor estático (top-1/2 + -translate-y-1/2), y la animación de entrada un
 * motion.div interno — así el transform animado de Framer no pisa el centrado.
 * Si la imagen aún no existe, se oculta con gracia (onError).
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

  // Envoltorio: posición + centrado vertical estáticos (no animados).
  const Envoltorio = ({ posicion, children }: { posicion: string; children: ReactNode }) => (
    <div className={`pointer-events-none absolute top-1/2 z-[6] hidden -translate-y-1/2 ${posicion}`}>
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: mockup.tipo === 'instagram' ? 1.5 : 0 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );

  if (mockup.tipo === 'telefono') {
    return (
      <Envoltorio posicion="right-[7vw] lg:block">
        <div className="relative aspect-[9/19] h-[68vh] overflow-hidden rounded-[2.4rem] border-[7px] border-[#0f1118] bg-black shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)]">
          <Contenido clase="h-full w-full object-cover object-top" />
          <div className="absolute left-1/2 top-2.5 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </Envoltorio>
    );
  }

  if (mockup.tipo === 'instagram-feed') {
    const imgs = mockup.imagenes ?? [];
    const celdas = Array.from({ length: 9 }, (_, i) => imgs[i % Math.max(1, imgs.length)]);
    const CICLO = 7.5; // s
    return (
      <Envoltorio posicion="right-[7vw] w-[300px] xl:block">
        <div className="relative aspect-[9/19] h-[70vh] overflow-hidden rounded-[2.4rem] border-[7px] border-[#0f1118] bg-black shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)]">
          {/* Pantalla Instagram (perfil) */}
          <div className="flex h-full w-full flex-col bg-white text-[#262626]">
            <div className="h-6 shrink-0 bg-white" />
            {/* Header perfil */}
            <div className="flex items-center gap-3 px-3.5 pb-2">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf)] p-[2.5px]">
                <span className="grid h-full w-full place-items-center rounded-full bg-white">
                  <img src="media/logo/paul.png" alt="" className="h-11 w-11 rounded-full object-contain p-1.5" />
                </span>
              </span>
              <div className="flex flex-1 justify-around text-center">
                {[['+90', 'posts'], ['12.4k', 'seg.'], ['320', 'sig.']].map(([n, l]) => (
                  <div key={l}>
                    <div className="text-[13px] font-semibold leading-none">{n}</div>
                    <div className="mt-0.5 text-[10px] text-[#8e8e8e]">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-3.5 pb-2">
              <div className="text-[12px] font-semibold">{mockup.usuario ?? 'paul.manilla'}</div>
              <div className="text-[11px] leading-tight text-[#3c3c3c]">Seguros · IA · automatización</div>
              <div className="text-[11px] text-[#00376b]">paulmanilla.com</div>
            </div>
            {/* Tabs */}
            <div className="flex border-y border-[#efefef]">
              <div className="flex flex-1 items-center justify-center border-t-2 border-[#262626] py-1.5">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="1.5" />
                  <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <div className="flex flex-1 items-center justify-center py-1.5 text-[#c7c7c7]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M4 4h16v16l-8-5-8 5z" />
                </svg>
              </div>
            </div>
            {/* Grid que se va llenando en automático */}
            <div className="grid flex-1 grid-cols-3 gap-[3px] bg-white p-[3px] content-start">
              {celdas.map((src, i) => {
                const aparece = 0.06 + (i * 0.62) / 9; // fracción del ciclo en que "se publica"
                return (
                  <div key={i} className="relative aspect-square overflow-hidden bg-[#f2f2f2]">
                    <motion.div
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 0.55 }}
                      animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.55, 0.55, 1, 1, 0.9] }}
                      transition={{
                        duration: CICLO,
                        repeat: Infinity,
                        ease: [0.22, 1, 0.36, 1],
                        times: [0, aparece - 0.05, aparece + 0.03, 0.9, 1],
                      }}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </motion.div>
                    {/* Destello dorado al publicarse */}
                    <motion.div
                      className="pointer-events-none absolute inset-0 bg-oro2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0, 0.9, 0] }}
                      transition={{ duration: CICLO, repeat: Infinity, times: [0, aparece - 0.02, aparece + 0.01, aparece + 0.09] }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-2.5 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80" />
        </div>
        {/* Píldora: publicando en automático */}
        <div className="absolute -left-3 -top-3 flex items-center gap-1.5 rounded-full bg-tinta/90 px-3 py-1.5 text-[11px] font-medium text-oro ring-1 ring-oro/30 backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-oro" />
          Publicando en automático
        </div>
      </Envoltorio>
    );
  }

  if (mockup.tipo === 'instagram') {
    return (
      <Envoltorio posicion="right-[7vw] w-[326px] xl:block">
        <div className="relative">
          <div className="overflow-hidden rounded-[14px] bg-white text-[#262626] shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)]">
            {/* Header */}
            <div className="flex items-center gap-2.5 px-3.5 py-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf)] p-[2px]">
                <span className="grid h-full w-full place-items-center rounded-full bg-white">
                  <img src="media/logo/paul.png" alt="" className="h-[26px] w-[26px] rounded-full object-contain p-[3px]" />
                </span>
              </span>
              <div className="flex-1 leading-tight">
                <div className="text-[13px] font-semibold">{mockup.usuario ?? 'paul.manilla'}</div>
                <div className="text-[11px] text-[#8e8e8e]">Guadalajara, México</div>
              </div>
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#262626]" fill="currentColor" aria-hidden>
                <circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" />
              </svg>
            </div>
            {/* Creativo */}
            <div className="aspect-[4/5] w-full overflow-hidden">
              <Contenido clase="h-full w-full object-cover" />
            </div>
            {/* Acciones */}
            <div className="flex items-center px-3.5 pt-2.5 text-[#262626]">
              <svg viewBox="0 0 24 24" className="h-[25px] w-[25px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M12 21C-2 12 4 3.5 12 8c8-4.5 14 4 0 13z" />
              </svg>
              <svg viewBox="0 0 24 24" className="ml-4 h-[25px] w-[25px] -scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M21 11.5a8.5 8.5 0 01-11.9 7.8L3 21l1.7-6.1A8.5 8.5 0 1121 11.5z" />
              </svg>
              <svg viewBox="0 0 24 24" className="ml-4 h-[25px] w-[25px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M22 3L11 14M22 3l-7 19-4-8-8-4 19-7z" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 24 24" className="ml-auto h-[25px] w-[25px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6 3h12v18l-6-4-6 4V3z" strokeLinejoin="round" />
              </svg>
            </div>
            {/* Likes + pie */}
            <div className="px-3.5 pb-3.5 pt-2">
              <div className="text-[13px] font-semibold">1,248 Me gusta</div>
              <p className="mt-1 text-[13px] leading-snug">
                <span className="font-semibold">{mockup.usuario ?? 'paul.manilla'}</span>{' '}
                {mockup.pie ?? ''}
              </p>
              <div className="mt-1.5 text-[10px] uppercase tracking-wide text-[#8e8e8e]">Hace 2 horas</div>
            </div>
          </div>
          {/* Píldora: publicado por el agente */}
          <div className="absolute -left-3 -top-3 flex items-center gap-1.5 rounded-full bg-tinta/90 px-3 py-1.5 text-[11px] font-medium text-oro ring-1 ring-oro/30 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-oro" />
            Publicado por el agente
          </div>
        </div>
      </Envoltorio>
    );
  }

  return (
    <Envoltorio posicion="right-[5vw] w-[46vw] max-w-2xl lg:block">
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
    </Envoltorio>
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

/** Botón de WhatsApp solo-ícono, elegante e integrado (para el nav). */
export function BotonWAIcono() {
  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablemos por WhatsApp"
      className="group inline-flex h-11 w-11 items-center justify-center rounded-full bg-oro text-tinta shadow-[0_10px_30px_-8px_rgba(201,168,106,0.65)] ring-1 ring-white/15 backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-oro2"
    >
      <IconoWA clase="h-5 w-5" />
    </a>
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

/**
 * CTA "increíble" SIN contornos ni rellenos: solo ícono + texto flotando, con
 * aurora de gradiente que gira, glow que respira, anillos que salen del ícono,
 * sheen sobre el texto y efecto magnético. Estilo motion.dev.
 */
export function CTAincreible({ etiqueta = 'Hablemos por WhatsApp' }: { etiqueta?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 12 });
  const sy = useSpring(my, { stiffness: 140, damping: 12 });

  function mover(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.6);
  }
  function salir() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Aurora de gradiente que gira (el "wow", sin forma de botón) */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-24 -z-10 opacity-70"
      >
        <div className="h-full w-full rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(52,211,153,0.45),rgba(34,211,238,0.35),transparent,rgba(201,168,106,0.55),transparent)] blur-[60px]" />
      </motion.div>
      {/* Glow cálido que respira */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.18, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-oro/25 blur-3xl"
      />

      {/* Botón: SIN fondo ni borde — solo ícono + texto */}
      <motion.a
        ref={ref}
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={mover}
        onMouseLeave={salir}
        style={{ x: sx, y: sy }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label={etiqueta}
        className="relative z-10 inline-flex items-center justify-center p-4"
      >
        {/* Solo el ícono, centrado, con anillos que salen */}
        <span className="relative flex h-20 w-20 shrink-0 items-center justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute inset-0 rounded-full border border-oro2/50"
              animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.95, ease: 'easeOut' }}
            />
          ))}
          <IconoWA clase="relative h-12 w-12 text-oro2 drop-shadow-[0_0_14px_rgba(224,196,138,0.75)]" />
        </span>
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
