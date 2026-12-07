# Manual SEO · Iglesias del Casco Antiguo

Qué se hizo para que el sitio aparezca bien en Google y en los asistentes de inteligencia
artificial, con la evidencia de cada punto y lo que falta para el lanzamiento.

**Última revisión:** 7 de diciembre de 2026, sobre la vista previa
[ica-test.netlify.app](https://ica-test.netlify.app).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/resumen-oscuro.png">
  <img src="img/resumen-claro.png" alt="Resultados de Google Lighthouse en 10 páginas: velocidad de 99 a 100, accesibilidad de 96 a 100, buenas prácticas 100 y SEO 100 al lanzamiento (hoy 69 porque el sitio está bloqueado a propósito).">
</picture>

## Contenido

1. [Resumen en 30 segundos](#resumen-en-30-segundos)
2. [Qué es el SEO, en palabras simples](#qué-es-el-seo-en-palabras-simples)
3. [Por qué hoy Google no muestra el sitio](#por-qué-hoy-google-no-muestra-el-sitio)
4. [Lo que se hizo, punto por punto](#lo-que-se-hizo-punto-por-punto)
5. [Resultados de Lighthouse por página](#resultados-de-lighthouse-por-página)
6. [Lo que falta para el lanzamiento](#lo-que-falta-para-el-lanzamiento)
7. [Recomendaciones para después del lanzamiento](#recomendaciones-para-después-del-lanzamiento)
8. [Cómo comprobarlo uno mismo](#cómo-comprobarlo-uno-mismo)
9. [Dónde está cada cosa en el código](#dónde-está-cada-cosa-en-el-código)
10. [Glosario](#glosario)

Anexos: [evidencia página por página](paginas.md) ·
[datos de Lighthouse (CSV)](datos/lighthouse-2026-12-07.csv)

---

## Resumen en 30 segundos

**Todo el SEO que depende del sitio está hecho.** Las 42 páginas (21 en español y 21 en inglés)
cumplen las 11 comprobaciones técnicas, cargan rápido en celular y están descritas para Google
con datos estructurados. Lo que falta son pasos del lanzamiento que solo se pueden dar cuando el
sitio esté en su dominio final.

| Área                                              | Estado       | Detalle                                               |
| :------------------------------------------------ | :----------- | :---------------------------------------------------- |
| Títulos y descripciones para Google               | ✅ Hecho     | 42 de 42 páginas, sin repetidos                       |
| Versiones en español e inglés enlazadas           | ✅ Hecho     | Google muestra a cada persona su idioma               |
| Mapa del sitio y robots.txt                       | ✅ Hecho     | 42 direcciones, se actualiza solo                     |
| Datos estructurados (schema.org)                  | ✅ Hecho     | Iglesias, museo, mirador, organización y más          |
| Preguntas frecuentes marcadas para Google y la IA | ✅ Hecho     | Página de Visitas, en los dos idiomas                 |
| Imágenes descritas (texto alternativo)            | ✅ Hecho     | 424 descritas y 66 decorativas, ninguna sin revisar   |
| Velocidad en celular                              | ✅ Hecho     | 99 a 100 puntos, contenido visible en 1,4 a 2,1 s     |
| Seguridad (HTTPS y cabeceras)                     | ✅ Hecho     | 100 en buenas prácticas                               |
| Foto propia al compartir cada página en redes     | ✅ Hecho     | Cada iglesia y sección con su foto                    |
| Aparecer en Google                                | ⏳ Al lanzar | Bloqueado a propósito hasta el lanzamiento            |
| Google Search Console, dominio y redirecciones    | ⏳ Al lanzar | Ver [lo que falta](#lo-que-falta-para-el-lanzamiento) |

---

## Qué es el SEO, en palabras simples

- **SEO** (optimización para buscadores): que el sitio aparezca, y bien presentado, cuando alguien
  busca en Google cosas como "iglesias casco antiguo panamá" o "horario de misa catedral panamá".
- **GEO** (optimización para motores generativos): que los asistentes de inteligencia artificial
  (ChatGPT, Gemini, Perplexity y los resúmenes con IA de Google) entiendan el sitio y lo citen
  como fuente al responder.
- **AEO** (optimización para respuestas): dar respuestas directas y ordenadas (horarios, preguntas
  frecuentes, direcciones) que Google o un asistente de voz puedan leer tal cual.

Las tres se apoyan en lo mismo: páginas claras, rápidas, bien descritas y sin errores técnicos.

```mermaid
flowchart LR
    A["Una persona busca<br/>«iglesias casco antiguo»"] --> B["Google o la IA<br/>recorren el sitio con<br/>el mapa del sitio"]
    B --> C["Leen cada página:<br/>título, descripción y<br/>datos estructurados"]
    C --> D["Muestran el resultado<br/>en el idioma de la persona,<br/>con foto y horarios"]
    D --> E["La persona entra:<br/>la página carga en<br/>menos de 2,5 segundos"]
    E --> F["Reserva en Gotuuri<br/>o escribe por WhatsApp"]
```

---

## Por qué hoy Google no muestra el sitio

**Es a propósito.** Mientras el sitio esté en la vista previa (`ica-test.netlify.app`), cada página
le pide a Google que no la muestre (etiqueta `noindex`). Así se evita que Google guarde una versión
de prueba, con una dirección provisional, que luego compita con el sitio real.

Por eso Lighthouse marca hoy **69 en SEO**: de sus 10 comprobaciones de SEO pasan 9, y la única que
falla es justamente "la página está bloqueada para buscadores".

Para demostrar que es lo único que falta, se generó una copia del sitio con el bloqueo quitado (tal
como quedará el día del lanzamiento) y se midió con la misma herramienta:

| Página           | SEO hoy (vista previa) | SEO con el bloqueo quitado |
| :--------------- | :--------------------: | :------------------------: |
| Portada          |           69           |          **100**           |
| Catedral         |           69           |          **100**           |
| Visitas          |           69           |          **100**           |
| Visitas (inglés) |           69           |          **100**           |
| Mirador          |           69           |          **100**           |

El bloqueo se quita cambiando una sola línea (`indexable = true` en `src/data/site.ts`). Ese mismo
cambio agrega el mapa del sitio a `robots.txt` y quita el bloqueo de PDF e imágenes.

---

## Lo que se hizo, punto por punto

### 1. Título y descripción de cada página

Es lo que Google muestra en sus resultados: el título como enlace azul y la descripción como texto
gris debajo. Cada una de las 42 páginas tiene los suyos, escritos a mano y distintos entre sí, en
español y en inglés.

En esta revisión se ajustaron las descripciones que eran demasiado largas (Google las cortaba con
"…") o demasiado cortas. Hoy las 42 están en el rango recomendado:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/descripciones-oscuro.png">
  <img src="img/descripciones-claro.png" alt="Largo de las descripciones antes y ahora. Antes, 17 páginas pasaban de 160 caracteres y 2 tenían menos de 120. Ahora las 42 están entre 120 y 160.">
</picture>

Los títulos siguen el formato "Página · Iglesias del Casco Antiguo". Solo dos pasan de 65 caracteres
(la Catedral, en los dos idiomas) porque llevan el nombre oficial completo, "Catedral Basílica Santa
María la Antigua". Se dejó así a propósito: es lo que la gente busca, y Google solo recortaría el
nombre del sitio al final.

### 2. Una idea por página, con direcciones claras

- Cada página tiene **un solo encabezado principal** (H1) que dice de qué trata (42 de 42).
- Las direcciones son legibles y en el idioma de la página: `/catedral/` y `/en/cathedral/`,
  `/visitas/` y `/en/visits/`.
- Cada página indica su **dirección canónica** (la oficial), para que Google no la cuente dos veces
  si alguien la enlaza con otra forma.
- **Ningún enlace interno está roto** (revisados todos los enlaces de las 42 páginas).

### 3. Español e inglés bien enlazados

Cada página le dice a Google cuál es su versión en el otro idioma (etiquetas `hreflang`). Así, quien
busca en inglés ve la página en inglés y quien busca en español ve la de español, sin que Google las
trate como contenido repetido.

El cambio automático de idioma (un visitante con el navegador en inglés pasa a la versión en inglés)
no se aplica a los buscadores, para que Google pueda leer y guardar las dos versiones.

### 4. Mapa del sitio y robots.txt

- [`/sitemap.xml`](https://ica-test.netlify.app/sitemap.xml) lista las 42 direcciones, cada una con
  su versión en el otro idioma. Se genera solo: una página nueva aparece sin hacer nada.
- [`/robots.txt`](https://ica-test.netlify.app/robots.txt) permite recorrer todo el sitio. No bloquea
  a Google ni a los buscadores de inteligencia artificial, para que puedan citarlo.

### 5. Datos estructurados (schema.org)

Son descripciones en un formato que las máquinas entienden: "esto es una iglesia, está en el Casco
Antiguo, abre de 7:00 a 19:00". Google los usa para mostrar resultados más completos, y los
asistentes de IA para responder con datos exactos.

| Tipo                | Qué le dice a Google                                      | Dónde                      |
| :------------------ | :-------------------------------------------------------- | :------------------------- |
| `Organization`      | Quiénes son, logo, teléfono, correo e Instagram           | Portada                    |
| `WebSite`           | El nombre del sitio y su idioma                           | Portada                    |
| `Church`            | Cada iglesia: nombre, foto, dirección y horario de visita | Las 6 iglesias             |
| `Museum`            | El Museo de la Orden de la Merced                         | Museo                      |
| `TouristAttraction` | El Mirador de San Francisco, con su horario               | Mirador                    |
| `FAQPage`           | Las 7 preguntas frecuentes con sus respuestas             | Visitas                    |
| `BreadcrumbList`    | La ruta de navegación (Inicio › Visitas › Mirador)        | Todas las páginas internas |

Ejemplo real de la página de la Catedral (lo que Google lee, resumido):

```json
{
  "@type": "Church",
  "name": "Catedral Basílica Santa María la Antigua",
  "url": "https://iglesiascascoantiguo.org/catedral/",
  "description": "Catedral Basílica Santa María la Antigua: la primera Catedral Católica de tierra firme de América, en el corazón del Casco Antiguo de Panamá.",
  "address": { "addressLocality": "Casco Antiguo, Ciudad de Panamá", "addressCountry": "PA" },
  "openingHoursSpecification": [{ "opens": "07:00", "closes": "19:00" }]
}
```

Los horarios salen del mismo archivo que usa el sitio (`src/data/schedule.ts`): si cambia un horario
en la página, cambia también lo que lee Google.

### 6. Preguntas frecuentes listas para la IA

Las 7 preguntas de la página de Visitas ("¿Dónde compro las entradas?", "¿A qué hora abre el
Mirador?", "¿Puedo asistir a misa?"…) están marcadas como preguntas y respuestas. Es el formato que
mejor aprovechan los asistentes de IA y las búsquedas por voz para citar una respuesta directa.

### 7. Imágenes descritas y livianas

- **Texto alternativo:** las 490 imágenes de las 42 páginas lo tienen. 424 llevan una descripción
  ("El Altar de Oro de la Iglesia San José en penumbra") y 66 son decorativas (fondos y adornos) marcadas vacías a
  propósito, para que los lectores de pantalla las salten. Google usa esas descripciones para
  entender las fotos y mostrarlas en Google Imágenes.
- **Formato y tamaño:** las fotos se convierten solas a WebP y se entregan en varios tamaños, para que
  un celular no descargue la versión de computadora.
- **Carga diferida:** las fotos que están más abajo en la página se descargan solo cuando el visitante
  se acerca a ellas.

### 8. Velocidad

Google usa la velocidad como señal para ordenar resultados, sobre todo en celular. La medida más
importante es el **LCP**: cuánto tarda en verse el contenido principal. Google lo considera "bueno"
hasta 2,5 segundos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/lcp-celular-oscuro.png">
  <img src="img/lcp-celular-claro.png" alt="Tiempo hasta ver el contenido principal en celular, por página: Visitas 2,1 s; Visitas en inglés 2,0 s; Portada en inglés, Catedral y Portada 1,9 s; Historia 1,8 s; Contacto y Agenda 1,6 s; Mirador 1,5 s; Museo de la Merced 1,4 s. Todas por debajo del límite de 2,5 s.">
</picture>

Las otras dos medidas de Google también están en verde en las 20 mediciones:

| Medida                    | Qué mide                                | Límite "bueno" | Resultado del sitio    |
| :------------------------ | :-------------------------------------- | :------------: | :--------------------- |
| LCP (contenido principal) | Cuánto tarda en verse lo importante     |  hasta 2,5 s   | 1,4 a 2,1 s en celular |
| CLS (estabilidad visual)  | Si las cosas se mueven mientras carga   |   hasta 0,1    | 0 a 0,06               |
| TBT (tiempo de bloqueo)   | Si la página responde rápido al tocarla |  hasta 200 ms  | 0 a 46 ms              |

Cómo se logró: páginas generadas de antemano (no se arman en cada visita), fuentes pedidas desde el
inicio para que el texto no salte, videos en formato AV1 (de 15 % a 45 % más livianos) y archivos
guardados en caché por un año.

### 9. Pensado primero para celular

Google revisa la versión para celular de cada sitio. Todas las páginas se adaptan a cualquier
pantalla, con textos legibles y botones de tamaño cómodo para el dedo.

### 10. Accesibilidad

Un sitio accesible (para personas con lectores de pantalla, poca visión o que navegan con teclado)
también es más fácil de entender para Google. **19 de 20 mediciones dieron 100.**

> **Sobre el 96 de la portada en celular:** Lighthouse revisó el aviso de la Gran Posada justo
> mientras aparecía (tarda medio segundo en hacerse visible) y midió el texto "Evento especial" a
> medio aparecer. Ya visible, ese texto blanco sobre rojo tiene un contraste de 5,4 a 1, por encima
> del mínimo de 4,5 a 1. La misma página en computadora da 100.

### 11. Seguridad

El sitio funciona solo con HTTPS (candado en el navegador; las direcciones con `http://` redirigen
solas) y envía las cabeceras de seguridad recomendadas: HSTS, `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`. Por eso da 100 en buenas prácticas.

### 12. Una foto propia al compartir en redes

Cuando alguien comparte un enlace por WhatsApp, Facebook o LinkedIn, aparece una tarjeta con foto,
título y descripción (etiquetas Open Graph). Desde esta revisión, cada iglesia y cada sección muestra
su propia foto, recortada sola al tamaño que piden las redes:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/compartir-oscuro.jpg">
  <img src="img/compartir-claro.jpg" alt="Fotos que aparecen al compartir 12 páginas del sitio: Portada, Catedral, La Merced, San José, Santo Domingo, San Francisco, San Felipe Neri, Visitas, Museo de la Merced, Mirador, Semana Santa y Agenda.">
</picture>

Las fotos se verán al compartir cuando el sitio esté en su dominio final, porque las tarjetas apuntan
a esa dirección.

### 13. Direcciones antiguas y página de error

- Las direcciones de la vista previa anterior (por ejemplo `/merced.html`) redirigen solas a la nueva
  (redirección 301), así que los enlaces guardados siguen funcionando.
- Si alguien entra a una dirección que no existe, ve una página de error en su idioma con enlaces a
  las secciones principales, en lugar de una pantalla en blanco.

---

## Resultados de Lighthouse por página

[Lighthouse](https://developer.chrome.com/docs/lighthouse) es la herramienta de Google que mide
velocidad, accesibilidad, buenas prácticas y SEO, de 0 a 100. Se midieron 10 páginas en celular (con
conexión 4G simulada) y en computadora, sobre el sitio publicado, el 7 de diciembre de 2026
(Lighthouse 13.7).

| Página             | Celular: velocidad · accesibilidad · prácticas | Computadora: velocidad · accesibilidad · prácticas | Contenido principal en celular (LCP) |
| :----------------- | :--------------------------------------------: | :------------------------------------------------: | :----------------------------------: |
| Portada            |                 99 · 96 · 100                  |                  100 · 100 · 100                   |                1,9 s                 |
| Catedral           |                 99 · 100 · 100                 |                  100 · 100 · 100                   |                1,9 s                 |
| Visitas            |                 99 · 100 · 100                 |                  100 · 100 · 100                   |                2,1 s                 |
| Agenda             |                100 · 100 · 100                 |                  100 · 100 · 100                   |                1,6 s                 |
| Mirador            |                100 · 100 · 100                 |                  100 · 100 · 100                   |                1,5 s                 |
| Museo de la Merced |                100 · 100 · 100                 |                  100 · 100 · 100                   |                1,4 s                 |
| Historia           |                100 · 100 · 100                 |                  100 · 100 · 100                   |                1,8 s                 |
| Contacto           |                100 · 100 · 100                 |                  100 · 100 · 100                   |                1,6 s                 |
| Portada (inglés)   |                 99 · 100 · 100                 |                  100 · 100 · 100                   |                1,9 s                 |
| Visitas (inglés)   |                 99 · 100 · 100                 |                  100 · 100 · 100                   |                2,0 s                 |

El SEO no aparece en la tabla porque hoy da 69 en todas por el bloqueo intencional (ver
[por qué](#por-qué-hoy-google-no-muestra-el-sitio)). Todos los valores, incluidos CLS y TBT, están en
[`datos/lighthouse-2026-12-07.csv`](datos/lighthouse-2026-12-07.csv) y la prueba con el bloqueo
quitado en [`datos/lighthouse-lanzamiento-2026-12-07.csv`](datos/lighthouse-lanzamiento-2026-12-07.csv).

---

## Lo que falta para el lanzamiento

Estos pasos no se pueden dar antes, porque dependen del dominio final.

| Paso                                                                                                          | Quién            | Para qué                                                                                    |
| :------------------------------------------------------------------------------------------------------------ | :--------------- | :------------------------------------------------------------------------------------------ |
| 1. Confirmar el dominio final (hoy provisional: `iglesiascascoantiguo.org`)                                   | ICA              | Todas las direcciones para Google usan ese dominio                                          |
| 2. Preparar las **redirecciones 301** desde las páginas del sitio actual hacia las nuevas                     | Equipo web       | No perder lo que el sitio actual ya tiene ganado en Google                                  |
| 3. Quitar el bloqueo: `indexable = true` en `src/data/site.ts`                                                | Equipo web       | Que Google pueda mostrar el sitio                                                           |
| 4. Dar de alta el sitio en **Google Search Console**, verificar el dominio y enviar el mapa del sitio         | ICA y equipo web | Que Google lo recorra en días y no en semanas, y ver cómo lo encuentran                     |
| 5. Hacer lo mismo en **Bing Webmaster Tools** (se puede importar desde Search Console)                        | Equipo web       | Bing alimenta también a Copilot y a otros asistentes de IA                                  |
| 6. Pasar 3 o 4 páginas por la **Prueba de resultados enriquecidos** de Google                                 | Equipo web       | Confirmar que Google lee bien los datos estructurados en el dominio real                    |
| 7. Revisar las fichas de **Google Maps** (Perfil de Empresa) de cada iglesia, el museo y el mirador           | ICA              | Horarios, fotos y enlace a su página del sitio: es lo primero que ve quien busca en el mapa |
| 8. Decidir si se usará una herramienta de estadísticas (hoy en pausa) y anotarla en la política de privacidad | ICA              | Saber cuántas personas llegan y desde dónde                                                 |
| 9. Revisar Search Console a las 2, 4 y 8 semanas                                                              | Equipo web       | Corregir a tiempo cualquier página que Google no haya guardado                              |

> Después del lanzamiento, Google suele tardar entre unos días y algunas semanas en mostrar todas las
> páginas. Enviar el mapa del sitio en Search Console (paso 4) acelera ese proceso.

---

## Recomendaciones para después del lanzamiento

No son necesarias para lanzar. Son las mejoras con más impacto para crecer en Google y en la IA:

1. **Fiestas y procesiones como eventos.** Marcar las fechas de la Agenda y de Semana Santa como
   eventos de schema.org, para que puedan aparecer en Google con fecha y lugar.
2. **Ubicación exacta de cada iglesia.** Agregar sus coordenadas a los datos estructurados, para unir
   mejor cada página con su ficha de Google Maps.
3. **Más preguntas frecuentes.** Por ejemplo, en cada iglesia ("¿Se puede entrar con niños?", "¿Hay
   misa en inglés?"). Son las respuestas que más citan los asistentes de IA.
4. **Enlaces desde sitios de confianza.** Pedir que enlacen al sitio la Arquidiócesis de Panamá, la
   Autoridad de Turismo de Panamá, Gotuuri y los medios que publiquen las actividades. Para Google, cada enlace
   así es un voto de confianza.
5. **Reseñas en Google Maps.** Invitar a los visitantes a dejar su opinión en las fichas de cada
   iglesia.
6. **Contenido nuevo con frecuencia.** Avisos y actividades actualizados (lo hará posible el panel de
   administración previsto para 2027). Google visita más seguido los sitios que cambian.

---

## Cómo comprobarlo uno mismo

Sin saber programar:

- **Velocidad y SEO de cualquier página:** entrar a [PageSpeed Insights](https://pagespeed.web.dev),
  pegar la dirección (por ejemplo `https://ica-test.netlify.app/catedral/`) y pulsar "Analizar".
- **Datos estructurados:** pegar la dirección en la
  [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results) de Google o en el
  [validador de schema.org](https://validator.schema.org).
- **Mapa del sitio:** abrir [ica-test.netlify.app/sitemap.xml](https://ica-test.netlify.app/sitemap.xml).
- **Lo que Google lee de una página:** en el navegador, clic derecho › "Ver código fuente de la
  página" y buscar `<title>`, `description` o `application/ld+json`.

Para el equipo técnico, desde la carpeta del proyecto:

```sh
npm run build    # genera el sitio en dist/
npm run seo      # revisa las 42 páginas (11 comprobaciones) y termina con error si algo falla
npm run seo -- --tabla docs/seo/paginas.md   # además actualiza la tabla de evidencia
npm run format   # ordena la tabla nueva
```

Resultado de la última revisión:

```text
✓ Título presente y distinto en cada página: 42 de 42
✓ Descripción de 120 a 160 caracteres, distinta en cada página: 42 de 42
✓ Un solo encabezado principal (H1): 42 de 42
✓ Dirección canónica: 42 de 42
✓ Versiones en español, inglés y x-default (hreflang): 42 de 42
✓ Idioma declarado en la página: 42 de 42
✓ Imagen para compartir en redes (existe el archivo): 42 de 42
✓ Datos estructurados de schema.org válidos: 42 de 42
✓ Todas las imágenes con texto alternativo: 42 de 42
✓ Enlaces internos sin romper: 42 de 42
✓ Mapa del sitio con todas las páginas: 42 de 42
```

---

## Dónde está cada cosa en el código

| Qué                                                            | Archivo                                                                                           |
| :------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Título, descripción, canónica, idiomas e imagen para compartir | [`src/layouts/BaseLayout.astro`](../../src/layouts/BaseLayout.astro)                              |
| Textos de título y descripción de cada página                  | `src/views/*Page.astro` y el campo `seo` de [`src/content/iglesias/`](../../src/content/iglesias) |
| Datos estructurados (schema.org)                               | [`src/data/schema.ts`](../../src/data/schema.ts)                                                  |
| Mapa del sitio                                                 | [`src/pages/sitemap.xml.ts`](../../src/pages/sitemap.xml.ts)                                      |
| robots.txt                                                     | [`src/pages/robots.txt.ts`](../../src/pages/robots.txt.ts)                                        |
| Bloqueo hasta el lanzamiento (`indexable`)                     | [`src/data/site.ts`](../../src/data/site.ts) y [`astro.config.mjs`](../../astro.config.mjs)       |
| Dominio del sitio                                              | [`astro.config.mjs`](../../astro.config.mjs) (`site`)                                             |
| Redirecciones                                                  | [`public/_redirects`](../../public/_redirects)                                                    |
| Caché y cabeceras de seguridad                                 | [`netlify.toml`](../../netlify.toml)                                                              |
| Revisión automática (`npm run seo`)                            | [`scripts/auditoria-seo.mjs`](../../scripts/auditoria-seo.mjs)                                    |

---

## Glosario

- **Canónica:** la dirección oficial de una página, para que Google no la cuente dos veces.
- **Core Web Vitals:** las tres medidas de experiencia de Google (LCP, CLS e INP/TBT).
- **Datos estructurados (schema.org):** descripción de la página en un formato que las máquinas
  entienden: tipo de lugar, dirección, horario.
- **hreflang:** etiqueta que une una página con su versión en otro idioma.
- **Indexar:** que Google guarde una página para poder mostrarla en sus resultados.
- **Lighthouse:** herramienta gratuita de Google que mide la calidad de una página de 0 a 100.
- **noindex:** pedido a Google para que no muestre una página. Hoy está activo a propósito.
- **Open Graph:** etiquetas que definen la tarjeta (foto, título, descripción) al compartir un enlace.
- **Redirección 301:** aviso de que una página se mudó para siempre a otra dirección. Google le pasa
  a la nueva lo que la antigua tenía ganado.
- **Search Console:** panel gratuito de Google para ver cómo encuentra el sitio y avisarle de cambios.
- **Texto alternativo (alt):** descripción de una imagen para lectores de pantalla y buscadores.
