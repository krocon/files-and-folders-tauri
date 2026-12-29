import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, dirsGen, form, hits as hitWord } from './words';

const unreadableDirs = (n: number): string =>
  `${n} ${form(n, {
    one: 'nečitljiva fascikla',
    few: 'nečitljive fascikle',
    other: 'nečitljivih fascikli',
  })}`;

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Pretraga: „${label}”`,
  headerTitle: 'Dvostruki klik: promijeni pretragu',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1
      ? `u ${roots[0]}`
      : `u ${roots.length} ${form(roots.length, { one: 'fascikli', few: 'fascikle', other: 'fascikli' })}`,
  hits: (n: number) => hitWord(n, formatCount(n)),
  searching: 'Traženje…',
  scanned: (d: number, ms: number) =>
    `${dirs(d, formatCount(d))} · ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  truncated: (n: number) => `zaustavljeno na ${formatCount(n)} rezultata`,
  unreadable: (n: number) => unreadableDirs(n),
  cancelled: 'zaustavljeno',
  stop: 'Zaustavi',
  again: 'Traži ponovo',
  gotoFile: 'Idi na datoteku',
  finished: (hits: number, unreadable: number) =>
    `Pretraga završena: ${hitWord(hits)}` +
    (unreadable > 0 ? `, ${unreadableDirs(unreadable)}` : ''),
  failed: (msg: string) => `Pretraga nije uspjela: ${msg}`,
  // find dialog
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
  mode: 'Uzorak',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Tekst' } as Record<string, string>,
  template: 'Šablon',
  templateNone: '– šablon –',
  caseSensitive: 'Razlikuj velika i mala slova',
  wholeName: 'Cijelo ime',
  kinds: 'Vrste',
  files: 'Datoteke',
  folders: 'Fascikle',
  links: 'Linkovi',
  size: 'Veličina',
  min: 'od',
  max: 'do',
  modified: 'Izmijenjeno',
  anyTime: 'bilo kada',
  lastDays: 'u posljednjih',
  days: 'dana',
  between: 'između',
  and: 'i',
  content: 'Sadrži tekst',
  contentPlaceholder: 'tekst u datoteci (nije obavezno)',
  maxFileSize: 'najveća datoteka (MB)',
  hidden: 'Skrivene stavke',
  followLinks: 'Prati linkove',
  depth: 'Najveća dubina',
  depthPlaceholder: 'sve',
  excludes: 'Izuzmi',
  maxHits: 'Najviše rezultata',
  newTab: 'Otvori u novoj kartici',
  saveTemplate: 'Sačuvaj kao šablon…',
  templateName: 'Ime šablona',
  deleteTemplate: (label: string) => `Izbriši šablon „${label}”`,
  templatesFull: (max: number) =>
    `Najviše ${max} ${form(max, {
      one: 'vlastiti šablon',
      few: 'vlastita šablona',
      other: 'vlastitih šablona',
    })} – prvo izbrišite jedan.`,
  templateSaved: (label: string) => `Šablon „${label}” je sačuvan.`,
  recent: 'Nedavne pretrage',
  find: 'Pronađi',
  cancel: 'Otkaži',
  noFolder: 'Nema fascikle u kojoj bi se tražilo.',
  tooManyTabs: 'Otvoreno je previše kartica – prvo zatvorite neke.',
  invalidNumber: 'Unesite broj.',
  tooLarge: (max: number) => `Najviše ${formatCount(max)}.`,
  noKind: 'Izaberite bar jednu vrstu.',
  // folder finder
  finderTitle: (root: string) => `Pronađi fasciklu – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'kucajte za filtriranje (približno)',
  folderColumn: 'Fascikla',
  open: 'Otvori',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? dirs(all, formatCount(all))
      : `${formatCount(shown)} od ${dirsGen(all, formatCount(all))}`,
  depthAll: '∞',
  own: 'Vlastiti',
  metaSection: 'Metapodaci (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operator',
  metaValue: 'Vrijednost',
  metaOperators: {
    exists: 'postoji',
    missing: 'nedostaje',
    equals: 'jednako',
    contains: 'sadrži',
    regex: 'odgovara (regularni izraz)',
    gt: 'veće od',
    lt: 'manje od',
    before: 'prije',
    after: 'poslije',
  } as Record<string, string>,
  metaDatePlaceholder: 'GGGG-MM-DD',
  metaHelp: 'Odgovarati mogu samo datoteke. Red bez taga se ne koristi.',
  metaBlocked: 'Za ove uslove potreban je ExifTool. Instalirajte ga ili ih uklonite.',
  metaClear: 'Ukloni uslove',
  metaSeeSection: 'Pogledajte „Metapodaci (ExifTool)” iznad.',
  metaProblems: {
    invalidKey: 'Unesite tag kao što je Artist, EXIF:Model ili @taken.',
    barredGroup: 'Ova grupa se ne može koristiti u uslovu.',
    emptyValue: 'Unesite vrijednost.',
    metaNumber: 'Unesite broj.',
    invalidDate: 'Unesite ispravan datum u obliku GGGG-MM-DD.',
  },
  metaChecked: (n: number) => `datoteka s provjerenim metapodacima: ${formatCount(n)}`,
  metaLimit: (max: number) =>
    `zaustavljeno nakon provjere metapodataka (datoteka: ${formatCount(max)}) – suzite pretragu`,
};
