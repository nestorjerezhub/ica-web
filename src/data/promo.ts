/**
 * Aviso flotante de la portada (evento destacado).
 *
 * Es la parte del sitio pensada para cambiarse seguido: para anunciar otro
 * evento basta con editar este archivo. Para ocultarlo, "enabled: false".
 *
 * El botón abre el WhatsApp de la Secretaría General con un mensaje ya escrito
 * que nombra el evento del título.
 *
 * Nota: el contenido actual es un EJEMPLO de referencia, no un evento confirmado.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { contact, whatsappUrl } from './site';
import image from '../assets/home/promo-coro.webp';

type Localized = Record<Lang, string>;

interface Promo {
  enabled: boolean;
  image: ImageMetadata;
  imageAlt: Localized;
  badge: Localized;
  /** Fecha y lugar */
  meta: Localized;
  title: Localized;
  text: Localized;
  cta: Localized;
  url: Localized;
}

const title: Localized = { es: 'Concierto de Navidad', en: 'Christmas Concert' };

export const promo: Promo = {
  enabled: true,
  image,
  imageAlt: {
    es: 'Coro durante un concierto en una de las iglesias del Casco Antiguo',
    en: 'Choir performing a concert in one of the churches of the Casco Antiguo',
  },
  badge: { es: 'Evento Especial', en: 'Special Event' },
  meta: { es: '13 Diciembre · Catedral Basílica', en: 'December 13 · Cathedral Basilica' },
  title,
  text: {
    es: 'Una noche de villancicos y música sacra con coro en vivo bajo las bóvedas de la Catedral. Cupos limitados.',
    en: 'An evening of carols and sacred music with a live choir beneath the vaults of the Cathedral. Limited seating.',
  },
  cta: { es: 'Contactar ahora', en: 'Contact now' },
  url: {
    es: whatsappUrl(
      contact.whatsapp.link,
      `Hola, vi en el sitio web el aviso “${title.es}” y quisiera más información.`,
    ),
    en: whatsappUrl(
      contact.whatsapp.link,
      `Hello, I saw the “${title.en}” notice on the website and would like more information.`,
    ),
  },
};
