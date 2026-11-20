/**
 * Visor de fotos a pantalla completa para las galerías ([data-gallery]).
 *
 * Usa el elemento <dialog> nativo: el navegador maneja el foco y la tecla
 * Escape. Se navega con las flechas del teclado, con los botones o deslizando
 * el dedo. Sin JavaScript, cada foto abre su versión grande en una página.
 */
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gallery) => {
  const dialog = gallery.querySelector<HTMLDialogElement>('[data-lightbox]');
  const image = gallery.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const caption = gallery.querySelector<HTMLElement>('[data-lightbox-caption]');
  const items = Array.from(gallery.querySelectorAll<HTMLAnchorElement>('[data-lightbox-item]'));
  if (!dialog || !image || !items.length) return;

  let current = 0;

  function show(index: number) {
    current = (index + items.length) % items.length;
    const item = items[current]!;
    const thumb = item.querySelector('img');
    image!.src = item.href;
    image!.alt = thumb?.alt ?? '';
    if (caption) {
      caption.textContent = `${current + 1} / ${items.length}${thumb?.alt ? `  ·  ${thumb.alt}` : ''}`;
    }
  }

  items.forEach((item, i) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      show(i);
      dialog.showModal();
    });
  });

  gallery.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  gallery.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(current - 1));
  gallery.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(current + 1));

  // Clic en el fondo oscuro: cierra
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  // Deslizar con el dedo
  let startX = 0;
  dialog.addEventListener('touchstart', (event) => (startX = event.touches[0]?.clientX ?? 0), {
    passive: true,
  });
  dialog.addEventListener('touchend', (event) => {
    const delta = startX - (event.changedTouches[0]?.clientX ?? startX);
    if (Math.abs(delta) > 45) show(current + (delta > 0 ? 1 : -1));
  });
});

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
