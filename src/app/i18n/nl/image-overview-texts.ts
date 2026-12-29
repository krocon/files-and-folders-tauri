import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 afbeelding' : `${formatCount(n)} afbeeldingen`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Afbeeldingenoverzicht',
  gridLabel: (folder: string) => `Afbeeldingen in ${folder}`,
  back: 'Sluiten',
  backTitle: 'Terug naar de panelen (Mod+Shift+I of Esc)',
  tree: 'Mappenstructuur',
  treeTitle: 'De mappenstructuur tonen of verbergen',
  treeLabel: 'Mappen',
  treeResize: 'Breedte van de mappenstructuur',
  up: 'Bovenliggende map',
  subfolders: 'Inclusief submappen',
  sortLabel: 'Volgorde',
  sorts: { name: 'Naam', date: 'Datum', size: 'Grootte', type: 'Type' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Naam bevat…',
  clearFilter: 'Filter wissen',
  sizeLabel: 'Tegelgrootte',
  smaller: 'Kleinere tegels (Mod+-)',
  larger: 'Grotere tegels (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} van ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} gemarkeerd (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} van ${formatCount(n)}${marked ? ', gemarkeerd' : ''}`,
  loading: 'Afbeeldingen zoeken…',
  empty: 'Geen afbeeldingen in deze map.',
  emptyRecursive: 'Geen afbeeldingen in deze map of de submappen.',
  emptyFilter: 'Geen afbeelding past op het filter.',
  truncated: (n: number) => `alleen de eerste ${images(n)} – limiet`,
  unreadable: (n: number) =>
    n === 1
      ? '1 map kan niet worden gelezen'
      : `${formatCount(n)} mappen kunnen niet worden gelezen`,
  failed: (why: string) => `De map kan niet worden getoond: ${why}`,
  notLocal: 'Het afbeeldingenoverzicht werkt alleen met lokale mappen.',
  notHere: 'Niet beschikbaar in het afbeeldingenoverzicht',
  noPreview: 'geen voorvertoning',
  largeLabel: (name: string) => `Afbeelding ${name}`,
  close: 'Sluiten (Esc)',
  modeWindow: 'In het venster',
  modeScreen: 'Hele scherm',
  toggleMode: 'Venster of hele scherm (F)',
  fit: 'Passend (Z)',
  actual: '100 % (Z)',
  previous: 'Vorige afbeelding (←)',
  next: 'Volgende afbeelding (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Deze afbeelding kan niet worden getoond.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
