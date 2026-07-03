/**
 * Proyectos del portafolio. Copy tomado de la voz de Paul
 * (Portafolio Paul\DATOS-PORTAFOLIO.json + CAPACIDADES-IA.md).
 * Media optimizada en public/media/ (ver INDICE-MEDIA.json).
 */

export interface Media {
  tipo: 'video' | 'imagen';
  src: string;
  poster?: string;
}

export interface ProyectoDestacado {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  stack: string[];
  media: Media;
  etiqueta: string; // 'Propio' | 'En producción' | 'Cliente' | …
  vertical?: boolean; // media 9:16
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
    tagline: 'Un tablero local que mide y opera todo mi ecosistema de IA',
    descripcion:
      'Dashboard 100% local y solo-lectura que escanea mis transcripts, agentes y memorias: cuánto gasto por modelo, cuánto rinde (ROI real), qué corre ahora mismo y qué mejorar. Incluye "El Sueño", que cada mañana analiza mis últimas 24 h y me deja mejoras accionables.',
    stack: ['React', 'Vite', 'Node', 'Claude API', 'graphify'],
    media: { tipo: 'video', src: `${M}/motor/showcase.mp4`, poster: `${M}/motor/resumen.jpg` },
    etiqueta: 'Propio · nuevo',
  },
  {
    id: 'tlaltipac',
    nombre: 'Tlaltipac',
    tagline: 'Eliges una deidad mexica, escribes tu intención, la IA compone tu canto',
    descripcion:
      'PWA cobrable donde eliges una deidad mexica y la IA te compone un canto medicina personalizado. MVP en producción con Stripe, 354 tests en verde y pipeline audiovisual propio para el universo visual del festival.',
    stack: ['Next.js', 'Supabase', 'Stripe', 'Suno', 'ffmpeg'],
    media: { tipo: 'video', src: `${M}/tlaltipac/loop-mictlantecuhtli.mp4`, poster: `${M}/tlaltipac/arte-mictlantecuhtli.jpg` },
    etiqueta: 'Propio · en producción',
    vertical: true,
  },
  {
    id: 'chuen',
    nombre: 'Generador Chuen',
    tagline: 'Reels narrados por un avatar ancestral, end-to-end con IA',
    descripcion:
      'SaaS que genera reels cinematográficos narrados por un avatar mexica con voz y lip-sync de IA. Pipeline completo: guion → imagen → video → voz → lip-sync → ensamble, monetizado con Stripe y ledger de créditos.',
    stack: ['Next.js', 'Higgsfield', 'ElevenLabs', 'Kling', 'Stripe'],
    media: { tipo: 'video', src: `${M}/chuen/presentacion.mp4`, poster: `${M}/chuen/presentacion.jpg` },
    etiqueta: 'Pipeline IA end-to-end',
    vertical: true,
  },
  {
    id: 'ombu',
    nombre: 'Universo de marca — Ombu School',
    tagline: 'Marca end-to-end para una escuela: personajes IA, video y web',
    descripcion:
      'Universo visual completo para una escuela: cuatro personajes de marca con IA (identidad consistente), video de presentación con voz y lip-sync, sitio web y propuesta SaaS — listos para entregar.',
    stack: ['Astro', 'Higgsfield', 'ElevenLabs', 'Supabase'],
    media: { tipo: 'video', src: `${M}/ombu/personaje-ombu.mp4`, poster: `${M}/ombu/personaje-ombu.jpg` },
    etiqueta: 'Cliente',
    vertical: true,
  },
  {
    id: 'redes',
    nombre: 'Agente de Redes Sociales',
    tagline: 'Una fábrica que diseña, renderiza y publica mi feed a diario, sola',
    descripcion:
      'Motor que diseña, renderiza y publica el feed de Instagram todos los días en automático: render masivo de creativos, host en Vercel y publicación directa por la Meta Graph API con cron. En producción.',
    stack: ['Node', 'Puppeteer', 'n8n', 'Meta Graph API', 'ffmpeg'],
    media: { tipo: 'imagen', src: `${M}/redes/aspiracional-vida.jpg` },
    etiqueta: 'Propio · en producción',
  },
  {
    id: 'kuranderos',
    nombre: 'Diseño web cinematográfico',
    tagline: 'Storefronts editoriales dark-luxury que nunca parecen "AI genérico"',
    descripcion:
      'Sitios cinematográficos de alta gama con un método propio: calmado, controlado, caro. Dirección de arte, motion con Framer Motion / GSAP y tipografía editorial — de la idea al sitio desplegable.',
    stack: ['Next.js', 'Framer Motion', 'GSAP', 'Three.js'],
    media: { tipo: 'imagen', src: `${M}/kuranderos/hero.jpg` },
    etiqueta: 'Propio',
  },
];

