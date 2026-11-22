/**
 * Mapa de rutas del sitio en los dos idiomas.
 *
 * Cada página tiene una clave (por ejemplo "visitas") y su dirección en español
 * y en inglés. El menú, el footer y el selector de idioma leen este mapa, así
 * que para renombrar una ruta basta con cambiarla aquí.
 */
import type { Lang } from './ui';

export const routes = {
  home: { es: '/', en: '/en/' },

  // Liturgia
  agenda: { es: '/agenda/', en: '/en/calendar/' },
  horarios: { es: '/horarios/', en: '/en/schedule/' },
  sacramentos: { es: '/sacramentos/', en: '/en/sacraments/' },

  // Visita cultural
  visitas: { es: '/visitas/', en: '/en/visits/' },
  historia: { es: '/historia/', en: '/en/history/' },
  museoMerced: { es: '/museo-merced/', en: '/en/merced-museum/' },
  mirador: { es: '/mirador/', en: '/en/lookout/' },
  semanaSanta: { es: '/semana-santa/', en: '/en/holy-week/' },

  // Iglesias
  catedral: { es: '/catedral/', en: '/en/cathedral/' },
  merced: { es: '/merced/', en: '/en/merced/' },
  sanJose: { es: '/san-jose/', en: '/en/san-jose/' },
  santoDomingo: { es: '/santo-domingo/', en: '/en/santo-domingo/' },
  sanFrancisco: { es: '/san-francisco/', en: '/en/san-francisco/' },
  sanFelipe: { es: '/san-felipe/', en: '/en/san-felipe/' },

  // Comunidad
  musica: { es: '/musica/', en: '/en/music/' },
  conservacion: { es: '/conservacion/', en: '/en/conservation/' },
  educacion: { es: '/educacion/', en: '/en/education/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },

  // Textos legales (enlazados desde el footer)
  privacidad: { es: '/privacidad/', en: '/en/privacy/' },
  avisoLegal: { es: '/aviso-legal/', en: '/en/legal-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Devuelve la dirección de una página en el idioma indicado, con un ancla opcional. */
export function routePath(key: RouteKey, lang: Lang, hash?: string): string {
  return routes[key][lang] + (hash ? `#${hash}` : '');
}
