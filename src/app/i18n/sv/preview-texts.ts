import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'fil' : 'filer'}`;
const dirs = (n: number) => `${formatCount(n)} ${n === 1 ? 'mapp' : 'mappar'}`;

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Visa – ${name}`,
  propertiesTitle: (name: string) => `Egenskaper – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Föregående fil (←)',
  next: 'Nästa fil (→)',
  encoding: 'Kodning',
  auto: (detected: string | null) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Visa som',
  modes: { auto: 'Automatiskt', text: 'Text', hex: 'Hex' } as const,
  wrap: 'Radbryt',
  find: 'Sök',
  findPlaceholder: 'Sök i texten',
  findPrev: 'Föregående träff (Shift+Enter)',
  findNext: 'Nästa träff (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Inga träffar' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Anpassa',
  actual: '100 %',
  zoomIn: 'Zooma in (+)',
  zoomOut: 'Zooma ut (−)',
  close: 'Stäng',
  copy: 'Kopiera',
  copied: 'Kopierat till Urklipp.',
  loading: 'Läser in…',
  noFile: 'Placera markören på en fil för att visa den.',
  noFolder: 'Mappar kan inte visas – använd Egenskaper (Alt+Enter).',
  folder: 'Mapp',
  other: 'Specialfil (enhet, pipe eller socket) – öppnas inte.',
  quickViewLabel: 'Snabbvisning',
  quickViewEmpty: 'Ingen fil vid markören.',
  quickViewClose: 'Stäng snabbvisningen',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Innehållet är ${label}, även om filtillägget är .${ext}` : `Innehållet är ${label}`,
  truncated: (shown: number, total: number) =>
    `Visar de första ${formatSize(shown)} av ${formatSize(total)}`,
  lossy: 'Vissa byte är inte giltiga i den här kodningen (visas som �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Bilden kunde inte visas.',
  // metadata (design 083 E-m)
  metaPane: 'Metadata',
  tabGeneral: 'Allmänt',
  tabMetadata: 'Metadata',
  metaTable: 'Metadata',
  metaFilter: 'Filtrera metadata',
  metaOrderFile: 'Ordning: som i filen',
  metaOrderName: 'Ordning: tagg A–Ö',
  metaGroup: 'Grupp',
  metaTag: 'Tagg',
  metaValue: 'Värde',
  metaBinary: '(binärt)',
  metaCut: (value: string) => `${value} … (förkortat)`,
  metaNone: 'Den här filen har inga metadata.',
  metaUnreadable: 'Filens metadata gick inte att läsa.',
  metaUnavailable: 'Metadata är inte tillgängliga här.',
  metaCopyValue: 'Kopiera värdet',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopiera som platshållare: ${placeholder}` : 'Kopiera som platshållare',
  // properties
  name: 'Namn',
  path: 'Sökväg',
  type: 'Typ',
  size: 'Storlek',
  bytes: (n: number) => `${formatCount(n)} byte`,
  created: 'Skapad',
  modified: 'Ändrad',
  accessed: 'Senaste åtkomst',
  permissions: 'Behörigheter',
  owner: 'Ägare',
  attributes: 'Attribut',
  linkTarget: 'Länkmål',
  dangling: '(målet saknas)',
  readonly: 'Skrivskyddad',
  hidden: 'Dold',
  system: 'System',
  archive: 'Arkiv',
  yes: 'ja',
  no: 'nej',
  unknown: '–',
  calcSize: 'Beräkna',
  calculating: 'Beräknar…',
  cancel: 'Avbryt',
  dirSizeSoFar: (bytes: number, fileCount: number, dirCount: number) =>
    `${formatSize(bytes)}\ni ${files(fileCount)}, ${dirs(dirCount)} …`,
  dirSize: (bytes: number, fileCount: number, dirCount: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} byte)\n` +
    `i ${files(fileCount)}, ${dirs(dirCount)}` +
    (unreadable ? `, ${formatCount(unreadable)} går inte att läsa` : ''),
  kinds: {
    file: 'Fil',
    directory: 'Mapp',
    symlink: 'Symbolisk länk',
    unknown: 'Okänd',
  } as const,
  changeAttributes: 'Ändra…',
  changeAttributesHint: 'Ändra behörigheter, attribut och tider (design 024)',
};
