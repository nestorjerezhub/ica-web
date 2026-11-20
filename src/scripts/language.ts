/**
 * Preferencia de idioma del visitante.
 *
 * El cambio automático según el idioma del navegador vive en BaseLayout.astro
 * (debe correr antes de que la página se pinte). Aquí solo se guarda la
 * elección manual, que siempre tiene prioridad sobre la detección automática.
 */
export const LANG_STORAGE_KEY = 'ica-lang';

export function saveLangChoice(lang: string) {
  if (lang !== 'es' && lang !== 'en') return;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Navegación privada o almacenamiento bloqueado: el sitio funciona igual
  }
}
