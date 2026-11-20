/**
 * Estructura del menú principal (estructura oficial de la clienta).
 *
 * - "groups": menús desplegables (en móvil, acordeones).
 * - "desktopLinks": enlaces directos del menú de escritorio.
 * - "mobileGroups" y "mobileLinks": orden del menú móvil, que agrupa Música,
 *   Conservación y Educación bajo "Comunidad" y deja sueltos los más buscados.
 */
import type { RouteKey } from '../i18n/routes';
import type { UIKey } from '../i18n/ui';

export interface NavItem {
  label: UIKey;
  route: RouteKey;
  /** Ancla dentro de la página, por ejemplo "servicios" */
  hash?: string;
}

export interface NavGroup {
  id: string;
  label: UIKey;
  items: NavItem[];
}

const liturgia: NavGroup = {
  id: 'liturgia',
  label: 'nav.liturgia',
  items: [
    { label: 'nav.agendaFull', route: 'agenda' },
    { label: 'nav.horariosFull', route: 'horarios' },
    { label: 'nav.servicios', route: 'sacramentos', hash: 'servicios' },
    { label: 'nav.sacramentos', route: 'sacramentos' },
  ],
};

const visita: NavGroup = {
  id: 'visita',
  label: 'nav.visita',
  items: [
    { label: 'nav.visitas', route: 'visitas' },
    { label: 'nav.historia', route: 'historia' },
    { label: 'nav.museoMerced', route: 'museoMerced' },
    { label: 'nav.mirador', route: 'mirador' },
    { label: 'nav.arteModerno', route: 'museoMerced', hash: 'arte-moderno' },
    { label: 'nav.semanaSanta', route: 'semanaSanta' },
  ],
};

const iglesias: NavGroup = {
  id: 'iglesias',
  label: 'nav.iglesias',
  items: [
    { label: 'nav.catedral', route: 'catedral' },
    { label: 'nav.merced', route: 'merced' },
    { label: 'nav.sanJose', route: 'sanJose' },
    { label: 'nav.santoDomingo', route: 'santoDomingo' },
    { label: 'nav.sanFrancisco', route: 'sanFrancisco' },
    { label: 'nav.sanFelipe', route: 'sanFelipe' },
  ],
};

const comunidad: NavGroup = {
  id: 'comunidad',
  label: 'nav.comunidad',
  items: [
    { label: 'nav.musica', route: 'musica' },
    { label: 'nav.conservacion', route: 'conservacion' },
    { label: 'nav.educacion', route: 'educacion' },
  ],
};

export const groups: NavGroup[] = [liturgia, visita, iglesias];

export const desktopLinks: NavItem[] = [
  ...comunidad.items,
  { label: 'nav.agenda', route: 'agenda' },
  { label: 'nav.horarios', route: 'horarios' },
  { label: 'nav.contacto', route: 'contacto' },
];

export const mobileGroups: NavGroup[] = [liturgia, visita, iglesias, comunidad];

export const mobileLinks: NavItem[] = [
  { label: 'nav.agenda', route: 'agenda' },
  { label: 'nav.horarios', route: 'horarios' },
  { label: 'nav.contacto', route: 'contacto' },
];

/** Un enlace está activo si apunta a la página actual (sin contar los que llevan ancla). */
export function isCurrent(item: NavItem, current: RouteKey): boolean {
  return item.route === current && !item.hash;
}

/** Un grupo está activo si alguno de sus enlaces lleva a la página actual. */
export function groupHasCurrent(group: NavGroup, current: RouteKey): boolean {
  return group.items.some((item) => item.route === current);
}
