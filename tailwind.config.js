/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tinta: '#06070b', // fondo casi negro
        carbon: '#0d0f16', // paneles
        carbon2: '#141722', // paneles elevados
        borde: '#20242f',
        marfil: '#ece7db', // texto principal cálido
        humo: '#9a9384', // texto tenue
        oro: '#c9a86a', // acento editorial cálido
        oro2: '#e0c48a',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Display moderno para la marca (hero): Clash Display → Space Grotesk fallback.
        marca: ['"Clash Display"', '"Space Grotesk"', 'Inter', 'sans-serif'],
        // Display condensado ultra-bold para titulares cinéticos gigantes.
        kinetic: ['Anton', '"Archivo Black"', 'Impact', 'sans-serif'],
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
