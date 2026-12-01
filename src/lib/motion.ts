/** Configuración de contacto — EDITA aquí tu WhatsApp. */
export const CONTACTO = {
  // WhatsApp real de Paul (formato internacional sin +)
  whatsapp: '5213313301238',
  mensajeWA: 'Hola Paul, vi tu portafolio y quiero platicar sobre un proyecto de IA.',
};

export function linkWhatsApp(): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(CONTACTO.mensajeWA)}`;
}
