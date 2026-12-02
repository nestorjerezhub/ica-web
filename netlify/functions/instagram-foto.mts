/**
 * GET /api/instagram/foto/:id
 * Entrega la foto de una publicación desde nuestro propio sitio. Así el
 * navegador del visitante no se conecta con Instagram (lo promete la política
 * de privacidad) y la dirección de la foto no caduca, como sí pasa con las de
 * Instagram.
 */
import type { Config, Context } from '@netlify/functions';
import { errorMessage, getImageUrl, getToken } from '../lib/instagram.mts';

const notFound = () =>
  new Response(null, {
    status: 404,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });

export default async (_request: Request, context: Context) => {
  const id = context.params.id ?? '';
  if (!/^\d{5,25}$/.test(id)) return notFound();

  try {
    const token = await getToken();
    const url = token && (await getImageUrl(token, id));
    if (!url) return notFound();

    const image = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const type = image.headers.get('content-type') ?? '';
    if (!image.ok || !/^image\/(jpeg|png|webp|avif)/.test(type)) return notFound();

    return new Response(image.body, {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=86400',
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=604800',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (error) {
    console.error('[instagram-foto]', errorMessage(error));
    return notFound();
  }
};

export const config: Config = { path: '/api/instagram/foto/:id', method: 'GET' };
