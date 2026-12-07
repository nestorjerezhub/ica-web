/**
 * Colecciones de contenido del sitio.
 *
 * Cada colección es una carpeta en src/content/ con un archivo por elemento.
 * El "schema" describe qué campos debe tener cada archivo: si falta un texto
 * (por ejemplo, la versión en inglés) o una imagen no existe, la compilación
 * avisa con un error que dice el archivo y el campo.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { gotuuriProducts, type GotuuriProduct } from './data/site';
import { routes, type RouteKey } from './i18n/routes';

/** Texto en los dos idiomas */
const localized = z.object({ es: z.string(), en: z.string() });

/** Lista de párrafos en los dos idiomas */
const paragraphs = z.object({ es: z.array(z.string()), en: z.array(z.string()) });

/** Una página del sitio (clave de src/i18n/routes.ts) */
const routeKey = z.enum(Object.keys(routes) as [RouteKey, ...RouteKey[]]);

/** Una ficha de producto en Gotuuri (clave de gotuuriProducts en src/data/site.ts) */
const productKey = z.enum(Object.keys(gotuuriProducts) as [GotuuriProduct, ...GotuuriProduct[]]);

/** Valor que puede ser igual en ambos idiomas ("1674") o traducido ("S. XVIII" / "18th c.") */
const value = z.union([z.string(), localized]);

/**
 * Fichas de las iglesias: src/content/iglesias/<id>.yaml
 * El nombre del archivo es el id de la iglesia en src/data/churches.ts
 * (de ahí salen su color, su escudo y su dirección).
 */
const iglesias = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/iglesias' }),
  schema: ({ image }) => {
    const photo = z.object({
      src: image(),
      alt: localized,
      /** Encuadre de la foto (object-position), por ejemplo "50% 40%" */
      focus: z.string().optional(),
    });

    return z.object({
      /** Color de fondo de la portada (tono muy oscuro del color de la iglesia) */
      heroBg: z.string(),
      /** Búsqueda en Google Maps para el botón "Cómo llegar" */
      maps: z.string(),
      /** Ficha de la entrada en Gotuuri: la abren los botones de reservar */
      product: productKey,
      seo: z.object({ title: localized, description: localized }),
      hero: z.object({
        photo,
        crumb: localized,
        title: localized,
        titleEm: localized,
        intro: localized,
      }),
      facts: z.array(z.object({ value, label: localized })),
      lede: localized,
      /** Secciones de foto y texto (Historia, Arquitectura) */
      sections: z.array(
        z.object({
          eyebrow: localized,
          title: localized,
          titleEm: localized,
          paragraphs,
          photo,
        }),
      ),
      /** Sección destacada opcional (Santo Domingo: el Arco Chato) */
      feature: z
        .object({
          diagram: z.literal('arco-chato'),
          eyebrow: localized,
          title: localized,
          titleEm: localized,
          paragraphs,
        })
        .optional(),
      timeline: z.object({
        title: localized,
        titleEm: localized,
        items: z.array(z.object({ year: value, text: localized })),
      }),
      gallery: z
        .object({
          title: localized,
          titleEm: localized,
          photos: z.array(photo),
        })
        .optional(),
      details: z.object({
        title: localized,
        titleEm: localized,
        items: z.array(z.object({ title: localized, text: localized })),
      }),
      cta: z.object({
        title: localized,
        text: localized,
        /** Ficha de Gotuuri del botón de compra; si falta, la de la iglesia ("product") */
        product: productKey.optional(),
        buyLabel: localized,
        /** Segundo botón: una página del sitio (clave de src/i18n/routes.ts) */
        link: z.object({ route: routeKey, label: localized }),
      }),
    });
  },
});

export const collections = { iglesias };
