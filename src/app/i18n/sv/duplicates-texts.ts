import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Sök dubbletter',
  searchIn: 'Sök i',
  markedFolders: (n: number) => (n === 1 ? '1 markerad mapp' : `${n} markerade mappar`),
  folders: (n: number) => (n === 1 ? '1 mapp' : `${n} mappar`),
  compare: 'Lika betyder',
  compareContent: 'samma innehåll (storlek, sedan SHA-256)',
  compareSize: 'endast samma storlek (snabbt, bara en indikation)',
  sameName: 'och samma namn',
  minSize: 'Ignorera filer mindre än',
  hidden: 'Dolda objekt',
  excludes: 'Uteslut',
  maxFiles: 'Max. antal filer att jämföra',
  find: 'Sök',
  cancel: 'Avbryt',
  invalidNumber: 'Ange ett tal.',
  tooLarge: (max: number) => `Högst ${formatCount(max)}.`,
  noFolder: 'Det finns ingen mapp att söka i.',
  // result tab
  header: 'Dubbletter',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'grupp' : 'grupper'}, ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}, ${redundant} överflödigt`,
  scanning: (files: number) =>
    `söker igenom… ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}`,
  hashing: (done: string, total: string) => `jämför innehåll… ${done} av ${total}`,
  keep: 'Behåll:',
  keepNewest: 'nyaste',
  keepOldest: 'äldsta',
  keepFirst: 'första',
  keepTitle:
    'Markerar alla filer i varje grupp utom en – ta bort de markerade med F8 (papperskorgen)',
  groupColumn: 'Grupp',
  sizeOnlyHeader:
    'endast samma storlek – innehållet har inte jämförts, ingen hjälp med vad som ska behållas',
  sizeOnlyDelete:
    'De här filerna har bara samma storlek – innehållet har inte jämförts och kan mycket väl skilja sig åt.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Alla filer i 1 grupp med dubbletter är markerade – ingen kopia skulle finnas kvar.'
      : `Alla filer i ${n} grupper med dubbletter är markerade – ingen kopia av dem skulle finnas kvar.`,
  // design 042: modes, filter, rules
  mode: 'Sök',
  modeExact: 'exakta dubbletter (samma innehåll)',
  modeImages: 'liknande bilder',
  modeComics: 'liknande serietidningar (.cbz, .cbr, .cb7)',
  names: 'Filnamnsmönster',
  namesHint: 't.ex. *.jpg;*.png – tomt = alla',
  paranoid: 'jämför även byte för byte (långsammare)',
  similarity: 'Likhet',
  strict: 'strikt',
  loose: 'tolerant',
  thresholdValue: (n: number) => `${n} av 64 bitar får skilja sig åt`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC och AVIF stöds inte',
  ruleSet: 'Markera sedan med',
  ruleSetHint: 'markerar bara – inget tas bort innan du bekräftar',
  noRules: 'inga regler (markera inget)',
  builtIn: {
    copyNamesThenOldest: 'Ta bort filer med kopienamn, behåll annars den äldsta',
    oldest: 'Behåll den äldsta',
    newest: 'Behåll den nyaste',
    shortestPath: 'Behåll den kortaste sökvägen',
    resolution: 'Behåll den högsta upplösningen, sedan den största filen',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'liknande bilder'
      : mode === 'comics'
        ? 'liknande serietidningar'
        : 'exakta',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'inget markerat'
      : `ta bort ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}, ${bytes} frigörs`,
  undecided: (n: number) =>
    n === 1 ? '1 grupp ej avgjord' : `${formatCount(n)} grupper ej avgjorda`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 grupp utan en fil att behålla'
      : `${formatCount(n)} grupper utan en fil att behålla`,
  imaging: (done: number, total: number) =>
    `läser bilder… ${formatCount(done)} av ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF har hoppats över`,
  apply: 'Tillämpa',
  applyTitle: 'Markera kopiorna enligt de valda reglerna (ersätter markeringarna)',
  rulesButton: 'Regler…',
  deleteButton: 'Ta bort…',
  deleteTitle: 'Ta bort de markerade kopiorna – du bekräftar först (F8)',
  ruleSetLabel: 'Regeluppsättning',
  replaceManual: 'Vill du tillämpa reglerna och ersätta dina egna markeringar?',
  // decisions (column and group view)
  decisionColumn: 'Beslut',
  decision: {
    keep: 'behåll',
    delete: 'ta bort',
    same: 'samma fil',
    spare: 'hård länk',
    undecided: 'ej avgjort',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Ett annat namn (hård länk) för en fil i den här gruppen – samma fil, tas aldrig bort',
    spare:
      'Den här filen har andra namn (hårda länkar) – att ta bort den här skulle inte frigöra något',
    undecided: 'Ingen regel kunde skilja de här filerna åt – inget är markerat',
  } as Record<string, string>,
  reasonManual: 'av dig',
  reasonLinks: 'har hårda länkar',
  sameFileNoMark: 'Samma fil som en annan i gruppen (hård länk) – att ta bort den frigör inget.',
  resolutionColumn: 'Pixlar',
  pages: (n: number) => (n === 1 ? '1 sida' : `${formatCount(n)} sidor`),
  distance: (n: number) =>
    n === 0 ? 'ser identiska ut' : n === 1 ? '1 bit skiljer sig' : `${n} bitar skiljer sig`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Grupp ${formatCount(g)} av ${formatCount(n)}`,
  groupRegion: 'Filer i dubblettgruppen vid markören',
  keepThis: 'Behåll den här (Enter)',
  noGroup: 'Placera markören på en dubblett för att se dess grupp här.',
  // rules
  rule: {
    oldest: 'äldsta filen (ändrad)',
    newest: 'nyaste filen (ändrad)',
    shortestName: 'kortaste namnet',
    longestName: 'längsta namnet',
    shortestPath: 'kortaste sökvägen',
    longestPath: 'längsta sökvägen',
    pathPattern: 'sökvägen matchar ett mönster',
    inFolder: 'ligger i en mapp',
    noCopySuffix: 'namn utan ”kopia” (Kopie, copy, (1) …)',
    largerResolution: 'högre upplösning',
    largerFile: 'större fil',
    firstFound: 'hittades först',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'äldst',
    newest: 'nyast',
    shortestName: 'kortast namn',
    longestName: 'längst namn',
    shortestPath: 'kortast sökväg',
    longestPath: 'längst sökväg',
    pathPattern: 'mönster',
    inFolder: 'mapp',
    noCopySuffix: 'inget kopienamn',
    largerResolution: 'upplösning',
    largerFile: 'större fil',
    firstFound: 'hittades först',
  } as Record<string, string>,
  preferKeep: 'behåll dessa',
  preferDelete: 'ta bort dessa',
  glob: 'Jokertecken',
  regex: 'Reguljärt uttryck',
  caseSensitive: 'Skilj på versaler och gemener',
  pattern: 'Mönster',
  folder: 'Mapp',
  folderFromOther: 'Den andra sidans mapp',
  ruleErrors: {
    emptyPattern: 'Regel {n}: ange ett mönster.',
    badRegex: 'Regel {n}: det reguljära uttrycket är ogiltigt.',
    noFolder: 'Regel {n}: välj en mapp.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regel {n} är ogiltig.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Vilken fil blir kvar?',
  rulesIntro:
    'Reglerna körs i ordning; den första som skiljer filerna i en grupp åt avgör, de följande används vid lika resultat. Om ingen gör det förblir gruppen omarkerad.',
  addRule: 'Lägg till regel',
  removeRule: 'Ta bort',
  moveUp: 'Upp',
  moveDown: 'Ner',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'grupp avgjord' : 'grupper avgjorda'}, ${formatCount(undecided)} ej ${undecided === 1 ? 'avgjord' : 'avgjorda'}`,
  presetName: 'Spara som',
  save: 'Spara',
  deletePreset: 'Ta bort uppsättning',
  applyAndClose: 'Tillämpa',
  close: 'Stäng',
  rulesList: 'Regler',
  // delete confirmation
  dedupeTitle: 'Ta bort dubbletter',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'kopia' : 'kopior'} från ${formatCount(groups)} ${groups === 1 ? 'grupp' : 'grupper'} · ${bytes} frigörs`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – inget i ${withoutKeep === 1 ? 'den' : 'dem'} tas bort`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Vad händer med kopiorna',
  actionTrash: 'Till papperskorgen',
  actionPermanent: 'Ta bort permanent',
  actionMove: 'Flytta till en mapp',
  moveTarget: (path: string) => `Till: ${path}`,
  noMoveTarget: 'Den andra sidan visar ingen mapp.',
  verifyContent: 'Precis innan jämförs varje kopia byte för byte med filen som blir kvar.',
  verifyUnchanged:
    'Precis innan kontrolleras att varje fil är oförändrad sedan sökningen. Liknande filer är inte samma filer – titta på bilderna.',
  groupsTitle: 'Grupper',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} av ${n}`,
  previous: 'Föregående',
  next: 'Nästa',
  stays: 'blir kvar',
  goes: 'försvinner',
  confirm: (n: number) => (n === 1 ? 'Ta bort 1 kopia' : `Ta bort ${formatCount(n)} kopior`),
  confirmMove: (n: number) => (n === 1 ? 'Flytta 1 kopia' : `Flytta ${formatCount(n)} kopior`),
  confirmPermanent: 'Vill du verkligen ta bort permanent?',
  nothingMarked: 'Inga kopior är markerade – tillämpa regler eller markera kopior först.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${n === 1 ? 'fil lämnades orörd' : 'filer lämnades orörda'} – se Uppgifter.`,
};
