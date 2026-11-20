/**
 * Aviso flotante de la portada.
 * Aparece a los 3 s y se recoge a los 8 s si el visitante no interactúa.
 * Al cerrarlo queda un botón pequeño para volver a abrirlo.
 */
const card = document.getElementById('promo-card');
const badge = document.getElementById('promo-badge');
const closeButton = document.getElementById('promo-close');

if (card && badge) {
  let autoCollapse: number | undefined;

  const show = () => {
    card.removeAttribute('data-hidden');
    card.removeAttribute('inert');
    badge.setAttribute('data-hidden', '');
    badge.setAttribute('inert', '');
  };
  const collapse = () => {
    card.setAttribute('data-hidden', '');
    card.setAttribute('inert', '');
    badge.removeAttribute('data-hidden');
    badge.removeAttribute('inert');
    window.clearTimeout(autoCollapse);
  };

  // Mientras está oculto, el teclado no debe entrar en él
  card.setAttribute('inert', '');
  badge.setAttribute('inert', '');

  window.setTimeout(() => {
    show();
    autoCollapse = window.setTimeout(collapse, 8000);
  }, 3000);

  // Si el visitante lo toca o pasa el mouse, ya no se recoge solo
  const keepOpen = () => window.clearTimeout(autoCollapse);
  card.addEventListener('mouseenter', keepOpen);
  card.addEventListener('focusin', keepOpen);
  card.addEventListener('touchstart', keepOpen, { passive: true });

  closeButton?.addEventListener('click', () => {
    collapse();
    badge.focus();
  });
  badge.addEventListener('click', () => {
    show();
    closeButton?.focus();
  });
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
