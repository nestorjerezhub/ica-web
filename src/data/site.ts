/**
 * Datos generales del sitio: contactos, redes y enlaces externos.
 * Los horarios (misas, visitas y oficina) están en src/data/schedule.ts.
 *
 * Fuente: documento "Actualización de datos para pág web" de la clienta (noviembre 2026).
 * Cualquier cambio de teléfono o correo se hace aquí y se refleja en todo el sitio.
 */
import type { Lang } from '../i18n/ui';

/** Teléfono para mostrar y su versión para enlaces tel: o wa.me */
interface Phone {
  display: string;
  link: string;
}

export const contact = {
  /** Secretaría General de las Iglesias del Casco Antiguo */
  phone: { display: '+507 228-7787', link: '+5072287787' } satisfies Phone,
  phonesExtra: [
    { display: '502-4947', link: '+5075024947' },
    { display: '502-4948', link: '+5075024948' },
  ] satisfies Phone[],
  whatsapp: { display: '6840-6950', link: '50768406950' } satisfies Phone,
  email: 'informacion@icapanama.org',
  emailAdmin: 'admin@icapanama.org',

  /** Contactos por área */
  visits: {
    /** Visitas guiadas y grupos */
    email: 'museomerced@mercedpanama.org',
    whatsapp: { display: '+507 6739-3286', link: '50767393286' } satisfies Phone,
  },
  /** Grupos escolares y Museo de la Merced */
  schoolsEmail: 'katherine.gomez@mercedpanama.org',
  /** Archivo Histórico Arquidiocesano (consultas con cita) */
  archiveEmail: 'biblioteca.neri@mercedpanama.org',
  /** Voluntariado y Semana Santa */
  cofradiaEmail: 'cofradia@icapanama.org',
  /** Información general y prensa */
  pressEmail: 'museomercedpanama@gmail.com',
  /** Orden de la Merced (frailes mercedarios) */
  orderEmail: 'mercedarios@mercedpanama.org',
} as const;

/** Coro y Orquesta La Merced Panamá (página de Música) */
export const choir = {
  instagram: 'https://www.instagram.com/coromercedpanama/',
  instagramHandle: '@coromercedpanama',
  email: 'coromercedpanama@aol.com',
} as const;

/** Enlace de WhatsApp con un mensaje ya escrito */
export function whatsappUrl(number: string, message?: string): string {
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** Enlace para compartir un texto por WhatsApp: el visitante elige a quién enviarlo */
export function whatsappShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/** Enlace a Google Maps buscando un lugar */
export function mapsUrl(place: string): string {
  return `https://maps.google.com/?q=${encodeURIComponent(place)}`;
}

/** Lugares que se buscan en Google Maps */
export const places = {
  /** Secretaría parroquial y oficinas */
  merced: 'Iglesia de la Merced, Casco Antiguo, Panamá',
} as const;

/** Enlace de correo con asunto (y, si se indica, el texto del mensaje) ya escritos */
export function mailtoUrl(email: string, subject?: string, body?: string): string {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ].filter(Boolean);
  return `mailto:${email}${params.length ? `?${params.join('&')}` : ''}`;
}

export const social = {
  instagram: 'https://www.instagram.com/icascoantiguopanama/',
  instagramHandle: '@icascoantiguopanama',
} as const;

/** Listado de entradas de Gotuuri, en el idioma de la página (menú, footer y otras páginas). */
export const ticketsUrl: Record<Lang, string> = {
  es: 'https://gotuuri.com/es/events-and-tickets',
  en: 'https://gotuuri.com/en/events-and-tickets',
};

/**
 * Fichas de producto en Gotuuri (item?package=N). Cada producto tiene un número
 * en español y otro en inglés. Las usan las fichas de iglesias y los tres
 * productos de la portada. Revisado en Gotuuri el 7 de diciembre de 2026.
 *
 * Ojo: sanFrancisco es la entrada a la iglesia; el Mirador es otro producto.
 */
export const gotuuriProducts = {
  catedral: { es: 2, en: 1 },
  santoDomingo: { es: 4, en: 3 },
  sanFelipe: { es: 6, en: 5 },
  sanFrancisco: { es: 8, en: 7 },
  sanJose: { es: 10, en: 9 },
  museoMerced: { es: 12, en: 11 },
  mirador: { es: 14, en: 13 },
  seisTemplos: { es: 175, en: 185 },
} as const satisfies Record<string, Record<Lang, number>>;

export type GotuuriProduct = keyof typeof gotuuriProducts;

/** Enlace a la ficha de un producto en Gotuuri, en el idioma de la página */
export function productUrl(lang: Lang, product: GotuuriProduct): string {
  return `https://www.gotuuri.com/${lang}/events-and-tickets/item?package=${gotuuriProducts[product][lang]}`;
}

/**
 * Indexación en Google. Se mantiene en false mientras el sitio esté en
 * construcción y se cambia a true el día del lanzamiento (Fase 8).
 */
export const indexable = false;

export const links = {
  gotuuri: 'https://gotuuri.com',
  countryBrand: 'https://panama.pa/',
  /**
   * Formulario de Google para inscribir grupos escolares (página de Educación).
   * null: el formulario anterior (forms.gle/F6AtWHDiioE1u9Pe7) dejó de existir
   * en noviembre de 2026. Mientras la clienta no envíe uno nuevo, los botones
   * abren un correo ya redactado para contact.schoolsEmail.
   */
  schoolsForm: null as string | null,
} as const;

/** Documentos descargables (están en public/docs/) */
export const docs = {
  mapaCasco: '/docs/mapa-casco-antiguo.pdf',
  programaEducativo: '/docs/programa-educativo-tipos-de-visita.pdf',
} as const;
