import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'obrázek', few: 'obrázky', other: 'obrázků' })}`;

/** Texty přehledu obrázků. */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Přehled obrázků',
  gridLabel: (folder: string) => `Obrázky v ${folder}`,
  back: 'Zavřít',
  backTitle: 'Zpět k panelům (Mod+Shift+I nebo Esc)',
  tree: 'Strom složek',
  treeTitle: 'Zobrazit nebo skrýt strom složek',
  treeLabel: 'Složky',
  treeResize: 'Šířka stromu složek',
  up: 'Nadřazená složka',
  subfolders: 'Včetně podsložek',
  sortLabel: 'Řazení',
  sorts: { name: 'Název', date: 'Datum', size: 'Velikost', type: 'Typ' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtr',
  filterPlaceholder: 'Název obsahuje…',
  clearFilter: 'Vymazat filtr',
  sizeLabel: 'Velikost dlaždic',
  smaller: 'Menší dlaždice (Mod+-)',
  larger: 'Větší dlaždice (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} z ${formatCount(total)} ${form(total, { one: 'obrázku', other: 'obrázků' })}`,
  marked: (n: number, size: string) =>
    `${form(n, { one: 'označen', few: 'označeny', other: 'označeno' })} ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} z ${formatCount(n)}${marked ? ', označeno' : ''}`,
  loading: 'Hledání obrázků…',
  empty: 'V této složce nejsou žádné obrázky.',
  emptyRecursive: 'V této složce ani pod ní nejsou žádné obrázky.',
  emptyFilter: 'Filtru neodpovídá žádný obrázek.',
  truncated: (n: number) => `jen prvních ${formatCount(n)} – limit`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'složku', few: 'složky', other: 'složek' })} se nepodařilo přečíst`,
  failed: (why: string) => `Složku nelze zobrazit: ${why}`,
  notLocal: 'Přehled obrázků funguje jen v místních složkách.',
  notHere: 'V přehledu obrázků není k dispozici',
  noPreview: 'bez náhledu',
  largeLabel: (name: string) => `Obrázek ${name}`,
  close: 'Zavřít (Esc)',
  modeWindow: 'V okně',
  modeScreen: 'Celá obrazovka',
  toggleMode: 'Okno nebo celá obrazovka (F)',
  fit: 'Přizpůsobit (Z)',
  actual: '100 % (Z)',
  previous: 'Předchozí obrázek (←)',
  next: 'Další obrázek (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Tento obrázek nelze zobrazit.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
