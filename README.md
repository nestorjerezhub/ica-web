# Iglesias del Casco Antiguo · Sitio web

Sitio informativo de las Iglesias del Casco Antiguo de Panamá: iglesias, visitas, agenda, horarios,
liturgia y contacto. La compra de entradas se hace en [Gotuuri](https://gotuuri.com/es/events-and-tickets).

Está construido con [Astro](https://astro.build), que genera páginas HTML estáticas (rápidas y bien
indexadas por Google), con estilos en [Tailwind CSS](https://tailwindcss.com).

## Requisitos

- [Node.js](https://nodejs.org) 22.23 o superior (recomendado: 24)

## Comandos

Se ejecutan desde esta carpeta, en una terminal:

| Comando                | Qué hace                                                     |
| :--------------------- | :----------------------------------------------------------- |
| `npm install`          | Instala las dependencias (solo la primera vez)               |
| `npm run dev`          | Abre el sitio en modo desarrollo en `http://localhost:4321`  |
| `npm run build`        | Revisa errores y genera el sitio final en la carpeta `dist/` |
| `npm run preview`      | Muestra el sitio final generado, antes de publicarlo         |
| `npm run check`        | Revisa errores de tipos y de componentes                     |
| `npm run format`       | Ordena e indenta todo el código con Prettier                 |
| `npm run format:check` | Comprueba que el código esté ordenado, sin cambiar nada      |

## Estructura

```text
ica-web/
├── public/            Archivos que se publican tal cual (favicon, PDFs, videos)
├── src/
│   ├── assets/        Imágenes que Astro optimiza automáticamente
│   ├── components/    Piezas reutilizables: menú, footer, tarjetas, etc.
│   ├── content/       Datos editables: agenda, iglesias, contactos
│   ├── layouts/       Plantillas de página (head, menú y footer comunes)
│   ├── pages/         Una ruta por archivo: index.astro es la portada
│   └── styles/        Estilos globales y colores de la marca
├── astro.config.mjs   Configuración de Astro
└── package.json       Dependencias y comandos
```

## Convenciones

- **Indentación:** 2 espacios. Prettier la aplica solo al guardar (o con `npm run format`).
- **Colores de marca:** se usan como clases de Tailwind (`bg-crimson`, `text-merced`,
  `font-display`, etc.). Están definidos en `src/styles/global.css`.
- **Comentarios:** en español, cortos, explicando el porqué y no lo obvio.
- **Textos del sitio:** sin raya larga (—); se usan paréntesis, comas o se reescribe la frase.
- **Contenido:** los datos que cambian (agenda, horarios, contactos) van en `src/content/`, no
  dentro del HTML.

## Estado

El proyecto se está migrando por fases desde la versión anterior en HTML:

1. ✅ Base del proyecto (Astro, Tailwind, Prettier, TypeScript, Git)
2. ⏳ Plantilla, menú, footer y portada
3. ⏳ Contenido en datos y resto de páginas
4. ⏳ Optimización de imágenes y videos
5. ⏳ 404, privacidad, sitemap y datos estructurados
6. ⏳ Analíticas
7. ⏳ Netlify y pruebas
8. ⏳ Lanzamiento
