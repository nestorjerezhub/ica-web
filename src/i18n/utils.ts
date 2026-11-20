/**
 * Utilidades de idioma que usan las páginas y los componentes.
 */
import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

/** Detecta el idioma de la página a partir de su dirección: /en/... es inglés. */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first && first in languages ? (first as Lang) : defaultLang;
}

/** Devuelve la función t() para leer los textos de la interfaz en un idioma. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Código de idioma completo para Open Graph y el atributo lang. */
export const locales: Record<Lang, string> = {
  es: 'es_PA',
  en: 'en_US',
};
