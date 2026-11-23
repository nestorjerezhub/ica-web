// @ts-check
/// <reference types="node" />
import { appendFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { indexable } from './src/data/site.ts';

/**
 * Mientras el sitio no se lance (indexable = false en src/data/site.ts), agrega
 * a dist/_headers la cabecera X-Robots-Tag: noindex. Así Netlify le pide a
 * Google que no indexe nada, incluidos los PDF y las imágenes (las páginas ya
 * llevan su etiqueta noindex). Desde el lanzamiento no se agrega.
 *
 * @returns {import('astro').AstroIntegration}
 */
function noindexHeader() {
  return {
    name: 'ica-noindex-header',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        if (indexable) return;
        appendFileSync(
          new URL('_headers', dir),
          '# Sitio en construcción: que los buscadores no indexen nada\n/*\n  X-Robots-Tag: noindex, nofollow\n',
        );
        logger.info('Sitio sin indexar: se agregó X-Robots-Tag: noindex en _headers');
      },
    },
  };
}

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

  integrations: [noindexHeader()],

  vite: {
    plugins: [tailwindcss()],
  },
});
