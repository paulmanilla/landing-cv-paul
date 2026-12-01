import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { linkWhatsApp } from '../lib/motion';
import { responder } from '../lib/asistente';

type Mensaje = { de: 'bot' | 'yo'; texto: string };

const SALUDO: Mensaje = {
  de: 'bot',
  texto: 'Hola 👋 Soy el asistente de Paul. Escríbeme lo que necesitas para tu negocio o pregúntame por cualquier proyecto.',
};

/** Sugerencias rápidas con respuesta curada (el input libre usa el motor). */
const SUGERENCIAS = [
  { q: '¿Qué hace Paul?', a: 'Construye sistemas de IA que operan negocios reales: agentes, automatizaciones y productos completos, de la idea a producción. Arriba en Proyectos los ves funcionando.' },
  { q: '¿Qué me puedes instalar?', a: 'Agentes que trabajan por ti 24/7, automatización de procesos, funnels que captan clientes solos, asistentes con IA para tu negocio y apps a la medida. Todo en la sección Servicios.' },
  { q: '¿Cuánto cuesta?', a: 'Depende del alcance. Cuéntale tu caso a Paul por WhatsApp y te da un estimado claro, sin compromiso.' },
] as const;

/**
 * Mascota flotante: personaje 3D (marfil con acentos dorados) que flota en la
 * esquina con glow, e invita a abrir el chat. Ligero (webp con alpha, ~35 KB) y
 * respeta prefers-reduced-motion. `activo` intensifica el glow con el chat abierto.
 */
function MascotaAvatar({ activo }: { activo: boolean }) {
  const reducir = useReducedMotion();
  return (
    <div className="relative h-full w-full">
      {/* Glow dorado detrás del personaje */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[46%] h-3/5 w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-oro/30 blur-2xl"
        animate={reducir ? undefined : { opacity: activo ? [0.55, 0.85, 0.55] : [0.35, 0.6, 0.35], scale: [1, 1.14, 1] }}
        transition={{ duration: 3.4, ease: 'easeInOut', repeat: Infinity }}
      />
      {/* Personaje que flota (sube y baja) */}
      <motion.img
        src="media/asistente/mascota.webp"
        alt=""
        draggable={false}
        className="relative z-10 mx-auto h-full w-auto select-none object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
        animate={reducir ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 3.8, ease: 'easeInOut', repeat: Infinity }}
      />
    </div>
  );
}

/**
 * Asistente en la esquina (mascota 3D flotante): llega tras el hero, se aparta en
 * el footer, y abre un chat REAL (input de texto + motor de respuestas local) para
 * platicar de los proyectos y la oferta, con salida directa a WhatsApp.
 */
