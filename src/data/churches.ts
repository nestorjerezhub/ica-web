/**
 * Las iglesias del Casco Antiguo: nombre, color, escudo, foto y textos cortos.
 *
 * Lo usan la franja de escudos y el carrusel de la portada, y más adelante las
 * fichas de cada iglesia. Son 7 templos, pero el séptimo (Santa Ana) no tiene
 * página ni se vende: solo aparece su escudo en la franja "Los 7 templos".
 */
import type { ImageMetadata } from 'astro';
import type { RouteKey } from '../i18n/routes';
import type { Lang } from '../i18n/ui';

// Escudos en vector (SVG), sacados del PDF "LOGOS DE LAS IGLESIAS DEL CASCO" de
// la clienta: se ven nítidos en cualquier tamaño. Santo Domingo no viene en ese
// PDF y por ahora sigue en PNG.
import crestCatedral from '../assets/crests/crest-catedral.svg';
import crestSanJose from '../assets/crests/crest-sanjose.svg';
import crestMerced from '../assets/crests/crest-merced.svg';
import crestSantoDomingo from '../assets/crests/crest-santodomingo.png';
import crestSanFrancisco from '../assets/crests/crest-francisco.svg';
import crestSanFelipe from '../assets/crests/crest-felipe.svg';
import crestSantaAna from '../assets/crests/crest-santaana.svg';

import photoCatedral from '../assets/churches/catedral/card.webp';
import photoSanJose from '../assets/churches/san-jose/altar.webp';
import photoMerced from '../assets/churches/merced/nave.jpeg';
import photoSantoDomingo from '../assets/churches/santo-domingo/ruinas.webp';
import photoSanFrancisco from '../assets/churches/san-francisco/fachada.webp';
import photoSanFelipe from '../assets/churches/san-felipe/nave.webp';

type Localized = Record<Lang, string>;

/** Identificador de cada iglesia. Lo usan la agenda y los horarios para enlazarlas. */
export type ChurchId =
  | 'catedral'
  | 'san-jose'
  | 'merced'
  | 'santo-domingo'
  | 'san-francisco'
  | 'san-felipe'
  | 'santa-ana';

export interface Church {
  id: ChurchId;
  /** Página de la iglesia; Santa Ana no tiene */
  route?: RouteKey;
  /** Color de la iglesia (borde del carrusel, acentos de su página) */
  color: string;
  /**
   * Versión más oscura del color para textos, cuando el color de la iglesia no
   * tiene contraste suficiente sobre fondo claro (accesibilidad). Si no se
   * indica, se usa "color". Se lee con textColor().
   */
  ink?: string;
  crest: ImageMetadata;
  /** Nombre completo, para textos alternativos y títulos */
  name: Localized;
  /** Contenido de la tarjeta del carrusel de la portada */
  card?: {
    photo: ImageMetadata;
    /** Encuadre de la foto (object-position) */
    focus?: string;
    eyebrow: Localized;
    title: string;
    text: Localized;
  };
}

