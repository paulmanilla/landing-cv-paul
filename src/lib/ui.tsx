import { useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { linkWhatsApp } from './motion';

/**
 * Pantalla de Instagram (perfil) cuyo grid se va llenando "en automático".
 * En <lg se oculta el chrome del perfil (status/header/usuario): en marcos
 * chicos solo caben tabs + grid, que es donde vive el producto.
 */
export function PantallaInstagramFeed({
  usuario = 'paul.manilla',
  imagenes = [],
}: {
  usuario?: string;
  imagenes?: string[];
}) {
  const reducirMotion = useReducedMotion();
  const celdas = Array.from({ length: 9 }, (_, i) => imagenes[i % Math.max(1, imagenes.length)]);
  const CICLO = 7.5; // s

  return (
    <div className="flex h-full w-full flex-col bg-white text-[#262626]">
      <div className="hidden h-4 shrink-0 bg-white lg:block" />
      {/* Header perfil (solo lg+) */}
      <div className="hidden items-center gap-3 px-3.5 pb-1.5 lg:flex">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf)] p-[2.5px]">
          <span className="grid h-full w-full place-items-center rounded-full bg-white">
            <img src="media/logo/paul.png" alt="" className="h-8 w-8 rounded-full object-contain p-1" />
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
      <div className="hidden px-3.5 pb-1.5 lg:block">
        <div className="text-[12px] font-semibold">{usuario}</div>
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
      <div className="grid flex-1 grid-cols-3 content-start gap-[3px] bg-white p-[3px]">
        {celdas.map((src, i) => {
          const aparece = 0.06 + (i * 0.62) / 9; // fracción del ciclo en que "se publica"
          return (
            <div key={i} className="relative aspect-square overflow-hidden bg-[#f2f2f2]">
              {reducirMotion ? (
                /* Reducir movimiento: grid lleno y estático, sin loop ni destellos */
                <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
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
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Ícono de WhatsApp. */
export function IconoWA({ clase }: { clase: string }) {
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

/**
 * CTA circular de WhatsApp para el cierre: SOLO el círculo dorado con el
 * ícono — magnético y con hover sutil, sin texto ni ornamentos.
 */
export function BotonWACirculo() {
  const ref = useRef<HTMLAnchorElement>(null);
  const reducir = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 16 });
  const sy = useSpring(my, { stiffness: 180, damping: 16 });

  function mover(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }
  function salir() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp"
      onMouseMove={reducir ? undefined : mover}
      onMouseLeave={reducir ? undefined : salir}
      style={reducir ? undefined : { x: sx, y: sy }}
      whileHover={reducir ? undefined : { scale: 1.08 }}
      whileTap={reducir ? undefined : { scale: 0.95 }}
      className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-oro text-tinta shadow-[0_22px_60px_-18px_rgba(201,168,106,0.65)] transition-colors hover:bg-oro2 md:h-24 md:w-24"
    >
      <IconoWA clase="h-9 w-9 md:h-10 md:w-10" />
    </motion.a>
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


/**
 * Botón de ÍCONO con anillo de energía — el patrón que Paul pidió: "iconos bien
 * identificables pero sin el botón alrededor, mejor el círculo de energía".
 *
 * Sin caja ni píldora: solo el ícono, un anillo cónico que gira despacio y se
 * intensifica al pasar el cursor, y la etiqueta debajo (un ícono sin palabra no
 * se entiende en un CTA). Todo CSS — nada de canvas ni partículas.
 */
export function BotonIconoEnergia({
  href,
  onClick,
  etiqueta,
  titulo,
  children,
  externo,
  descarga,
}: {
  href?: string;
  onClick?: () => void;
  etiqueta: string;
  titulo?: string;
  children: ReactNode;
  externo?: boolean;
  descarga?: boolean;
}) {
  const contenido = (
    <>
      <span className="relative grid h-14 w-14 place-items-center">
        {/* Anillo de energía: gradiente cónico girando, enmascarado a un aro fino. */}
        <span
          aria-hidden
          className="aura-anillo absolute inset-0 rounded-full opacity-70 transition-opacity duration-300 group-hover/ico:opacity-100"
        />
        {/* Resplandor que respira detrás del ícono */}
        <span
          aria-hidden
          className="absolute inset-1.5 rounded-full bg-azul/5 blur-[6px] transition-colors duration-300 group-hover/ico:bg-azul/15"
        />
        <span className="relative text-marfil transition-colors duration-300 group-hover/ico:text-azul">
          {children}
        </span>
      </span>
      <span className="text-[12.5px] font-medium text-secundario transition-colors duration-300 group-hover/ico:text-marfil">
        {etiqueta}
      </span>
    </>
  );

  const clases =
    'group/ico flex flex-col items-center gap-2 rounded-2xl px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-azul/40 focus-visible:ring-offset-2';

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={clases} title={titulo ?? etiqueta}>
        {contenido}
      </button>
    );
  }
  return (
    <a
      href={href}
      className={clases}
      title={titulo ?? etiqueta}
      {...(descarga ? { download: '' } : {})}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {contenido}
    </a>
  );
}
