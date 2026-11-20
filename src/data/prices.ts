/**
 * Precios "Desde" (en dólares) tal como aparecen en el listado de Gotuuri:
 * https://gotuuri.com/es/events-and-tickets
 *
 * Solo se publica el precio más bajo de cada producto, sin desglose por tipo
 * de visitante. Si Gotuuri cambia un precio, se actualiza aquí y el cambio se
 * refleja en todo el sitio (visitas, iglesias, museo, mirador).
 */
import type { Lang } from '../i18n/ui';

export const prices = {
  /** Entrada a una iglesia (Catedral, San José, Santo Domingo, San Francisco, San Felipe) */
  iglesia: 2.54,
  museoMerced: 6.07,
  mirador: 9.07,
  seisIglesias: 11.07,
  paqueteCompleto: 26.07,
  tourGuiado: 36.07,
  becMasMerced: 31.57,
  seisIglesiasMasBec: 26.57,
} as const;

export type PriceKey = keyof typeof prices;

/** Mes en que se revisaron los precios en Gotuuri (se muestra en la página de visitas) */
export const pricesCheckedAt: Record<Lang, string> = {
  es: 'octubre de 2026',
  en: 'October 2026',
};

/** Precio listo para mostrar: "$2.54" */
export function formatPrice(key: PriceKey): string {
  return `$${prices[key].toFixed(2)}`;
}
