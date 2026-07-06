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

/** Mockup del producto que la tarjeta renderiza junto a (o en lugar de) la media. */
export interface Mockup {
  tipo: 'telefono' | 'instagram-feed';
  src: string; // telefono: .mp4 del producto (instagram-feed no lo usa)
  poster?: string; // poster si src es video
  usuario?: string; // handle de Instagram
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

/** Servicio ofertable (la oferta de venta): beneficio primero, sin etiquetas. */
export interface Servicio {
  /** clave del ícono (ver IconoServicio en Servicios.tsx) */
  icono: 'agente' | 'automatizar' | 'app' | 'captar' | 'chat' | 'datos';
  titulo: string;
  gancho: string;
  descripcion: string;
  incluye: string[];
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
    enlace: 'https://tlaltipac.vercel.app',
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
    media: { tipo: 'video', src: `${M}/ombu/personaje-aru.mp4`, poster: `${M}/ombu/personaje-aru.jpg` },
    etiqueta: 'Cliente',
    enlace: 'https://ombu-primary.vercel.app',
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
    // Sitio scroll-cinemático del chocolate de hongos (kuranderos-scroll), el más reciente
    media: { tipo: 'video', src: `${M}/kuranderos/hongos-scroll.mp4`, poster: `${M}/kuranderos/hongos-scroll.jpg` },
    etiqueta: 'Propio',
  },
  {
    id: 'wirikuta',
    nombre: 'Kuranderos · Wirikuta',
    tagline: 'Medicina ancestral que resuena',
    descripcion: 'Sitio scroll-cinemático con tienda: dirección de arte y motion, calmado y ceremonial.',
    stack: ['Next.js', 'Framer Motion', 'GSAP'],
    // Hero real del sitio (grabado del proyecto Kuranderos), no un asset suelto
    media: { tipo: 'video', src: `${M}/kuranderos/wirikuta-hero.mp4`, poster: `${M}/kuranderos/wirikuta-hero.jpg` },
    etiqueta: 'Propio',
    // enlace: pendiente de la URL en vivo de Wirikuta
  },
];

/**
 * La oferta: lo que Paul construye para tu negocio. Beneficio primero, sin
 * etiquetas de "propio/cliente" — cada uno respaldado por proyectos reales.
 */
export const SERVICIOS: Servicio[] = [
  {
    icono: 'agente',
    titulo: 'Un asistente que trabaja por ti',
    gancho: 'Encendido 24/7, sin que estés',
    descripcion:
      'Un agente de IA que vigila, responde y ejecuta tareas mientras te enfocas en lo importante. No un chatbot: un sistema que opera tu negocio.',
    incluye: ['Claude', 'n8n', 'MCP'],
  },
  {
    icono: 'automatizar',
    titulo: 'Automatizo lo que hoy haces a mano',
    gancho: 'El trabajo repetitivo se hace solo',
    descripcion:
      'Conecto tus apps, datos e IA para que reportes, seguimientos y captura corran sin que muevas un dedo. Lo que te roba horas, en piloto automático.',
    incluye: ['n8n', 'MCP', 'Webhooks'],
  },
  {
    icono: 'captar',
    titulo: 'Capto y atiendo clientes en automático',
    gancho: 'Visitas → clientes, sin que entres',
    descripcion:
      'Landing + bots que cotizan, contestan WhatsApp y dan seguimiento solos. Ya lo hago con mi funnel de seguros; lo monto para tu negocio.',
    incluye: ['Playwright', 'GoHighLevel', 'Meta Ads'],
  },
  {
    icono: 'chat',
    titulo: 'Un asistente con IA para tu negocio',
    gancho: 'Un experto tuyo que nunca duerme',
    descripcion:
      'Un chat entrenado en TU información —como el de esta página— que resuelve dudas, agenda y vende a tus clientes a cualquier hora.',
    incluye: ['Claude', 'RAG', 'WhatsApp'],
  },
  {
    icono: 'app',
    titulo: 'Apps y herramientas a tu medida',
    gancho: 'De la idea a producción',
    descripcion:
      'Dashboards, portales y productos construidos sobre tu operación real, no plantillas. Software que se usa de verdad, no una demo bonita.',
    incluye: ['Next.js', 'React', 'Supabase'],
  },
  {
    icono: 'datos',
    titulo: 'Ordeno y activo tus datos',
    gancho: 'De caos a decisiones',
    descripcion:
      'Grafos de conocimiento, reportes y sistemas que convierten tu información dispersa en algo que puedes consultar y en lo que puedes confiar.',
    incluye: ['graphify', 'Embeddings', 'MCP'],
  },
];