export default function AsistenteRobot() {
  const ref = useRef<HTMLDivElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abiertoRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const reducir = useReducedMotion();

  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([SALUDO]);
  const [escribiendo, setEscribiendo] = useState(false);
  const [borrador, setBorrador] = useState('');

  // Llega después del hero (al acercarse "Qué hago") y se aparta en el footer.
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const inicio = document.getElementById('quehago') ?? undefined;
      const footer = document.querySelector('#contacto footer') ?? undefined;
      const mm = gsap.matchMedia();

      const startInicio = inicio ? 'top 95%' : () => window.innerHeight * 2.6;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(el, { autoAlpha: 0, y: 28, scale: 0.6 });
        const mostrar = () => gsap.to(el, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)', overwrite: 'auto' });
        const esconder = () => gsap.to(el, { autoAlpha: 0, y: 28, scale: 0.6, duration: 0.4, ease: 'power2.in', overwrite: 'auto' });

        ScrollTrigger.create({ trigger: inicio, start: startInicio, onEnter: mostrar, onLeaveBack: esconder });
        if (footer) {
          ScrollTrigger.create({
            trigger: footer,
            start: 'top bottom',
            onEnter: () => { if (!abiertoRef.current) esconder(); },
            onLeaveBack: mostrar,
          });
        }
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { autoAlpha: 0 });
        const mostrar = () => gsap.set(el, { autoAlpha: 1 });
        const esconder = () => gsap.set(el, { autoAlpha: 0 });
        ScrollTrigger.create({ trigger: inicio, start: startInicio, onEnter: mostrar, onLeaveBack: esconder });
        if (footer) {
          ScrollTrigger.create({
            trigger: footer,
            start: 'top bottom',
            onEnter: () => { if (!abiertoRef.current) esconder(); },
            onLeaveBack: mostrar,
          });
        }
      });
    },
    { scope: ref }
  );

  useEffect(() => {
    const l = listaRef.current;
    if (l) l.scrollTop = l.scrollHeight;
  }, [mensajes, escribiendo]);

  // Al abrir, foco al input para poder escribir de una vez.
  useEffect(() => {
    if (abierto) inputRef.current?.focus();
  }, [abierto]);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function alternar() {
    setAbierto((v) => {
      abiertoRef.current = !v;
      return !v;
    });
  }

  function cerrarConEscape(e: React.KeyboardEvent) {
    if (e.key === 'Escape' && abiertoRef.current) {
      alternar();
      botonRef.current?.focus();
    }
  }

  /** Empuja la pregunta y, tras un beat de "escribiendo", la respuesta. */
  function conversar(pregunta: string, respuesta: string) {
    setMensajes((m) => [...m, { de: 'yo', texto: pregunta }]);
    setEscribiendo(true);
    timeoutRef.current = setTimeout(
      () => {
        setMensajes((m) => [...m, { de: 'bot', texto: respuesta }]);
        setEscribiendo(false);
      },
      reducir ? 150 : 800
    );
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const t = borrador.trim();
    if (!t || escribiendo) return;
    setBorrador('');
    conversar(t, responder(t));
  }

  return (
    <div ref={ref} onKeyDown={cerrarConEscape} className="fixed bottom-4 right-4 z-40 md:bottom-6 md:right-6">
      {/* Mascota — botón que abre el chat. Antes del panel en el DOM (orden de teclado). */}
      <button
        ref={botonRef}
        type="button"
        onClick={alternar}
        aria-expanded={abierto}
        aria-controls="panel-asistente"
        aria-label={abierto ? 'Cerrar asistente' : 'Abrir asistente'}
        className="relative block h-40 w-28 cursor-pointer rounded-2xl transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70 md:h-48 md:w-32"
      >
        <MascotaAvatar activo={abierto} />
      </button>

      {/* Panel de chat */}
      <AnimatePresence>
        {abierto && (
          <motion.div
            ref={panelRef}
            id="panel-asistente"
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducir ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[calc(100%-1rem)] right-0 flex max-h-[70vh] w-[350px] max-w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-borde bg-carbon2/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 border-b border-borde/60 px-4 py-3">
              <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-oro/15 text-sm">🤖</span>
              <div className="leading-tight">
                <div className="text-sm font-medium text-marfil">Asistente de Paul</div>
                <div className="flex items-center gap-1.5 text-[11px] text-humo">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> en línea
                </div>
              </div>
              <button
                type="button"
                onClick={alternar}
                aria-label="Cerrar asistente"
                className="ml-auto rounded p-1 text-humo transition-colors hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Mensajes */}
            <div
              ref={listaRef}
              role="log"
              aria-live="polite"
              aria-label="Conversación con el asistente"
              data-lenis-prevent
              className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3.5 py-4"
            >
              {mensajes.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.de === 'bot'
                      ? 'max-w-[85%] self-start rounded-2xl rounded-bl-md border border-borde/60 bg-carbon px-3.5 py-2.5 text-[13px] leading-relaxed text-marfil/90'
                      : 'max-w-[85%] self-end rounded-2xl rounded-br-md bg-oro/15 px-3.5 py-2.5 text-[13px] leading-relaxed text-marfil'
                  }
                >
                  {m.texto}
                </div>
              ))}
              {escribiendo && (
                <div className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md border border-borde/60 bg-carbon px-3.5 py-3">
                  <span className="sr-only">Escribiendo…</span>
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-humo"
                      animate={reducir ? undefined : { y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Sugerencias (solo al inicio, para no estorbar la conversación) */}
            {mensajes.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-3.5 pb-1">
                {SUGERENCIAS.map((s) => (
                  <button
                    key={s.q}
                    type="button"
                    onClick={() => conversar(s.q, s.a)}
                    className="rounded-full border border-borde bg-tinta px-3 py-1.5 text-xs text-marfil/85 transition-colors hover:border-oro/40 hover:text-marfil focus:outline-none focus-visible:ring-2 focus-visible:ring-oro/70"
                  >
                    {s.q}
                  </button>
                ))}
              </div>
            )}

            {/* Input de texto + enviar */}
            <form onSubmit={enviar} className="flex items-center gap-2 border-t border-borde/60 p-3">
              <label htmlFor="chat-input" className="sr-only">
                Escribe tu pregunta
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={borrador}
                onChange={(e) => setBorrador(e.target.value)}
                placeholder="Escribe tu pregunta…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full border border-borde bg-tinta px-4 py-2.5 text-[13px] text-marfil placeholder:text-humo/70 focus:border-oro/50 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!borrador.trim() || escribiendo}
                aria-label="Enviar"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-oro text-tinta transition-colors hover:bg-oro2 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M22 3L11 14M22 3l-7 19-4-8-8-4 19-7z" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
              </button>
            </form>

            {/* Salida directa */}
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 border-t border-borde/60 py-2.5 text-xs font-medium text-oro transition-colors hover:bg-oro/5 hover:text-oro2"
            >
              ¿Mejor directo? Habla con Paul por WhatsApp →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
