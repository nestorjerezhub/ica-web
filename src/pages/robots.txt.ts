/**
 * Instrucciones para buscadores: /robots.txt
 *
 * Permite recorrer todo el sitio. Mientras `indexable` sea false
 * (src/data/site.ts), cada página lleva la etiqueta noindex y Google no la
 * muestra; por eso aquí no se bloquea nada (si se bloqueara, Google no podría
 * leer esa etiqueta). El mapa del sitio se anuncia solo desde el lanzamiento.
 */
import type { APIRoute } from 'astro';
import { indexable } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://iglesiascascoantiguo.org');
  const lines = ['User-agent: *', 'Allow: /'];
  if (indexable) lines.push('', `Sitemap: ${new URL('/sitemap.xml', base).href}`);
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
