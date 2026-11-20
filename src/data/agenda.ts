/**
 * Agenda de celebraciones de las Iglesias del Casco Antiguo.
 *
 * Hay dos listas:
 * - fixedEvents: fiestas que caen siempre el mismo día (mes y día).
 * - movableEvents: fiestas que dependen del Domingo de Pascua.
 *
 * Para agregar una fiesta se copia un bloque y se cambian sus datos:
 * - "church": iglesia donde se celebra (identificador de src/data/churches.ts).
 *   De ahí salen solos el color, el nombre y el enlace. Si no se indica, se
 *   muestra "Iglesias del Casco Antiguo".
 * - "procession: true" agrega la etiqueta "Procesión 6:00 p.m."
 *   (la hora está en src/data/schedule.ts).
 * - "easterOffset": días antes (negativo) o después del Domingo de Pascua. En el
 *   navegador se calcula la fecha exacta de cada año; sin ese dato (o sin
 *   JavaScript) se muestra solo el rango de meses.
 *
 * Fuente: sitio anterior (agenda.html) con los ajustes de la clienta de noviembre de 2026.
 */
import type { ChurchId } from './churches';
import type { RouteKey } from '../i18n/routes';
import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type AgendaCategory =
  'liturgia' | 'fiesta' | 'patronal' | 'merced' | 'patria' | 'cultura' | 'semanaSanta';

export const categoryLabels: Record<AgendaCategory, Localized> = {
  liturgia: { es: 'Liturgia', en: 'Liturgy' },
  fiesta: { es: 'Fiesta', en: 'Feast day' },
  patronal: { es: 'Fiesta patronal', en: 'Patronal feast' },
  merced: { es: 'Orden de la Merced', en: 'Order of Mercy' },
  patria: { es: 'Patria', en: 'National' },
  cultura: { es: 'Cultura', en: 'Culture' },
  semanaSanta: { es: 'Semana Santa', en: 'Holy Week' },
};

interface AgendaEventBase {
  category: AgendaCategory;
  title: Localized;
  text: Localized;
  church?: ChurchId;
  /** Página relacionada cuando no es la de una iglesia (por ejemplo, Semana Santa) */
  page?: RouteKey;
  procession?: boolean;
  /** Muestra un enlace de reserva al listado de Gotuuri */
  tickets?: boolean;
}

export interface FixedEvent extends AgendaEventBase {
  month: number;
  day: number;
}

export interface MovableEvent extends AgendaEventBase {
  /** Primer y último mes en que puede caer (se muestra sin JavaScript) */
  months: [number, number];
  easterOffset?: number;
}

