/**
 * Video de la portada.
 *
 * - Se carga después del póster, para no competir con lo primero que se ve.
 * - Móvil recibe el archivo cuadrado y liviano; escritorio, el de 1080p.
 * - Si el visitante pidió menos movimiento o ahorro de datos, se queda la foto.
 * - En móvil, un botón permite activar el sonido.
 * - Usa la versión AV1 si el navegador la reproduce bien (src/scripts/video-source.ts).
 */
import { formatReady, playVideo } from './video-source';

const video = document.querySelector<HTMLVideoElement>('#hero-video');
const poster = document.querySelector<HTMLImageElement>('#hero-poster');
const unmute = document.querySelector<HTMLButtonElement>('#hero-unmute');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  ?.saveData;

let started = false;

async function startVideo() {
  if (!video || started) return;
  started = true;
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const src = isMobile ? video.dataset.srcMobile : video.dataset.srcDesktop;
  if (!src) return;
  await formatReady;
  video.addEventListener('canplay', () => video.classList.replace('opacity-0', 'opacity-100'), {
    once: true,
  });
  playVideo(video, src).catch(() => {
    // Algunos navegadores bloquean la reproducción automática: queda el póster
  });
}

if (video && !reducedMotion && !saveData) {
  // Espera al póster (no al load completo, que en conexiones lentas tarda mucho)
  if (poster && !poster.complete) {
    poster.addEventListener('load', () => setTimeout(startVideo, 250), { once: true });
    poster.addEventListener('error', () => setTimeout(startVideo, 250), { once: true });
  } else {
    setTimeout(startVideo, 250);
  }
  setTimeout(startVideo, 2500); // por si el póster nunca avisa
}

if (reducedMotion || saveData) unmute?.classList.add('hidden');

unmute?.addEventListener('click', () => {
  if (!video) return;
  video.muted = !video.muted;
  unmute.textContent = video.muted
    ? (unmute.dataset.labelUnmute ?? '')
    : (unmute.dataset.labelMute ?? '');
  unmute.setAttribute('aria-pressed', String(!video.muted));
});

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
