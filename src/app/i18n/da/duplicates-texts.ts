import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Find dubletter',
  searchIn: 'Søg i',
  markedFolders: (n: number) => (n === 1 ? '1 markeret mappe' : `${n} markerede mapper`),
  folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
  compare: 'Ens betyder',
  compareContent: 'samme indhold (størrelse, derefter SHA-256)',
  compareSize: 'kun samme størrelse (hurtigt, kun et fingerpeg)',
  sameName: 'og samme navn',
  minSize: 'Ignorér filer mindre end',
  hidden: 'Skjulte elementer',
  excludes: 'Udeluk',
  maxFiles: 'Maks. antal filer at sammenligne',
  find: 'Find',
  cancel: 'Annullér',
  invalidNumber: 'Angiv et tal.',
  tooLarge: (max: number) => `Højst ${formatCount(max)}.`,
  noFolder: 'Der er ingen mappe at søge i.',
  // result tab
  header: 'Dubletter',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'gruppe' : 'grupper'}, ${formatCount(files)} filer, ${redundant} overflødige`,
  scanning: (files: number) => `scanner… ${formatCount(files)} filer`,
  hashing: (done: string, total: string) => `sammenligner indhold… ${done} af ${total}`,
  keep: 'Behold:',
  keepNewest: 'nyeste',
  keepOldest: 'ældste',
  keepFirst: 'første',
  keepTitle: 'Markerer alle filer i hver gruppe undtagen én – slet de markerede med F8 (papirkurv)',
  groupColumn: 'Gruppe',
  sizeOnlyHeader:
    'kun samme størrelse – indholdet er ikke sammenlignet, ingen hjælp til udvælgelse',
  sizeOnlyDelete:
    'Disse filer har kun samme størrelse – deres indhold er ikke sammenlignet og kan sagtens være forskelligt.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Alle filer i 1 gruppe af dubletter er markeret – der ville ikke være nogen kopi tilbage.'
      : `Alle filer i ${n} grupper af dubletter er markeret – der ville ikke være nogen kopi tilbage af dem.`,
  // design 042: modes, filter, rules
  mode: 'Find',
  modeExact: 'nøjagtige dubletter (samme indhold)',
  modeImages: 'lignende billeder',
  modeComics: 'lignende tegneserier (.cbz, .cbr, .cb7)',
  names: 'Filnavnemønstre',
  namesHint: 'f.eks. *.jpg;*.png – tom = alle',
  paranoid: 'sammenlign også byte for byte (langsommere)',
  similarity: 'Lighed',
  strict: 'streng',
  loose: 'løs',
  thresholdValue: (n: number) => `${n} af 64 bit må være forskellige`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC og AVIF understøttes ikke',
  ruleSet: 'Markér derefter med',
  ruleSetHint: 'markerer kun – intet slettes, før du bekræfter',
  noRules: 'ingen regler (markér intet)',
  builtIn: {
    copyNamesThenOldest: 'Filer med kopinavn fjernes, ellers behold den ældste',
    oldest: 'Behold den ældste',
    newest: 'Behold den nyeste',
    shortestPath: 'Behold den korteste sti',
    resolution: 'Behold den højeste opløsning, derefter den største fil',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'lignende billeder'
      : mode === 'comics'
        ? 'lignende tegneserier'
        : 'nøjagtige',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'intet markeret'
      : `slet ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}, ${bytes} frigøres`,
  undecided: (n: number) => (n === 1 ? '1 uafgjort gruppe' : `${formatCount(n)} uafgjorte grupper`),
  withoutKeep: (n: number) =>
    n === 1
      ? '1 gruppe uden en fil at beholde'
      : `${formatCount(n)} grupper uden en fil at beholde`,
  imaging: (done: number, total: number) =>
    `læser billeder… ${formatCount(done)} af ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF sprunget over`,
  apply: 'Anvend',
  applyTitle: 'Markér kopierne efter de valgte regler (erstatter markeringerne)',
  rulesButton: 'Regler…',
  deleteButton: 'Slet…',
  deleteTitle: 'Slet de markerede kopier – du bekræfter først (F8)',
  ruleSetLabel: 'Regelsæt',
  replaceManual: 'Anvend reglerne, og erstat dine egne markeringer?',
  // decisions (column and group view)
  decisionColumn: 'Afgørelse',
  decision: {
    keep: 'behold',
    delete: 'slet',
    same: 'samme fil',
    spare: 'hårdt link',
    undecided: 'uafgjort',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Et andet navn (hårdt link) for en fil i denne gruppe – den samme fil, slettes aldrig',
    spare: 'Denne fil har andre navne (hårde links) – at slette denne ville ikke frigøre noget',
    undecided: 'Ingen regel kunne skelne mellem disse filer – intet er markeret',
  } as Record<string, string>,
  reasonManual: 'af dig',
  reasonLinks: 'har hårde links',
  sameFileNoMark: 'Den samme fil som en anden i gruppen (hårdt link) – at slette den frigør intet.',
  resolutionColumn: 'Pixels',
  pages: (n: number) => (n === 1 ? '1 side' : `${formatCount(n)} sider`),
  distance: (n: number) => (n === 0 ? 'ser ens ud' : `${n} bit er forskellige`),
  // group view (other side)
  groupOf: (g: number, n: number) => `Gruppe ${formatCount(g)} af ${formatCount(n)}`,
  groupRegion: 'Filer i dubletgruppen under markøren',
  keepThis: 'Behold denne (Enter)',
  noGroup: 'Sæt markøren på en dublet for at se dens gruppe her.',
  // rules
  rule: {
    oldest: 'ældste fil (ændret)',
    newest: 'nyeste fil (ændret)',
    shortestName: 'korteste navn',
    longestName: 'længste navn',
    shortestPath: 'korteste sti',
    longestPath: 'længste sti',
    pathPattern: 'stien passer til et mønster',
    inFolder: 'ligger i en mappe',
    noCopySuffix: 'navn uden ”kopi” (Kopie, copy, (1) …)',
    largerResolution: 'højere opløsning',
    largerFile: 'større fil',
    firstFound: 'fundet først',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'ældste',
    newest: 'nyeste',
    shortestName: 'korteste navn',
    longestName: 'længste navn',
    shortestPath: 'korteste sti',
    longestPath: 'længste sti',
    pathPattern: 'mønster',
    inFolder: 'mappe',
    noCopySuffix: 'intet kopinavn',
    largerResolution: 'opløsning',
    largerFile: 'større fil',
    firstFound: 'fundet først',
  } as Record<string, string>,
  preferKeep: 'behold disse',
  preferDelete: 'slet disse',
  glob: 'Glob',
  regex: 'Regulært udtryk',
  caseSensitive: 'Forskel på store/små bogstaver',
  pattern: 'Mønster',
  folder: 'Mappe',
  folderFromOther: 'Den anden sides mappe',
  ruleErrors: {
    emptyPattern: 'Regel {n}: Angiv et mønster.',
    badRegex: 'Regel {n}: Det regulære udtryk er ugyldigt.',
    noFolder: 'Regel {n}: Vælg en mappe.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regel {n} er ugyldig.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Hvilken fil bliver?',
  rulesIntro:
    'Reglerne anvendes i rækkefølge; den første, der kan skelne mellem filerne i en gruppe, afgør det, og de næste afgør uafgjorte tilfælde. Hvis ingen gør det, forbliver gruppen umarkeret.',
  addRule: 'Tilføj regel',
  removeRule: 'Fjern',
  moveUp: 'Op',
  moveDown: 'Ned',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'gruppe' : 'grupper'} afgjort, ${formatCount(undecided)} uafgjort`,
  presetName: 'Gem som',
  save: 'Gem',
  deletePreset: 'Slet sæt',
  applyAndClose: 'Anvend',
  close: 'Luk',
  rulesList: 'Regler',
  // delete confirmation
  dedupeTitle: 'Slet dubletter',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'kopi' : 'kopier'} fra ${formatCount(groups)} ${groups === 1 ? 'gruppe' : 'grupper'} · ${bytes} frigøres`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – intet i ${withoutKeep === 1 ? 'den' : 'dem'} slettes`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Hvad der sker med kopierne',
  actionTrash: 'Til papirkurven',
  actionPermanent: 'Slet permanent',
  actionMove: 'Flyt til en mappe',
  moveTarget: (path: string) => `Til: ${path}`,
  noMoveTarget: 'Den anden side viser ingen mappe.',
  verifyContent: 'Lige inden sammenlignes hver kopi byte for byte med den fil, der bliver.',
  verifyUnchanged:
    'Lige inden kontrolleres det, at hver fil er uændret siden søgningen. Lignende filer er ikke ens – se på billederne.',
  groupsTitle: 'Grupper',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} af ${n}`,
  previous: 'Forrige',
  next: 'Næste',
  stays: 'bliver',
  goes: 'fjernes',
  confirm: (n: number) => (n === 1 ? 'Slet 1 kopi' : `Slet ${formatCount(n)} kopier`),
  confirmMove: (n: number) => (n === 1 ? 'Flyt 1 kopi' : `Flyt ${formatCount(n)} kopier`),
  confirmPermanent: 'Vil du virkelig slette permanent?',
  nothingMarked: 'Ingen kopier er markeret – anvend regler, eller markér kopier først.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${n === 1 ? 'fil blev' : 'filer blev'} ikke rørt – se Opgaver.`,
};
