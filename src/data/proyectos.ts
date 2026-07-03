/**
 * Proyectos del portafolio. Textos BREVES (a la gente no le gusta leer):
 * tagline punchy + una línea. Media optimizada en public/media/.
 */

export interface Media {
  tipo: 'video' | 'imagen';
  src: string;
  poster?: string;
  /** object-position del cover (para encuadrar el rostro/sujeto). */
  objPos?: string;
}

/** Mockup opcional flotando sobre el fondo (captura real del producto). */
export interface Mockup {
  tipo: 'telefono' | 'navegador';
  src: string;
  titulo?: string; // barra del navegador
}

export interface ProyectoDestacado {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  stack: string[];
  media: Media;
  mockup?: Mockup;
  etiqueta: string;
  /** enlace externo (web o repo) si es público — el link animado se agrega después. */
  enlace?: string;
}

export interface ProyectoGrid {
  nombre: string;
  tagline: string;
  descripcion: string;
  stack: string[];
  etiqueta: string;
}

const M = 'media';

export const DESTACADOS: ProyectoDestacado[] = [
  {
    id: 'motor',
    nombre: 'Motor Agéntico',
    tagline: 'Mide y opera todo mi ecosistema de IA',
    descripcion: 'Gasto por modelo, ROI real y mejoras cada mañana. 100% local.',
    stack: ['React', 'Claude API', 'graphify'],
    media: { tipo: 'video', src: `${M}/motor/showcase.mp4`, poster: `${M}/motor/resumen.jpg` },
    etiqueta: 'Propio · nuevo',
  },
  {
    id: 'tlaltipac',
    nombre: 'Tlaltipac',
    tagline: 'App de música con IA · deidades mexicas',
    descripcion: 'Eliges una deidad y la IA compone tu canto.',
    stack: ['Next.js', 'Stripe', 'Suno'],
    media: {
      tipo: 'video',
      src: `${M}/tlaltipac/loop-mictlantecuhtli.mp4`,
      poster: `${M}/tlaltipac/arte-mictlantecuhtli.jpg`,
      objPos: '50% 6%', // mostrar el rostro del personaje
    },
    // mockup del home con Xochipilli — se enchufa cuando esté la captura
    mockup: { tipo: 'telefono', src: `${M}/tlaltipac/app-home.jpg` },
    etiqueta: 'Propio · en producción',
  },
  {
    id: 'chuen',
    nombre: 'Generador Chuen',
    tagline: 'Reels narrados por un avatar IA',
    descripcion: 'Voz y lip-sync de IA, de guion a video.',
    stack: ['Higgsfield', 'ElevenLabs', 'Kling'],
    media: { tipo: 'video', src: `${M}/chuen/presentacion.mp4`, poster: `${M}/chuen/presentacion.jpg`, objPos: '50% 20%' },
    etiqueta: 'Pipeline IA end-to-end',
  },
  {
    id: 'ombu',
    nombre: 'Ombu School',
    tagline: 'Marca completa para una escuela, con IA',
    descripcion: 'Personajes, video, web y venta de fiestas con Stripe.',
    stack: ['Astro', 'Higgsfield', 'Stripe'],
    media: { tipo: 'video', src: `${M}/ombu/personaje-ombu.mp4`, poster: `${M}/ombu/personaje-ombu.jpg` },
    mockup: { tipo: 'navegador', src: `${M}/ombu/sitio-home.jpg`, titulo: 'ombu.school' },
    etiqueta: 'Cliente',
  },
  {
    id: 'redes',
    nombre: 'Agente de Redes',
    tagline: 'Publica mi Instagram solo, a diario',
    descripcion: 'Diseña, renderiza y publica el feed en automático.',
    stack: ['n8n', 'Meta Graph API', 'ffmpeg'],
    media: { tipo: 'imagen', src: `${M}/redes/aspiracional-vida.jpg` },
    etiqueta: 'Propio · en producción',
  },
  {
    id: 'kuranderos',
    nombre: 'Diseño web cinematográfico',
    tagline: 'Sitios de alta gama que no parecen IA',
    descripcion: 'Dirección de arte y motion, calmado y caro.',
    stack: ['Next.js', 'Framer Motion', 'GSAP'],
    media: { tipo: 'imagen', src: `${M}/kuranderos/hero.jpg` },
    etiqueta: 'Propio',
  },
];

export const GRID: ProyectoGrid[] = [
  {
    nombre: 'Agente de CRM (GoHighLevel)',
    tagline: 'Un agente que opera un CRM real',
    descripcion: 'Claude + MCP operando GoHighLevel: triage de ~417 chats de WhatsApp.',
    stack: ['Claude', 'MCP', 'GHL'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'Funnel de seguros',
    tagline: 'Visitas → cotizaciones automáticas',
    descripcion: 'Landing + bots que cotizan en el portal GNP, sin API.',
    stack: ['Next.js', 'Playwright', 'Notion'],
    etiqueta: 'Propio · en producción',
  },
  {
    nombre: 'Inventarios con chat IA',
    tagline: 'SaaS de consignación en tiempo real',
    descripcion: 'Chat IA que registra ventas y lleva la cuenta por cobrar.',
    stack: ['Next.js', 'Supabase', 'Claude'],
    etiqueta: 'Cliente',
  },
  {
    nombre: 'Ruta de Protección',
    tagline: 'Endless runner 3D que capta leads',
    descripcion: 'El escudo es un seguro; jugar enseña la metáfora.',
    stack: ['Three.js', 'Vite'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'Constructor de Páginas',
    tagline: 'CMS visual drag-and-drop',
    descripcion: 'Arrastra bloques y publica con un clic.',
    stack: ['Astro', 'Puck', 'Supabase'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'graphify',
    tagline: 'Grafos de conocimiento de una operación',
    descripcion: 'Código y notas en grafos navegables, sin costo de LLM.',
    stack: ['Embeddings', 'MCP', 'AST'],
    etiqueta: 'Propio',
  },
];
