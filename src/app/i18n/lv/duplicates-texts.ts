import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, filesAcc, folders, form, groups } from './words';

const copiesAcc = (n: number) =>
  `${formatCount(n)} ${form(n, { zero: 'kopiju', one: 'kopiju', other: 'kopijas' })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Atrast dublikātus',
  searchIn: 'Meklēt mapēs',
  markedFolders: (n: number) =>
    `${n} ${form(n, { zero: 'atzīmētu mapju', one: 'atzīmēta mape', other: 'atzīmētas mapes' })}`,
  folders: (n: number) => folders(n),
  compare: 'Vienāds nozīmē',
  compareContent: 'vienāds saturs (lielums, pēc tam SHA-256)',
  compareSize: 'tikai vienāds lielums (ātri, tikai norāde)',
  sameName: 'un vienāds nosaukums',
  minSize: 'Neņemt vērā failus, kas mazāki par',
  hidden: 'Slēptie vienumi',
  excludes: 'Izslēgt',
  maxFiles: 'Maks. salīdzināmo failu skaits',
  find: 'Meklēt',
  cancel: 'Atcelt',
  invalidNumber: 'Ievadiet skaitli.',
  tooLarge: (max: number) => `Ne vairāk kā ${formatCount(max)}.`,
  noFolder: 'Nav mapes, kurā meklēt.',
  // result tab
  header: 'Dublikāti',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, lieki aizņemts ${redundant}`,
  scanning: (f: number) => `skenē… ${files(f, formatCount(f))}`,
  hashing: (done: string, total: string) => `salīdzina saturu… ${done} no ${total}`,
  keep: 'Paturēt:',
  keepNewest: 'jaunāko',
  keepOldest: 'vecāko',
  keepFirst: 'pirmo',
  keepTitle:
    'Atzīmē visus katras grupas failus, izņemot vienu – atzīmētos dzēsiet ar F8 (uz atkritni)',
  groupColumn: 'Grupa',
  sizeOnlyHeader: 'tikai vienāds lielums – saturs nav salīdzināts, bez paturēšanas palīgiem',
  sizeOnlyDelete:
    'Šiem failiem ir tikai vienāds lielums – to saturs netika salīdzināts, tas var arī atšķirties.',
  wholeGroups: (n: number) =>
    form(n, {
      one: `${n} dublikātu grupā ir atzīmēti visi faili – nepaliktu neviena to kopija.`,
      other: `${n} dublikātu grupās ir atzīmēti visi faili – nepaliktu neviena to kopija.`,
    }),
  // design 042: modes, filter, rules
  mode: 'Meklēt',
  modeExact: 'precīzus dublikātus (vienāds saturs)',
  modeImages: 'līdzīgus attēlus',
  modeComics: 'līdzīgus komiksus (.cbz, .cbr, .cb7)',
  names: 'Failu nosaukumu šabloni',
  namesHint: 'piem., *.jpg;*.png – tukšs = visi',
  paranoid: 'salīdzināt arī baitu pa baitam (lēnāk)',
  similarity: 'Līdzība',
  strict: 'stingra',
  loose: 'brīva',
  thresholdValue: (n: number) => `drīkst atšķirties ${n} no 64 bitiem`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC un AVIF netiek atbalstīti',
  ruleSet: 'Pēc tam atzīmēt ar',
  ruleSetHint: 'tikai atzīmē – nekas netiek dzēsts bez jūsu apstiprinājuma',
  noRules: 'bez kārtulām (neko neatzīmēt)',
  builtIn: {
    copyNamesThenOldest: 'Noņemt failus ar kopijas nosaukumu, citādi paturēt vecāko',
    oldest: 'Paturēt vecāko',
    newest: 'Paturēt jaunāko',
    shortestPath: 'Paturēt īsāko ceļu',
    resolution: 'Paturēt augstāko izšķirtspēju, pēc tam lielāko failu',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'līdzīgi attēli' : mode === 'comics' ? 'līdzīgi komiksi' : 'precīzi',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'nekas nav atzīmēts' : `dzēst ${filesAcc(f, formatCount(f))}, atbrīvosies ${bytes}`,
  undecided: (n: number) => `${groups(n, formatCount(n))} bez lēmuma`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} bez paturamā faila`,
  imaging: (done: number, total: number) =>
    `lasa attēlus… ${formatCount(done)} no ${formatCount(total)}`,
  unsupported: (n: number) =>
    form(n, {
      one: `izlaists ${formatCount(n)} HEIC/AVIF`,
      other: `izlaisti ${formatCount(n)} HEIC/AVIF`,
    }),
  apply: 'Lietot',
  applyTitle: 'Atzīmēt kopijas pēc izvēlētajām kārtulām (aizstāj esošās atzīmes)',
  rulesButton: 'Kārtulas…',
  deleteButton: 'Dzēst…',
  deleteTitle: 'Dzēst atzīmētās kopijas – vispirms būs jāapstiprina (F8)',
  ruleSetLabel: 'Kārtulu kopa',
  replaceManual: 'Vai lietot kārtulas un aizstāt jūsu pašu atzīmes?',
  // decisions (column and group view)
  decisionColumn: 'Lēmums',
  decision: {
    keep: 'paturēt',
    delete: 'dzēst',
    same: 'tas pats fails',
    spare: 'cietā saite',
    undecided: 'nav izlemts',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Šīs grupas faila cits nosaukums (cietā saite) – tas pats fails, nekad netiek dzēsts',
    spare: 'Šim failam ir citi nosaukumi (cietās saites) – dzēšot šo, vieta netiktu atbrīvota',
    undecided: 'Neviena kārtula šos failus neatšķīra – nekas nav atzīmēts',
  } as Record<string, string>,
  reasonManual: 'jūsu izvēle',
  reasonLinks: 'ir cietās saites',
  sameFileNoMark:
    'Tas pats fails, kas cits šajā grupā (cietā saite) – to dzēšot, vieta netiek atbrīvota.',
  resolutionColumn: 'Pikseļi',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { zero: 'lappušu', one: 'lappuse', other: 'lappuses' })}`,
  distance: (n: number) =>
    n === 0
      ? 'izskatās vienādi'
      : `atšķiras ${n} ${form(n, { zero: 'bitu', one: 'bits', other: 'biti' })}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `${formatCount(g)}. grupa no ${formatCount(n)}`,
  groupRegion: 'Zem kursora esošās dublikātu grupas faili',
  keepThis: 'Paturēt šo (Enter)',
  noGroup: 'Novietojiet kursoru uz dublikāta, lai šeit redzētu tā grupu.',
  // rules
  rule: {
    oldest: 'vecākais fails (modificēts)',
    newest: 'jaunākais fails (modificēts)',
    shortestName: 'īsākais nosaukums',
    longestName: 'garākais nosaukums',
    shortestPath: 'īsākais ceļš',
    longestPath: 'garākais ceļš',
    pathPattern: 'ceļš atbilst šablonam',
    inFolder: 'atrodas mapē',
    noCopySuffix: 'nosaukums bez „copy” (Kopie, copy, (1) …)',
    largerResolution: 'augstāka izšķirtspēja',
    largerFile: 'lielāks fails',
    firstFound: 'atrasts pirmais',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'vecākais',
    newest: 'jaunākais',
    shortestName: 'īsākais nosaukums',
    longestName: 'garākais nosaukums',
    shortestPath: 'īsākais ceļš',
    longestPath: 'garākais ceļš',
    pathPattern: 'šablons',
    inFolder: 'mape',
    noCopySuffix: 'nav kopijas nosaukums',
    largerResolution: 'izšķirtspēja',
    largerFile: 'lielāks fails',
    firstFound: 'atrasts pirmais',
  } as Record<string, string>,
  preferKeep: 'šos paturēt',
  preferDelete: 'šos dzēst',
  glob: 'Glob',
  regex: 'Regulārā izteiksme',
  caseSensitive: 'Atšķirt lielos/mazos burtus',
  pattern: 'Šablons',
  folder: 'Mape',
  folderFromOther: 'Otras puses mape',
  ruleErrors: {
    emptyPattern: '{n}. kārtula: ievadiet šablonu.',
    badRegex: '{n}. kārtula: regulārā izteiksme nav derīga.',
    noFolder: '{n}. kārtula: izvēlieties mapi.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? '{n}. kārtula nav derīga.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Kurš fails paliek?',
  rulesIntro:
    'Kārtulas tiek lietotas pēc kārtas; izšķir pirmā, kas atšķir grupas failus, nākamās lemj neizšķirta gadījumā. Ja neviena tos neatšķir, grupa paliek neatzīmēta.',
  addRule: 'Pievienot kārtulu',
  removeRule: 'Noņemt',
  moveUp: 'Augšup',
  moveDown: 'Lejup',
  rulesPreview: (decided: number, undecided: number) =>
    `ar lēmumu: ${groups(decided, formatCount(decided))}, bez lēmuma: ${formatCount(undecided)}`,
  presetName: 'Saglabāt kā',
  save: 'Saglabāt',
  deletePreset: 'Dzēst kopu',
  applyAndClose: 'Lietot',
  close: 'Aizvērt',
  rulesList: 'Kārtulas',
  // delete confirmation
  dedupeTitle: 'Dzēst dublikātus',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${formatCount(f)} ${form(f, { zero: 'kopiju', one: 'kopija', other: 'kopijas' })} no ${formatCount(g)} ${form(
      g,
      { one: 'grupas', other: 'grupām' },
    )} · atbrīvosies ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – no tām nekas netiek dzēsts` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Kas notiks ar kopijām',
  actionTrash: 'Uz atkritni',
  actionPermanent: 'Dzēst neatgriezeniski',
  actionMove: 'Pārvietot uz mapi',
  moveTarget: (path: string) => `Uz: ${path}`,
  noMoveTarget: 'Otrā pusē nav parādīta mape.',
  verifyContent:
    'Tieši pirms tam katra kopija tiek baitu pa baitam salīdzināta ar failu, kas paliek.',
  verifyUnchanged:
    'Tieši pirms tam tiek pārbaudīts, vai neviens fails kopš meklēšanas nav mainīts. Līdzīgi faili nav vienādi – apskatiet attēlus.',
  groupsTitle: 'Grupas',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} no ${n}`,
  previous: 'Atpakaļ',
  next: 'Tālāk',
  stays: 'paliek',
  goes: 'noņem',
  confirm: (n: number) => `Dzēst ${copiesAcc(n)}`,
  confirmMove: (n: number) => `Pārvietot ${copiesAcc(n)}`,
  confirmPermanent: 'Vai tiešām dzēst neatgriezeniski?',
  nothingMarked:
    'Neviena kopija nav atzīmēta – vispirms lietojiet kārtulas vai atzīmējiet kopijas.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${form(n, {
      one: `${formatCount(n)} fails netika aiztikts`,
      other: `${formatCount(n)} faili netika aiztikti`,
    })} – skatiet „Uzdevumi”.`,
};
