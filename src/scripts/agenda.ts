/**
 * Agenda de celebraciones (src/views/AgendaPage.astro):
 *
 * 1. Fiestas que dependen de la Pascua: calcula el Domingo de Pascua y cambia
 *    el rango de meses ("Entre mar y abr") por la fecha exacta. Muestra las
 *    fechas de este año o, si ya pasaron todas, las del próximo.
 * 2. Marca con "Próxima fecha" la celebración más cercana a hoy.
 *
 * Sin JavaScript la agenda se ve completa, solo que sin estas dos ayudas.
 */
const agenda = document.querySelector<HTMLElement>('[data-agenda]');

if (agenda) {
  const events = Array.from(agenda.querySelectorAll<HTMLElement>('[data-agenda-event]'));
  const months: string[] = JSON.parse(agenda.dataset.months ?? '[]');
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'es-PA';
  const today = startOfDay(new Date());

  // --- 1. Fechas exactas de las fiestas móviles ----------------------------
  const movable = events.filter((event) => event.dataset.easter !== undefined);
  const offsets = movable.map((event) => Number(event.dataset.easter));
  let year = today.getFullYear();
  if (offsets.length && addDays(easterSunday(year), Math.max(...offsets)) < today) year += 1;
  const easter = easterSunday(year);

  movable.forEach((event) => {
    const date = addDays(easter, Number(event.dataset.easter));
    const month = event.querySelector('[data-ev-month]');
    const day = event.querySelector('[data-ev-day]');
    if (!month || !day) return;
    month.textContent = months[date.getMonth()] ?? '';
    day.textContent = String(date.getDate());
    day.classList.remove('is-range');
  });

  // Nota con el año y la fecha de Pascua
  const note = document.querySelector<HTMLElement>('[data-easter-note]');
  if (note && movable.length) {
    const easterText = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(
      easter,
    );
    note.textContent = (note.dataset.template ?? '')
      .replace('{year}', String(year))
      .replace('{date}', easterText);
    note.hidden = false;
  }

  // --- 2. Próxima celebración ----------------------------------------------
  let next: { event: HTMLElement; date: Date } | undefined;
  events.forEach((event) => {
    const date = nextOccurrence(event, today);
    if (date && (!next || date < next.date)) next = { event, date };
  });
  const label = agenda.dataset.nextLabel;
  const category = next?.event.querySelector('[data-ev-cat]');
  if (category && label) {
    const badge = document.createElement('span');
    badge.className = 'ev-next';
    badge.textContent = label;
    category.append(badge);
  }
}

/** Próxima vez que se celebra una fiesta, contando desde hoy (incluido) */
function nextOccurrence(event: HTMLElement, today: Date): Date | undefined {
  const { date, easter: offset } = event.dataset;
  const year = today.getFullYear();
  if (date) {
    const [month = 1, day = 1] = date.split('-').map(Number);
    const thisYear = new Date(year, month - 1, day);
    return thisYear < today ? new Date(year + 1, month - 1, day) : thisYear;
  }
  if (offset !== undefined) {
    const thisYear = addDays(easterSunday(year), Number(offset));
    return thisYear < today ? addDays(easterSunday(year + 1), Number(offset)) : thisYear;
  }
  return undefined;
}

/** Domingo de Pascua del calendario gregoriano (algoritmo de Meeus/Jones/Butcher) */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

/** Suma días sin problemas de cambio de horario (trabaja con año, mes y día) */
function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// Archivo como módulo: sus variables no chocan con las de otros scripts
export {};
