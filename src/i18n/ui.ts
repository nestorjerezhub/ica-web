/**
 * Textos de la interfaz en español e inglés: menú, footer, botones y avisos
 * que se repiten en todo el sitio. El contenido propio de cada página
 * (párrafos, títulos de sección) vive en su página o en src/content/.
 *
 * Para agregar un texto: se crea la clave en "es" y la misma clave en "en".
 * TypeScript avisa si a alguno de los dos idiomas le falta una clave.
 */

export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

const es = {
  // Sitio
  'site.name': 'Iglesias del Casco Antiguo',
  'site.tagline':
    'Templos históricos en el corazón del Casco Antiguo de Panamá, Patrimonio Mundial de la UNESCO.',

  // Accesibilidad
  'a11y.skip': 'Saltar al contenido',
  'a11y.home': 'Iglesias del Casco Antiguo, inicio',
  'a11y.mainNav': 'Principal',
  'a11y.mobileNav': 'Menú móvil',
  'a11y.menuOpen': 'Abrir menú',
  'a11y.menuClose': 'Cerrar menú',
  'a11y.langSwitch': 'Idioma',
  'a11y.email': 'Correo electrónico',
  'a11y.prev': 'Anterior',
  'a11y.next': 'Siguiente',
  'a11y.goTo': 'Ir al grupo',
  'a11y.closePromo': 'Cerrar aviso',
  'a11y.openPromo': 'Ver evento destacado',
  'a11y.unmute': 'Activar sonido',
  'a11y.mute': 'Silenciar',
  'a11y.video': 'Publicación con video',
  'a11y.post': 'Publicación de Instagram',

  // Menú: grupos
  'nav.liturgia': 'Liturgia',
  'nav.visita': 'Visita Cultural',
  'nav.iglesias': 'Iglesias',
  'nav.comunidad': 'Comunidad',

  // Menú: páginas
  'nav.agendaFull': 'Agenda de Celebraciones',
  'nav.agenda': 'Agenda',
  'nav.horariosFull': 'Horarios de Culto',
  'nav.horarios': 'Horarios',
  'nav.servicios': 'Servicios Parroquiales',
  'nav.sacramentos': 'Sacramentos',
  'nav.visitas': 'Visitas Guiadas',
  'nav.historia': 'Historia del Casco Antiguo',
  'nav.museoMerced': 'Museo Orden de la Merced',
  'nav.mirador': 'Mirador San Francisco',
  'nav.arteModerno': 'Museo Arte Moderno',
  'nav.semanaSanta': 'Semana Santa',
  'nav.catedral': 'Catedral Basílica',
  'nav.merced': 'Nuestra Señora de la Merced',
  'nav.sanJose': 'San José',
  'nav.santoDomingo': 'Santo Domingo',
  'nav.sanFrancisco': 'San Francisco de Asís',
  'nav.sanFelipe': 'San Felipe Neri',
  'nav.musica': 'Música',
  'nav.conservacion': 'Conservación',
  'nav.educacion': 'Educación',
  'nav.contacto': 'Contacto',

  // Entradas
  'cta.tickets': 'Entradas',
  'cta.buyTickets': 'Comprar Entradas',

  // Footer
  'footer.visit': 'Visita',
  'footer.churches': 'Iglesias',
  'footer.community': 'Comunidad',
  'footer.contact': 'Contacto',
  'footer.visitas': 'Visitas guiadas',
  'footer.museoMerced': 'Museo de la Merced',
  'footer.historia': 'Historia',
  'footer.merced': 'La Merced',
  'footer.offices': 'Oficinas en la Iglesia Nuestra Señora de la Merced',
  'footer.writeUs': 'Escríbenos →',
  'footer.country': 'Panamá',
  'footer.rights': 'Todos los derechos reservados.',
  'footer.managedBy': 'Gestión digital y comercialización',
  'footer.countryBrand': 'Panamá, Anfitrión del mundo',
  'footer.privacy': 'Privacidad',
  'footer.legal': 'Aviso legal',
  'footer.legalNav': 'Textos legales',

  // Páginas internas
  'crumbs.home': 'Inicio',
  'a11y.breadcrumb': 'Ruta de navegación',
  'a11y.gallery': 'Galería de imágenes',
  'a11y.close': 'Cerrar',
  'section.timeline': 'Cronología',
  'section.gallery': 'Galería',
  'section.details': 'Detalles que no te puedes perder',
  'gallery.hint': 'Toca una imagen para ampliarla',
  'church.book': 'Reservar visita',
  'church.directions': 'Cómo llegar',
  'church.crestOf': 'Escudo de',
  'church.prev': 'Iglesia anterior',
  'church.next': 'Siguiente iglesia',
  'a11y.sections': 'Secciones de la página',
  'a11y.videoPlayer': 'Reproductor de video',
  'hero.cue': 'Descubre',
  'video.watch': 'Ver video',
  'price.from': 'Desde',
  'price.currency': 'USD',
  'cta.buyTicket': 'Comprar entrada',
} as const;

