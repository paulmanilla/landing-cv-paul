import type { Variants } from 'framer-motion';

/** Aparición suave (fade + rise) al entrar en viewport. */
export const aparecer: Variants = {
  oculto: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Contenedor que escalona a sus hijos. */
export const escalonar: Variants = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

/** Props comunes para animar al entrar en vista una sola vez. */
export const enVista = {
  initial: 'oculto' as const,
  whileInView: 'visible' as const,
  viewport: { once: true, margin: '-80px' },
};

/** Configuración de contacto — EDITA aquí tu WhatsApp/correo. */
export const CONTACTO = {
  // ⚠️ Pon tu número real de WhatsApp (formato internacional sin +, ej. 5213312345678)
  whatsapp: '5213300000000',
  mensajeWA: 'Hola Paul, vi tu portafolio y quiero platicar sobre un proyecto de IA.',
  correo: 'paulmanillabello@gmail.com',
};

export function linkWhatsApp(): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(CONTACTO.mensajeWA)}`;
}
