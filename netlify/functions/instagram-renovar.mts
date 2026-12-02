/**
 * Tarea programada: renueva cada semana el permiso de Instagram, que vence a los
 * 60 días. Si fallara, quedan varias semanas para corregirlo: el aviso se ve en
 * Netlify, en los registros de la función instagram-renovar.
 */
import type { Config } from '@netlify/functions';
import { errorMessage, refreshToken } from '../lib/instagram.mts';

export default async () => {
  if (!process.env.INSTAGRAM_TOKEN) {
    console.info('[instagram-renovar] Cuenta sin conectar: falta INSTAGRAM_TOKEN');
    return;
  }
  try {
    const days = await refreshToken();
    console.info(`[instagram-renovar] Permiso renovado por ${days} días`);
  } catch (error) {
    console.error('[instagram-renovar] No se pudo renovar:', errorMessage(error));
  }
};

export const config: Config = { schedule: '@weekly' };
