// Made from ../sr/search-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form, hits } from './words';

/** "in 5 folders" (locative/genitive after a number). */
const inFolders = (n: number) =>
  `u ${n} ${form(n, { one: 'fascikli', few: 'fascikle', other: 'fascikli' })}`;

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Pretraga: „${label}“`,
  headerTitle: 'Dvoklik: izmeni pretragu',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `u ${roots[0]}` : inFolders(roots.length),
  hits: (n: number) => hits(n, formatCount(n)),
  searching: 'Pretraživanje…',
  scanned: (d: number, ms: number) => `${dirs(d, formatCount(d))} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `zaustavljeno na: ${hits(n, formatCount(n))}`,
  unreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'nečitljiva fascikla',
      few: 'nečitljive fascikle',
      other: 'nečitljivih fascikli',
    })}`,
  cancelled: 'zaustavljeno',
  stop: 'Zaustavi',
  again: 'Traži ponovo',
  gotoFile: 'Idi na datoteku',
  finished: (h: number, unreadable: number) =>
    `Pretraga je završena: ${hits(h)}` +
    (unreadable > 0 ? `, nečitljivih fascikli: ${unreadable}` : ''),
  failed: (msg: string) => `Pretraga nije uspela: ${msg}`,
  title: 'Pronađi datoteke',
  searchIn: 'Traži u',
  currentFolder: 'Trenutna fascikla',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'označena fascikla',
      few: 'označene fascikle',
      other: 'označenih fascikli',
    })}`,
  name: 'Ime',
  namePlaceholder: '*.mp3;*.flac  (prazno = sve)',
  mode: 'Obrazac',
  modes: { glob: 'Glob', regex: 'Reg. izraz', text: 'Tekst' } as Record<string, string>,
  template: 'Šablon',
  templateNone: '– šablon –',
  caseSensitive: 'Razlikuj velika i mala slova',
  wholeName: 'Celo ime',
  kinds: 'Vrste',
  files: 'Datoteke',
  folders: 'Fascikle',
  links: 'Veze',
  size: 'Veličina',
  min: 'min.',
  max: 'maks.',
  modified: 'Izmenjeno',
  anyTime: 'bilo kada',
  lastDays: 'u poslednjih',
  days: 'dana',
  between: 'između',
  and: 'i',
  content: 'Sadrži tekst',
  contentPlaceholder: 'tekst u datoteci (opcionalno)',
  maxFileSize: 'najveća veličina datoteke (MB)',
  hidden: 'Skrivene stavke',
  followLinks: 'Prati veze',
  depth: 'Najveća dubina',
  depthPlaceholder: 'sve',
  excludes: 'Izuzmi',
  maxHits: 'Najviše pogodaka',
  newTab: 'Otvori u novoj kartici',
  saveTemplate: 'Sačuvaj kao šablon…',
  templateName: 'Ime šablona',
  deleteTemplate: (label: string) => `Izbriši šablon „${label}“`,
  templatesFull: (max: number) =>
    `Najviše ${max} ${form(max, {
      one: 'sopstveni šablon',
      few: 'sopstvena šablona',
      other: 'sopstvenih šablona',
    })} – najpre izbrišite neki.`,
  templateSaved: (label: string) => `Šablon „${label}“ je sačuvan.`,
  recent: 'Nedavne pretrage',
  find: 'Pronađi',
  cancel: 'Otkaži',
  noFolder: 'Nema fascikle u kojoj bi se tražilo.',
  tooManyTabs: 'Otvoreno je previše kartica – najpre zatvorite neke.',
  invalidNumber: 'Unesite broj.',
  tooLarge: (max: number) => `Najviše ${formatCount(max)}.`,
  noKind: 'Izaberite bar jednu vrstu.',
  finderTitle: (root: string) => `Pronađi fasciklu – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'kucajte za filtriranje (približno)',
  folderColumn: 'Fascikla',
  open: 'Otvori',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? dirs(all, formatCount(all))
      : `${formatCount(shown)} od ${formatCount(all)} ${form(all, { one: 'fascikle', few: 'fascikle', other: 'fascikli' })}`,
  depthAll: '∞',
  own: 'Sopstveno',
  metaSection: 'Metapodaci (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operator',
  metaValue: 'Vrednost',
  metaOperators: {
    exists: 'postoji',
    missing: 'nedostaje',
    equals: 'jednako je',
    contains: 'sadrži',
    regex: 'odgovara (regularni izraz)',
    gt: 'veće od',
    lt: 'manje od',
    before: 'pre',
    after: 'posle',
  } as Record<string, string>,
  metaDatePlaceholder: 'GGGG-MM-DD',
  metaHelp: 'Samo datoteke mogu da odgovaraju. Red bez taga se ne koristi.',
  metaBlocked: 'Za ove uslove je potreban ExifTool. Instalirajte ga ili uklonite uslove.',
  metaClear: 'Ukloni uslove',
  metaSeeSection: 'Pogledajte „Metapodaci (ExifTool)“ iznad.',
  metaProblems: {
    invalidKey: 'Unesite tag, na primer Artist, EXIF:Model ili @taken.',
    barredGroup: 'Ova grupa ne može da se koristi u uslovu.',
    emptyValue: 'Unesite vrednost.',
    metaNumber: 'Unesite broj.',
    invalidDate: 'Unesite ispravan datum u obliku GGGG-MM-DD.',
  },
  metaChecked: (n: number) => `provera metapodataka: ${files(n, formatCount(n))}`,
  metaLimit: (max: number) =>
    `zaustavljeno posle provere metapodataka (${files(max, formatCount(max))}) – suzite pretragu`,
};
