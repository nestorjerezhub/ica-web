/**
 * Horarios de misas y de visita.
 *
 * Fuente: sitio anterior (horarios.html) y documento "Actualización de datos para
 * pág web" de la clienta (noviembre de 2026).
 *
 * Las horas se escriben en formato de 24 horas ("17:00") y el sitio las muestra
 * en el formato de cada idioma ("5:00 p.m."). Un cambio aquí se refleja en
 * Horarios, Sacramentos, Visitas, Historia, Mirador y el footer.
 */
import type { ChurchId } from './churches';
import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

/** Días de la semana en inglés, como los pide schema.org para Google */
export type DayOfWeek =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

const everyDay: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

/** Un horario de apertura: días (texto y lista) y horas de apertura y cierre */
export interface OpeningHours {
  days: Localized;
  dayOfWeek: DayOfWeek[];
  opens: string;
  closes: string;
}

/** Misas de una iglesia */
export interface MassSchedule {
  church: ChurchId;
  /** Texto pequeño sobre el nombre ("Parroquia") */
  label: Localized;
  rows: { days: Localized; times: string[] }[];
}

export const massTimes: MassSchedule[] = [
  {
    church: 'merced',
    label: { es: 'Parroquia', en: 'Parish' },
    rows: [
      {
        days: { es: 'Lunes a sábado', en: 'Monday to Saturday' },
        times: ['07:00', '17:00'],
      },
      {
        days: { es: 'Domingo', en: 'Sunday' },
        times: ['07:00', '09:00', '11:00', '13:00', '17:00'],
      },
    ],
  },
  {
    church: 'catedral',
    label: { es: 'Catedral Primada', en: 'Primate Cathedral' },
    rows: [{ days: { es: 'Todos los domingos', en: 'Every Sunday' }, times: ['12:00'] }],
  },
];

/** Horarios de visita */
export const visitHours = {
  /** Mirador de la torre de San Francisco de Asís */
  mirador: {
    days: { es: 'Todos los días', en: 'Every day' },
    dayOfWeek: everyDay,
    opens: '09:00',
    closes: '18:00',
  },
  /** Catedral Basílica y exposición Nova Civitas */
  catedral: {
    days: { es: 'Lunes a domingo', en: 'Monday to Sunday' },
    dayOfWeek: everyDay,
    opens: '07:00',
    closes: '19:00',
  },
  /** Archivo Histórico Arquidiocesano (con cita previa) */
  archive: {
    days: { es: 'Martes a jueves', en: 'Tuesday to Thursday' },
    dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday'],
    opens: '09:00',
    closes: '17:00',
  },
} satisfies Record<string, OpeningHours>;

/** Secretaría parroquial y oficinas, en la Iglesia de la Merced */
export const officeHours = {
  weekdays: {
    days: { es: 'Lunes a viernes', en: 'Monday to Friday' },
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '15:00',
  },
  saturday: {
    days: { es: 'Sábado', en: 'Saturday' },
    dayOfWeek: ['Saturday'],
    opens: '08:00',
    closes: '12:00',
  },
} satisfies Record<string, OpeningHours>;

/** Hora de salida de las procesiones de la agenda */
export const processionTime = '18:00';

/** Espacio que no se parte: "8:00 a.m." nunca queda en dos líneas */
const nbsp = ' ';

/**
 * Hora en el formato de cada idioma: "17:00" → "5:00 p.m.".
 * El mediodía se escribe "12:00 m.d." en español y "12:00 noon" en inglés.
 */
export function formatTime(time: string, lang: Lang): string {
  const { hour, minutes } = parseTime(time);
  if (hour === 12 && minutes === '00') return `12:00${nbsp}${lang === 'es' ? 'm.d.' : 'noon'}`;
  return `${clock(hour)}:${minutes}${nbsp}${hour < 12 ? 'a.m.' : 'p.m.'}`;
}

/**
 * Rango de horas en tres estilos:
 * - long: "9:00 a.m. a 6:00 p.m." (textos)
 * - short: "9:00 a 6:00" (cifras grandes)
 * - compact: "9 a 6" (cinta de datos)
 */
export function formatRange(
  { opens, closes }: Pick<OpeningHours, 'opens' | 'closes'>,
  lang: Lang,
  style: 'long' | 'short' | 'compact' = 'long',
): string {
  const join = lang === 'es' ? ' a ' : ' to ';
  const format = (time: string) => {
    if (style === 'long') return formatTime(time, lang);
    const { hour, minutes } = parseTime(time);
    return style === 'compact' && minutes === '00'
      ? String(clock(hour))
      : `${clock(hour)}:${minutes}`;
  };
  return format(opens) + join + format(closes);
}

/** Separa "17:30" en hora (17) y minutos ("30") */
function parseTime(time: string): { hour: number; minutes: string } {
  const [hour = '0', minutes = '00'] = time.split(':');
  return { hour: Number(hour), minutes };
}

/** Hora de 24 a 12 horas: 17 → 5, 0 → 12 */
function clock(hour: number): number {
  return hour % 12 === 0 ? 12 : hour % 12;
}
