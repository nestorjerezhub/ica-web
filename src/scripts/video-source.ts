/**
 * Elección del formato de video, compartida por la portada, las portadas
 * internas y el video a pantalla completa.
 *
 * Cada video de public/video existe en dos versiones:
 * - nombre.mp4: H.264, funciona en todos los navegadores.
 * - nombre.av1.mp4: AV1, pesa cerca de la mitad con la misma calidad.
 *
 * Se usa AV1 solo si el navegador dice que lo reproduce con fluidez (Chrome,
 * Edge, Firefox y los iPhone y Mac más nuevos). Si el archivo AV1 falla o no
 * existe, se vuelve solo al MP4.
 */
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';

let useAv1 = false;

async function detectAv1(): Promise<boolean> {
  if (document.createElement('video').canPlayType(AV1) !== 'probably') return false;
  if (!('mediaCapabilities' in navigator)) return true;
  try {
    const info = await navigator.mediaCapabilities.decodingInfo({
      type: 'file',
      video: { contentType: AV1, width: 1920, height: 1080, bitrate: 1_500_000, framerate: 30 },
    });
    return info.supported && info.smooth;
  } catch {
    return true;
  }
}

/** Se cumple cuando ya se sabe qué formato usar (tarda unos milisegundos) */
export const formatReady: Promise<void> = detectAv1().then((value) => {
  useAv1 = value;
});

/**
 * Carga un video en el reproductor, en AV1 si conviene, y lo reproduce.
 * Devuelve la promesa de play(): el navegador puede rechazarla si bloquea la
 * reproducción automática.
 */
export function playVideo(video: HTMLVideoElement, src: string): Promise<void> {
  const preferred = useAv1 && src.endsWith('.mp4') ? src.replace(/\.mp4$/, '.av1.mp4') : src;

  if (preferred !== src) {
    const fallback = () => {
      // Solo si el reproductor sigue con este video (no se cerró ni cambió)
      if (video.getAttribute('src') !== preferred) return;
      video.src = src;
      video.load();
      video.play().catch(() => {});
    };
    video.addEventListener('error', fallback, { once: true });
    video.addEventListener('loadeddata', () => video.removeEventListener('error', fallback), {
      once: true,
    });
  }

  video.src = preferred;
  video.load();
  return video.play();
}
