import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 bilde' : `${formatCount(n)} bilder`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Bildeoversikt',
  gridLabel: (folder: string) => `Bilder i ${folder}`,
  back: 'Lukk',
  backTitle: 'Tilbake til panelene (Mod+Shift+I eller Esc)',
  tree: 'Mappetre',
  treeTitle: 'Vis eller skjul mappetreet',
  treeLabel: 'Mapper',
  treeResize: 'Bredden på mappetreet',
  up: 'Overordnet mappe',
  subfolders: 'Ta med undermapper',
  sortLabel: 'Rekkefølge',
  sorts: { name: 'Navn', date: 'Dato', size: 'Størrelse', type: 'Type' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Navnet inneholder…',
  clearFilter: 'Tøm filteret',
  sizeLabel: 'Flisstørrelse',
  smaller: 'Mindre fliser (Mod+-)',
  larger: 'Større fliser (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} av ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} merket (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} av ${formatCount(n)}${marked ? ', merket' : ''}`,
  loading: 'Leter etter bilder…',
  empty: 'Ingen bilder i denne mappen.',
  emptyRecursive: 'Ingen bilder i denne mappen eller under den.',
  emptyFilter: 'Ingen bilder passer til filteret.',
  truncated: (n: number) => `bare ${n === 1 ? 'det første' : 'de første'} ${images(n)} – grense`,
  unreadable: (n: number) =>
    n === 1 ? '1 mappe kunne ikke leses' : `${formatCount(n)} mapper kunne ikke leses`,
  failed: (why: string) => `Mappen kan ikke vises: ${why}`,
  notLocal: 'Bildeoversikten virker bare på lokale mapper.',
  notHere: 'Ikke tilgjengelig i bildeoversikten',
  noPreview: 'ingen forhåndsvisning',
  largeLabel: (name: string) => `Bilde ${name}`,
  close: 'Lukk (Esc)',
  modeWindow: 'I vinduet',
  modeScreen: 'Hele skjermen',
  toggleMode: 'Vindu eller hele skjermen (F)',
  fit: 'Tilpass (Z)',
  actual: '100 % (Z)',
  previous: 'Forrige bilde (←)',
  next: 'Neste bilde (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Dette bildet kan ikke vises.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
