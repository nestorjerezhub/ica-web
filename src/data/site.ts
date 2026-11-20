/**
 * Datos generales del sitio: contactos, horarios de oficina, redes y enlaces externos.
 *
 * Fuente: documento "Actualización de datos para pág web" de la clienta (noviembre 2026).
 * Cualquier cambio de teléfono, correo u horario se hace aquí y se refleja en todo el sitio.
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

  /** Horario de atención de la Secretaría y de la Iglesia de la Merced */
  hours: {
    weekdays: { es: '8:00 a.m. a 3:00 p.m.', en: '8:00 a.m. to 3:00 p.m.' },
    saturday: { es: '8:00 a.m. a 12:00 p.m.', en: '8:00 a.m. to 12:00 p.m.' },
  } satisfies Record<string, Record<Lang, string>>,
} as const;

export const social = {
  instagram: 'https://www.instagram.com/icascoantiguopanama/',
  instagramHandle: '@icascoantiguopanama',
} as const;

/** Toda compra de entradas va al listado de Gotuuri, en el idioma de la página. */
export const ticketsUrl: Record<Lang, string> = {
  es: 'https://gotuuri.com/es/events-and-tickets',
  en: 'https://gotuuri.com/en/events-and-tickets',
};

/**
 * Excepción: los tres productos de la portada enlazan a su ficha en Gotuuri.
 * Ojo: el paquete 8 es la entrada a la Iglesia San Francisco, no el Mirador.
 */
export const gotuuriPackages = {
  seisTemplos: 175,
  mirador: 14,
  museoMerced: 12,
} as const;

export function productUrl(lang: Lang, packageId: number): string {
  return `https://www.gotuuri.com/${lang}/events-and-tickets/item?package=${packageId}`;
}

/**
 * Indexación en Google. Se mantiene en false mientras el sitio esté en
 * construcción y se cambia a true el día del lanzamiento (Fase 8).
 */
export const indexable = false;

export const links = {
  gotuuri: 'https://gotuuri.com',
  countryBrand: 'https://panama.pa/',
} as const;
