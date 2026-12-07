/**
 * Revisión SEO del sitio generado: npm run seo (después de npm run build).
 *
 * Lee cada página de dist/ y comprueba lo que Google lee de ella: título,
 * descripción, encabezado principal, dirección canónica, versiones en cada
 * idioma, imagen para compartir, datos estructurados, textos alternativos de
 * las imágenes y enlaces internos. Termina con error si algo falla.
 *
 * Con --tabla <archivo.md> escribe además la tabla de todas las páginas
 * (así se genera docs/seo/paginas.md).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = 'dist';
if (!existsSync(dist)) {
  console.error('No existe dist/. Ejecuta primero: npm run build');
  process.exit(1);
}

const tableArg = process.argv.indexOf('--tabla');
const tableFile = tableArg > -1 ? process.argv[tableArg + 1] : null;

/** Largo recomendado de la descripción (lo que Google muestra sin cortar) */
const DESCRIPTION = { min: 120, max: 160 };
/** Desde este largo Google suele cortar el título (solo es un aviso) */
const TITLE_MAX = 65;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const files = walk(dist).map((file) => '/' + relative(dist, file).split(sep).join('/'));
const fileSet = new Set(files);

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const plain = (html) =>
  decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}(?:="([^"]*)")?[\\s>/]`));
  return match ? decode(match[1] ?? '') : null;
};
const meta = (head, key, value) => {
  const tag = (head.match(/<meta\b[^>]*>/g) ?? []).find((t) => attr(t, key) === value);
  return tag ? attr(tag, 'content') : null;
};
/** Ruta del archivo en dist/ para una dirección del sitio */
const toFile = (url) => {
  const path = decodeURIComponent(url.replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0]);
  return path.endsWith('/') ? path + 'index.html' : path;
};

const pages = files
  .filter((file) => file.endsWith('/index.html'))
  .map((file) => {
    const html = readFileSync(join(dist, file), 'utf8');
    const head = html.slice(0, html.indexOf('</head>'));
    const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => plain(m[1]));
    const images = html.match(/<img\b[^>]*>/g) ?? [];
    const schemas = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].flatMap((m) => {
      try {
        return [JSON.parse(m[1])['@type']];
      } catch {
        return ['(error)'];
      }
    });
    const internalLinks = [...html.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)]
      .map((m) => decode(m[1]))
      .filter((href) => !href.startsWith('//') && !href.startsWith('/api/'));
    const ogImage = meta(head, 'property', 'og:image');
    return {
      path: file.replace(/index\.html$/, ''),
      lang: (html.match(/<html lang="([^"]+)"/) ?? [])[1] ?? '',
      title: plain((head.match(/<title>([\s\S]*?)<\/title>/) ?? ['', ''])[1]),
      description: meta(head, 'name', 'description') ?? '',
      noindex: /noindex/.test(meta(head, 'name', 'robots') ?? ''),
      canonical: /<link rel="canonical" href="[^"]+"/.test(head),
      hreflang: (head.match(/hreflang="([^"]+)"/g) ?? []).map((t) => t.slice(10, -1)),
      ogImage,
      ogImageExists: !!ogImage && fileSet.has(toFile(ogImage)),
      h1: headings.length,
      images: images.length,
      imagesWithoutAlt: images.filter((tag) => attr(tag, 'alt') === null).length,
      decorativeImages: images.filter((tag) => attr(tag, 'alt') === '').length,
      schemas,
      brokenLinks: [
        ...new Set(internalLinks.filter((href) => !fileSet.has(toFile(href)) && href !== '/')),
      ],
    };
  })
  .filter((page) => !page.path.includes('404'))
  .sort((a, b) => a.path.localeCompare(b.path));

const repeated = (key) => {
  const count = {};
  for (const page of pages) count[page[key]] = (count[page[key]] ?? 0) + 1;
  return (page) => count[page[key]] > 1;
};
const repeatedTitle = repeated('title');
const repeatedDescription = repeated('description');