export const GRID: ProyectoGrid[] = [
  {
    nombre: 'Agente Contador (Kontly)',
    tagline: 'Cierre contable de 16 h a 2 h por cliente',
    descripcion:
      'Descarga del SAT, clasificación con IA anti-alucinación y pólizas Aspel cuadradas al centavo. 358 tests en verde, corriendo on-premise.',
    stack: ['Python', 'FastAPI', 'Claude', 'Aspel COI'],
    etiqueta: 'Cliente',
  },
  {
    nombre: 'Agente de CRM (GoHighLevel)',
    tagline: 'Un agente que opera y segmenta un CRM de seguros real',
    descripcion:
      'Claude + MCP (36 herramientas) + REST 2.0 operando GoHighLevel: lecturas y escrituras confirmadas, triage de ~417 conversaciones de WhatsApp y sync con Notion.',
    stack: ['Claude', 'MCP', 'GHL', 'Notion'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'Funnel de seguros',
    tagline: 'Convierte visitas en cotizaciones automáticas',
    descripcion:
      'Sitio + motor de leads que capta por producto (autos, GMM, vida…), empuja al CRM y dispara cotizaciones del portal GNP con bots Playwright — sin API oficial.',
    stack: ['Next.js', 'Playwright', 'Notion', 'Meta Ads'],
    etiqueta: 'Propio · en producción',
  },
  {
    nombre: 'Inventarios con chat IA',
    tagline: 'SaaS de consignación con cuenta por cobrar en tiempo real',
    descripcion:
      'Chat IA con tool-use que registra ventas, consulta saldos y ganancias — acciones reales sobre la cuenta por cobrar, con guardrails anti-alucinación.',
    stack: ['Next.js', 'Supabase', 'Claude Haiku'],
    etiqueta: 'Cliente',
  },
  {
    nombre: 'Constructor de Páginas',
    tagline: 'CMS visual drag-and-drop propio',
    descripcion:
      'Arrastra bloques, arma tu página y publícala con un clic. Editor visual (Puck) sobre Astro SSR con persistencia en Supabase y sesiones firmadas.',
    stack: ['Astro', 'Puck', 'Supabase'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'Ruta de Protección',
    tagline: 'Endless runner 3D donde el escudo es un seguro',
    descripcion:
      'Un juego 3D a 60 fps que enseña la metáfora del seguro y captura leads a un webhook del CRM. Prototipo jugable con Three.js.',
    stack: ['Three.js', 'react-three-fiber', 'Vite'],
    etiqueta: 'Propio',
  },
  {
    nombre: 'Rediseño e-commerce premium',
    tagline: 'Precios de mayoreo que bajan en vivo según el carrito',
    descripcion:
      'Storefront cinematográfico con lógica de negocio no trivial: precios por volumen "all-units" unit-testeados, carrito persistente y PDP editorial.',
    stack: ['Next.js', 'Zustand', 'Zod', 'Framer Motion'],
    etiqueta: 'Cliente',
  },
  {
    nombre: 'graphify',
    tagline: 'Grafos de conocimiento de una operación completa',
    descripcion:
      'Convierto código y notas en grafos navegables: god nodes, comunidades e hiperaristas que reconstruyen pipelines reales. Mapeé ~12 agentes y un build de 2 577 archivos solo con AST, sin costo de LLM.',
    stack: ['Embeddings', 'MCP', 'AST'],
    etiqueta: 'Propio',
  },
];
