import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 bild' : `${formatCount(n)} bilder`);

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Bildöversikt',
  gridLabel: (folder: string) => `Bilder i ${folder}`,
  back: 'Stäng',
  backTitle: 'Tillbaka till panelerna (Mod+Shift+I eller Esc)',
  tree: 'Mappträd',
  treeTitle: 'Visa eller dölj mappträdet',
  treeLabel: 'Mappar',
  treeResize: 'Mappträdets bredd',
  up: 'Överordnad mapp',
  subfolders: 'Inkludera undermappar',
  sortLabel: 'Ordning',
  sorts: { name: 'Namn', date: 'Datum', size: 'Storlek', type: 'Typ' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Namnet innehåller…',
  clearFilter: 'Rensa filtret',
  sizeLabel: 'Rutstorlek',
  smaller: 'Mindre rutor (Mod+-)',
  larger: 'Större rutor (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} av ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'markerad' : 'markerade'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} av ${formatCount(n)}${marked ? ', markerad' : ''}`,
  loading: 'Söker efter bilder…',
  empty: 'Inga bilder i den här mappen.',
  emptyRecursive: 'Inga bilder i den här mappen eller under den.',
  emptyFilter: 'Ingen bild matchar filtret.',
  truncated: (n: number) =>
    n === 1 ? 'endast den första bilden – gräns' : `endast de första ${images(n)} – gräns`,
  unreadable: (n: number) =>
    n === 1 ? '1 mapp gick inte att läsa' : `${formatCount(n)} mappar gick inte att läsa`,
  failed: (why: string) => `Mappen kan inte visas: ${why}`,
  notLocal: 'Bildöversikten fungerar bara med lokala mappar.',
  notHere: 'Inte tillgängligt i bildöversikten',
  noPreview: 'ingen förhandsgranskning',
  largeLabel: (name: string) => `Bild ${name}`,
  close: 'Stäng (Esc)',
  modeWindow: 'I fönstret',
  modeScreen: 'Hela skärmen',
  toggleMode: 'Fönster eller hela skärmen (F)',
  fit: 'Anpassa (Z)',
  actual: '100 % (Z)',
  previous: 'Föregående bild (←)',
  next: 'Nästa bild (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Den här bilden kan inte visas.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
