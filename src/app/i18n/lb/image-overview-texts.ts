import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 Bild' : `${formatCount(n)} Biller`);

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Biller-Iwwersiicht',
  gridLabel: (folder: string) => `Biller an ${folder}`,
  back: 'Zoumaachen',
  backTitle: 'Zeréck bei d’Säiten (Mod+Shift+I oder Esc)',
  tree: 'Dossiersbam',
  treeTitle: 'Dossiersbam weisen oder verstoppen',
  treeLabel: 'Dossieren',
  treeResize: 'Breet vum Dossiersbam',
  up: 'Iwwergeuerdneten Dossier',
  subfolders: 'Mat Ënnerdossieren',
  sortLabel: 'Reiefolleg',
  sorts: { name: 'Numm', date: 'Datum', size: 'Gréisst', type: 'Typ' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Numm enthält…',
  clearFilter: 'Filter eidel maachen',
  sizeLabel: 'Gréisst vun de Kachelen',
  smaller: 'Méi kleng Kachelen (Mod+-)',
  larger: 'Méi grouss Kachelen (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} vun ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} markéiert (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} vun ${formatCount(n)}${marked ? ', markéiert' : ''}`,
  loading: 'Et gëtt no Biller gesicht…',
  empty: 'Keng Biller an dësem Dossier.',
  emptyRecursive: 'Keng Biller an dësem Dossier an dodrënner.',
  emptyFilter: 'Kee Bild passt op de Filter.',
  truncated: (n: number) =>
    n === 1 ? 'nëmmen dat éischt Bild – Limitt' : `nëmmen déi éischt ${images(n)} – Limitt`,
  unreadable: (n: number) =>
    n === 1
      ? '1 Dossier konnt net gelies ginn'
      : `${formatCount(n)} Dossiere konnten net gelies ginn`,
  failed: (why: string) => `Den Dossier kann net gewise ginn: ${why}`,
  notLocal: 'D’Biller-Iwwersiicht fonctionnéiert nëmme mat lokalen Dossieren.',
  notHere: 'An der Biller-Iwwersiicht net disponibel',
  noPreview: 'keng Virschau',
  largeLabel: (name: string) => `Bild ${name}`,
  close: 'Zoumaachen (Esc)',
  modeWindow: 'An der Fënster',
  modeScreen: 'Ganzen Ecran',
  toggleMode: 'Fënster oder ganzen Ecran (F)',
  fit: 'Upassen (Z)',
  actual: '100 % (Z)',
  previous: 'Viregt Bild (←)',
  next: 'Nächst Bild (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Dëst Bild kann net gewise ginn.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
