// Made from ../sr/select-if-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { SI_EN } from '../../features/selectif/select-if-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** After "od" (genitive): "od 21 stavke". */
const ofEntries = (n: number) =>
  `${n} ${form(n, { one: 'stavke', few: 'stavke', other: 'stavki' })}`;

export const selectIf: PartialTranslation<typeof SI_EN> = {
  title: 'Označi ako…',
  template: 'Šablon',
  templatePlaceholder: 'Izaberite pretpodešavanje ili sačuvani šablon…',
  builtInPresets: 'Brza pretpodešavanja',
  ownTemplates: 'Sačuvani šabloni',
  saveTemplate: 'Sačuvaj šablon…',
  templateName: 'Ime šablona',
  saveTemplateConfirm: 'Sačuvaj',
  deleteTemplate: (name: string) => `Izbriši „${name}“`,
  templateSaved: (name: string) => `Šablon „${name}“ je sačuvan.`,
  templatesFull: (max: number) =>
    `Može da se sačuva najviše ${max} ${form(max, {
      one: 'šablon',
      few: 'šablona',
      other: 'šablona',
    })}.`,
  presets: {
    moviesWithCover: 'Filmovi sa slikom omota (i omot)',
    moviesWithoutCover: 'Filmovi bez slike omota',
    moviesWithSubtitles: 'Filmovi sa titlovima (i titlovi)',
    orphanedImages: 'Slike koje su ostale bez filma',
    rawWithoutJpeg: 'RAW fotografije bez JPEG datoteke',
    missingInOtherPanel: 'Nedostaje u drugom panelu',
    emptyFiles: 'Prazne datoteke (0 B)',
    photosWithoutDate: 'Fotografije bez datuma snimanja',
    photosWithGps: 'Fotografije sa GPS podacima',
  },
  checkSection: 'Proveri',
  entryKind: 'Stavke',
  entryKinds: {
    files: 'Datoteke',
    dirs: 'Fascikle',
    both: 'Datoteke i fascikle',
  },
  matcherKind: 'Filter',
  matcherKinds: {
    any: 'Sve',
    category: 'Kategorija',
    glob: 'Obrazac (Glob)',
    regex: 'Regularni izraz',
  },
  categoryLabel: 'Kategorija tipa datoteke',
  patternLabel: 'Obrazac',
  globPlaceholder: '*.mkv *.mp4 -*sample*',
  regexPlaceholder: '\\(19\\d\\d\\)',
  whenSection: 'Kada',
  matchModeLegend: 'Kombinovanje uslova',
  matchModes: {
    all: 'Svi su ispunjeni (I)',
    any: 'Bar jedan je ispunjen (ILI)',
  },
  addCondition: '+ Uslov',
  removeCondition: (nr: number) => `Ukloni uslov ${nr}`,
  conditionType: 'Kriterijum',
  conditionKinds: {
    companion: 'Prateća datoteka u istoj fascikli',
    otherPanel: 'Drugi panel',
    size: 'Veličina',
    modified: 'Datum izmene / starost',
    name: 'Obrazac imena',
    metadata: 'Metapodaci',
  },
  existenceOperators: {
    exists: 'postoji',
    missing: 'nedostaje',
  },
  partnerKind: 'Tip prateće datoteke',
  partnerFilter: 'Filter pratećih datoteka',
  stemMatchLabel: 'Osnovno ime',
  stemMatches: {
    exact: 'Tačno (Film.mkv ↔ Film.jpg)',
    prefix: 'Početak imena (uklj. .de.srt, -poster)',
  },
  includeCompanions: 'Označi i odgovarajuće prateće datoteke',
  otherPanelCompareLabel: 'Uporedi prema',
  otherPanelCompares: {
    sameName: 'Isto ime',
    sameStem: 'Isto osnovno ime',
    sameNameAndSize: 'Isto ime i veličina',
    newer: 'Isto ime, ova strana novija',
    older: 'Isto ime, ova strana starija',
  },
  noOtherPanelHint: 'Drugi panel trenutno ne prikazuje nijednu stavku.',
  sizeOperators: {
    gt: 'veće od (>)',
    lt: 'manje od (<)',
    between: 'između',
    empty: 'prazno (0 B)',
  },
  sizeValue: 'Veličina',
  sizeMax: 'Gornja granica',
  sizeUnit: 'Jedinica veličine',
  rangeTo: 'do',
  modifiedOperators: {
    withinLast: 'u poslednjih',
    olderThan: 'starije od',
    after: 'na dan ili posle',
    before: 'pre',
    between: 'između datuma',
  },
  ageAmount: 'Trajanje',
  ageUnits: {
    hours: 'sati',
    days: 'dana',
  },
  dateFrom: 'Od datuma (GGGG-MM-DD)',
  dateTo: 'Do datuma (GGGG-MM-DD)',
  datePlaceholder: 'GGGG-MM-DD',
  nameOperators: {
    matches: 'odgovara',
    notMatches: 'ne odgovara',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Reg. izraz',
  },
  metaKey: 'Tag',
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
  },
  metaExistsHelp:
    '„postoji“ znači: ima upotrebljivu vrednost. Binarna vrednost, prazna vrednost ili nulti datum računaju se kao da nedostaju.',
  metaUnavailable: 'Metapodaci ovde nisu dostupni.',
  metaProgress: (done: number, total: number) => `Metapodaci: pročitano ${done} od ${total}`,
  metaRetry: 'Pokušaj ponovo',
  metaUnreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'datoteku nije bilo moguće pročitati',
      few: 'datoteke nije bilo moguće pročitati',
      other: 'datoteka nije bilo moguće pročitati',
    })}`,
  effectLegend: 'Dejstvo na postojeće oznake',
  combineModes: {
    replace: 'Zameni',
    add: 'Dodaj',
    remove: 'Poništi oznake',
    intersect: 'Presek',
  },
  preview: 'Pregled',
  showExcluded: 'Prikaži i kandidate koji ne odgovaraju',
  colNr: 'Br.',
  colName: 'Ime',
  colFolder: 'Potfascikla',
  colRole: 'Uloga',
  colSize: 'Veličina',
  roles: {
    primary: 'Glavni pogodak',
    companion: 'Prateća datoteka',
    excluded: 'Isključen kandidat',
    unmarkPrimary: 'Poništi oznaku (glavni)',
    unmarkCompanion: 'Poništi oznaku (prateća)',
  },
  summaryReplace: (
    marked: number,
    total: number,
    primary: number,
    companions: number,
    sizeText: string,
  ) =>
    companions > 0
      ? `Biće označeno ${marked} od ${ofEntries(total)} (glavnih: ${primary} + pratećih: ${companions} · ${sizeText})`
      : `Biće označeno ${marked} od ${ofEntries(total)} (${sizeText})`,
  summaryAdd: (added: number, resulting: number, total: number, sizeText: string) =>
    `Novo označeno: ${added} → označeno ${resulting} od ${ofEntries(total)} (${sizeText})`,
  summaryRemove: (removed: number, remaining: number, total: number) =>
    `Oznaka se poništava za ${removed} ${form(removed, {
      one: 'stavku',
      few: 'stavke',
      other: 'stavki',
    })} (ostaje označeno ${remaining} od ${total})`,
  summaryIntersect: (kept: number, total: number, sizeText: string) =>
    `Posle preseka ostaje označeno ${kept} od ${ofEntries(total)} (${sizeText})`,
  problems: {
    unknownCategory: (cat: string) =>
      `Kategorija tipa datoteke „${cat}“ više ne postoji. Izaberite dostupnu kategoriju ili obrazac.`,
    emptyPattern: 'Unesite obrazac.',
    invalidRegex: (detail: string) => `Neispravan regularni izraz: ${detail}`,
    invalidNumber: 'Unesite ispravan pozitivan broj.',
    invalidDate: 'Unesite ispravan datum u obliku GGGG-MM-DD.',
    invalidRange: 'Najmanja vrednost ne sme da bude veća od najveće.',
    invalidKey: 'Unesite tag, na primer Artist, EXIF:Model ili @taken.',
    barredGroup: 'Ova grupa ne može da se koristi u uslovu.',
    emptyValue: 'Unesite vrednost.',
    metaNumber: 'Unesite broj.',
    noConditions: 'Dodajte bar jedan uslov.',
  },
  cancel: 'Otkaži',
  apply: 'Označi',
};
