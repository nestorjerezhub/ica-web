/**
 * Aparición suave al hacer scroll para los elementos con [data-reveal].
 *
 * Reemplaza a GSAP (que usaba el sitio anterior) con una API nativa del
 * navegador. Sin JavaScript, o si el visitante pidió menos movimiento, todo se
 * ve desde el principio (ver los estilos en src/styles/global.css).
 */
const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -14% 0px' },
  );
  elements.forEach((element) => observer.observe(element));
} else {
  elements.forEach((element) => element.classList.add('is-visible'));
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
