// Made from ../sr/preview-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form } from './words';

const bytesOf = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'bajt', few: 'bajta', other: 'bajtova' })}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Prikaz – ${name}`,
  propertiesTitle: (name: string) => `Svojstva – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Prethodna datoteka (←)',
  next: 'Sledeća datoteka (→)',
  encoding: 'Kodiranje',
  auto: (detected: string | null) => (detected ? `Automatski (${detected})` : 'Automatski'),
  mode: 'Prikaži kao',
  modes: { auto: 'Automatski', text: 'Tekst', hex: 'Heks' } as const,
  wrap: 'Prelamaj redove',
  find: 'Pronađi',
  findPlaceholder: 'Pronađi u tekstu',
  findPrev: 'Prethodno podudaranje (Shift+Enter)',
  findNext: 'Sledeće podudaranje (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Nema podudaranja' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Uklopi',
  actual: '100 %',
  zoomIn: 'Uvećaj (+)',
  zoomOut: 'Umanji (−)',
  close: 'Zatvori',
  copy: 'Kopiraj',
  copied: 'Kopirano u ostavu.',
  loading: 'Učitavanje…',
  noFile: 'Postavite kursor na datoteku da biste je prikazali.',
  noFolder: 'Fascikle ne mogu da se prikažu – koristite „Svojstva“ (Alt+Enter).',
  folder: 'Fascikla',
  other: 'Posebna datoteka (uređaj, cev ili soket) – nije otvorena.',
  quickViewLabel: 'Brzi pregled',
  quickViewEmpty: 'Pod kursorom nema datoteke.',
  quickViewClose: 'Zatvori brzi pregled',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Sadržaj: ${label}, iako ekstenzija kaže .${ext}` : `Sadržaj: ${label}`,
  truncated: (shown: number, total: number) =>
    `Prikazano je prvih ${formatSize(shown)} od ${formatSize(total)}`,
  lossy: 'Neki bajtovi nisu ispravni u ovom kodiranju (prikazani su kao �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Sliku nije bilo moguće prikazati.',
  metaPane: 'Metapodaci',
  tabGeneral: 'Opšte',
  tabMetadata: 'Metapodaci',
  metaTable: 'Metapodaci',
  metaFilter: 'Filtriraj metapodatke',
  metaOrderFile: 'Redosled: kao u datoteci',
  metaOrderName: 'Redosled: tag A–Z',
  metaGroup: 'Grupa',
  metaTag: 'Tag',
  metaValue: 'Vrednost',
  metaBinary: '(binarno)',
  metaCut: (value: string) => `${value} … (skraćeno)`,
  metaNone: 'Ova datoteka nema metapodatke.',
  metaUnreadable: 'Metapodatke ove datoteke nije bilo moguće pročitati.',
  metaUnavailable: 'Metapodaci ovde nisu dostupni.',
  metaCopyValue: 'Kopiraj vrednost',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopiraj kao čuvar mesta: ${placeholder}` : 'Kopiraj kao čuvar mesta',
  name: 'Ime',
  path: 'Putanja',
  type: 'Tip',
  size: 'Veličina',
  bytes: (n: number) => bytesOf(n),
  created: 'Napravljeno',
  modified: 'Izmenjeno',
  accessed: 'Pristupljeno',
  permissions: 'Dozvole',
  owner: 'Vlasnik',
  attributes: 'Atributi',
  linkTarget: 'Odredište veze',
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
    (unreadable ? `, nije čitljivo: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Datoteka',
    directory: 'Fascikla',
    symlink: 'Simbolička veza',
    unknown: 'Nepoznato',
  } as const,
  changeAttributes: 'Promeni…',
  changeAttributesHint: 'Promena dozvola, atributa i vremena',
};