export const fixedEvents: FixedEvent[] = [
  // --- Enero ---
  {
    month: 1,
    day: 6,
    category: 'liturgia',
    title: { es: 'Epifanía del Señor', en: 'Epiphany of the Lord' },
    text: {
      es: 'Día de Reyes. Incluye el recorrido de los Reyes Magos por las calles del Casco Antiguo.',
      en: 'Three Kings’ Day, with the Wise Men parading through the streets of the Casco Antiguo.',
    },
    procession: true,
  },
  {
    month: 1,
    day: 28,
    category: 'merced',
    title: { es: 'San Pedro Nolasco', en: 'Saint Peter Nolasco' },
    text: {
      es: 'Fiesta del fundador de la Orden de la Merced.',
      en: 'Feast of the founder of the Order of Mercy.',
    },
    church: 'merced',
    procession: true,
  },

  // --- Marzo ---
  {
    month: 3,
    day: 19,
    category: 'patronal',
    title: { es: 'Solemnidad de San José', en: 'Solemnity of Saint Joseph' },
    text: {
      es: 'Fiesta patronal de la iglesia del famoso Altar de Oro.',
      en: 'Patronal feast of the church of the famous Golden Altar.',
    },
    church: 'san-jose',
    procession: true,
  },

  // --- Mayo ---
  {
    month: 5,
    day: 12,
    category: 'fiesta',
    title: { es: 'San Pancracio', en: 'Saint Pancras' },
    text: {
      es: 'Fiesta en honor a San Pancracio, mártir.',
      en: 'Feast in honor of Saint Pancras, martyr.',
    },
    procession: true,
  },
  {
    month: 5,
    day: 22,
    category: 'fiesta',
    title: { es: 'Santa Rita de Casia', en: 'Saint Rita of Cascia' },
    text: {
      es: 'Fiesta de Santa Rita de Casia, abogada de las causas imposibles.',
      en: 'Feast of Saint Rita of Cascia, patron saint of impossible causes.',
    },
    procession: true,
  },
  {
    month: 5,
    day: 26,
    category: 'patronal',
    title: { es: 'San Felipe Neri', en: 'Saint Philip Neri' },
    text: {
      es: 'Fiesta del santo titular del Oratorio, uno de los templos más antiguos de la ciudad.',
      en: 'Feast of the patron saint of the Oratory, one of the oldest churches in the city.',
    },
    church: 'san-felipe',
    procession: true,
  },

  // --- Julio ---
  {
    month: 7,
    day: 20,
    category: 'fiesta',
    title: { es: 'Santa Librada', en: 'Saint Liberata' },
    text: {
      es: 'Fiesta en honor a Santa Librada, virgen y mártir.',
      en: 'Feast in honor of Saint Liberata (Santa Librada), virgin and martyr.',
    },
    procession: true,
  },

  // --- Agosto ---
  {
    month: 8,
    day: 8,
    category: 'patronal',
    title: { es: 'Santo Domingo de Guzmán', en: 'Saint Dominic de Guzmán' },
    text: {
      es: 'Fiesta del fundador de la Orden de Predicadores, titular de la iglesia del Arco Chato.',
      en: 'Feast of the founder of the Order of Preachers, patron of the church of the Arco Chato.',
    },
    church: 'santo-domingo',
    procession: true,
  },
  {
    month: 8,
    day: 31,
    category: 'merced',
    title: { es: 'San Ramón Nonato', en: 'Saint Raymond Nonnatus' },
    text: {
      es: 'Fiesta del santo mercedario, patrono de las mujeres embarazadas. Incluye la bendición de mujeres embarazadas.',
      en: 'Feast of the Mercedarian saint, patron of expectant mothers, with a blessing for pregnant women.',
    },
    church: 'merced',
    procession: true,
  },

  // --- Septiembre ---
  {
    month: 9,
    day: 8,
    category: 'fiesta',
    title: { es: 'Virgen de la Caridad del Cobre', en: 'Our Lady of Charity of El Cobre' },
    text: {
      es: 'Fiesta en honor a la Virgen de la Caridad del Cobre.',
      en: 'Feast in honor of Our Lady of Charity of El Cobre.',
    },
    procession: true,
  },
  {
    month: 9,
    day: 9,
    category: 'patronal',
    title: { es: 'Santa María la Antigua', en: 'Santa María la Antigua' },
    text: {
      es: 'Fiesta de la patrona de la República de Panamá, titular de la Catedral Basílica.',
      en: 'Feast of the patroness of the Republic of Panama, to whom the Cathedral Basilica is dedicated.',
    },
    church: 'catedral',
    procession: true,
  },
  {
    month: 9,
    day: 14,
    category: 'fiesta',
    title: { es: 'Cristo Pobre', en: 'The Poor Christ' },
    text: {
      es: 'Fiesta en honor al Cristo Pobre.',
      en: 'Feast in honor of the Poor Christ (Cristo Pobre).',
    },
    procession: true,
  },
  {
    month: 9,
    day: 19,
    category: 'merced',
    title: { es: 'Santa María de Cervelló', en: 'Saint Mary of Cervellón' },
    text: {
      es: 'Fiesta de la primera religiosa mercedaria, conocida como Santa María del Socorro.',
      en: 'Feast of the first Mercedarian nun, known as Saint Mary of Help (del Socorro).',
    },
    church: 'merced',
    procession: true,
  },
  {
    month: 9,
    day: 24,
    category: 'patronal',
    title: { es: 'Nuestra Señora de la Merced', en: 'Our Lady of Mercy' },
    text: {
      es: 'Fiesta patronal de la parroquia y de la Orden Mercedaria.',
      en: 'Patronal feast of the parish and of the Mercedarian Order.',
    },
    church: 'merced',
  },
  {
    month: 9,
    day: 25,
    category: 'fiesta',
    title: { es: 'Divino Niño Jesús', en: 'Divine Child Jesus' },
    text: {
      es: 'Fiesta en honor al Divino Niño Jesús.',
      en: 'Feast in honor of the Divine Child Jesus.',
    },
    procession: true,
  },

  // --- Octubre ---
  {
    month: 10,
    day: 4,
    category: 'patronal',
    title: { es: 'San Francisco de Asís', en: 'Saint Francis of Assisi' },
    text: {
      es: 'Fiesta del santo de Asís, titular del templo del mirador. Incluye la bendición de mascotas.',
      en: 'Feast of the saint of Assisi, patron of the church with the lookout, including the blessing of pets.',
    },
    church: 'san-francisco',
    procession: true,
  },

  // --- Noviembre ---
  {
    month: 11,
    day: 1,
    category: 'liturgia',
    title: { es: 'Todos los Santos', en: 'All Saints’ Day' },
    text: {
      es: 'Solemnidad de Todos los Santos. Misas en los templos del Casco Antiguo.',
      en: 'Solemnity of All Saints, with Masses in the churches of the Casco Antiguo.',
    },
  },
  {
    month: 11,
    day: 3,
    category: 'patria',
    title: { es: 'Te Deum Laudamus', en: 'Te Deum Laudamus' },
    text: {
      es: 'Acción de Gracias por la Patria.',
      en: 'Thanksgiving for the nation.',
    },
    procession: true,
  },

  // --- Diciembre ---
  {
    month: 12,
    day: 1,
    category: 'cultura',
    title: { es: 'Ruta de los Belenes', en: 'Nativity Scene Route' },
    text: {
      es: 'Temporada navideña: descubre los belenes del Casco Antiguo y el Museo Orden de la Merced.',
      en: 'Christmas season: discover the nativity scenes of the Casco Antiguo and the Order of Mercy Museum.',
    },
    tickets: true,
  },
  {
    month: 12,
    day: 8,
    category: 'liturgia',
    title: { es: 'Inmaculada Concepción', en: 'Immaculate Conception' },
    text: {
      es: 'Solemnidad de la Inmaculada Concepción de la Virgen María.',
      en: 'Solemnity of the Immaculate Conception of the Virgin Mary.',
    },
  },
  {
    month: 12,
    day: 24,
    category: 'liturgia',
    title: { es: 'Nochebuena', en: 'Christmas Eve' },
    text: {
      es: 'Celebraciones de la Natividad del Señor en los templos del Casco Antiguo.',
      en: 'Celebrations of the Nativity of the Lord in the churches of the Casco Antiguo.',
    },
  },
  {
    month: 12,
    day: 25,
    category: 'liturgia',
    title: { es: 'Navidad', en: 'Christmas Day' },
    text: {
      es: 'Solemnidad de la Natividad del Señor.',
      en: 'Solemnity of the Nativity of the Lord.',
    },
  },
];

