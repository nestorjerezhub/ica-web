/**
 * Datos estructurados de schema.org (JSON-LD).
 *
 * Le dicen a Google qué es cada página (la organización, una iglesia, un
 * museo, un mirador) con su dirección y horarios, para que pueda mostrarla
 * mejor en los resultados. BaseLayout los pone en el <head> (prop "schema");
 * la ruta de navegación (Breadcrumbs) agrega la suya sola.
 *
 * Validar con https://validator.schema.org después de cambiar algo.
 */
import { contact, social } from './site';
import type { OpeningHours } from './schedule';
import type { Lang } from '../i18n/ui';

type Schema = Record<string, unknown>;

const context = 'https://schema.org';

/** Idioma de cada versión, en el formato que usa schema.org */
const languageTag: Record<Lang, string> = { es: 'es-PA', en: 'en' };

/** Dirección común: todas las iglesias están en el Casco Antiguo */
const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Casco Antiguo, Ciudad de Panamá',
  addressRegion: 'Panamá',
  addressCountry: 'PA',
};

/** Identificador de la organización, para enlazarla desde otros bloques */
function organizationId(site: URL): string {
  return new URL('/#organization', site).href;
}

/** Horario en formato schema.org */
export function openingHoursSpec(hours: OpeningHours): Schema {
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: hours.dayOfWeek,
    opens: hours.opens,
    closes: hours.closes,
  };
}

/** La organización: Iglesias del Casco Antiguo (en la portada) */
export function organizationSchema(site: URL, name: string): Schema {
  return {
    '@context': context,
    '@type': 'Organization',
    '@id': organizationId(site),
    name,
    url: new URL('/', site).href,
    logo: new URL('/icon-512.png', site).href,
    sameAs: [social.instagram],
    address,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contact.phone.link,
      email: contact.email,
      contactType: 'customer service',
      availableLanguage: ['es', 'en'],
    },
  };
}

/** El sitio web (en la portada) */
export function websiteSchema(site: URL, lang: Lang, name: string, homePath: string): Schema {
  return {
    '@context': context,
    '@type': 'WebSite',
    name,
    url: new URL(homePath, site).href,
    inLanguage: languageTag[lang],
    publisher: { '@id': organizationId(site) },
  };
}

/** Un lugar: iglesia, museo o atractivo turístico */
export function placeSchema(options: {
  site: URL;
  type: 'Church' | 'Museum' | 'TouristAttraction';
  name: string;
  url: string;
  description: string;
  /** Dirección de la foto principal (puede ser relativa al sitio) */
  image?: string;
  hours?: OpeningHours[];
}): Schema {
  const { site, type, name, url, description, image, hours } = options;
  return {
    '@context': context,
    '@type': type,
    name,
    url: new URL(url, site).href,
    description,
    ...(image ? { image: new URL(image, site).href } : {}),
    address,
    ...(hours?.length ? { openingHoursSpecification: hours.map(openingHoursSpec) } : {}),
    containedInPlace: {
      '@type': 'Place',
      name: 'Casco Antiguo de Panamá',
    },
  };
}

/**
 * Preguntas frecuentes (FAQPage). Ayuda a Google y a los asistentes de IA
 * (ChatGPT, Gemini, Perplexity) a encontrar respuestas directas en la página.
 * Las preguntas y respuestas deben ser las mismas que se ven en la página.
 */
export function faqSchema(lang: Lang, items: { question: string; answer: string }[]): Schema {
  return {
    '@context': context,
    '@type': 'FAQPage',
    inLanguage: languageTag[lang],
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Ruta de navegación (Inicio > Página) */
export function breadcrumbSchema(site: URL, items: { name: string; href?: string }[]): Schema {
  return {
    '@context': context,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: new URL(item.href, site).href } : {}),
    })),
  };
}
