import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { linkWhatsApp } from './motion';
import type { Media } from '../data/proyectos';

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
      <svg viewBox="0 0 24 24" className={grande ? 'h-5 w-5' : 'h-4 w-4'} fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.74-.86-2-.96-.27-.1-.47-.15-.66.15-.2.3-.77.96-.94 1.15-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.18-.24-.57-.48-.5-.66-.5l-.56-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.74-.71 1.98-1.4.24-.68.24-1.27.17-1.4-.07-.13-.27-.2-.56-.35z M12 2a10 10 0 00-8.6 15.06L2 22l5.05-1.32A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.18-1.15l-.3-.18-3 .78.8-2.92-.2-.3A8.2 8.2 0 1112 20.2z" />
      </svg>
      {etiqueta}
    </a>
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
