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

/** Mockup opcional flotando sobre el fondo (captura o video real del producto). */
export interface Mockup {
  tipo: 'telefono' | 'navegador' | 'instagram' | 'instagram-feed';
  src: string; // .jpg/.png o .mp4 (se detecta solo)
  poster?: string; // poster si src es video
  titulo?: string; // barra del navegador
  usuario?: string; // handle de Instagram
  pie?: string; // caption del post de Instagram
  imagenes?: string[]; // instagram-feed: grid que se va llenando en automático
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
    id: 'kontly',
    nombre: 'Kontly · Agente Contador',
    tagline: 'Cierre contable de 16 h a 2 h',
    descripcion: 'Descarga del SAT, clasifica con IA y arma pólizas cuadradas.',
    stack: ['Python', 'FastAPI', 'Claude'],
    media: { tipo: 'video', src: `${M}/kontly/showcase.mp4`, poster: `${M}/kontly/showcase.jpg` },
    etiqueta: 'Cliente · demo vivo',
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
    // mockup: video del tour de la app cambiando de deidad (Xochipilli → Mictlantecuhtli → Tláloc…)
    mockup: { tipo: 'telefono', src: `${M}/tlaltipac/app-swap.mp4`, poster: `${M}/tlaltipac/app-home.jpg` },
    etiqueta: 'Propio · en producción',
  },
  {
    id: 'chuen',
    nombre: 'Generador Chuen',
    tagline: 'Reels narrados por un avatar IA',
    descripcion: 'Voz y lip-sync de IA, de guion a video.',
    stack: ['Higgsfield', 'ElevenLabs', 'Kling'],
    media: { tipo: 'video', src: `${M}/chuen/hero.mp4`, poster: `${M}/chuen/hero.jpg`, objPos: '50% 20%' },
    etiqueta: 'Pipeline IA end-to-end',
  },
  {
    id: 'ombu',
    nombre: 'Ombu School',
    tagline: 'Marca + web con venta de fiestas',
    descripcion: 'Personajes IA, sitio, reserva de fiestas con Stripe y agenda.',
    stack: ['Astro', 'Stripe', 'Higgsfield'],
    media: { tipo: 'video', src: `${M}/ombu/personaje-ombu.mp4`, poster: `${M}/ombu/personaje-ombu.jpg` },
    mockup: { tipo: 'navegador', src: `${M}/ombu/sitio-guardianes.jpg`, titulo: 'ombu-primary.vercel.app/guardianes' },
    etiqueta: 'Cliente',
  },
  {
    id: 'redes',
    nombre: 'Agente de Redes',
    tagline: 'Publica mi Instagram solo, a diario',
    descripcion: 'Diseña, renderiza y publica el feed en automático.',
    stack: ['n8n', 'Meta Graph API', 'ffmpeg'],
    media: { tipo: 'imagen', src: `${M}/paul/ventanal.jpg`, objPos: '32% 42%' },
    mockup: {
      tipo: 'instagram-feed',
      src: '',
      usuario: 'paul.manilla',
      imagenes: [
        `${M}/redes/campana-universidad.jpg`,
        `${M}/redes/aspiracional-vida.jpg`,
        `${M}/paul/oficina.jpg`,
        `${M}/paul/retrato.jpg`,
        `${M}/paul/hero-caminando.jpg`,
        `${M}/paul/headshot.jpg`,
      ],
    },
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
    nombre: 'Hermes',
    tagline: 'Agentes que trabajan 24/7, sin que yo esté',
    descripcion: 'Orquestador en Docker: agentes que vigilan, responden y ejecutan tareas mientras duermo.',
    stack: ['Docker', 'Claude', 'n8n'],
    etiqueta: 'Propio · siempre encendido',
  },
  {
    nombre: 'Automatizaciones a la medida',
    tagline: 'Procesos que corren mientras duermes',
    descripcion: 'Conecto apps, IA y datos con n8n y MCP para que el trabajo repetitivo se haga solo.',
    stack: ['n8n', 'MCP', 'Webhooks'],
    etiqueta: 'Servicio',
  },
  {
    nombre: 'Agente de CRM',
    tagline: 'Un agente que opera GoHighLevel solo',
    descripcion: 'Claude + MCP dan triage a ~417 chats de WhatsApp sin que yo entre.',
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
    tagline: 'Un videojuego 3D que capta leads',
    descripcion: 'Endless runner en el navegador: el escudo es un seguro; jugar enseña la metáfora.',
    stack: ['Three.js', 'Vite', 'WebGL'],
    etiqueta: 'Propio · videojuego',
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
