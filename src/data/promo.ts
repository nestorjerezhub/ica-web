/**
 * Aviso flotante de la portada (evento destacado).
 *
 * Es la parte del sitio pensada para cambiarse seguido: para anunciar otro
 * evento basta con editar este archivo. Para ocultarlo, "enabled: false".
 *
 * El botón abre el WhatsApp de la Secretaría General con un mensaje ya escrito
 * que nombra el evento del título.
 *
 * Evento actual: Gran Posada Navideña (9 de diciembre de 2026), según el afiche
 * publicado por ICA en Instagram. La imagen es un recorte de ese afiche.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { contact, whatsappUrl } from './site';
import image from '../assets/home/promo-posada.webp';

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

const title: Localized = { es: 'Gran Posada Navideña', en: 'Grand Christmas Posada' };

export const promo: Promo = {
  enabled: true,
  image,
  imageAlt: {
    es: 'Ilustración navideña: los Reyes Magos en camello y la Sagrada Familia camino a Belén',
    en: 'Christmas illustration: the Three Kings on camels and the Holy Family on the way to Bethlehem',
  },
  badge: { es: 'Evento Especial', en: 'Special Event' },
  meta: { es: '9 de diciembre · Casco Antiguo', en: 'December 9 · Casco Antiguo' },
  title,
  text: {
    es: 'Recorrido por las iglesias del Casco Antiguo y gran cierre con el concierto del grupo Facetas en la Plaza de la Catedral.',
    en: 'A walk through the churches of the Casco Antiguo, ending with a concert by the band Facetas in Cathedral Square.',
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