/** Reglas: cada una devuelve las páginas que no la cumplen */
const rules = [
  ['Título presente y distinto en cada página', (p) => !p.title || repeatedTitle(p)],
  [
    `Descripción de ${DESCRIPTION.min} a ${DESCRIPTION.max} caracteres, distinta en cada página`,
    (p) =>
      p.description.length < DESCRIPTION.min ||
      p.description.length > DESCRIPTION.max ||
      repeatedDescription(p),
  ],
  ['Un solo encabezado principal (H1)', (p) => p.h1 !== 1],
  ['Dirección canónica', (p) => !p.canonical],
  [
    'Versiones en español, inglés y x-default (hreflang)',
    (p) => !['es', 'en', 'x-default'].every((code) => p.hreflang.includes(code)),
  ],
  ['Idioma declarado en la página', (p) => !['es', 'en'].includes(p.lang)],
  ['Imagen para compartir en redes (existe el archivo)', (p) => !p.ogImageExists],
  [
    'Datos estructurados de schema.org válidos',
    (p) => !p.schemas.length || p.schemas.includes('(error)'),
  ],
  ['Todas las imágenes con texto alternativo', (p) => p.imagesWithoutAlt > 0],
  ['Enlaces internos sin romper', (p) => p.brokenLinks.length > 0],
];

let failed = 0;
console.log(`\nRevisión SEO de ${pages.length} páginas (dist/)\n`);
for (const [name, fails] of rules) {
  const bad = pages.filter(fails);
  failed += bad.length;
  console.log(`${bad.length ? '✗' : '✓'} ${name}: ${pages.length - bad.length} de ${pages.length}`);
  for (const page of bad) console.log(`    ${page.path}`);
}

const sitemapFile = join(dist, 'sitemap.xml');
const sitemapUrls = existsSync(sitemapFile)
  ? (readFileSync(sitemapFile, 'utf8').match(/<loc>/g) ?? []).length
  : 0;
const sitemapOk = sitemapUrls === pages.length;
if (!sitemapOk) failed++;
console.log(
  `${sitemapOk ? '✓' : '✗'} Mapa del sitio con todas las páginas: ${sitemapUrls} de ${pages.length}`,
);

const longTitles = pages.filter((p) => p.title.length > TITLE_MAX);
if (longTitles.length) {
  console.log(
    `\nAviso: ${longTitles.length} títulos pasan de ${TITLE_MAX} caracteres (Google corta el final):`,
  );
  for (const page of longTitles) console.log(`    ${page.path} (${page.title.length})`);
}
const images = pages.reduce((sum, p) => sum + p.images, 0);
const decorative = pages.reduce((sum, p) => sum + p.decorativeImages, 0);
console.log(`\nImágenes: ${images} (${images - decorative} descritas, ${decorative} decorativas)`);
const blocked = pages.filter((p) => p.noindex).length;
console.log(
  blocked
    ? `Bloqueo de buscadores ACTIVO en ${blocked} páginas (indexable = false, antes del lanzamiento)`
    : 'Bloqueo de buscadores desactivado: el sitio se puede indexar',
);

if (tableFile) {
  const types = (list) => [...new Set(list)].join(', ');
  const today = new Date().toLocaleDateString('es-PA', { dateStyle: 'long' });
  const count = (lang) => pages.filter((p) => p.lang === lang).length;
  const lines = [
    '# Evidencia página por página',
    '',
    `Generado con \`npm run seo -- --tabla docs/seo/paginas.md\` el ${today}, a partir del sitio`,
    `construido (${pages.length} páginas: ${count('es')} en español y ${count('en')} en inglés).`,
    '',
    '- **Título:** lo que Google muestra como enlace azul. Entre paréntesis, su largo en caracteres.',
    `- **Descripción:** el texto gris bajo el título. Todas miden entre ${DESCRIPTION.min} y ${DESCRIPTION.max} caracteres.`,
    '- **Datos para Google:** tipos de [schema.org](https://schema.org) que describen la página.',
    '- **Imágenes descritas:** fotos con texto alternativo. Las demás son decorativas (fondos, adornos,',
    '  logos repetidos) y se marcan vacías a propósito para que los lectores de pantalla las salten.',
    '',
    '[Volver al manual SEO](README.md)',
    '',
    '| Página | Título (caracteres) | Descripción (caracteres) | Datos para Google (schema.org) | Imágenes descritas |',
    '| :-- | :-- | :-: | :-- | :-: |',
    ...pages.map(
      (p) =>
        `| \`${p.path}\` | ${p.title.replace(/\|/g, '\\|')} (${p.title.length}) | ${p.description.length} | ${types(p.schemas)} | ${p.images - p.decorativeImages} de ${p.images} |`,
    ),
  ];
  writeFileSync(tableFile, lines.join('\n') + '\n');
  console.log(`\nTabla escrita en ${tableFile}`);
}

console.log(failed ? `\n${failed} problemas encontrados\n` : '\nTodo en orden\n');
process.exit(failed ? 1 : 0);
