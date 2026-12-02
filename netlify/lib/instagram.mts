/**
 * Conexión con la API oficial de Instagram (Instagram API with Instagram Login).
 * La usan las funciones de netlify/functions. Aquí no hay claves: el token está
 * en la variable de entorno INSTAGRAM_TOKEN de Netlify (ver README).
 */
import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { social } from '../../src/data/site.ts';

const API = 'https://graph.instagram.com';
const API_VERSION = 'v27.0';
/** Si Instagram tarda más que esto, se deja de esperar */
const TIMEOUT_MS = 8000;

/** Única cuenta que se muestra: evita publicar otra si se usa un token equivocado */
const EXPECTED_USERNAME = social.instagramHandle.replace('@', '').toLowerCase();

const IMAGE_FIELDS =
  'id,media_type,media_url,thumbnail_url,children{media_type,media_url,thumbnail_url}';

/** Publicación tal como la recibe el navegador */
export interface InstagramPost {
  id: string;
  permalink: string;
  caption: string;
  video: boolean;
}

interface MediaItem {
  id: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  caption?: string;
  alt_text?: string;
  children?: { data: MediaItem[] };
}

interface SavedToken {
  token: string;
  /** Huella del token de Netlify del que salió este: si cambia, este se descarta */
  source: string;
  refreshedAt: string;
}

// --- Token ---------------------------------------------------------------------

const fingerprint = (value: string) => createHash('sha256').update(value).digest('hex');
const tokenStore = () => getStore({ name: 'instagram', consistency: 'strong' });

/**
 * Token vigente: el último renovado o, si no hay, el que se pegó en Netlify.
 * Devuelve null mientras la cuenta no esté conectada.
 */
export async function getToken(): Promise<string | null> {
  const original = process.env.INSTAGRAM_TOKEN?.trim();
  if (!original) return null;

  try {
    const saved = (await tokenStore().get('token', { type: 'json' })) as SavedToken | null;
    if (saved?.source === fingerprint(original)) return saved.token;
  } catch (error) {
    console.warn('[instagram] No se pudo leer el token guardado:', errorMessage(error));
  }
  return original;
}

/** Cambia el token por uno nuevo, lo guarda y devuelve los días que dura. */
export async function refreshToken(): Promise<number> {
  const original = process.env.INSTAGRAM_TOKEN?.trim();
  const current = await getToken();
  if (!original || !current) throw new Error('Falta la variable INSTAGRAM_TOKEN');

  const result = await request<{ access_token: string; expires_in: number }>(
    `${API}/refresh_access_token`,
    { grant_type: 'ig_refresh_token', access_token: current },
  );
  const saved: SavedToken = {
    token: result.access_token,
    source: fingerprint(original),
    refreshedAt: new Date().toISOString(),
  };
  await tokenStore().setJSON('token', saved);
  return Math.round(result.expires_in / 86400);
}

// --- Publicaciones ---------------------------------------------------------------

/** Últimas publicaciones de la cuenta, de la más nueva a la más antigua. */
export async function getLatestPosts(token: string, limit: number): Promise<InstagramPost[]> {
  const account = await request<{ user_id: string; username: string }>(`${API}/${API_VERSION}/me`, {
    fields: 'user_id,username',
    access_token: token,
  });
  if (account.username.toLowerCase() !== EXPECTED_USERNAME) {
    throw new Error(`El token es de @${account.username} y debe ser de @${EXPECTED_USERNAME}`);
  }

  const getMedia = (fields: string) =>
    request<{ data: MediaItem[] }>(`${API}/${API_VERSION}/${account.user_id}/media`, {
      fields,
      limit: String(limit),
      access_token: token,
    });

  // Los textos son opcionales: si Instagram no los permite, se muestran solo las fotos
  const { data } = await getMedia(`${IMAGE_FIELDS},permalink,caption,alt_text`).catch((error) => {
    console.warn('[instagram] Se reintenta sin textos:', errorMessage(error));
    return getMedia(`${IMAGE_FIELDS},permalink`);
  });

  return data
    .filter((item) => imageUrl(item) && item.permalink?.startsWith('https://www.instagram.com/'))
    .map((item) => ({
      id: item.id,
      permalink: item.permalink!,
      caption: shortCaption(item.alt_text || item.caption || ''),
      video: item.media_type === 'VIDEO',
    }));
}

/** Dirección (temporal) de la foto o portada de una publicación. */
export async function getImageUrl(token: string, id: string): Promise<string | null> {
  const item = await request<MediaItem>(`${API}/${API_VERSION}/${id}`, {
    fields: IMAGE_FIELDS,
    access_token: token,
  });
  const url = imageUrl(item);
  return url && isInstagramImage(url) ? url : null;
}

/** Foto que representa a la publicación: portada del video o primera del álbum. */
function imageUrl(item: MediaItem): string | undefined {
  if (item.media_type === 'VIDEO') return item.thumbnail_url;
  const first = item.children?.data[0];
  if (item.media_type === 'CAROUSEL_ALBUM' && first) return imageUrl(first);
  return item.media_url;
}

/** Solo se descargan fotos de los servidores de Instagram. */
function isInstagramImage(url: string): boolean {
  const { protocol, hostname } = new URL(url);
  return protocol === 'https:' && /\.(cdninstagram\.com|fbcdn\.net)$/.test(hostname);
}

/** Primera línea del texto, sin hashtags y corta: sirve de descripción de la foto. */
function shortCaption(text: string): string {
  const lines = text.split('\n').map((line) =>
    line
      .replace(/#[\p{L}\p{N}_]+/gu, '')
      .replace(/\s+/g, ' ')
      .trim(),
  );
  const first = lines.find((line) => /\p{L}/u.test(line)) ?? '';
  return first.length <= 140 ? first : `${first.slice(0, 140).replace(/\s+\S*$/, '')}…`;
}

// --- Utilidades ------------------------------------------------------------------

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

/** Consulta a Instagram. Los errores nunca incluyen la dirección: lleva el token. */
async function request<T>(url: string, params: Record<string, string>): Promise<T> {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = (await response.json().catch(() => null)) as
    (T & { error?: { message?: string; code?: number } }) | null;
  if (!response.ok || !body) {
    const detail = body?.error ? `${body.error.code}: ${body.error.message}` : 'sin detalle';
    throw new Error(`Instagram respondió ${response.status} (${detail})`);
  }
  return body;
}
