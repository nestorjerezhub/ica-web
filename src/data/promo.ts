/**
 * Aviso flotante de la portada (evento destacado).
 *
 * Es la parte del sitio pensada para cambiarse seguido: para anunciar otro
 * evento basta con editar este archivo. Para ocultarlo, "enabled: false".
 *
 * Nota: el contenido actual es un EJEMPLO de referencia, no un evento confirmado.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { ticketsUrl } from './site';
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

export const promo: Promo = {
  enabled: true,
  image,
  imageAlt: {
    es: 'Coro durante un concierto en una de las iglesias del Casco Antiguo',
    en: 'Choir performing a concert in one of the churches of the Casco Antiguo',
  },
  badge: { es: 'Evento Especial', en: 'Special Event' },
  meta: { es: '13 Diciembre · Catedral Basílica', en: 'December 13 · Cathedral Basilica' },
  title: { es: 'Concierto de Navidad', en: 'Christmas Concert' },
  text: {
    es: 'Una noche de villancicos y música sacra con coro en vivo bajo las bóvedas de la Catedral. Cupos limitados.',
    en: 'An evening of carols and sacred music with a live choir beneath the vaults of the Cathedral. Limited seating.',
  },
  cta: { es: 'Reservar Lugar', en: 'Reserve a Spot' },
  url: ticketsUrl,
};
