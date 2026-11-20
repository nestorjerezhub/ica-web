/**
 * "El ascenso" del Mirador (src/components/mirador/ClimbSection.astro).
 *
 * Mientras la sección pasa por la pantalla, calcula cuánto se avanzó (de 0 a 1)
 * y con eso mueve el contador de escalones, llena la barra lateral, ilumina la
 * etapa que corresponde y funde la foto de abajo con la vista desde la cima.
 */
const section = document.querySelector<HTMLElement>('[data-climb]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (section && !reducedMotion) {
  const total = Number(section.dataset.climb) || 0;
  const counter = section.querySelector<HTMLElement>('[data-climb-count]');
  const bar = section.querySelector<HTMLElement>('[data-climb-bar]');
  const endImage = section.querySelector<HTMLElement>('.climb-end');
  const stages = Array.from(section.querySelectorAll<HTMLElement>('[data-at]'));
  const starts = stages.map((stage) => Number(stage.dataset.at));
  let ticking = false;

  const update = () => {
    ticking = false;
    const box = section.getBoundingClientRect();
    const distance = section.offsetHeight - window.innerHeight || 1;
    const progress = Math.min(1, Math.max(0, -box.top / distance));

    if (counter) counter.textContent = String(Math.round(progress * total));
    if (bar) bar.style.height = `${progress * 100}%`;
    // La vista desde arriba aparece en el último tramo de la subida
    if (endImage) endImage.style.opacity = String(Math.max(0, (progress - 0.55) / 0.45));

    stages.forEach((stage, i) => {
      const next = starts[i + 1] ?? Infinity;
      stage.classList.toggle('is-on', progress >= starts[i]! && progress < next);
    });
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
