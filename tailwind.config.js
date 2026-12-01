/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta v3 (2026-08-03): blanco + azul eléctrico, heredada del sistema de diseño
        // de paulmanilla.com (`SISTEMA_DE_DISENO.md`, la estética del apartado /agentes).
        // Los nombres de token se conservan para no romper las secciones existentes:
        // `tinta` sigue siendo el fondo y `marfil` el texto principal — solo que ahora
        // el fondo es blanco y el texto casi negro. Al tocar una sección, verifica contraste.
        tinta: '#ffffff', // fondo de página (antes casi negro)
        carbon: '#fafbfc', // superficie / paneles
        carbon2: '#f5f6f8', // paneles elevados
        borde: '#eceef2', // borde estándar de tarjeta
        borde2: '#e2e4ea', // borde en hover
        marfil: '#1a1f2e', // texto principal (antes texto claro)
        humo: '#6b7490', // texto tenue
        apagado: '#9ba3b5', // texto muy tenue / placeholders
        secundario: '#4f5672', // texto secundario
        // Acento único: azul eléctrico. `oro`/`oro2` se conservan como alias del azul
        // para que las secciones que aún los usan no queden fuera de paleta.
        azul: '#0057ff',
        azul600: '#0040cc',
        azul100: '#dce7ff',
        azul50: '#eef3ff',
        oro: '#0057ff',
        oro2: '#0040cc',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        marca: ['"DM Serif Display"', 'ui-serif', 'Georgia', 'serif'],
        kinetic: ['"DM Serif Display"', 'ui-serif', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      maxWidth: {
        contenido: '1200px',
      },
    },
  },
  plugins: [],
}
