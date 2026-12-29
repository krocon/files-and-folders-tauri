import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const groups = (n: number) => (n === 1 ? 'talde 1' : `${formatCount(n)} talde`);
const copies = (n: number) => (n === 1 ? 'kopia 1' : `${formatCount(n)} kopia`);
const files = (n: number) => (n === 1 ? 'fitxategi 1' : `${formatCount(n)} fitxategi`);

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Bilatu bikoiztuak',
  searchIn: 'Non bilatu',
  markedFolders: (n: number) => (n === 1 ? 'markatutako karpeta 1' : `markatutako ${n} karpeta`),
  folders: (n: number) => `${n} karpeta`,
  compare: 'Berdintzat hartzen dira',
  compareContent: 'eduki bera (tamaina, gero SHA-256)',
  compareSize: 'tamaina bera bakarrik (azkarra, zantzu bat besterik ez)',
  sameName: 'eta izen bera',
  minSize: 'Ez hartu kontuan hau baino txikiagoak diren fitxategiak',
  hidden: 'Ezkutuko sarrerak',
  excludes: 'Baztertu',
  maxFiles: 'Konparatzeko fitxategiak, gehienez',
  find: 'Bilatu',
  cancel: 'Utzi',
  invalidNumber: 'Idatzi zenbaki bat.',
  tooLarge: (max: number) => `Gehienez ${formatCount(max)}.`,
  noFolder: 'Ez dago bilaketa egiteko karpetarik.',
  // result tab
  header: 'Bikoiztuak',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g)}, ${files(f)}, ${redundant} soberan`,
  scanning: (f: number) => `eskaneatzen… ${files(f)}`,
  hashing: (done: string, total: string) => `edukiak konparatzen… ${done} / ${total}`,
  keep: 'Mantendu:',
  keepNewest: 'berriena',
  keepOldest: 'zaharrena',
  keepFirst: 'lehena',
  keepTitle:
    'Talde bakoitzeko fitxategi guztiak markatzen ditu, bat izan ezik – ezabatu markatutakoak F8 teklarekin (zakarrontzia)',
  groupColumn: 'Taldea',
  sizeOnlyHeader:
    'tamaina bera bakarrik – edukiak ez dira konparatu, ez dago mantentzeko laguntzarik',
  sizeOnlyDelete:
    'Fitxategi hauek tamaina bera besterik ez dute – edukiak ez dira konparatu, eta desberdinak izan daitezke.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Bikoiztuen talde 1 osorik markatuta dago – ez litzateke haren kopiarik bat ere geratuko.'
      : `Bikoiztuen ${n} talde osorik markatuta daude – ez litzateke haien kopiarik bat ere geratuko.`,
  // design 042: modes, filter, rules
  mode: 'Bilatu',
  modeExact: 'bikoiztu zehatzak (eduki bera)',
  modeImages: 'antzeko irudiak',
  modeComics: 'antzeko komikiak (.cbz, .cbr, .cb7)',
  names: 'Fitxategi-izenen ereduak',
  namesHint: 'adibidez *.jpg;*.png – hutsik = guztiak',
  paranoid: 'konparatu bytez byte ere (motelagoa)',
  similarity: 'Antzekotasuna',
  strict: 'zorrotza',
  loose: 'malgua',
  thresholdValue: (n: number) => `64 bitetatik ${n} desberdinak izan daitezke`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC eta AVIF ez dira onartzen',
  ruleSet: 'Gero markatu honekin',
  ruleSetHint: 'markatu bakarrik egiten du – ez da ezer ezabatzen zuk berretsi arte',
  noRules: 'araurik gabe (ez markatu ezer)',
  builtIn: {
    copyNamesThenOldest: 'Kopia-izena duten fitxategiak ezabatu, bestela mantendu zaharrena',
    oldest: 'Mantendu zaharrena',
    newest: 'Mantendu berriena',
    shortestPath: 'Mantendu bide-izenik laburrena',
    resolution: 'Mantendu bereizmenik handiena, gero fitxategirik handiena',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'antzeko irudiak'
      : mode === 'comics'
        ? 'antzeko komikiak'
        : 'zehatza',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'ezer ez dago markatuta' : `ezabatu ${files(f)}, ${bytes} libre`,
  undecided: (n: number) =>
    n === 1 ? 'erabaki gabeko talde 1' : `erabaki gabeko ${formatCount(n)} talde`,
  withoutKeep: (n: number) =>
    n === 1
      ? 'mantentzeko fitxategirik gabeko talde 1'
      : `mantentzeko fitxategirik gabeko ${formatCount(n)} talde`,
  imaging: (done: number, total: number) =>
    `irudiak irakurtzen… ${formatCount(done)} / ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF saltatuta`,
  apply: 'Aplikatu',
  applyTitle: 'Markatu kopiak aukeratutako arauen arabera (markak ordezten ditu)',
  rulesButton: 'Arauak…',
  deleteButton: 'Ezabatu…',
  deleteTitle: 'Ezabatu markatutako kopiak – lehenik berretsi egin behar duzu (F8)',
  ruleSetLabel: 'Arau multzoa',
  replaceManual: 'Arauak aplikatu eta zure markak ordeztu?',
  // decisions (column and group view)
  decisionColumn: 'Erabakia',
  decision: {
    keep: 'mantendu',
    delete: 'ezabatu',
    same: 'fitxategi bera',
    spare: 'esteka gogorra',
    undecided: 'erabaki gabe',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Talde honetako fitxategi baten beste izen bat (esteka gogorra) – fitxategi bera da, ez da inoiz ezabatzen',
    spare:
      'Fitxategi honek beste izen batzuk ditu (esteka gogorrak) – hau ezabatzeak ez luke lekurik libratuko',
    undecided: 'Arau batek ere ez ditu fitxategi hauek bereizi – ez dago ezer markatuta',
  } as Record<string, string>,
  reasonManual: 'zuk',
  reasonLinks: 'esteka gogorrak ditu',
  sameFileNoMark:
    'Taldeko beste baten fitxategi bera da (esteka gogorra) – ezabatzeak ez du lekurik libratzen.',
  resolutionColumn: 'Pixelak',
  pages: (n: number) => (n === 1 ? 'orri 1' : `${formatCount(n)} orri`),
  distance: (n: number) =>
    n === 0 ? 'itxura berdina' : n === 1 ? 'bit 1 desberdina da' : `${n} bit desberdinak dira`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Taldea ${formatCount(g)} / ${formatCount(n)}`,
  groupRegion: 'Kurtsorearen azpiko bikoiztuen taldeko fitxategiak',
  keepThis: 'Mantendu hau (Enter)',
  noGroup: 'Jarri kurtsorea bikoiztu batean haren taldea hemen ikusteko.',
  // rules
  rule: {
    oldest: 'fitxategirik zaharrena (aldatze-data)',
    newest: 'fitxategirik berriena (aldatze-data)',
    shortestName: 'izenik laburrena',
    longestName: 'izenik luzeena',
    shortestPath: 'bide-izenik laburrena',
    longestPath: 'bide-izenik luzeena',
    pathPattern: 'bide-izena eredu batekin bat dator',
    inFolder: 'karpeta batean dago',
    noCopySuffix: 'izenak ez du “copy” (Kopie, copy, (1) …)',
    largerResolution: 'bereizmen handiagoa',
    largerFile: 'fitxategi handiagoa',
    firstFound: 'lehena aurkitua',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'zaharrena',
    newest: 'berriena',
    shortestName: 'izenik laburrena',
    longestName: 'izenik luzeena',
    shortestPath: 'bide-izenik laburrena',
    longestPath: 'bide-izenik luzeena',
    pathPattern: 'eredua',
    inFolder: 'karpeta',
    noCopySuffix: 'kopia-izenik ez',
    largerResolution: 'bereizmena',
    largerFile: 'fitxategi handiagoa',
    firstFound: 'lehena aurkitua',
  } as Record<string, string>,
  preferKeep: 'mantendu hauek',
  preferDelete: 'ezabatu hauek',
  glob: 'Glob',
  regex: 'Adierazpen erregularra',
  caseSensitive: 'Bereizi maiuskulak eta minuskulak',
  pattern: 'Eredua',
  folder: 'Karpeta',
  folderFromOther: 'Beste aldeko karpeta',
  ruleErrors: {
    emptyPattern: '{n}. araua: idatzi eredu bat.',
    badRegex: '{n}. araua: adierazpen erregularra baliogabea da.',
    noFolder: '{n}. araua: aukeratu karpeta bat.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? '{n}. araua baliogabea da.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Zein fitxategi geratzen da?',
  rulesIntro:
    'Arauak ordenan aplikatzen dira; taldeko fitxategiak bereizten dituen lehenak erabakitzen du, eta hurrengoek berdinketak hausten dituzte. Batek ere ez baditu bereizten, taldea markatu gabe geratzen da.',
  addRule: 'Gehitu araua',
  removeRule: 'Kendu',
  moveUp: 'Gora',
  moveDown: 'Behera',
  rulesPreview: (decided: number, undecided: number) =>
    `erabakita: ${groups(decided)}, erabaki gabe: ${formatCount(undecided)}`,
  presetName: 'Gorde honela',
  save: 'Gorde',
  deletePreset: 'Ezabatu multzoa',
  applyAndClose: 'Aplikatu',
  close: 'Itxi',
  rulesList: 'Arauak',
  // delete confirmation
  dedupeTitle: 'Ezabatu bikoiztuak',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${copies(f)} (${groups(g)}) · ${bytes} libratuko dira`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – hauetatik ez da ezer ezabatzen`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Zer gertatzen da kopiekin',
  actionTrash: 'Zakarrontzira',
  actionPermanent: 'Ezabatu betiko',
  actionMove: 'Eraman karpeta batera',
  moveTarget: (path: string) => `Hona: ${path}`,
  noMoveTarget: 'Beste aldeak ez du karpetarik erakusten.',
  verifyContent:
    'Eragiketa baino lehentxeago, kopia bakoitza bytez byte konparatzen da geratzen den fitxategiarekin.',
  verifyUnchanged:
    'Eragiketa baino lehentxeago, fitxategi bakoitza bilaketatik aldatu ez dela egiaztatzen da. Antzeko fitxategiak ez dira berdinak – begiratu irudiei.',
  groupsTitle: 'Taldeak',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} / ${n}`,
  previous: 'Aurrekoa',
  next: 'Hurrengoa',
  stays: 'geratzen da',
  goes: 'kentzen da',
  confirm: (n: number) => `Ezabatu ${copies(n)}`,
  confirmMove: (n: number) => `Eraman ${copies(n)}`,
  confirmPermanent: 'Benetan betiko ezabatu?',
  nothingMarked: 'Ez dago kopiarik markatuta – aplikatu arauak edo markatu kopiak lehenik.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${files(n)} ${n === 1 ? 'ez da' : 'ez dira'} ukitu – ikus Atazak.`,
};
