/**
 * Motor de respuestas del asistente (100% local, sin backend ni LLM). Hace match
 * por palabras clave contra los proyectos y la oferta de Paul y devuelve una
 * respuesta útil; si no reconoce la intención, invita a WhatsApp. La conexión a
 * un LLM real se puede enchufar después reemplazando `responder()`.
 */

interface Intent {
  claves: RegExp;
  respuesta: string;
}

const INTENTS: Intent[] = [
  {
    claves: /(precio|costo|cuesta|cuanto|cobras|tarifa|presupuesto|vale)/,
    respuesta:
      'Depende del alcance — un agente sencillo no cuesta lo mismo que un sistema completo. Cuéntale tu caso a Paul por WhatsApp y te da un estimado claro, sin compromiso.',
  },
  {
    claves: /(agente|hermes|asistente personal|24\/?7|siempre encendido|bot que trabaje)/,
    respuesta:
      'Paul monta agentes que trabajan por ti 24/7 (tipo Hermes): vigilan, responden y ejecutan tareas solos. No un chatbot — un sistema que opera tu negocio mientras te enfocas en lo importante.',
  },
  {
    claves: /(automat|proceso|repetitiv|n8n|flujo|integr|conectar apps|zapier)/,
    respuesta:
      'Automatizo lo que hoy haces a mano: conecto tus apps, datos e IA con n8n y MCP para que reportes, seguimientos y captura corran solos. Lo que te roba horas queda en piloto automático.',
  },
  {
    claves: /(crm|whatsapp|lead|cliente|venta|seguimiento|captar|funnel|pauta|anuncio)/,
    respuesta:
      'Armo funnels que captan y atienden clientes solos: landing + bots que cotizan, contestan WhatsApp y dan seguimiento sin que entres al chat. Ya lo tengo corriendo con seguros; lo monto para tu negocio.',
  },
  {
    claves: /(app|aplicaci|web|sitio|pagina|página|dashboard|plataforma|herramienta|software|saas)/,
    respuesta:
      'Construyo apps y herramientas a la medida —dashboards, portales, productos— sobre tu operación real, de la idea a producción. Software que se usa de verdad, no una demo bonita.',
  },
  {
    claves: /(chat|chatbot|atenci|responder dudas|entrenad|rag)/,
    respuesta:
      'Puedo montarte un asistente con IA como el de esta página, pero entrenado en TU información: resuelve dudas, agenda y vende a tus clientes a cualquier hora.',
  },
  {
    claves: /(contad|kontly|factura|contab|sat|poliza|fiscal)/,
    respuesta:
      'Kontly es el agente contador que hice: descarga del SAT, clasifica con IA y arma pólizas cuadradas — bajó un cierre de 16 h a 2 h. Si tu operación tiene trabajo contable repetitivo, ahí hay proyecto.',
  },
  {
    claves: /(inventario|consigna|stock|cuenta por cobrar)/,
    respuesta:
      'Hice un SaaS de inventarios con chat IA que registra ventas en tiempo real y lleva la cuenta por cobrar sola. Ideal si manejas consignación o stock que hoy llevas en Excel.',
  },
  {
    claves: /(dato|graph|conocimiento|reporte|informacion|información|orden)/,
    respuesta:
      'Ordeno y activo tus datos: grafos de conocimiento, reportes y sistemas que convierten información dispersa en algo consultable y confiable. De caos a decisiones.',
  },
  {
    claves: /(quien|quién|paul|experiencia|trayectoria|obra|ingenier|estudio|confiar)/,
    respuesta:
      'Paul es ingeniero civil (CUCEI) con más de 10 años dirigiendo obra —incluida una torre de 63 departamentos— y usa IA desde 2023; desde 2026 construye a diario con agentes de IA. Su ventaja: cerrar la distancia entre lo que la IA promete y lo que un negocio necesita.',
  },
  {
    claves: /(proyecto|portafolio|ejemplo|que has hecho|qué has hecho|muestra|caso)/,
    respuesta:
      'Arriba en Proyectos están funcionando: el Motor Agéntico, Kontly (contador IA), Tlaltipac (música con IA), el Agente de Redes que publica solo, y más. ¿Alguno en particular te interesa?',
  },
  {
    claves: /(hola|buenas|hey|que tal|qué tal|saludos)/,
    respuesta:
      '¡Hola! 👋 Cuéntame de tu negocio o de lo que necesitas y te digo cómo lo resolvería Paul. También puedes preguntarme por precios o por cualquiera de los proyectos.',
  },
  {
    claves: /(gracias|genial|perfecto|excelente|ok)/,
    respuesta:
      '¡Con gusto! Si quieres, dale al botón verde y platícalo directo con Paul — responde rápido.',
  },
  {
    claves: /(contact|hablar con paul|numero|número|telefono|teléfono|correo|agenda)/,
    respuesta:
      'La vía directa es WhatsApp — toca "Hablar con Paul" aquí abajo y le escribes. Contesta él, no un bot.',
  },
];

const POR_DEFECTO =
  'Buena pregunta. Eso lo aterriza mejor Paul directo — cuéntale por WhatsApp qué necesitas y te dice si se puede y cómo. Mientras, puedes preguntarme por los proyectos, la oferta o precios.';

export function responder(texto: string): string {
  // Quita acentos (incluida la tilde de la ñ → n) para un match tolerante; por
  // eso las `claves` de arriba usan siempre variantes sin acento.
  const t = texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
  for (const intent of INTENTS) {
    if (intent.claves.test(t)) return intent.respuesta;
  }
  return POR_DEFECTO;
}
