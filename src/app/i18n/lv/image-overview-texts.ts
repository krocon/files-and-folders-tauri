import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { zero: 'attēlu', one: 'attēls', other: 'attēli' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Attēlu pārskats',
  gridLabel: (folder: string) => `Attēli mapē ${folder}`,
  back: 'Aizvērt',
  backTitle: 'Atpakaļ uz paneļiem (Mod+Shift+I vai Esc)',
  tree: 'Mapju koks',
  treeTitle: 'Rādīt vai paslēpt mapju koku',
  treeLabel: 'Mapes',
  treeResize: 'Mapju koka platums',
  up: 'Vecākmape',
  subfolders: 'Iekļaut apakšmapes',
  sortLabel: 'Secība',
  sorts: { name: 'Nosaukums', date: 'Datums', size: 'Lielums', type: 'Tips' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtrs',
  filterPlaceholder: 'Nosaukumā ir…',
  clearFilter: 'Notīrīt filtru',
  sizeLabel: 'Sīktēlu izmērs',
  smaller: 'Mazāki sīktēli (Mod+-)',
  larger: 'Lielāki sīktēli (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} no ${formatCount(total)} ${form(total, {
          one: 'attēla',
          other: 'attēliem',
        })}`,
  marked: (n: number, size: string) => `atzīmēti: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} no ${formatCount(n)}${marked ? ', atzīmēts' : ''}`,
  loading: 'Meklē attēlus…',
  empty: 'Šajā mapē nav attēlu.',
  emptyRecursive: 'Šajā mapē un tās apakšmapēs nav attēlu.',
  emptyFilter: 'Filtram neatbilst neviens attēls.',
  truncated: (n: number) =>
    `${form(n, {
      one: `tikai pirmais ${formatCount(n)} attēls`,
      other: `tikai pirmie ${formatCount(n)} attēli`,
    })} – ierobežojums`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'mapi', other: 'mapes' })} nevarēja nolasīt`,
  failed: (why: string) => `Mapi nevar parādīt: ${why}`,
  notLocal: 'Attēlu pārskats darbojas tikai ar vietējām mapēm.',
  notHere: 'Attēlu pārskatā nav pieejams',
  noPreview: 'nav priekšskatījuma',
  largeLabel: (name: string) => `Attēls ${name}`,
  close: 'Aizvērt (Esc)',
  modeWindow: 'Logā',
  modeScreen: 'Viss ekrāns',
  toggleMode: 'Logs vai viss ekrāns (F)',
  fit: 'Pielāgot (Z)',
  actual: '100 % (Z)',
  previous: 'Iepriekšējais attēls (←)',
  next: 'Nākamais attēls (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Šo attēlu nevar parādīt.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
