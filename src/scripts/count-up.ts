/**
 * Cifras que cuentan desde cero al aparecer en pantalla ([data-count]).
 *
 * El número final ya está escrito en la página: sin JavaScript, o si el
 * visitante pidió menos movimiento, se ve directamente.
 */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const format = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'es-PA');

function countUp(element: HTMLElement) {
  const end = Number(element.dataset.count);
  const duration = 1600;
  let startTime: number | undefined;

  const step = (now: number) => {
    startTime ??= now;
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = format.format(Math.round(end * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (counters.length && !reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((counter) => observer.observe(counter));
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
