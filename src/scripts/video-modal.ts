/**
 * Video a pantalla completa. Cualquier botón con [data-video] lo abre:
 *
 *   <button type="button" data-video="/video/archivo.mp4" data-video-poster="...">
 *
 * Usa el <dialog> de VideoModal.astro: el navegador maneja el foco y la tecla
 * Escape. El video solo se descarga cuando alguien lo abre, y al cerrar se
 * detiene y se libera. Usa la versión AV1 si el navegador la reproduce bien
 * (src/scripts/video-source.ts).
 */
import { playVideo } from './video-source';

const dialog = document.querySelector<HTMLDialogElement>('[data-video-modal]');
const player = dialog?.querySelector<HTMLVideoElement>('video');

if (dialog && player) {
  document.querySelectorAll<HTMLElement>('[data-video]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      player.poster = button.dataset.videoPoster ?? '';
      dialog.showModal();
      // Sin esperas antes de play(): el navegador solo deja reproducir con
      // sonido si ocurre justo después del clic
      playVideo(player, button.dataset.video ?? '').catch(() => {
        // Si el navegador no deja reproducir solo, quedan los controles
      });
    });
  });

  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  });

  dialog.querySelector('[data-video-close]')?.addEventListener('click', () => dialog.close());

  // Clic en el fondo oscuro: cierra
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
