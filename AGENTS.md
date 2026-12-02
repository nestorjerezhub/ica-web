## Proyecto

Sitio informativo de las Iglesias del Casco Antiguo de Panamá. Es estático: lo único que corre en el
servidor son las funciones de `netlify/functions/` (fila de Instagram en vivo). Reglas del proyecto:

- Textos del sitio en español, sin raya larga (—).
- Diseño sobrio: sin tarjetas flotantes sobre la portada y sin puntos decorativos (viñetas, puntos de
  color, indicadores redondos). Se usan líneas finas.
- Toda compra de entradas enlaza a `https://gotuuri.com/es/events-and-tickets` y solo se muestran
  precios "Desde".
- Los datos que cambian (agenda, horarios, contactos) van en `src/content/`, no dentro del HTML.
- Antes de terminar un cambio: `npm run format` y `npm run build` sin errores.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
