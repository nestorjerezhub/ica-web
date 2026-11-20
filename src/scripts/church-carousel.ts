/**
 * Carrusel de iglesias de la portada.
 *
 * Se apoya en el desplazamiento nativo del navegador (scroll con "snap") y suma:
 * - Flechas anterior / siguiente.
 * - Indicadores en línea, uno por cada posición posible.
 * - Avance automático cada 4,5 s, que se pausa si el visitante pasa el mouse,
 *   enfoca con el teclado o toca el carrusel. No se activa si pidió menos movimiento.
 */
const AUTOPLAY_MS = 4500;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const slides = root.querySelectorAll<HTMLElement>('[data-carousel-slide]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const dotsBox = root.querySelector<HTMLElement>('[data-carousel-dots]');
  if (!track || !slides.length) return;

  prev?.removeAttribute('hidden');
  next?.removeAttribute('hidden');

  const slideWidth = () => slides[0]?.offsetWidth || track.clientWidth;
  const perView = () => Math.max(1, Math.round(track.clientWidth / slideWidth()));
  const lastIndex = () => Math.max(0, slides.length - perView());
  const currentIndex = () => Math.round(track.scrollLeft / slideWidth());

  function goTo(index: number) {
    const target = Math.max(0, Math.min(index, lastIndex()));
    track!.scrollTo({ left: target * slideWidth(), behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  // Indicadores: uno por posición; el activo es más largo y blanco
  function buildDots() {
    if (!dotsBox) return;
    dotsBox.replaceChildren();
    const label = dotsBox.dataset.label ?? '';
    for (let i = 0; i <= lastIndex(); i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className =
        'box-content h-[2px] w-5 bg-white/30 bg-clip-content py-2 transition-all duration-300 data-active:w-10 data-active:bg-white';
      dot.setAttribute('aria-label', `${label} ${i + 1}`);
      dot.addEventListener('click', () => {
        goTo(i);
        restartAutoplay();
      });
      dotsBox.append(dot);
    }
    updateState();
  }

  function updateState() {
    const index = currentIndex();
    dotsBox?.querySelectorAll('button').forEach((dot, i) => {
      dot.toggleAttribute('data-active', i === index);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= lastIndex();
  }

  prev?.addEventListener('click', () => {
    goTo(currentIndex() - 1);
    restartAutoplay();
  });
  next?.addEventListener('click', () => {
    goTo(currentIndex() + 1);
    restartAutoplay();
  });

  let scrollTimer: number | undefined;
  track.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(updateState, 80);
    },
    { passive: true },
  );
  window.addEventListener('resize', buildDots, { passive: true });

  // Avance automático
  let timer: number | undefined;
  let paused = false;
  function tick() {
    if (paused || document.hidden) return;
    goTo(currentIndex() >= lastIndex() ? 0 : currentIndex() + 1);
  }
  function restartAutoplay() {
    if (reducedMotion) return;
    window.clearInterval(timer);
    timer = window.setInterval(tick, AUTOPLAY_MS);
  }
  const pause = () => (paused = true);
  const resume = () => (paused = false);
  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', resume);
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', resume);
  track.addEventListener('touchstart', pause, { passive: true });
  track.addEventListener('touchend', () => setTimeout(resume, 3000), { passive: true });

  buildDots();
  restartAutoplay();
});

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
