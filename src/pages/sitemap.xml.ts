/**
 * Mapa del sitio para buscadores: /sitemap.xml
 *
 * Se arma con el mapa de rutas (src/i18n/routes.ts), así que una página nueva
 * aparece sola. Cada página indica su versión en el otro idioma (hreflang),
 * porque las direcciones en inglés están traducidas (/visitas/ y /en/visits/).
 */
import type { APIRoute } from 'astro';
import { routes } from '../i18n/routes';
import { languages, type Lang } from '../i18n/ui';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://iglesiascascoantiguo.org');
  const langs = Object.keys(languages) as Lang[];
  const url = (path: string) => new URL(path, base).href;

  const entries = Object.values(routes).flatMap((paths) => {
    const alternates = [
      ...langs.map((lang) => ({ hreflang: lang, href: url(paths[lang]) })),
      { hreflang: 'x-default', href: url(paths.es) },
    ];
    const links = alternates
      .map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}"/>`,
      )
      .join('\n');
    return langs.map((lang) => `  <url>\n    <loc>${url(paths[lang])}</loc>\n${links}\n  </url>`);
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
