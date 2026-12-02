/**
 * Fila de Instagram en vivo: cambia las fotos fijas por las últimas publicaciones
 * de la cuenta (netlify/functions/instagram.mts).
 *
 * Solo cambia la fila cuando todas las fotos nuevas están cargadas. Si algo
 * falla, o en modo desarrollo (donde no hay funciones de Netlify), se quedan las
 * fotos fijas.
 */
interface Post {
  id: string;
  permalink: string;
  caption: string;
  video: boolean;
}

interface Photo {
  post: Post;
  src: string;
  srcset: string;
}

const WIDTHS = [240, 360, 480];

const photoUrl = (id: string) => `/api/instagram/foto/${id}`;
/** Versión cuadrada y liviana, hecha por Netlify Image CDN */
const resizedUrl = (id: string, width: number) =>
  `/.netlify/images?url=${encodeURIComponent(photoUrl(id))}&w=${width}&h=${width}&fit=cover`;

/** Termina bien solo si el navegador pudo cargar la foto. */
async function preload(src: string, srcset = '', sizes = '') {
  const image = new Image();
  image.sizes = sizes;
  image.srcset = srcset;
  image.src = src;
  await image.decode();
}

/** Carga la foto liviana y, si no está disponible, la original. */
async function loadPhoto(post: Post, sizes: string): Promise<Photo | null> {
  const src = resizedUrl(post.id, 480);
  const srcset = WIDTHS.map((width) => `${resizedUrl(post.id, width)} ${width}w`).join(', ');
  try {
    await preload(src, srcset, sizes);
    return { post, src, srcset };
  } catch {
    try {
      await preload(photoUrl(post.id));
      return { post, src: photoUrl(post.id), srcset: '' };
    } catch {
      return null;
    }
  }
}

/** Reúne tantas fotos como espacios hay; las que fallan se reemplazan por las siguientes. */
async function loadPhotos(posts: Post[], count: number, sizes: string): Promise<Photo[]> {
  const queue = [...posts];
  const photos: Photo[] = [];
  while (photos.length < count && queue.length) {
    const batch = queue.splice(0, count - photos.length);
    const loaded = await Promise.all(batch.map((post) => loadPhoto(post, sizes)));
    photos.push(...loaded.filter((photo) => photo !== null));
  }
  return photos;
}

async function showLatest(list: HTMLElement) {
  const { instagramFeed, videoLabel, postLabel } = list.dataset;
  const tiles = [...list.querySelectorAll<HTMLAnchorElement>('[data-instagram-post]')];

  const response = await fetch(instagramFeed!);
  if (!response.ok) return;
  const { posts } = (await response.json()) as { posts: Post[] };
  if (posts.length < tiles.length) return;

  const { sizes } = tiles[0]!.querySelector('img')!;
  const photos = await loadPhotos(posts, tiles.length, sizes);
  if (photos.length < tiles.length) return;

  tiles.forEach((tile, index) => {
    const { post, src, srcset } = photos[index]!;
    const image = tile.querySelector('img')!;

    tile.href = post.permalink;
    tile.toggleAttribute('data-video', post.video);
    image.srcset = srcset;
    image.src = src;

    const label = post.video ? videoLabel : postLabel;
    image.alt = post.caption ? `${label}: ${post.caption}` : label!;
    // Los textos de las publicaciones están en español, también en la página en inglés
    if (post.caption) image.lang = 'es';
  });
}

// Se consulta cuando el visitante se acerca a la sección, no al abrir la página
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      showLatest(entry.target as HTMLElement).catch(() => {});
    });
  },
  { rootMargin: '1500px 0px' },
);
document
  .querySelectorAll<HTMLElement>('[data-instagram-feed]')
  .forEach((list) => observer.observe(list));

export {};