export const churches: Church[] = [
  {
    id: 'catedral',
    route: 'catedral',
    color: '#6a2585',
    crest: crestCatedral,
    name: {
      es: 'Catedral Basílica Santa María la Antigua',
      en: 'Cathedral Basilica of Santa María la Antigua',
    },
    card: {
      photo: photoCatedral,
      eyebrow: { es: 'Catedral · La Primada', en: 'Cathedral · The Primate' },
      title: 'Santa María la Antigua',
      text: {
        es: 'Primera catedral de tierra firme americana. Sus torres gemelas son símbolo de Ciudad de Panamá.',
        en: 'The first cathedral on the American mainland. Its twin towers are a symbol of Panama City.',
      },
    },
  },
  {
    id: 'san-jose',
    route: 'sanJose',
    color: '#2d7a6a',
    crest: crestSanJose,
    name: { es: 'Iglesia San José', en: 'Church of San José' },
    card: {
      photo: photoSanJose,
      eyebrow: { es: 'Iglesia · Altar de Oro', en: 'Church · Golden Altar' },
      title: 'San José',
      text: {
        es: 'Hogar del famoso Altar de Oro, pintado de negro para ocultarlo de los piratas de Henry Morgan.',
        en: 'Home of the famous Golden Altar, painted black to hide it from Henry Morgan’s pirates.',
      },
    },
  },
  {
    id: 'merced',
    route: 'merced',
    color: '#8a1525',
    crest: crestMerced,
    name: { es: 'Iglesia Nuestra Señora de la Merced', en: 'Church of Our Lady of Mercy' },
    card: {
      photo: photoMerced,
      eyebrow: { es: 'Iglesia · Museo', en: 'Church · Museum' },
      title: 'La Merced',
      text: {
        es: 'Sede del Museo Experiencia de la Orden Mercedaria. Arte barroco y colección de arte sacro desde el siglo XVII.',
        en: 'Home of the Mercedarian Order’s Museum Experience. Baroque art and a collection of sacred art dating back to the 17th century.',
      },
    },
  },
  {
    id: 'santo-domingo',
    route: 'santoDomingo',
    color: '#c4622a',
    ink: '#a14e1f',
    crest: crestSantoDomingo,
    name: { es: 'Iglesia Santo Domingo de Guzmán', en: 'Church of Santo Domingo de Guzmán' },
    card: {
      photo: photoSantoDomingo,
      focus: '22% 50%',
      eyebrow: { es: 'Iglesia · Arco Chato', en: 'Church · Arco Chato' },
      title: 'Santo Domingo',
      text: {
        es: 'Ruinas del templo dominico y su célebre Arco Chato, en pie durante siglos sin apoyos visibles.',
        en: 'Ruins of the Dominican church and its famous Arco Chato (flat arch), which stood for centuries without visible support.',
      },
    },
  },
  {
    id: 'san-francisco',
    route: 'sanFrancisco',
    color: '#1a4a8a',
    crest: crestSanFrancisco,
    name: { es: 'Iglesia San Francisco de Asís', en: 'Church of San Francisco de Asís' },
    card: {
      photo: photoSanFrancisco,
      eyebrow: { es: 'Iglesia · Mirador 360°', en: 'Church · 360° Lookout' },
      title: 'San Francisco de Asís',
      text: {
        es: 'Su torre ofrece las mejores vistas panorámicas del Casco Antiguo, la bahía y el skyline de Panamá.',
        en: 'Its tower offers the best panoramic views of the Casco Antiguo, the bay and the Panama City skyline.',
      },
    },
  },
  {
    id: 'san-felipe',
    route: 'sanFelipe',
    color: '#b8892a',
    ink: '#8f6a1f',
    crest: crestSanFelipe,
    name: { es: 'Oratorio San Felipe Neri', en: 'Oratory of San Felipe Neri' },
    card: {
      photo: photoSanFelipe,
      eyebrow: { es: 'Oratorio · Siglo XVIII', en: 'Oratory · 18th century' },
      title: 'San Felipe Neri',
      text: {
        es: 'El oratorio más íntimo y mejor conservado del Casco Antiguo. Joya arquitectónica del barroco colonial.',
        en: 'The most intimate and best-preserved oratory in the Casco Antiguo. An architectural jewel of colonial baroque.',
      },
    },
  },
  {
    id: 'santa-ana',
    color: '#c4622a',
    ink: '#a14e1f',
    crest: crestSantaAna,
    name: { es: 'Iglesia de Santa Ana', en: 'Church of Santa Ana' },
  },
];

/** Iglesias con tarjeta en el carrusel (las 6 que tienen página) */
export const churchCards = churches.filter((church) => church.card && church.route);

/** Color para textos de una iglesia: su versión oscura si la tiene */
export function textColor(church: Church): string {
  return church.ink ?? church.color;
}

/** Busca una iglesia por su identificador */
export function getChurch(id: ChurchId): Church {
  const church = churches.find((item) => item.id === id);
  if (!church) throw new Error(`No existe la iglesia "${id}" en src/data/churches.ts`);
  return church;
}
