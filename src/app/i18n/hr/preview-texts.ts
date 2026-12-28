import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { filesLoc, foldersLoc, form } from './words';

const bytesOf = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'bajt', few: 'bajta', other: 'bajtova' })}`;

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name) => `Pregled – ${name}`,
  propertiesTitle: (name) => `Svojstva – ${name}`,
  position: (i, n) => `${i} / ${n}`,
  previous: 'Prethodna datoteka (←)',
  next: 'Sljedeća datoteka (→)',
  encoding: 'Kodiranje',
  auto: (detected) => (detected ? `Automatski (${detected})` : 'Automatski'),
  mode: 'Prikaži kao',
  modes: { auto: 'Automatski', text: 'Tekst', hex: 'Hex' } as const,
  wrap: 'Prelomi retke',
  find: 'Traži',
  findPlaceholder: 'Traži u tekstu',
  findPrev: 'Prethodno podudaranje (Shift+Enter)',
  findNext: 'Sljedeće podudaranje (Enter)',
  matches: (current, count, capped) =>
    count === 0 ? 'Nema podudaranja' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Prilagodi',
  actual: '100 %',
  zoomIn: 'Povećaj (+)',
  zoomOut: 'Smanji (−)',
  close: 'Zatvori',
  copy: 'Kopiraj',
  copied: 'Kopirano u međuspremnik.',
  loading: 'Učitavanje…',
  noFile: 'Postavite kursor na datoteku da biste je pregledali.',
  noFolder: 'Mape se ne mogu pregledavati – upotrijebite Svojstva (Alt+Enter).',
  folder: 'Mapa',
  other: 'Posebna datoteka (uređaj, cjevovod ili priključak) – nije otvorena.',
  quickViewLabel: 'Brzi pregled',
  quickViewEmpty: 'Pod kursorom nema datoteke.',
  quickViewClose: 'Zatvori brzi pregled',
  mismatch: (label, ext) =>
    ext ? `Sadržaj je ${label}, iako je nastavak .${ext}` : `Sadržaj je ${label}`,
  truncated: (shown, total) => `Prikazano prvih ${formatSize(shown)} od ${formatSize(total)}`,
  lossy: 'Neki bajtovi nisu valjani u ovom kodiranju (prikazani kao �).',
  imageSize: (w, h) => `${w} × ${h} px`,
  imageFailed: 'Slika se nije mogla prikazati.',
  // metadata (design 083 E-m)
  metaPane: 'Metapodaci',
  tabGeneral: 'Općenito',
  tabMetadata: 'Metapodaci',
  metaTable: 'Metapodaci',
  metaFilter: 'Filtriraj metapodatke',
  metaOrderFile: 'Redoslijed: kao u datoteci',
  metaOrderName: 'Redoslijed: oznaka A–Z',
  metaGroup: 'Grupa',
  metaTag: 'Oznaka',
  metaValue: 'Vrijednost',
  metaBinary: '(binarno)',
  metaCut: (value) => `${value} … (skraćeno)`,
  metaNone: 'Ova datoteka nema metapodataka.',
  metaUnreadable: 'Metapodaci ove datoteke nisu se mogli pročitati.',
  metaUnavailable: 'Metapodaci ovdje nisu dostupni.',
  metaCopyValue: 'Kopiraj vrijednost',
  metaCopyPlaceholder: (placeholder) =>
    placeholder
      ? `Kopiraj kao rezervirano mjesto: ${placeholder}`
      : 'Kopiraj kao rezervirano mjesto',
  // properties
  name: 'Naziv',
  path: 'Putanja',
  type: 'Vrsta',
  size: 'Veličina',
  bytes: (n) => bytesOf(n),
  created: 'Stvoreno',
  modified: 'Izmijenjeno',
  accessed: 'Pristupljeno',
  permissions: 'Dopuštenja',
  owner: 'Vlasnik',
  attributes: 'Atributi',
  linkTarget: 'Odredište poveznice',
  dangling: '(odredište nedostaje)',
  readonly: 'Samo za čitanje',
  hidden: 'Skriveno',
  system: 'Sustav',
  archive: 'Arhiva',
  yes: 'da',
  no: 'ne',
  unknown: '–',
  calcSize: 'Izračunaj',
  calculating: 'Izračunavanje…',
  cancel: 'Odustani',
  dirSizeSoFar: (bytes, files, dirs) =>
    `${formatSize(bytes)}\nu ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))} …`,
  dirSize: (bytes, files, dirs, unreadable) =>
    `${formatSize(bytes)} (${bytesOf(bytes)})\n` +
    `u ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))}` +
    (unreadable ? `, nečitljivo: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Datoteka',
    directory: 'Mapa',
    symlink: 'Simbolička poveznica',
    unknown: 'Nepoznato',
  } as const,
  changeAttributes: 'Promijeni…',
  changeAttributesHint: 'Promijeni dopuštenja, atribute i vremena (design 024)',
};
