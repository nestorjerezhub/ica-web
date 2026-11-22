/**
 * Datos del responsable del sitio para el Aviso legal y la Política de privacidad
 * (src/views/LegalPage.astro).
 *
 * Lo que la clienta todavía debe confirmar va como { pending: 'qué falta' }:
 * en la página se ve resaltado en amarillo y `npm run build` avisa mientras
 * quede alguno. Al recibir el dato, se reemplaza el objeto por el texto.
 */
import { contact } from './site';

/** Un dato confirmado (texto) o uno que falta confirmar */
export type LegalValue = string | { pending: string };

export const legal = {
  /** Nombre legal de la entidad responsable del sitio */
  owner: { pending: 'Nombre legal de la entidad responsable' } as LegalValue,
  /** Dirección postal de las oficinas */
  address: {
    pending: 'Dirección exacta de las oficinas en la Iglesia Nuestra Señora de la Merced',
  } as LegalValue,
  /**
   * Correo para ejercer los derechos sobre los datos personales.
   * Provisional: el correo general, hasta que la clienta indique otro.
   */
  privacyEmail: contact.email,
  /** Fecha de la última revisión de los textos legales */
  updated: { es: '22 de noviembre de 2026', en: 'November 22, 2026' },
};

/** Lista de datos pendientes, para el aviso de la compilación */
export const pendingLegalData = Object.entries(legal)
  .filter(([, value]) => typeof value === 'object' && value !== null && 'pending' in value)
  .map(([key, value]) => `${key}: ${(value as { pending: string }).pending}`);

if (pendingLegalData.length) {
  console.warn(
    `\n[Textos legales] Faltan datos de la clienta en src/data/legal.ts:\n  - ${pendingLegalData.join('\n  - ')}\n`,
  );
}
