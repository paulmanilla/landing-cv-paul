/**
 * Ruta ligera por hash para la Galería (sin router). La galería es una "página
 * aparte" a pantalla completa que se abre en #galeria — deep-linkable (ideal para
 * abrirla directo en un iPad al presentar) y con botón atrás del navegador.
 */
import { useEffect, useState } from 'react';

const esGaleria = () =>
  typeof window !== 'undefined' && window.location.hash.replace('#', '') === 'galeria';

/** Abre la galería (agrega entrada al historial → el botón atrás la cierra). */
export function abrirGaleria(): void {
  if (window.location.hash !== '#galeria') window.location.hash = 'galeria';
}

/** Cierra la galería quitando el hash, sin dejar un '#' colgando en la URL. */
export function cerrarGaleria(): void {
  if (window.location.hash === '#galeria') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}

/** Suscribe a si la galería está abierta (reacciona a hash + botón atrás). */
export function useGaleriaAbierta(): boolean {
  const [abierto, setAbierto] = useState(esGaleria);
  useEffect(() => {
    const on = () => setAbierto(esGaleria());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return abierto;
}
