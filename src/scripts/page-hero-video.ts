/**
 * Video corto de fondo en la portada de las páginas internas
 * (Museo, Mirador, Semana Santa).
 *
 * - La foto de portada se ve primero; el video se descarga después, cuando la
 *   página ya cargó, y aparece con un fundido cuando puede reproducirse.
 * - Si el visitante pidió menos movimiento o ahorro de datos, se queda la foto.
 */
const videos = document.querySelectorAll<HTMLVideoElement>('video[data-hero-video]');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  ?.saveData;

function start(video: HTMLVideoElement) {
  const src = video.dataset.src;
  if (!src) return;
  video.src = src;
  video.addEventListener('canplay', () => video.classList.replace('opacity-0', 'opacity-100'), {
    once: true,
  });
  video.load();
  video.play().catch(() => {
    // Algunos navegadores bloquean la reproducción automática: queda la foto
  });
}

if (!reducedMotion && !saveData) {
  const startAll = () => setTimeout(() => videos.forEach(start), 200);
  if (document.readyState === 'complete') startAll();
  else window.addEventListener('load', startAll, { once: true });
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
