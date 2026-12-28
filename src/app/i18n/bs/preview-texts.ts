import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form } from './words';

const bytesOf = (n: number): string =>
  `${formatCount(n)} ${form(n, { one: 'bajt', few: 'bajta', other: 'bajtova' })}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Prikaz – ${name}`,
  propertiesTitle: (name: string) => `Svojstva – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Prethodna datoteka (←)',
  next: 'Sljedeća datoteka (→)',
  encoding: 'Kodiranje',
  auto: (detected: string | null) => (detected ? `Automatski (${detected})` : 'Automatski'),
  mode: 'Prikaži kao',
  modes: { auto: 'Automatski', text: 'Tekst', hex: 'Heksadecimalno' } as const,
  wrap: 'Prelomi redove',
  find: 'Pronađi',
  findPlaceholder: 'Pronađi u tekstu',
  findPrev: 'Prethodno podudaranje (Shift+Enter)',
  findNext: 'Sljedeće podudaranje (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Nema podudaranja' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Prilagodi',
  actual: '100 %',
  zoomIn: 'Uvećaj (+)',
  zoomOut: 'Umanji (−)',
  close: 'Zatvori',
  copy: 'Kopiraj',
  copied: 'Kopirano u međuspremnik.',
  loading: 'Učitavanje…',
  noFile: 'Postavite kursor na datoteku da biste je prikazali.',
  noFolder: 'Fascikle se ne mogu prikazati – upotrijebite Svojstva (Alt+Enter).',
  folder: 'Fascikla',
  other: 'Posebna datoteka (uređaj, pipe ili socket) – ne otvara se.',
  quickViewLabel: 'Brzi prikaz',
  quickViewEmpty: 'Kursor nije na datoteci.',
  quickViewClose: 'Zatvori brzi prikaz',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Sadržaj je ${label}, iako je ekstenzija .${ext}` : `Sadržaj je ${label}`,
  truncated: (shown: number, total: number) =>
    `Prikazano prvih ${formatSize(shown)} od ${formatSize(total)}`,
  lossy: 'Neki bajtovi nisu ispravni u ovom kodiranju (prikazani kao �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Sliku nije moguće prikazati.',
  // metadata (design 083 E-m)
  metaPane: 'Metapodaci',
  tabGeneral: 'Općenito',
  tabMetadata: 'Metapodaci',
  metaTable: 'Metapodaci',
  metaFilter: 'Filtriraj metapodatke',
  metaOrderFile: 'Redoslijed: kao u datoteci',
  metaOrderName: 'Redoslijed: tag A–Z',
  metaGroup: 'Grupa',
  metaTag: 'Tag',
  metaValue: 'Vrijednost',
  metaBinary: '(binarno)',
  metaCut: (value: string) => `${value} … (skraćeno)`,
  metaNone: 'Ova datoteka nema metapodataka.',
  metaUnreadable: 'Metapodatke ove datoteke nije moguće pročitati.',
  metaUnavailable: 'Metapodaci ovdje nisu dostupni.',
  metaCopyValue: 'Kopiraj vrijednost',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopiraj kao zamjensku oznaku: ${placeholder}` : 'Kopiraj kao zamjensku oznaku',
  // properties
  name: 'Ime',
  path: 'Putanja',
  type: 'Vrsta',
  size: 'Veličina',
  bytes: (n: number) => bytesOf(n),
  created: 'Kreirano',
  modified: 'Izmijenjeno',
  accessed: 'Pristupljeno',
  permissions: 'Dozvole',
  owner: 'Vlasnik',
  attributes: 'Atributi',
  linkTarget: 'Odredište linka',
  dangling: '(odredište nedostaje)',
  readonly: 'Samo za čitanje',
  hidden: 'Skriveno',
  system: 'Sistemsko',
  archive: 'Arhiva',
  yes: 'da',
  no: 'ne',
  unknown: '–',
  calcSize: 'Izračunaj',
  calculating: 'Izračunavanje…',
  cancel: 'Otkaži',
  dirSizeSoFar: (bytes: number, f: number, d: number) =>
    `${formatSize(bytes)}\n${files(f, formatCount(f))}, ${dirs(d, formatCount(d))} …`,
  dirSize: (bytes: number, f: number, d: number, unreadable: number) =>
    `${formatSize(bytes)} (${bytesOf(bytes)})\n` +
    `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}` +
    (unreadable ? `, nečitljivo: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Datoteka',
    directory: 'Fascikla',
    symlink: 'Simbolički link',
    unknown: 'Nepoznato',
  } as const,
  changeAttributes: 'Promijeni…',
  changeAttributesHint: 'Promijeni dozvole, atribute i vremena (dizajn 024)',
};
