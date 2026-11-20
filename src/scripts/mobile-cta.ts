/**
 * Barra de compra fija al pie en móvil: aparece cuando la portada ya pasó y
 * se esconde al llegar al footer, para no taparlo.
 */
const bar = document.querySelector<HTMLElement>('[data-mobile-cta]');

if (bar) {
  const hero = document.querySelector('main > header');
  const footer = document.querySelector('body > footer');
  let ticking = false;

  const update = () => {
    ticking = false;
    const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 400;
    const nearFooter = footer
      ? footer.getBoundingClientRect().top < window.innerHeight - 40
      : false;
    const visible = pastHero && !nearFooter;
    bar.classList.toggle('is-visible', visible);
    // Escondida, la barra no recibe foco con el teclado
    bar.inert = !visible;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
