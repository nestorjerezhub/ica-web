/**
 * GET /api/instagram
 * Últimas publicaciones de Instagram para la portada (src/scripts/instagram.ts).
 *
 * Netlify guarda la respuesta 5 minutos, así que el número de visitas casi no
 * influye en las consultas a Instagram. Si la cuenta no está conectada o
 * Instagram falla, devuelve una lista vacía y la portada se queda con las fotos
 * fijas.
 */
import type { Config } from '@netlify/functions';
import { errorMessage, getLatestPosts, getToken, type InstagramPost } from '../lib/instagram.mts';

/** Se piden más de 6 por si alguna publicación no tiene foto disponible */
const LIMIT = 10;

export default async () => {
  let posts: InstagramPost[] = [];
  try {
    const token = await getToken();
    if (token) posts = await getLatestPosts(token, LIMIT);
    else console.info('[instagram] Cuenta sin conectar: falta INSTAGRAM_TOKEN');
  } catch (error) {
    console.error('[instagram]', errorMessage(error));
  }

  return Response.json(
    { posts },
    {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': posts.length
          ? 'public, durable, max-age=300, stale-while-revalidate=300'
          : 'public, max-age=60',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex',
      },
    },
  );
};

export const config: Config = { path: '/api/instagram', method: 'GET' };
