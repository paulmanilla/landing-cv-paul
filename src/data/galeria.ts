/**
 * Galería de trabajo — curada para presentar a clientes (incluso en iPad).
 * Imágenes y videos optimizados en public/media/. Lo nuevo (rastreado de todos
 * los proyectos) vive en media/galeria/. Orden pensado para impacto y variedad.
 */
export interface ItemGaleria {
  tipo: 'imagen' | 'video';
  src: string;
  poster?: string; // requerido para video
  titulo: string;
  nota: string;
}

const G = 'media/galeria';
const M = 'media';

export const VIDEOS: ItemGaleria[] = [
  { tipo: 'video', src: `${M}/web/paul-scrub.mp4`, poster: `${M}/web/paul-scrub.jpg`, titulo: 'Paul Manilla', nota: 'Retrato en movimiento' },
  { tipo: 'video', src: `${M}/tlaltipac/hero-scrub.mp4`, poster: `${M}/tlaltipac/hero-scrub.jpg`, titulo: 'Tlaltipac', nota: 'Deidad mexica' },
  { tipo: 'video', src: `${G}/vid/auto-morph.mp4`, poster: `${G}/vid/auto-morph.jpg`, titulo: 'Spot de autos', nota: 'Morph VFX · Mustang → T-Rex' },
  { tipo: 'video', src: `${M}/chuen/hero.mp4`, poster: `${M}/chuen/hero.jpg`, titulo: 'Generador Chuen', nota: 'Avatar IA narrado' },
  { tipo: 'video', src: `${G}/vid/chuen-hero.mp4`, poster: `${G}/vid/chuen-hero.jpg`, titulo: 'Generador Chuen', nota: 'Yo soy Chuen · reel' },
  { tipo: 'video', src: `${M}/ombu/hero-school.mp4`, poster: `${M}/ombu/hero-school.jpg`, titulo: 'Ombu School', nota: 'Mundo de marca' },
  { tipo: 'video', src: `${M}/kuranderos/hongos-scroll.mp4`, poster: `${M}/kuranderos/hongos-scroll.jpg`, titulo: 'Web cinematográfica', nota: 'Scroll 3D' },
  { tipo: 'video', src: `${M}/motor/showcase.mp4`, poster: `${M}/motor/showcase.jpg`, titulo: 'Motor Agéntico', nota: 'Dashboard en vivo' },
  { tipo: 'video', src: `${G}/vid/casa-bufo-colores.mp4`, poster: `${G}/vid/casa-bufo-colores.jpg`, titulo: 'Casa Bufo', nota: 'Color cinematográfico' },
  { tipo: 'video', src: `${M}/ombu/personaje-aru.mp4`, poster: `${M}/ombu/personaje-aru.jpg`, titulo: 'Ombu School', nota: 'Personaje Aru' },
  { tipo: 'video', src: `${M}/kontly/showcase.mp4`, poster: `${M}/kontly/showcase.jpg`, titulo: 'Kontly', nota: 'Agente contador' },
  { tipo: 'video', src: `${G}/vid/xochipilli.mp4`, poster: `${G}/vid/xochipilli.jpg`, titulo: 'Tlaltipac', nota: 'Xochipilli · dios de la música' },
  { tipo: 'video', src: `${G}/vid/auto-spot.mp4`, poster: `${G}/vid/auto-spot.jpg`, titulo: 'Spot de autos', nota: 'Comercial final' },
  { tipo: 'video', src: `${M}/chuen/lipsync.mp4`, poster: `${M}/chuen/lipsync.jpg`, titulo: 'Generador Chuen', nota: 'Lipsync · voz IA' },

  // --- Lote 4 (2026-07-26): proyectos que faltaban en el portafolio ---
  { tipo: 'video', src: `${G}/vid/vida-papa-fantasma.mp4`, poster: `${G}/vid/vida-papa-fantasma.jpg`, titulo: 'Spot de Vida', nota: 'Comercial · voz y lipsync IA' },
  { tipo: 'video', src: `${G}/vid/tl-tlaloc.mp4`, poster: `${G}/vid/tl-tlaloc.jpg`, titulo: 'Tlaltipac', nota: 'Tláloc' },
  { tipo: 'video', src: `${G}/vid/kur-rio-chocolate.mp4`, poster: `${G}/vid/kur-rio-chocolate.jpg`, titulo: 'Kuranderos', nota: 'Río de chocolate' },
  // Casa Bufo = dirección de arte. Piezas sin texto de retiro, fechas ni contacto.
  { tipo: 'video', src: `${G}/vid/cb-colibri.mp4`, poster: `${G}/vid/cb-colibri.jpg`, titulo: 'Casa Bufo', nota: 'Colibrí alebrije' },
  { tipo: 'video', src: `${G}/vid/cb-espejo-agua.mp4`, poster: `${G}/vid/cb-espejo-agua.jpg`, titulo: 'Casa Bufo', nota: 'Espejo de agua' },
  { tipo: 'video', src: `${G}/vid/cb-copal.mp4`, poster: `${G}/vid/cb-copal.jpg`, titulo: 'Casa Bufo', nota: 'Copal' },
];

