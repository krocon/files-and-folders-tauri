import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 imazh' : `${formatCount(n)} imazhe`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Përmbledhja e imazheve',
  gridLabel: (folder: string) => `Imazhet në ${folder}`,
  back: 'Mbyll',
  backTitle: 'Kthehu te panelet (Mod+Shift+I ose Esc)',
  tree: 'Pema e dosjeve',
  treeTitle: 'Shfaq ose fshih pemën e dosjeve',
  treeLabel: 'Dosjet',
  treeResize: 'Gjerësia e pemës së dosjeve',
  up: 'Dosja mëmë',
  subfolders: 'Përfshi nëndosjet',
  sortLabel: 'Renditja',
  sorts: { name: 'Emri', date: 'Data', size: 'Madhësia', type: 'Lloji' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtri',
  filterPlaceholder: 'Emri përmban…',
  clearFilter: 'Pastro filtrin',
  sizeLabel: 'Madhësia e pllakave',
  smaller: 'Pllaka më të vogla (Mod+-)',
  larger: 'Pllaka më të mëdha (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} nga ${images(total)}`,
  marked: (n: number, size: string) =>
    `${n === 1 ? '1 i shënuar' : `${formatCount(n)} të shënuara`} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} nga ${formatCount(n)}${marked ? ', i shënuar' : ''}`,
  loading: 'Po kërkohen imazhe…',
  empty: 'Nuk ka imazhe në këtë dosje.',
  emptyRecursive: 'Nuk ka imazhe në këtë dosje as në nëndosjet e saj.',
  emptyFilter: 'Asnjë imazh nuk përputhet me filtrin.',
  truncated: (n: number) =>
    n === 1 ? 'vetëm imazhi i parë – kufiri' : `vetëm ${formatCount(n)} imazhet e para – kufiri`,
  unreadable: (n: number) =>
    n === 1 ? '1 dosje nuk u lexua dot' : `${formatCount(n)} dosje nuk u lexuan dot`,
  failed: (why: string) => `Dosja nuk mund të shfaqet: ${why}`,
  notLocal: 'Përmbledhja e imazheve funksionon vetëm me dosje lokale.',
  notHere: 'Nuk është e disponueshme në përmbledhjen e imazheve',
  noPreview: 'pa pamje paraprake',
  largeLabel: (name: string) => `Imazhi ${name}`,
  close: 'Mbyll (Esc)',
  modeWindow: 'Në dritare',
  modeScreen: 'Gjithë ekrani',
  toggleMode: 'Dritare ose gjithë ekrani (F)',
  fit: 'Përshtat (Z)',
  actual: '100 % (Z)',
  previous: 'Imazhi i mëparshëm (←)',
  next: 'Imazhi tjetër (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ky imazh nuk mund të shfaqet.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
