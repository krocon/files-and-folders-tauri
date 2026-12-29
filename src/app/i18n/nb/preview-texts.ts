import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'fil' : 'filer'}`;

const folders = (n: number) => `${formatCount(n)} ${n === 1 ? 'mappe' : 'mapper'}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Vis – ${name}`,
  propertiesTitle: (name: string) => `Egenskaper – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Forrige fil (←)',
  next: 'Neste fil (→)',
  encoding: 'Tegnkoding',
  auto: (detected: string | null) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Vis som',
  modes: { auto: 'Automatisk', text: 'Tekst', hex: 'Hex' } as const,
  wrap: 'Bryt linjer',
  find: 'Søk',
  findPlaceholder: 'Søk i teksten',
  findPrev: 'Forrige treff (Shift+Enter)',
  findNext: 'Neste treff (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Ingen treff' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Tilpass',
  actual: '100 %',
  zoomIn: 'Zoom inn (+)',
  zoomOut: 'Zoom ut (−)',
  close: 'Lukk',
  copy: 'Kopier',
  copied: 'Kopiert til utklippstavlen.',
  loading: 'Laster inn…',
  noFile: 'Sett markøren på en fil for å vise den.',
  noFolder: 'Mapper kan ikke vises – bruk Egenskaper (Alt+Enter).',
  folder: 'Mappe',
  other: 'Spesialfil (enhet, pipe eller socket) – ikke åpnet.',
  quickViewLabel: 'Hurtigvisning',
  quickViewEmpty: 'Ingen fil under markøren.',
  quickViewClose: 'Lukk hurtigvisningen',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Innholdet er ${label}, selv om filendelsen er .${ext}` : `Innholdet er ${label}`,
  truncated: (shown: number, total: number) =>
    `Viser de første ${formatSize(shown)} av ${formatSize(total)}`,
  lossy: 'Noen byte er ikke gyldige i denne tegnkodingen (vises som �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Bildet kunne ikke vises.',
  // metadata (design 083 E-m)
  metaPane: 'Metadata',
  tabGeneral: 'Generelt',
  tabMetadata: 'Metadata',
  metaTable: 'Metadata',
  metaFilter: 'Filtrer metadata',
  metaOrderFile: 'Rekkefølge: som i filen',
  metaOrderName: 'Rekkefølge: tagg A–Å',
  metaGroup: 'Gruppe',
  metaTag: 'Tagg',
  metaValue: 'Verdi',
  metaBinary: '(binær)',
  metaCut: (value: string) => `${value} … (forkortet)`,
  metaNone: 'Denne filen har ingen metadata.',
  metaUnreadable: 'Metadataene i denne filen kunne ikke leses.',
  metaUnavailable: 'Metadata er ikke tilgjengelig her.',
  metaCopyValue: 'Kopier verdien',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopier som plassholder: ${placeholder}` : 'Kopier som plassholder',
  // properties
  name: 'Navn',
  path: 'Bane',
  type: 'Type',
  size: 'Størrelse',
  bytes: (n: number) => `${formatCount(n)} byte`,
  created: 'Opprettet',
  modified: 'Endret',
  accessed: 'Åpnet',
  permissions: 'Rettigheter',
  owner: 'Eier',
  attributes: 'Attributter',
  linkTarget: 'Lenkemål',
  dangling: '(målet mangler)',
  readonly: 'Skrivebeskyttet',
  hidden: 'Skjult',
  system: 'System',
  archive: 'Arkiv',
  yes: 'ja',
  no: 'nei',
  unknown: '–',
  calcSize: 'Beregn',
  calculating: 'Beregner…',
  cancel: 'Avbryt',
  dirSizeSoFar: (bytes: number, fileCount: number, dirs: number) =>
    `${formatSize(bytes)}\ni ${files(fileCount)}, ${folders(dirs)} …`,
  dirSize: (bytes: number, fileCount: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} byte)\n` +
    `i ${files(fileCount)}, ${folders(dirs)}` +
    (unreadable ? `, ${formatCount(unreadable)} kan ikke leses` : ''),
  kinds: {
    file: 'Fil',
    directory: 'Mappe',
    symlink: 'Symbolsk lenke',
    unknown: 'Ukjent',
  } as const,
  changeAttributes: 'Endre…',
  changeAttributesHint: 'Endre rettigheter, attributter og tidspunkter (design 024)',
};
