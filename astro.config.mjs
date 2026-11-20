// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Dominio final del sitio. Se usa para las URL completas (Google, redes sociales).
  // Provisional: se confirma antes del lanzamiento.
  site: 'https://iglesiascascoantiguo.org',

  // Las páginas se generan como carpetas: /visitas/ en lugar de /visitas.html
  trailingSlash: 'always',

  // Español en la raíz del sitio (/) e inglés bajo /en/
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