export const movableEvents: MovableEvent[] = [
  {
    months: [2, 3],
    easterOffset: -46,
    category: 'liturgia',
    title: { es: 'Miércoles de Ceniza', en: 'Ash Wednesday' },
    text: {
      es: 'Inicio de la Cuaresma, camino hacia la Semana Santa.',
      en: 'The start of Lent, the road to Holy Week.',
    },
  },
  {
    months: [3, 4],
    easterOffset: -9,
    category: 'semanaSanta',
    title: { es: 'Viernes de Dolores', en: 'Friday of Sorrows' },
    text: {
      es: 'Procesión de la Virgen Dolorosa, apertura de la Semana Mayor.',
      en: 'Procession of Our Lady of Sorrows, opening Holy Week.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: -7,
    category: 'semanaSanta',
    title: { es: 'Domingo de Ramos', en: 'Palm Sunday' },
    text: {
      es: 'Entrada de Jesús en Jerusalén. Procesión solemne.',
      en: 'The entry of Jesus into Jerusalem, with a solemn procession.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: -5,
    category: 'semanaSanta',
    title: { es: 'Martes Santo', en: 'Holy Tuesday' },
    text: {
      es: 'Procesión de la Cofradía Cristo de la Buena Muerte.',
      en: 'Procession of the Brotherhood of the Christ of the Good Death.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: -4,
    category: 'semanaSanta',
    title: { es: 'Miércoles Santo', en: 'Holy Wednesday' },
    text: {
      es: 'Procesión de la Cofradía Cristo Pobre.',
      en: 'Procession of the Brotherhood of the Poor Christ.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: -3,
    category: 'semanaSanta',
    title: { es: 'Jueves Santo', en: 'Holy Thursday' },
    text: {
      es: 'Visita de las 7 iglesias: las seis iglesias de intramuros y la Capilla de la Presidencia acogen a los peregrinos. Procesiones de la Cofradía Santa Cena y la Cofradía Jesús Nazareno.',
      en: 'Visit to the 7 Churches: the six churches within the old city walls and the Chapel of the Presidency welcome pilgrims. Processions of the Last Supper and Jesus of Nazareth brotherhoods.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: -2,
    category: 'semanaSanta',
    title: { es: 'Viernes Santo', en: 'Good Friday' },
    text: {
      es: 'Pasión y muerte de Cristo en solemne procesión.',
      en: 'The passion and death of Christ in solemn procession.',
    },
    page: 'semanaSanta',
  },
  {
    months: [3, 4],
    easterOffset: 0,
    category: 'semanaSanta',
    title: { es: 'Domingo de Resurrección', en: 'Easter Sunday' },
    text: {
      es: 'Encuentro del Cristo Resucitado y la Virgen de la Gloria.',
      en: 'The meeting of the Risen Christ and Our Lady of Glory.',
    },
    page: 'semanaSanta',
  },
  {
    // Sin easterOffset: en algunas diócesis se celebra el jueves y en otras el domingo
    months: [5, 6],
    category: 'liturgia',
    title: { es: 'Corpus Christi', en: 'Corpus Christi' },
    text: {
      es: 'Procesión del Santísimo por las calles del Casco Antiguo.',
      en: 'Procession of the Blessed Sacrament through the streets of the Casco Antiguo.',
    },
    church: 'catedral',
  },
  {
    months: [5, 7],
    easterOffset: 68,
    category: 'fiesta',
    title: { es: 'Sagrado Corazón de Jesús', en: 'Sacred Heart of Jesus' },
    text: {
      es: 'Solemnidad del Sagrado Corazón de Jesús. Su fecha cambia cada año según la Pascua.',
      en: 'Solemnity of the Sacred Heart of Jesus. Its date changes every year with Easter.',
    },
    procession: true,
  },
];

/** Nombres de los meses para la agenda */
export const monthNames: Record<Lang, { long: string[]; short: string[] }> = {
  es: {
    long: [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ],
    short: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  },
  en: {
    long: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
};

/** Cuántas fiestas salen en procesión (se muestra en la página) */
export const processionCount = [...fixedEvents, ...movableEvents].filter(
  (event) => event.procession,
).length;
