import type { SI_EN } from '../../features/selectif/select-if-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** After “no”: “no 21 vienuma”, “no 5 vienumiem”. */
const ofEntries = (total: number) =>
  `no ${total} ${form(total, { one: 'vienuma', other: 'vienumiem' })}`;

export const selectIf: PartialTranslation<typeof SI_EN> = {
  title: 'Atzīmēt, ja…',
  template: 'Veidne',
  templatePlaceholder: 'Izvēlieties sagatavi vai saglabātu veidni…',
  builtInPresets: 'Ātrās sagataves',
  ownTemplates: 'Saglabātās veidnes',
  saveTemplate: 'Saglabāt veidni…',
  templateName: 'Veidnes nosaukums',
  saveTemplateConfirm: 'Saglabāt',
  deleteTemplate: (name: string) => `Dzēst „${name}”`,
  templateSaved: (name: string) => `Veidne „${name}” saglabāta.`,
  templatesFull: (max: number) =>
    form(max, {
      one: `Var saglabāt ne vairāk kā ${max} veidni.`,
      other: `Var saglabāt ne vairāk kā ${max} veidnes.`,
    }),
  presets: {
    moviesWithCover: 'Filmas ar vāka attēlu (ieskaitot attēlu)',
    moviesWithoutCover: 'Filmas bez vāka attēla',
    moviesWithSubtitles: 'Filmas ar subtitriem (ieskaitot subtitrus)',
    orphanedImages: 'Attēli bez savas filmas',
    rawWithoutJpeg: 'RAW fotoattēli bez JPEG',
    missingInOtherPanel: 'Trūkst otrā panelī',
    emptyFiles: 'Tukši faili (0 B)',
    photosWithoutDate: 'Fotoattēli bez uzņemšanas datuma',
    photosWithGps: 'Fotoattēli ar GPS',
  },
  checkSection: 'Pārbaudīt',
  entryKind: 'Vienumi',
  entryKinds: {
    files: 'Faili',
    dirs: 'Mapes',
    both: 'Faili un mapes',
  },
  matcherKind: 'Filtrs',
  matcherKinds: {
    any: 'Visi',
    category: 'Kategorija',
    glob: 'Šablons (Glob)',
    regex: 'Regulārā izteiksme',
  },
  categoryLabel: 'Failu tipa kategorija',
  patternLabel: 'Šablons',
  globPlaceholder: '*.mkv *.mp4 -*sample*',
  regexPlaceholder: '\\(19\\d\\d\\)',
  whenSection: 'Ja',
  matchModeLegend: 'Apvienot nosacījumus',
  matchModes: {
    all: 'Atbilst visi (UN)',
    any: 'Atbilst vismaz viens (VAI)',
  },
  addCondition: '+ Nosacījums',
  removeCondition: (nr: number) => `Noņemt ${nr}. nosacījumu`,
  conditionType: 'Kritērijs',
  conditionKinds: {
    companion: 'Pavadfails tajā pašā mapē',
    otherPanel: 'Otrs panelis',
    size: 'Lielums',
    modified: 'Modificēšanas datums / vecums',
    name: 'Nosaukuma šablons',
    metadata: 'Metadati',
  },
  existenceOperators: {
    exists: 'pastāv',
    missing: 'trūkst',
  },
  partnerKind: 'Pavadfaila tips',
  partnerFilter: 'Pavadfaila filtrs',
  stemMatchLabel: 'Pamatnosaukums',
  stemMatches: {
    exact: 'Precīzs (Film.mkv ↔ Film.jpg)',
    prefix: 'Sākums (arī .de.srt, -poster)',
  },
  includeCompanions: 'Atzīmēt arī atbilstošos pavadfailus',
  otherPanelCompareLabel: 'Salīdzināt pēc',
  otherPanelCompares: {
    sameName: 'Vienāds nosaukums',
    sameStem: 'Vienāds pamatnosaukums',
    sameNameAndSize: 'Vienāds nosaukums un lielums',
    newer: 'Vienāds nosaukums, šajā pusē jaunāks',
    older: 'Vienāds nosaukums, šajā pusē vecāks',
  },
  noOtherPanelHint: 'Otrā panelī pašlaik nav neviena vienuma.',
  sizeOperators: {
    gt: 'lielāks par (>)',
    lt: 'mazāks par (<)',
    between: 'diapazonā',
    empty: 'tukšs (0 B)',
  },
  sizeValue: 'Lieluma vērtība',
  sizeMax: 'Augšējā robeža',
  sizeUnit: 'Lieluma mērvienība',
  rangeTo: 'līdz',
  modifiedOperators: {
    withinLast: 'pēdējās',
    olderThan: 'vecāks nekā',
    after: 'sākot ar',
    before: 'pirms',
    between: 'datumu diapazonā',
  },
  ageAmount: 'Ilgums',
  ageUnits: {
    hours: 'stundas',
    days: 'dienas',
  },
  dateFrom: 'No datuma (GGGG-MM-DD)',
  dateTo: 'Līdz datumam (GGGG-MM-DD)',
  datePlaceholder: 'GGGG-MM-DD',
  nameOperators: {
    matches: 'atbilst',
    notMatches: 'neatbilst',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Regex',
  },
  metaKey: 'Tags',
  metaOperator: 'Operators',
  metaValue: 'Vērtība',
  metaOperators: {
    exists: 'pastāv',
    missing: 'trūkst',
    equals: 'vienāds ar',
    contains: 'satur',
    regex: 'atbilst (regulārā izteiksme)',
    gt: 'lielāks par',
    lt: 'mazāks par',
    before: 'pirms',
    after: 'pēc',
  },
  metaExistsHelp:
    '„pastāv” nozīmē: ir izmantojama vērtība. Bināra vai tukša vērtība un nulles datums tiek uzskatīti par trūkstošiem.',
  metaUnavailable: 'Metadati šeit nav pieejami.',
  metaProgress: (done: number, total: number) => `Metadati: nolasīti ${done} no ${total}`,
  metaRetry: 'Mēģināt vēlreiz',
  metaUnreadable: (n: number) =>
    form(n, { one: `${n} failu nevarēja nolasīt`, other: `${n} failus nevarēja nolasīt` }),
  effectLegend: 'Ietekme uz pašreizējām atzīmēm',
  combineModes: {
    replace: 'Aizstāt',
    add: 'Pievienot',
    remove: 'Noņemt atzīmes',
    intersect: 'Šķēlums',
  },
  preview: 'Priekšskatījums',
  showExcluded: 'Rādīt neatbilstošos kandidātus',
  colNr: 'Nr.',
  colName: 'Nosaukums',
  colFolder: 'Apakšmape',
  colRole: 'Loma',
  colSize: 'Lielums',
  roles: {
    primary: 'Galvenā atbilstība',
    companion: 'Pavadfails',
    excluded: 'Izslēgts kandidāts',
    unmarkPrimary: 'Noņemt atzīmi (galvenais)',
    unmarkCompanion: 'Noņemt atzīmi (pavadfails)',
  },
  summaryReplace: (
    marked: number,
    total: number,
    primary: number,
    companions: number,
    sizeText: string,
  ) =>
    `${form(marked, { one: 'Tiks atzīmēts', other: 'Tiks atzīmēti' })} ${marked} ${ofEntries(total)} ` +
    (companions > 0
      ? `(galvenie: ${primary} + ${companions} ${form(companions, {
          zero: 'pavadfailu',
          one: 'pavadfails',
          other: 'pavadfaili',
        })} · ${sizeText})`
      : `(${sizeText})`),
  summaryAdd: (added: number, resulting: number, total: number, sizeText: string) =>
    `Jaunas atzīmes: ${added} → kopā būs ${form(resulting, {
      one: 'atzīmēts',
      other: 'atzīmēti',
    })} ${resulting} ${ofEntries(total)} (${sizeText})`,
  summaryRemove: (removed: number, remaining: number, total: number) =>
    `${form(removed, {
      one: `Atzīme tiks noņemta ${removed} vienumam`,
      other: `Atzīmes tiks noņemtas ${removed} vienumiem`,
    })} (atzīmēti paliks ${remaining} no ${total})`,
  summaryIntersect: (kept: number, total: number, sizeText: string) =>
    `Pēc šķēluma ${form(kept, { one: 'paliks atzīmēts', other: 'paliks atzīmēti' })} ${kept} ${ofEntries(total)} (${sizeText})`,
  problems: {
    unknownCategory: (cat: string) =>
      `Failu tipa kategorija „${cat}” vairs nepastāv. Izvēlieties pieejamu kategoriju vai šablonu.`,
    emptyPattern: 'Ievadiet šablonu.',
    invalidRegex: (detail: string) => `Nederīga regulārā izteiksme: ${detail}`,
    invalidNumber: 'Ievadiet derīgu pozitīvu skaitli.',
    invalidDate: 'Ievadiet derīgu datumu formātā GGGG-MM-DD.',
    invalidRange: 'Minimālā vērtība nedrīkst pārsniegt maksimālo.',
    invalidKey: 'Ievadiet tagu, piemēram, Artist, EXIF:Model vai @taken.',
    barredGroup: 'Šo grupu nosacījumā nevar izmantot.',
    emptyValue: 'Ievadiet vērtību.',
    metaNumber: 'Ievadiet skaitli.',
    noConditions: 'Pievienojiet vismaz vienu nosacījumu.',
  },
  cancel: 'Atcelt',
  apply: 'Atzīmēt',
};
