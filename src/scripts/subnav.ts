/**
 * Menú de secciones de una página (Historia, Semana Santa): marca la sección
 * que se está leyendo y, en móvil, desliza el menú para que se vea.
 */
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-subnav] a'));

if (links.length && 'IntersectionObserver' in window) {
  const byId = new Map(links.map((link) => [link.hash.slice(1), link]));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const active = byId.get(entry.target.id);
        if (!active) return;
        links.forEach((link) => link.removeAttribute('aria-current'));
        active.setAttribute('aria-current', 'true');

        const bar = active.parentElement;
        if (bar && bar.scrollWidth > bar.clientWidth) {
          bar.scrollTo({ left: active.offsetLeft - 16, behavior: 'smooth' });
        }
      });
    },
    // Cuenta como "visible" la sección que cruza la franja superior de la pantalla
    { rootMargin: '-35% 0px -60% 0px' },
  );

  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
