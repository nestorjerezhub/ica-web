/**
 * Comportamiento del encabezado:
 * - Abre y cierra el menú móvil (botón, fondo oscuro, tecla Escape y enlaces).
 * - Agrega sombra al menú principal al hacer scroll.
 * - Guarda en --nav-h el alto real del menú, para que los enlaces con ancla
 *   no queden tapados.
 * - Recuerda el idioma que el visitante elige en el selector ES | EN.
 */
import { saveLangChoice } from './language';

const root = document.documentElement;
const navbar = document.getElementById('navbar');
const menu = document.getElementById('mobile-menu');
const overlay = document.getElementById('menu-overlay');
const openButton = document.getElementById('menu-open');
const closeButton = document.getElementById('menu-close');

let lastFocus: HTMLElement | null = null;

function openMenu() {
  if (!menu) return;
  lastFocus = document.activeElement as HTMLElement | null;
  menu.removeAttribute('inert');
  menu.setAttribute('data-open', '');
  overlay?.setAttribute('data-open', '');
  openButton?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  closeButton?.focus();
}

function closeMenu() {
  if (!menu || !menu.hasAttribute('data-open')) return;
  menu.removeAttribute('data-open');
  menu.setAttribute('inert', '');
  overlay?.removeAttribute('data-open');
  openButton?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  lastFocus?.focus();
}

openButton?.addEventListener('click', openMenu);
closeButton?.addEventListener('click', closeMenu);
overlay?.addEventListener('click', closeMenu);
menu?.querySelectorAll('[data-close-menu]').forEach((link) => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

// Sombra del menú al bajar y alto real del menú
function updateNavbar() {
  if (!navbar) return;
  navbar.toggleAttribute('data-scrolled', window.scrollY > 60);
}
function updateNavHeight() {
  if (navbar) root.style.setProperty('--nav-h', `${navbar.offsetHeight}px`);
}
updateNavbar();
updateNavHeight();
window.addEventListener('scroll', updateNavbar, { passive: true });
window.addEventListener('resize', updateNavHeight, { passive: true });

// Selector de idioma: guarda la elección para no cambiarla automáticamente después
document.querySelectorAll<HTMLAnchorElement>('[data-set-lang]').forEach((link) => {
  link.addEventListener('click', () => saveLangChoice(link.dataset.setLang ?? ''));
});
