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

/** Claves de ícono para las capacidades (ver IconoCap en Proyectos.tsx). */
export type IconoCap =
  | 'voz'
  | 'telefono'
  | 'correo'
  | 'agenda'
  | 'archivo'
  | 'grafo'
  | 'ia'
  | 'dinero'
  | 'documento'
  | 'escudo'
  | 'chat'
  | 'publicar'
  | 'musica'
  | 'check'
  | 'local'
  | 'medidor';

/** Una capacidad puntual del proyecto: pocas palabras, verificable. */
export interface Capacidad {
  icono: IconoCap;
  texto: string;
}

export interface ProyectoDestacado {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  /** Qué hace, en puntos cortos con ícono. Regla: solo capacidades que existen HOY. */
  capacidades?: Capacidad[];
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
    id: 'jarvis',
    nombre: 'JARVIS',
    tagline: 'Tu conocimiento entero, respondiendo por voz',
    descripcion:
      'Asistente de voz sobre 4 grafos de conocimiento: recuperación híbrida que cita el archivo fuente, y un enrutador que decide ANTES de buscar. 97 pruebas.',
    stack: ['RAG', 'Embeddings', 'Node.js'],
    capacidades: [
      { icono: 'voz', texto: 'Conversa por voz, en español' },
      { icono: 'grafo', texto: 'Busca en 50k nodos y cita la fuente' },
      { icono: 'correo', texto: 'Lee tu correo, agenda y Drive' },
      { icono: 'telefono', texto: 'Llama para agendar citas' },
      { icono: 'local', texto: 'Corre 100% en tu máquina' },
    ],
    // Video generado con Seedance 2.0 (2026-08-03) a partir de un keyframe fiel a la
    // identidad REAL del orbe (web/orbe.js): anillos cian, marcas de radar y el arco ámbar.
    // Sustituye a `galeria/img/ai-jarvis.jpg`, que era una mascota 3D genérica y contradecía
    // la estética sobria del asistente.
    media: { tipo: 'video', src: `${M}/jarvis/despertar.mp4`, poster: `${M}/jarvis/despertar.jpg` },
    etiqueta: 'Propio · corriendo a diario',
  },
  {
    id: 'landucci',
    nombre: 'Landucci Pizza',
    tagline: 'E-commerce que cobra de verdad',
    descripcion:
      'Webhook de Stripe idempotente contra una restricción única de Postgres: un reintento no vuelve a cobrar. Dinero en centavos, 159 pruebas.',
    stack: ['Next.js 15', 'Stripe', 'Supabase'],
    capacidades: [
      { icono: 'dinero', texto: 'Cobra con tarjeta (Stripe)' },
      { icono: 'escudo', texto: 'Un reintento nunca recobra' },
      { icono: 'check', texto: '159 pruebas en 6 suites' },
      { icono: 'archivo', texto: 'Demo sin conexión' },
    ],
    media: { tipo: 'video', src: `${M}/landucci/sitio-scroll.mp4`, poster: `${M}/landucci/sitio-scroll.jpg` },
    etiqueta: 'Cliente',
    enlace: 'https://landucci-pizza.vercel.app',
  },
  {
    id: 'motor',
    nombre: 'Motor Agéntico',
    tagline: 'Mide y opera todo mi ecosistema de IA',
    descripcion: 'Gasto por modelo, ROI real y mejoras cada mañana. 100% local.',
    stack: ['React', 'Claude API', 'graphify'],
    capacidades: [
      { icono: 'medidor', texto: 'Gasto por modelo, cada mañana' },
      { icono: 'dinero', texto: 'ROI real por proyecto' },
      { icono: 'ia', texto: 'Recomendaciones del director IA' },
      { icono: 'local', texto: '100% local, nada sale' },
    ],
    // El poster sale del propio showcase (primer segundo), para que la imagen fija
    // y el arranque del video coincidan y no haya salto al empezar a reproducir.
    media: { tipo: 'video', src: `${M}/motor/showcase.mp4`, poster: `${M}/motor/showcase.jpg` },
    etiqueta: 'Propio · nuevo',
  },
  {
    id: 'kontly',
    nombre: 'Kontly · Agente Contador',
    tagline: 'Cierre contable de 16 h a 2 h',
    descripcion: 'Descarga del SAT, clasifica con IA y arma pólizas cuadradas.',
    stack: ['Python', 'FastAPI', 'Claude'],
    capacidades: [
      { icono: 'documento', texto: 'Descarga CFDIs del SAT con e.firma' },
      { icono: 'ia', texto: 'Clasifica con IA, sin inventar cuentas' },
      { icono: 'check', texto: 'Pólizas cuadradas al centavo' },
      { icono: 'chat', texto: 'CFO virtual: pregúntale a tus números' },
      { icono: 'escudo', texto: 'Alertas: 32-D, Buzón, EFOS' },
    ],
    media: { tipo: 'video', src: `${M}/kontly/showcase.mp4`, poster: `${M}/kontly/showcase.jpg` },
    etiqueta: 'Cliente · demo vivo',
  },
  {
    id: 'tlaltipac',
    nombre: 'Tlaltipac',
    tagline: 'App de música con IA · deidades mexicas',
    descripcion: 'Eliges una deidad y la IA compone tu canto.',
    stack: ['Next.js', 'Stripe', 'Suno'],
    capacidades: [
      { icono: 'musica', texto: 'Compone tu canto con IA' },
      { icono: 'dinero', texto: 'Tarjeta, OXXO y SPEI' },
      { icono: 'ia', texto: '13 deidades con voz propia' },
    ],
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
  // v3.1: fuera "Generador Chuen" (proyecto en pausa — un portafolio se juzga por su
  // promedio, no por su suma) y fuera "Diseño web cinematográfico" (tagline vaga que
  // repetía a Wirikuta; se queda Wirikuta, que es la pieza concreta).
  {
    id: 'ombu',
    nombre: 'Ombu School',
    tagline: 'Marca + web con venta de fiestas',
    descripcion: 'Personajes IA, sitio, reserva de fiestas con Stripe y agenda.',
    stack: ['Astro', 'Stripe', 'Higgsfield'],
    capacidades: [
      { icono: 'ia', texto: 'Personajes de marca hechos con IA' },
      { icono: 'agenda', texto: 'Reserva fiestas con pago en línea' },
      { icono: 'publicar', texto: 'Sitio bilingüe ES/EN' },
    ],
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
    capacidades: [
      { icono: 'publicar', texto: 'Publica solo, todos los días' },
      { icono: 'ia', texto: 'Diseña y renderiza 70+ piezas' },
      { icono: 'agenda', texto: 'Calendario de 30 días' },
    ],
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
    id: 'wirikuta',
    nombre: 'Wirikuta',
    tagline: 'Retiro ancestral al desierto sagrado',
    descripcion: 'Landing inmersiva para un retiro ceremonial (Casa Bufo): dirección de arte, motion y sonido.',
    stack: ['Next.js', 'Framer Motion', 'GSAP'],
    capacidades: [
      { icono: 'musica', texto: 'Dirección de arte, motion y sonido' },
      { icono: 'publicar', texto: 'Scroll cinemático inmersivo' },
    ],
    // Hero real del sitio (grabado del proyecto Casa Bufo), no un asset suelto.
    // Dura 7.6 s a propósito: el corte anterior (6.5 s) terminaba justo ANTES de que
    // apareciera el venado, que es el remate de la pieza.
    media: { tipo: 'video', src: `${M}/kuranderos/wirikuta-hero.mp4`, poster: `${M}/kuranderos/wirikuta-hero.jpg` },
    etiqueta: 'Propio',
    // enlace: pendiente de la URL en vivo de Wirikuta
  },
  {
    id: 'seguros',
    nombre: 'paulmanilla.com',
    tagline: 'Mi negocio de seguros, operado por software',
    descripcion:
      'Landing, cotizadores y CRM del negocio con el que vivo: el visitante sube su tarjeta de circulación y un worker cotiza en el portal de la aseguradora sin que yo intervenga.',
    capacidades: [
      { icono: 'documento', texto: 'Lee tu tarjeta de circulación con IA' },
      { icono: 'ia', texto: 'Cotiza sola en el portal de GNP' },
      { icono: 'agenda', texto: 'Manda la póliza y da seguimiento' },
      { icono: 'medidor', texto: '11 herramientas para asesores' },
    ],
    stack: ['Next.js', 'Playwright', 'Claude Vision'],
    media: { tipo: 'video', src: `${M}/seguros/hero-monstruo.mp4`, poster: `${M}/seguros/hero-monstruo.jpg` },
    // El producto ES la app: el teléfono va pasando por los cotizadores reales
    mockup: {
      tipo: 'telefono',
      src: `${M}/seguros/cotizador-app.mp4`,
      poster: `${M}/seguros/cotizador-app.jpg`,
    },
    etiqueta: 'Propio · en producción',
    enlace: 'https://www.paulmanilla.com',
  },
  {
    id: 'kuranderos',
    nombre: 'Kuranderos',
    tagline: 'Tienda cinematográfica de medicina ancestral',
    descripcion:
      'Sitio editorial de cacao ceremonial y medicina del desierto, montado como club privado: todos ven la historia, pero el catálogo se desbloquea al registrarse.',
    capacidades: [
      { icono: 'publicar', texto: 'Scroll cinemático con GSAP' },
      { icono: 'escudo', texto: 'Catálogo tras registro (club privado)' },
      { icono: 'dinero', texto: 'Pago dividido: SPEI y tarjeta' },
    ],
    stack: ['Next.js 15', 'React 19', 'GSAP'],
    // El sitio REAL scrolleándose (grabado con Playwright, sin créditos de IA):
    // muestra el producto funcionando, no un render bonito de un chocolate.
    media: { tipo: 'video', src: `${M}/kuranderos/sitio-scroll.mp4`, poster: `${M}/kuranderos/sitio-scroll.jpg` },
    etiqueta: 'Propio',
    enlace: 'https://kuranderos.vercel.app',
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