export const IMAGENES: ItemGaleria[] = [
  { tipo: 'imagen', src: `${G}/img/tlaltipac-quetzalcoatl.jpg`, titulo: 'Tlaltipac', nota: 'Quetzalcóatl' },
  { tipo: 'imagen', src: `${G}/img/auto-mustang.jpg`, titulo: 'Spot de autos', nota: 'Mustang' },
  { tipo: 'imagen', src: `${G}/img/ombu-terraza.jpg`, titulo: 'Ombu School', nota: 'Terraza' },
  { tipo: 'imagen', src: `${M}/tlaltipac/arte-mictlantecuhtli.jpg`, titulo: 'Tlaltipac', nota: 'Cartel del festival' },
  { tipo: 'imagen', src: `${M}/kuranderos/03-tienda.png`, titulo: 'Web cinematográfica', nota: 'Kuranderos · tienda' },
  { tipo: 'imagen', src: `${G}/img/agente-hermes.jpg`, titulo: 'Agentes IA', nota: 'Hermes' },
  { tipo: 'imagen', src: `${G}/img/ombu-invierno.jpg`, titulo: 'Ombu School', nota: 'Personaje · Invierno' },
  { tipo: 'imagen', src: `${G}/img/tlaltipac-tonatiuh.jpg`, titulo: 'Tlaltipac', nota: 'Tonatiuh' },
  { tipo: 'imagen', src: `${G}/img/auto-trex.jpg`, titulo: 'Spot de autos', nota: 'T-Rex en la ciudad' },
  { tipo: 'imagen', src: `${M}/motor/proyectos.jpg`, titulo: 'Motor Agéntico', nota: 'Panel de proyectos' },
  { tipo: 'imagen', src: `${G}/img/ombu-patio.jpg`, titulo: 'Ombu School', nota: 'Patio' },
  { tipo: 'imagen', src: `${M}/redes/campana-universidad.jpg`, titulo: 'Agente de Redes', nota: 'Campaña' },
  { tipo: 'imagen', src: `${G}/img/tlaltipac-xochipilli.jpg`, titulo: 'Tlaltipac', nota: 'Xochipilli' },
  { tipo: 'imagen', src: `${M}/kontly/hero.jpg`, titulo: 'Kontly', nota: 'Portada' },
  { tipo: 'imagen', src: `${G}/img/ombu-creativelab.jpg`, titulo: 'Ombu School', nota: 'Creative Lab' },
  { tipo: 'imagen', src: `${G}/img/vida-terraza.jpg`, titulo: 'Creativo · Seguros', nota: 'Vida' },
  { tipo: 'imagen', src: `${G}/img/tlaltipac-huitzilopochtli.jpg`, titulo: 'Tlaltipac', nota: 'Huitzilopochtli' },
  { tipo: 'imagen', src: `${M}/kuranderos/04-reveal.png`, titulo: 'Web cinematográfica', nota: 'Footer reveal' },
  { tipo: 'imagen', src: `${G}/img/agente-dali.jpg`, titulo: 'Agentes IA', nota: 'Dalí' },
  { tipo: 'imagen', src: `${G}/img/ombu-aru.jpg`, titulo: 'Ombu School', nota: 'Aru · diseño de personaje' },
  { tipo: 'imagen', src: `${M}/motor/roi.jpg`, titulo: 'Motor Agéntico', nota: 'ROI' },
  { tipo: 'imagen', src: `${G}/img/tlaltipac-chalchiuhtlicue.jpg`, titulo: 'Tlaltipac', nota: 'Chalchiuhtlicue' },
  { tipo: 'imagen', src: `${M}/ombu/sitio-fiestas.jpg`, titulo: 'Ombu School', nota: 'Reserva de fiestas' },
  { tipo: 'imagen', src: `${G}/img/retiro-valle.jpg`, titulo: 'Creativo · Seguros', nota: 'Retiro' },
  { tipo: 'imagen', src: `${M}/kuranderos/02-journey-2.png`, titulo: 'Web cinematográfica', nota: 'Kuranderos · recorrido' },
  { tipo: 'imagen', src: `${M}/redes/aspiracional-vida.jpg`, titulo: 'Agente de Redes', nota: 'Aspiracional' },
  { tipo: 'imagen', src: `${M}/kontly/05.jpg`, titulo: 'Kontly', nota: 'Interfaz' },
  { tipo: 'imagen', src: `${M}/ombu/sitio-guardianes.jpg`, titulo: 'Ombu School', nota: 'Sitio web' },

  // --- Lote 2: más imágenes rastreadas en proyectos ---
  { tipo: 'imagen', src: `${G}/img/ar-auto-cochera.jpg`, titulo: 'Agente de Redes', nota: 'Auto · cochera' },
  { tipo: 'imagen', src: `${G}/img/ar-auto-familia.jpg`, titulo: 'Agente de Redes', nota: 'Auto · familia' },
  { tipo: 'imagen', src: `${G}/img/ar-gmm-ultrasonido.jpg`, titulo: 'Agente de Redes', nota: 'GMM · estudio' },
  { tipo: 'imagen', src: `${G}/img/ar-gmm-chequeo.jpg`, titulo: 'Agente de Redes', nota: 'GMM · chequeo' },
  { tipo: 'imagen', src: `${G}/img/ar-gmm-manana.jpg`, titulo: 'Agente de Redes', nota: 'GMM · mañana' },
  { tipo: 'imagen', src: `${G}/img/ar-patrim.jpg`, titulo: 'Agente de Redes', nota: 'Patrimonial' },
  { tipo: 'imagen', src: `${G}/img/ar-vida-desayuno.jpg`, titulo: 'Agente de Redes', nota: 'Vida · Polanco' },
  { tipo: 'imagen', src: `${G}/img/ar-vida-padrebebe.jpg`, titulo: 'Agente de Redes', nota: 'Vida · padre' },

  { tipo: 'imagen', src: `${G}/img/tl-mictlantecuhtli.jpg`, titulo: 'Tlaltipac', nota: 'Mictlantecuhtli' },
  { tipo: 'imagen', src: `${G}/img/tl-ometeotl.jpg`, titulo: 'Tlaltipac', nota: 'Ometéotl' },
  { tipo: 'imagen', src: `${G}/img/tl-xipe.jpg`, titulo: 'Tlaltipac', nota: 'Xipe Tótec' },
  { tipo: 'imagen', src: `${G}/img/tl-xiuhtecuhtli.jpg`, titulo: 'Tlaltipac', nota: 'Xiuhtecuhtli' },

  { tipo: 'imagen', src: `${G}/img/ombu-classrooms.jpg`, titulo: 'Ombu School', nota: 'Aulas' },
  { tipo: 'imagen', src: `${G}/img/ombu-library.jpg`, titulo: 'Ombu School', nota: 'Biblioteca' },
  { tipo: 'imagen', src: `${G}/img/ombu-danceroom.jpg`, titulo: 'Ombu School', nota: 'Salón de danza' },
  { tipo: 'imagen', src: `${G}/img/ombu-stem.jpg`, titulo: 'Ombu School', nota: 'STEM' },
  { tipo: 'imagen', src: `${G}/img/ombu-playground.jpg`, titulo: 'Ombu School', nota: 'Patio de juegos' },
  { tipo: 'imagen', src: `${G}/img/ombu-primary.jpg`, titulo: 'Ombu School', nota: 'Primaria' },
  { tipo: 'imagen', src: `${G}/img/ombu-otono.jpg`, titulo: 'Ombu School', nota: 'Personaje · Otoño' },
  { tipo: 'imagen', src: `${G}/img/ombu-yvy.jpg`, titulo: 'Ombu School', nota: 'Personaje Yvy' },
  { tipo: 'imagen', src: `${G}/img/ombu-ombi.jpg`, titulo: 'Ombu School', nota: 'Personaje Ombi' },

  // --- Lote 3: Agentes IA, Chuen, Spot de autos ---
  { tipo: 'imagen', src: `${G}/img/ai-ada.jpg`, titulo: 'Agentes IA', nota: 'Ada' },
  { tipo: 'imagen', src: `${G}/img/ai-jarvis.jpg`, titulo: 'Agentes IA', nota: 'Jarvis' },
  { tipo: 'imagen', src: `${G}/img/ai-atlas.jpg`, titulo: 'Agentes IA', nota: 'Atlas' },
  { tipo: 'imagen', src: `${G}/img/ai-cortana.jpg`, titulo: 'Agentes IA', nota: 'Cortana' },
  { tipo: 'imagen', src: `${G}/img/ai-midas.jpg`, titulo: 'Agentes IA', nota: 'Midas' },
  { tipo: 'imagen', src: `${G}/img/ai-perla.jpg`, titulo: 'Agentes IA', nota: 'Perla' },
  { tipo: 'imagen', src: `${G}/img/ai-titanio.jpg`, titulo: 'Agentes IA', nota: 'Titanio' },
  { tipo: 'imagen', src: `${G}/img/ai-couture.jpg`, titulo: 'Agentes IA', nota: 'Couture' },
  { tipo: 'imagen', src: `${G}/img/ai-orquestador.jpg`, titulo: 'Agentes IA', nota: 'Orquestador' },

  { tipo: 'imagen', src: `${G}/img/ch-hero.jpg`, titulo: 'Generador Chuen', nota: 'Yo soy Chuen' },
  { tipo: 'imagen', src: `${G}/img/ch-baculo-cielo.jpg`, titulo: 'Generador Chuen', nota: 'Báculo al cielo' },
  { tipo: 'imagen', src: `${G}/img/ch-meditacion.jpg`, titulo: 'Generador Chuen', nota: 'Meditación' },
  { tipo: 'imagen', src: `${G}/img/ch-serpiente.jpg`, titulo: 'Generador Chuen', nota: 'Serpiente' },
  { tipo: 'imagen', src: `${G}/img/ch-templo.jpg`, titulo: 'Generador Chuen', nota: 'Templo' },
  { tipo: 'imagen', src: `${G}/img/ch-baculo-fuego.jpg`, titulo: 'Generador Chuen', nota: 'Báculo de fuego' },
  { tipo: 'imagen', src: `${G}/img/ch-portal.jpg`, titulo: 'Generador Chuen', nota: 'Portal' },

  { tipo: 'imagen', src: `${G}/img/auto-mujer.jpg`, titulo: 'Spot de autos', nota: 'Mujer' },
  { tipo: 'imagen', src: `${G}/img/auto-trex2.jpg`, titulo: 'Spot de autos', nota: 'Morph · piezas al aire' },
  { tipo: 'imagen', src: `${G}/img/auto-ciudad.jpg`, titulo: 'Spot de autos', nota: 'Ciudad' },

  // --- Lote 4 (2026-07-26): proyectos que faltaban en el portafolio ---
  // Herramientas que generan leads (cambia el registro: no solo diseño, producto)
  { tipo: 'imagen', src: `${G}/img/fs-calculadora-isr.jpg`, titulo: 'Funnel de seguros', nota: 'Calculadora de ISR' },
  { tipo: 'imagen', src: `${G}/img/fs-retiro-ipad.jpg`, titulo: 'Calculadora de Retiro', nota: 'Dashboard en iPad' },
  // Marca y producto de Kuranderos (antes solo aparecía como capturas de sitio)
  { tipo: 'imagen', src: `${G}/img/kur-bombon.jpg`, titulo: 'Kuranderos', nota: 'Bombón · macro' },
  { tipo: 'imagen', src: `${G}/img/kur-barras.jpg`, titulo: 'Kuranderos', nota: 'Barras de colores' },
  { tipo: 'imagen', src: `${G}/img/kur-editor.jpg`, titulo: 'Kuranderos', nota: 'Editor de capas' },
  // Casa Bufo = dirección de arte (sin texto de retiro, fechas ni contacto)
  { tipo: 'imagen', src: `${G}/img/cb-colibri-flor.jpg`, titulo: 'Casa Bufo', nota: 'Colibrí en flor' },
  { tipo: 'imagen', src: `${G}/img/cb-venado-fuego.jpg`, titulo: 'Casa Bufo', nota: 'Venado de fuego' },
  { tipo: 'imagen', src: `${G}/img/cb-desierto.jpg`, titulo: 'Casa Bufo', nota: 'Desierto al amanecer' },
  // Verticales y proyectos nuevos
  { tipo: 'imagen', src: `${G}/img/moon-hero.jpg`, titulo: 'Moon Lashes', nota: 'Hero de marca' },
  { tipo: 'imagen', src: `${G}/img/relevo-entrega.jpg`, titulo: 'Spot El Relevo', nota: 'La entrega' },
  { tipo: 'imagen', src: `${G}/img/creativos-poster.jpg`, titulo: 'Generador de Creativos', nota: 'Póster editorial' },
  { tipo: 'imagen', src: `${G}/img/tlapp-carta.jpg`, titulo: 'Tlaltipac App', nota: 'Carta de deidad' },
  { tipo: 'imagen', src: `${G}/img/juego-menu.jpg`, titulo: 'Ruta de Protección', nota: 'Menú del juego' },
  { tipo: 'imagen', src: `${G}/img/paul-retrato.jpg`, titulo: 'Paul Manilla', nota: 'Retrato ilustrado' },

  // --- Landucci Pizza: app de venta en producción (landucci-pizza.vercel.app) ---
  // El mockup va primero: es la pieza que resume el proyecto de un golpe.
  { tipo: 'imagen', src: `${G}/img/landucci-mockup.jpg`, titulo: 'Landucci Pizza', nota: 'App de pedidos · mockup' },
  { tipo: 'imagen', src: `${G}/img/landucci-detalle.jpg`, titulo: 'Landucci Pizza', nota: 'Arma tu pizza' },
  { tipo: 'imagen', src: `${G}/img/landucci-hero.jpg`, titulo: 'Landucci Pizza', nota: 'Hero a la leña' },
  { tipo: 'imagen', src: `${G}/img/landucci-tablero.jpg`, titulo: 'Landucci Pizza', nota: 'Tablero del dueño' },
  // --- Lote 5 (2026-07-27): mas material para los proyectos flacos ---
  // Landucci Pizza
  { tipo: 'imagen', src: `${G}/img/landucci-margarita-clasica.jpg`, titulo: 'Landucci Pizza', nota: 'Margarita clasica' },
  { tipo: 'imagen', src: `${G}/img/landucci-dasha-pepperoni.jpg`, titulo: 'Landucci Pizza', nota: 'Dasha pepperoni' },
  { tipo: 'imagen', src: `${G}/img/landucci-blanquita-base-ricotta.jpg`, titulo: 'Landucci Pizza', nota: 'Blanquita base ricotta' },
  { tipo: 'imagen', src: `${G}/img/landucci-mily-pesto-verde.jpg`, titulo: 'Landucci Pizza', nota: 'Mily pesto verde' },
  { tipo: 'imagen', src: `${G}/img/landucci-diana-postre-fresas.jpg`, titulo: 'Landucci Pizza', nota: 'Diana postre fresas' },
  // Tlaltipac App
  { tipo: 'imagen', src: `${G}/img/tla-carta-deidad-web.jpg`, titulo: 'Tlaltipac App', nota: 'Carta deidad web' },
  { tipo: 'imagen', src: `${G}/img/tla-reproductor-movil-glass.jpg`, titulo: 'Tlaltipac App', nota: 'Reproductor movil glass' },
  { tipo: 'imagen', src: `${G}/img/tla-reverso-de-carta.jpg`, titulo: 'Tlaltipac App', nota: 'Reverso de carta' },
  { tipo: 'imagen', src: `${G}/img/tla-carta-ehecatl.jpg`, titulo: 'Tlaltipac App', nota: 'Carta Ehecatl' },
  { tipo: 'imagen', src: `${G}/img/tla-carta-tezcatlipoca.jpg`, titulo: 'Tlaltipac App', nota: 'Carta Tezcatlipoca' },
  { tipo: 'imagen', src: `${G}/img/tla-arte-plan-ritual.jpg`, titulo: 'Tlaltipac App', nota: 'Arte plan Ritual' },
  // Creativo · Seguros
  { tipo: 'imagen', src: `${G}/img/cs-portada-urgencias-gmm.jpg`, titulo: 'Creativo · Seguros', nota: 'portada urgencias GMM' },
  { tipo: 'imagen', src: `${G}/img/cs-silla-vacia-corporativo.jpg`, titulo: 'Creativo · Seguros', nota: 'silla vacia corporativo' },
  { tipo: 'imagen', src: `${G}/img/cs-infografia-nueve-de-diez.jpg`, titulo: 'Creativo · Seguros', nota: 'infografia nueve de diez' },
  { tipo: 'imagen', src: `${G}/img/cs-editorial-hogar-familia.jpg`, titulo: 'Creativo · Seguros', nota: 'editorial HOGAR familia' },
  { tipo: 'imagen', src: `${G}/img/cs-editorial-meta-graduacion.jpg`, titulo: 'Creativo · Seguros', nota: 'editorial META graduacion' },
  // Funnel de seguros
  { tipo: 'imagen', src: `${G}/img/fs-portada-tipografica-afore.jpg`, titulo: 'Funnel de seguros', nota: 'portada tipografica AFORE' },
  { tipo: 'imagen', src: `${G}/img/fs-barra-brecha-30-70.jpg`, titulo: 'Funnel de seguros', nota: 'barra brecha 30/70' },
  { tipo: 'imagen', src: `${G}/img/fs-portada-patrimonio-oficina.jpg`, titulo: 'Funnel de seguros', nota: 'portada patrimonio oficina' },
  { tipo: 'imagen', src: `${G}/img/fs-escribiendo-en-escritorio.jpg`, titulo: 'Funnel de seguros', nota: 'escribiendo en escritorio' },
  { tipo: 'imagen', src: `${G}/img/fs-tablero-en-tablet.jpg`, titulo: 'Funnel de seguros', nota: 'tablero en tablet' },
  { tipo: 'imagen', src: `${G}/img/fs-acceso-para-agentes.jpg`, titulo: 'Funnel de seguros', nota: 'acceso para agentes' },
  // Calculadora de Retiro
  { tipo: 'imagen', src: `${G}/img/cr-hero-verde-escritorio.jpg`, titulo: 'Calculadora de Retiro', nota: 'hero verde escritorio' },
  { tipo: 'imagen', src: `${G}/img/cr-resultado-paso-dos.jpg`, titulo: 'Calculadora de Retiro', nota: 'resultado paso dos' },
  { tipo: 'imagen', src: `${G}/img/cr-portada-afore-oscura.jpg`, titulo: 'Calculadora de Retiro', nota: 'portada AFORE oscura' },
  { tipo: 'imagen', src: `${G}/img/cr-carta-al-futuro.jpg`, titulo: 'Calculadora de Retiro', nota: 'carta al futuro' },
  { tipo: 'imagen', src: `${G}/img/cr-fold-olivo-movil.jpg`, titulo: 'Calculadora de Retiro', nota: 'fold olivo movil' },
  { tipo: 'imagen', src: `${G}/img/cr-grafica-proyeccion-ahorro.jpg`, titulo: 'Calculadora de Retiro', nota: 'grafica proyeccion ahorro' },
  // Spot El Relevo
  { tipo: 'imagen', src: `${G}/img/rel-umbral-con-sobre.jpg`, titulo: 'Spot El Relevo', nota: 'umbral con sobre' },
  { tipo: 'imagen', src: `${G}/img/rel-escenario-de-ballet.jpg`, titulo: 'Spot El Relevo', nota: 'escenario de ballet' },
  { tipo: 'imagen', src: `${G}/img/rel-birrete-al-aire.jpg`, titulo: 'Spot El Relevo', nota: 'birrete al aire' },
  { tipo: 'imagen', src: `${G}/img/rel-sala-anuncio-embarazo.jpg`, titulo: 'Spot El Relevo', nota: 'sala anuncio embarazo' },
  { tipo: 'imagen', src: `${G}/img/rel-hospital-tomando-mano.jpg`, titulo: 'Spot El Relevo', nota: 'hospital tomando mano' },
  { tipo: 'imagen', src: `${G}/img/rel-abrazo-madre-hija.jpg`, titulo: 'Spot El Relevo', nota: 'abrazo madre hija' },
  // Generador de Creativos
  { tipo: 'imagen', src: `${G}/img/gc-portada-carrusel-reloj.jpg`, titulo: 'Generador de Creativos', nota: 'portada carrusel reloj' },
  { tipo: 'imagen', src: `${G}/img/gc-slide-dia-a-dia.jpg`, titulo: 'Generador de Creativos', nota: 'slide dia a dia' },
  { tipo: 'imagen', src: `${G}/img/gc-slide-por-que-conmigo.jpg`, titulo: 'Generador de Creativos', nota: 'slide por que conmigo' },
  // Ruta de Protección
  { tipo: 'imagen', src: `${G}/img/rp-gameplay-modo-auto.jpg`, titulo: 'Ruta de Protección', nota: 'gameplay modo auto' },
  { tipo: 'imagen', src: `${G}/img/rp-gameplay-modo-moto.jpg`, titulo: 'Ruta de Protección', nota: 'gameplay modo moto' },
  { tipo: 'imagen', src: `${G}/img/rp-a-pie-con-gato.jpg`, titulo: 'Ruta de Protección', nota: 'a pie con gato' },
  { tipo: 'imagen', src: `${G}/img/rp-hud-63-metros.jpg`, titulo: 'Ruta de Protección', nota: 'HUD 63 metros' },
  { tipo: 'imagen', src: `${G}/img/rp-galeria-de-obstaculos.jpg`, titulo: 'Ruta de Protección', nota: 'galeria de obstaculos' },

];

/** Item plano para el anillo/archivo y la cuadrícula. */
export interface Sliver {
  src: string;
  titulo: string;
  nota: string;
}

/** Pool combinado (imágenes + posters de video) para el anillo y la cuadrícula. */
export const POOL_GALERIA: Sliver[] = [
  ...IMAGENES.map((i) => ({ src: i.src, titulo: i.titulo, nota: i.nota })),
  ...VIDEOS.filter((v) => v.poster).map((v) => ({ src: v.poster!, titulo: v.titulo, nota: v.nota })),
];

/** Proyectos únicos (para los chips de filtro), en orden de aparición. */
export const PROYECTOS: string[] = Array.from(new Set(POOL_GALERIA.map((p) => p.titulo)));
