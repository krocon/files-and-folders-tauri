import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folderWord, form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'obrázok', few: 'obrázky', other: 'obrázkov' })}`;

const imagesOf = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'obrázka', other: 'obrázkov' })}`;

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Prehľad obrázkov',
  gridLabel: (folder: string) => `Obrázky v priečinku ${folder}`,
  back: 'Zavrieť',
  backTitle: 'Späť na panely (Mod+Shift+I alebo Esc)',
  tree: 'Strom priečinkov',
  treeTitle: 'Zobraziť alebo skryť strom priečinkov',
  treeLabel: 'Priečinky',
  treeResize: 'Šírka stromu priečinkov',
  up: 'Nadradený priečinok',
  subfolders: 'Vrátane podpriečinkov',
  sortLabel: 'Poradie',
  sorts: { name: 'Názov', date: 'Dátum', size: 'Veľkosť', type: 'Typ' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Názov obsahuje…',
  clearFilter: 'Vymazať filter',
  sizeLabel: 'Veľkosť dlaždíc',
  smaller: 'Menšie dlaždice (Mod+-)',
  larger: 'Väčšie dlaždice (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} z ${imagesOf(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${form(n, { one: 'označený', few: 'označené', other: 'označených' })} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} z ${formatCount(n)}${marked ? ', označený' : ''}`,
  loading: 'Hľadajú sa obrázky…',
  empty: 'V tomto priečinku nie sú žiadne obrázky.',
  emptyRecursive: 'V tomto priečinku ani pod ním nie sú žiadne obrázky.',
  emptyFilter: 'Filtru nezodpovedá žiadny obrázok.',
  truncated: (n: number) =>
    form(n, {
      one: `iba prvý ${images(n)} – limit`,
      few: `iba prvé ${images(n)} – limit`,
      other: `iba prvých ${images(n)} – limit`,
    }),
  unreadable: (n: number) => `${formatCount(n)} ${folderWord(n)} sa nepodarilo prečítať`,
  failed: (why: string) => `Priečinok nemožno zobraziť: ${why}`,
  notLocal: 'Prehľad obrázkov funguje iba v lokálnych priečinkoch.',
  notHere: 'V prehľade obrázkov nie je dostupné',
  noPreview: 'bez náhľadu',
  largeLabel: (name: string) => `Obrázok ${name}`,
  close: 'Zavrieť (Esc)',
  modeWindow: 'V okne',
  modeScreen: 'Celá obrazovka',
  toggleMode: 'Okno alebo celá obrazovka (F)',
  fit: 'Prispôsobiť (Z)',
  actual: '100 % (Z)',
  previous: 'Predchádzajúci obrázok (←)',
  next: 'Nasledujúci obrázok (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Tento obrázok nemožno zobraziť.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
