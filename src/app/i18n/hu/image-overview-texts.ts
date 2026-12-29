import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => `${formatCount(n)} kép`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Képáttekintés',
  gridLabel: (folder: string) => `Képek itt: ${folder}`,
  back: 'Bezárás',
  backTitle: 'Vissza a panelekhez (Mod+Shift+I vagy Esc)',
  tree: 'Mappafa',
  treeTitle: 'Mappafa megjelenítése vagy elrejtése',
  treeLabel: 'Mappák',
  treeResize: 'A mappafa szélessége',
  up: 'Szülőmappa',
  subfolders: 'Almappákkal együtt',
  sortLabel: 'Sorrend',
  sorts: { name: 'Név', date: 'Dátum', size: 'Méret', type: 'Típus' } as Readonly<
    Record<string, string>
  >,
  filter: 'Szűrő',
  filterPlaceholder: 'A név tartalmazza…',
  clearFilter: 'Szűrő törlése',
  sizeLabel: 'Csempeméret',
  smaller: 'Kisebb csempék (Mod+-)',
  larger: 'Nagyobb csempék (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} / ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} kijelölve (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} / ${formatCount(n)}${marked ? ', kijelölve' : ''}`,
  loading: 'Képek keresése…',
  empty: 'Ebben a mappában nincsenek képek.',
  emptyRecursive: 'Sem ebben a mappában, sem alatta nincsenek képek.',
  emptyFilter: 'Egyetlen kép sem felel meg a szűrőnek.',
  truncated: (n: number) => `csak az első ${images(n)} – határ`,
  unreadable: (n: number) => `${formatCount(n)} mappa nem olvasható`,
  failed: (why: string) => `A mappa nem jeleníthető meg: ${why}`,
  notLocal: 'A képáttekintés csak helyi mappákkal működik.',
  notHere: 'A képáttekintésben nem érhető el',
  noPreview: 'nincs előnézet',
  largeLabel: (name: string) => `Kép: ${name}`,
  close: 'Bezárás (Esc)',
  modeWindow: 'Az ablakban',
  modeScreen: 'Teljes képernyő',
  toggleMode: 'Ablak vagy teljes képernyő (F)',
  fit: 'Igazítás (Z)',
  actual: '100% (Z)',
  previous: 'Előző kép (←)',
  next: 'Következő kép (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ez a kép nem jeleníthető meg.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