export type UIKey = keyof typeof es;

const en: Record<UIKey, string> = {
  // Site
  'site.name': 'Churches of the Casco Antiguo',
  'site.tagline':
    'Historic churches in the heart of Panama’s Casco Antiguo, a UNESCO World Heritage Site.',

  // Accessibility
  'a11y.skip': 'Skip to content',
  'a11y.home': 'Churches of the Casco Antiguo, home',
  'a11y.mainNav': 'Main',
  'a11y.mobileNav': 'Mobile menu',
  'a11y.menuOpen': 'Open menu',
  'a11y.menuClose': 'Close menu',
  'a11y.langSwitch': 'Language',
  'a11y.email': 'Email',
  'a11y.prev': 'Previous',
  'a11y.next': 'Next',
  'a11y.goTo': 'Go to group',
  'a11y.closePromo': 'Close notice',
  'a11y.openPromo': 'View featured event',
  'a11y.unmute': 'Unmute',
  'a11y.mute': 'Mute',
  'a11y.video': 'Video post',
  'a11y.post': 'Instagram post',

  // Menu: groups
  'nav.liturgia': 'Liturgy',
  'nav.visita': 'Cultural Visit',
  'nav.iglesias': 'Churches',
  'nav.comunidad': 'Community',

  // Menu: pages
  'nav.agendaFull': 'Calendar of Celebrations',
  'nav.agenda': 'Calendar',
  'nav.horariosFull': 'Mass Times',
  'nav.horarios': 'Schedule',
  'nav.servicios': 'Parish Services',
  'nav.sacramentos': 'Sacraments',
  'nav.visitas': 'Guided Tours',
  'nav.historia': 'History of the Casco Antiguo',
  'nav.museoMerced': 'Order of Mercy Museum',
  'nav.mirador': 'San Francisco Lookout',
  'nav.arteModerno': 'Modern Art Museum',
  'nav.semanaSanta': 'Holy Week',
  'nav.catedral': 'Cathedral Basilica',
  'nav.merced': 'Our Lady of Mercy',
  'nav.sanJose': 'San José',
  'nav.santoDomingo': 'Santo Domingo',
  'nav.sanFrancisco': 'San Francisco de Asís',
  'nav.sanFelipe': 'San Felipe Neri',
  'nav.musica': 'Music',
  'nav.conservacion': 'Conservation',
  'nav.educacion': 'Education',
  'nav.contacto': 'Contact',

  // Tickets
  'cta.tickets': 'Tickets',
  'cta.buyTickets': 'Buy Tickets',

  // Footer
  'footer.visit': 'Visit',
  'footer.churches': 'Churches',
  'footer.community': 'Community',
  'footer.contact': 'Contact',
  'footer.visitas': 'Guided tours',
  'footer.museoMerced': 'Merced Museum',
  'footer.historia': 'History',
  'footer.merced': 'La Merced',
  'footer.offices': 'Offices at the Church of Our Lady of Mercy (La Merced)',
  'footer.writeUs': 'Write to us →',
  'footer.country': 'Panama',
  'footer.rights': 'All rights reserved.',
  'footer.managedBy': 'Digital management and sales by',
  'footer.countryBrand': 'Panama, Host to the world',
  'footer.privacy': 'Privacy',
  'footer.legal': 'Legal notice',
  'footer.legalNav': 'Legal information',

  // Inner pages
  'crumbs.home': 'Home',
  'a11y.breadcrumb': 'Breadcrumb',
  'a11y.gallery': 'Image gallery',
  'a11y.close': 'Close',
  'section.timeline': 'Timeline',
  'section.gallery': 'Gallery',
  'section.details': 'Details you can’t miss',
  'gallery.hint': 'Tap an image to enlarge it',
  'church.book': 'Book a visit',
  'church.directions': 'Get directions',
  'church.crestOf': 'Coat of arms of',
  'church.prev': 'Previous church',
  'church.next': 'Next church',
  'a11y.sections': 'Page sections',
  'a11y.videoPlayer': 'Video player',
  'hero.cue': 'Discover',
  'video.watch': 'Watch video',
  'price.from': 'From',
  'price.currency': 'USD',
  'cta.buyTicket': 'Buy ticket',
};

export const ui: Record<Lang, Record<UIKey, string>> = { es, en };
