/**
 * Mapas de Google bajo pedido (src/components/MapEmbed.astro): al pulsar
 * "Cargar mapa", la vista previa se reemplaza por el mapa interactivo.
 */
document.querySelectorAll<HTMLElement>('[data-map-embed]').forEach((container) => {
  const button = container.querySelector<HTMLButtonElement>('[data-map-load]');
  const { src, title } = container.dataset;
  if (!button || !src) return;

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title ?? '';
    iframe.className = 'absolute inset-0 h-full w-full border-0';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    container.replaceChildren(iframe);
    iframe.focus();
  });
});

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
