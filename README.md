# Iglesias del Casco Antiguo · Sitio web

Sitio informativo de las Iglesias del Casco Antiguo de Panamá: iglesias, visitas, agenda, horarios,
liturgia y contacto. La compra de entradas se hace en [Gotuuri](https://gotuuri.com/es/events-and-tickets).

> **SEO:** el manual con todo lo que se hizo para Google y la evidencia de cada punto está en
> [docs/seo/README.md](docs/seo/README.md).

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
| `npm run seo`          | Revisa el SEO de las páginas generadas (después de `build`)  |
| `npm run format`       | Ordena e indenta todo el código con Prettier                 |
| `npm run format:check` | Comprueba que el código esté ordenado, sin cambiar nada      |

## Estructura

```text
ica-web/
├── docs/seo/          Manual SEO con la evidencia de lo que se hizo (gráficas y datos)
├── netlify/           Funciones del servidor: fila de Instagram en vivo
├── public/            Archivos que se publican tal cual (favicon, videos, PDF descargables)
├── src/
│   ├── assets/        Imágenes que Astro optimiza automáticamente (logos, fotos)
│   ├── components/    Piezas reutilizables: menú, footer, íconos, selector de idioma
│   ├── content/       Contenido editable por página: iglesias/ (un archivo YAML por iglesia)
│   ├── data/          Datos generales: contactos, horarios, agenda, precios, estructura del menú
│   ├── i18n/          Idiomas: textos de la interfaz y mapa de rutas ES/EN
│   ├── layouts/       Plantilla base (encabezado SEO, menú y footer comunes)
│   ├── pages/         Una ruta por archivo: index.astro es /, en/index.astro es /en/
│   ├── scripts/       JavaScript del navegador (menú móvil, idioma)
│   ├── styles/        Estilos globales y colores de la marca
│   └── views/         Contenido de cada página, compartido por los dos idiomas
├── scripts/           Herramientas del proyecto: revisión SEO (npm run seo)
├── astro.config.mjs   Configuración de Astro (dominio, idiomas)
└── package.json       Dependencias y comandos
```

## Idiomas

- Español en la raíz (`/visitas/`) e inglés bajo `/en/` (`/en/visits/`). El mapa está en
  `src/i18n/routes.ts`.
- Los textos que se repiten (menú, footer, botones) están en `src/i18n/ui.ts`.
- Cada página tiene su contenido en `src/views/` y dos archivos mínimos en `src/pages/` (uno por
  idioma) que la llaman con `lang="es"` o `lang="en"`.
- **Cambio automático:** en la primera visita, si el navegador no está en español, el visitante
  pasa a la versión en inglés. Si elige un idioma en el selector ES | EN, se recuerda su elección.
  Los buscadores no son redirigidos, para que Google indexe las dos versiones.

## Editar una iglesia

Cada ficha de iglesia se arma con su archivo en `src/content/iglesias/` (por ejemplo
`catedral.yaml`). Ahí están todos sus textos en español (`es`) e inglés (`en`), las fotos, la
cronología y la ficha de Gotuuri a la que llevan sus botones de reservar. Si falta un texto o una foto no existe,
`npm run build` avisa con el nombre del archivo y del campo.

## Editar precios

Los precios "Desde" de Gotuuri están en un solo lugar: `src/data/prices.ts`. Al cambiar uno ahí, se
actualiza en todas las páginas que los muestran (tarifas de Visitas, Museo, Mirador y preguntas
frecuentes). En ese mismo archivo se indica el mes en que se revisaron (`pricesCheckedAt`).

Las fichas de iglesias no muestran precios: sus botones de reservar abren la ficha del producto en
Gotuuri, donde se ven los precios al día.

## Enlaces a Gotuuri

- El botón **Entradas** del menú y el footer llevan al listado de Gotuuri.
- Los botones de reservar de cada iglesia y los tres productos de la portada abren su **ficha** en
  Gotuuri (`item?package=N`). Los números están en `gotuuriProducts` (`src/data/site.ts`): cada
  producto tiene uno en español y otro en inglés.
- Cada iglesia indica su ficha con `product` en su archivo de `src/content/iglesias/`. San Francisco
  usa además `cta.product: mirador`, porque su franja final invita a subir al Mirador.

## Editar horarios

Todos los horarios están en `src/data/schedule.ts`: misas de cada iglesia, visitas (Mirador,
Catedral, Archivo Histórico), oficina parroquial y hora de las procesiones. Las horas se escriben
en formato de 24 horas (`'17:00'`) y el sitio las muestra como "5:00 p.m." en cada idioma. Un
cambio ahí se refleja en Horarios, Sacramentos, Visitas, Historia, Mirador y el footer.

## Editar la agenda

Las fiestas están en `src/data/agenda.ts`, en dos listas:

- `fixedEvents`: fiestas con fecha fija (mes y día).
- `movableEvents`: fiestas que dependen de la Pascua. Con `easterOffset` (días antes o después del
  Domingo de Pascua), la página calcula sola la fecha exacta de cada año.

Para agregar una fiesta se copia un bloque y se cambian sus datos. Con `church` se indica la
iglesia (de ahí salen el color y el enlace) y con `procession: true` aparece la etiqueta de
procesión. La página marca sola la próxima fecha.

## Publicación (Netlify)

El sitio se publica en [Netlify](https://www.netlify.com), conectado a este repositorio de GitHub:
cada cambio que llega a la rama `main` se construye y se publica solo, en uno o dos minutos. La
configuración está en `netlify.toml` (comando de construcción, versión de Node, caché y
cabeceras de seguridad).

- Si la construcción falla (por ejemplo, por un error en un archivo YAML), Netlify mantiene
  publicada la versión anterior y muestra el error en la pestaña **Deploys**.
- Mientras `indexable` sea `false` en `src/data/site.ts`, todas las respuestas llevan la cabecera
  `X-Robots-Tag: noindex` (la agrega `astro.config.mjs` en `dist/_headers`).

## Instagram en vivo

La fila "Síguenos en Instagram" de la portada muestra las 6 últimas publicaciones de
[@icascoantiguopanama](https://www.instagram.com/icascoantiguopanama/), con la API oficial de
Instagram. Una publicación nueva aparece sola en unos 5 a 10 minutos y cada foto abre su publicación.

- `netlify/functions/instagram.mts`: consulta las últimas publicaciones (`/api/instagram`).
- `netlify/functions/instagram-foto.mts`: entrega las fotos desde nuestro sitio, para que el
  navegador del visitante no se conecte con Instagram (así lo dice la política de privacidad).
- `netlify/functions/instagram-renovar.mts`: renueva el permiso cada semana (vence a los 60 días).
- `src/scripts/instagram.ts`: cambia las fotos en la página.

Si la cuenta no está conectada o Instagram falla, se ven las fotos fijas de `src/assets/instagram/`.
En `npm run dev` siempre se ven las fijas, porque ahí no corren las funciones de Netlify.

**Conectar la cuenta (una sola vez).** Debe ser una cuenta profesional (de empresa o de creador):

1. En [developers.facebook.com](https://developers.facebook.com/apps/), crear una app de tipo
   empresa y agregar el producto **Instagram**.
2. En **API setup with Instagram login**, agregar la cuenta @icascoantiguopanama y aceptar el
   permiso `instagram_business_basic`.
3. Pulsar **Generate token** junto a la cuenta y copiar el token.
4. En Netlify, **Project configuration > Environment variables**, crear `INSTAGRAM_TOKEN` con ese
   valor (marcado como secreto). El token es una clave: no va en el código ni por correo.
5. En **Deploys**, pulsar **Trigger deploy** para que el sitio lo use.

Si se cambia el token, se reemplaza el valor en Netlify y se repite el paso 5. Si la fila deja de
actualizarse, el motivo está en los registros de la función `instagram` en Netlify.

## Textos legales

La Política de privacidad (`/privacidad/`) y el Aviso legal (`/aviso-legal/`) están en
`src/views/LegalPage.astro`, en español e inglés, según la Ley 81 de 2019 de Panamá. Los datos del
responsable (nombre legal, dirección, correo de privacidad) están en `src/data/legal.ts`: los que
faltan se ven resaltados en amarillo y `npm run build` avisa mientras falte alguno.

Si el sitio empieza a usar algo nuevo que trate datos (estadísticas, formularios, cookies), hay
que describirlo en la política y cambiar la fecha de revisión en `legal.ts`.

## Google y buscadores

El detalle, con gráficas y resultados de las pruebas, está en el [manual SEO](docs/seo/README.md).

- **Mapa del sitio:** `/sitemap.xml` se genera solo con todas las páginas de `src/i18n/routes.ts`
  y la versión de cada una en el otro idioma.
- **robots.txt:** permite recorrer el sitio. Desde el lanzamiento (`indexable = true`) anuncia
  también el mapa del sitio.
- **Datos estructurados:** `src/data/schema.ts` describe para Google la organización, cada
  iglesia, el Museo y el Mirador (dirección y horarios) y las preguntas frecuentes de Visitas. La
  ruta de navegación agrega la suya.
- **Al compartir en redes:** cada página muestra la foto de su portada (BaseLayout la recorta sola a
  1200×630). Para usar otra foto se pasa `image` a `BaseLayout`.
- **Revisión:** `npm run seo` comprueba título, descripción (120 a 160 caracteres), canónica, idiomas,
  imagen para compartir, datos estructurados, textos alternativos y enlaces de todas las páginas.
- **Página 404:** `src/views/NotFoundPage.astro`. En Netlify, las direcciones bajo `/en/` que no
  existen muestran la versión en inglés (regla en `public/_redirects`).

## Videos

Los videos están en `public/video/`, cada uno en dos versiones:

- `nombre.mp4` (H.264): funciona en todos los navegadores.
- `nombre.av1.mp4` (AV1): más liviano con la misma calidad. El sitio lo usa solo en navegadores
  que lo reproducen con fluidez (`src/scripts/video-source.ts`); si falla, vuelve solo al MP4.

Para agregar uno se crean las dos versiones desde el video original, con
[ffmpeg](https://ffmpeg.org):

```sh
# Versión para todos los navegadores (720p)
ffmpeg -i original.mp4 -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -preset slow -crf 28 \
  -maxrate 1200k -bufsize 2400k -c:a aac -b:a 96k -movflags +faststart nombre.mp4

# Versión AV1
ffmpeg -i original.mp4 -vf "scale=1280:-2" -c:v libsvtav1 -preset 6 -crf 44 -g 240 \
  -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart nombre.av1.mp4
```

- Los videos cortos de fondo de las portadas no llevan sonido: se agrega `-an` y se quita
  `-c:a aac -b:a 96k`. En AV1 usan `-crf 40`.
- El video de la portada de inicio va en 1080p (sin `scale`) con `-crf 48`, y en móvil en un
  recorte cuadrado (`-vf "crop=1080:1080,scale=896:896"`).

Esos valores se eligieron midiendo la calidad con VMAF (noviembre de 2026): cada versión AV1 se ve
igual o mejor que su MP4 y pesa entre 15 % y 45 % menos.

## Convenciones

- **Indentación:** 2 espacios. Prettier la aplica solo al guardar (o con `npm run format`).
- **Colores de marca:** se usan como clases de Tailwind (`bg-crimson`, `text-merced`,
  `font-display`, etc.). Están definidos en `src/styles/global.css`.
- **Comentarios:** en español, cortos, explicando el porqué y no lo obvio.
- **Textos del sitio:** sin raya larga (—); se usan paréntesis, comas o se reescribe la frase.
- **Datos:** lo que cambia (agenda, horarios, contactos) va en `src/data/` o `src/content/`, no
  dentro del HTML. Un teléfono o correo se cambia en un solo lugar: `src/data/site.ts`; un
  horario, en `src/data/schedule.ts`.
- **Indexación:** `indexable` en `src/data/site.ts` está en `false` hasta el lanzamiento.
- **Google Maps:** el mapa de Contacto (`src/components/MapEmbed.astro`) se carga solo cuando el
  visitante pulsa "Cargar mapa". Así la página no se conecta con Google sin permiso y carga más
  rápido.

## Estado

El proyecto se está migrando por fases desde la versión anterior en HTML:

1. ✅ Base del proyecto (Astro, Tailwind, Prettier, TypeScript, Git)
2. ✅ Plantilla (idiomas, SEO, menú, footer) y portada en español e inglés
3. ✅ Contenido en datos y resto de páginas: las 6 fichas de iglesias, Visita Cultural (Visitas,
   Historia, Museo de la Merced, Mirador y Semana Santa), Liturgia (Agenda, Horarios y
   Sacramentos) y Comunidad (Música, Conservación, Educación y Contacto). 38 páginas en total.
4. ✅ Optimización de imágenes y videos: escudos en vector (SVG) y videos también en AV1
5. ✅ 404, privacidad y aviso legal, mapa del sitio, robots.txt y datos estructurados (faltan el
   nombre legal y la dirección exacta de la clienta)
6. ⏸ Analíticas: en pausa hasta decidir la herramienta (posiblemente la de Gotuuri)
7. 🔄 Netlify y pruebas: configuración (`netlify.toml`) y pruebas completas listas (84 auditorías
   Lighthouse con 100 en accesibilidad y buenas prácticas, enlaces internos y externos). Falta
   conectar Netlify al repositorio.
8. ⏳ Lanzamiento
