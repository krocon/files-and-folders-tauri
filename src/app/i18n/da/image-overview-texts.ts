import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 billede' : `${formatCount(n)} billeder`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Billedoversigt',
  gridLabel: (folder: string) => `Billeder i ${folder}`,
  back: 'Luk',
  backTitle: 'Tilbage til panelerne (Mod+Shift+I eller Esc)',
  tree: 'Mappetræ',
  treeTitle: 'Vis eller skjul mappetræet',
  treeLabel: 'Mapper',
  treeResize: 'Mappetræets bredde',
  up: 'Overordnet mappe',
  subfolders: 'Medtag undermapper',
  sortLabel: 'Rækkefølge',
  sorts: { name: 'Navn', date: 'Dato', size: 'Størrelse', type: 'Type' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Navnet indeholder…',
  clearFilter: 'Ryd filteret',
  sizeLabel: 'Feltstørrelse',
  smaller: 'Mindre felter (Mod+-)',
  larger: 'Større felter (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} af ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} markeret (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} af ${formatCount(n)}${marked ? ', markeret' : ''}`,
  loading: 'Leder efter billeder…',
  empty: 'Ingen billeder i denne mappe.',
  emptyRecursive: 'Ingen billeder i denne mappe eller under den.',
  emptyFilter: 'Intet billede passer til filteret.',
  truncated: (n: number) => `kun de første ${images(n)} – grænse`,
  unreadable: (n: number) =>
    n === 1 ? '1 mappe kunne ikke læses' : `${formatCount(n)} mapper kunne ikke læses`,
  failed: (why: string) => `Mappen kan ikke vises: ${why}`,
  notLocal: 'Billedoversigten virker kun på lokale mapper.',
  notHere: 'Ikke tilgængelig i billedoversigten',
  noPreview: 'ingen forhåndsvisning',
  largeLabel: (name: string) => `Billede ${name}`,
  close: 'Luk (Esc)',
  modeWindow: 'I vinduet',
  modeScreen: 'Hele skærmen',
  toggleMode: 'Vindue eller hele skærmen (F)',
  fit: 'Tilpas (Z)',
  actual: '100 % (Z)',
  previous: 'Forrige billede (←)',
  next: 'Næste billede (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Dette billede kan ikke vises.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
