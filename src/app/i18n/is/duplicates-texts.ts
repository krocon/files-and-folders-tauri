import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, fileWordDat, folderWord, form, groupWord } from './words';

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Finna tvítök',
  searchIn: 'Leita í',
  markedFolders: (n: number) => `${n} ${form(n, { one: 'merkt mappa', other: 'merktar möppur' })}`,
  folders: (n: number) => `${n} ${folderWord(n)}`,
  compare: 'Eins þýðir',
  compareContent: 'sama innihald (stærð, síðan SHA-256)',
  compareSize: 'aðeins sama stærð (hratt, aðeins vísbending)',
  sameName: 'og sama nafn',
  minSize: 'Hunsa skrár minni en',
  hidden: 'Falin atriði',
  excludes: 'Útiloka',
  maxFiles: 'Hámarksfjöldi skráa til samanburðar',
  find: 'Finna',
  cancel: 'Hætta við',
  invalidNumber: 'Sláðu inn tölu.',
  tooLarge: (max: number) => `Að hámarki ${formatCount(max)}.`,
  noFolder: 'Það er engin mappa til að leita í.',
  // result tab
  header: 'Tvítök',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groupWord(groups)}, ${formatCount(files)} ${fileWord(files)}, ${redundant} umfram`,
  scanning: (files: number) => `skanna… ${formatCount(files)} ${fileWord(files)}`,
  hashing: (done: string, total: string) => `ber saman innihald… ${done} af ${total}`,
  keep: 'Halda:',
  keepNewest: 'nýjustu',
  keepOldest: 'elstu',
  keepFirst: 'fyrstu',
  keepTitle: 'Merkir allar skrár í hverjum hópi nema eina – F8 eyðir þeim merktu (í ruslakörfuna)',
  groupColumn: 'Hópur',
  sizeOnlyHeader:
    'aðeins sama stærð – innihald ekki borið saman, engin hjálp við að velja hverju á að halda',
  sizeOnlyDelete:
    'Þessar skrár eru aðeins jafnstórar – innihald þeirra var ekki borið saman og þær geta vel verið ólíkar.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Allar skrár í 1 hópi tvítaka eru merktar – ekkert eintak yrði eftir.'
      : `Allar skrár í ${n} ${form(n, { one: 'hópi', other: 'hópum' })} tvítaka eru merktar – ekkert eintak þeirra yrði eftir.`,
  // design 042: modes, filter, rules
  mode: 'Finna',
  modeExact: 'nákvæm tvítök (sama innihald)',
  modeImages: 'svipaðar myndir',
  modeComics: 'svipaðar myndasögur (.cbz, .cbr, .cb7)',
  names: 'Mynstur fyrir skráarheiti',
  namesHint: 't.d. *.jpg;*.png – autt = allt',
  paranoid: 'bera líka saman bæti fyrir bæti (hægara)',
  similarity: 'Líkindi',
  strict: 'ströng',
  loose: 'rúm',
  thresholdValue: (n: number) =>
    `${n} af 64 bitum ${form(n, { one: 'má vera ólíkur', other: 'mega vera ólíkir' })}`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC og AVIF eru ekki studd',
  ruleSet: 'Merkja síðan með',
  ruleSetHint: 'aðeins merkt – engu er eytt fyrr en þú staðfestir',
  noRules: 'engar reglur (merkja ekkert)',
  builtIn: {
    copyNamesThenOldest: 'Skrár með afritsnafni víkja, annars halda elstu',
    oldest: 'Halda elstu',
    newest: 'Halda nýjustu',
    shortestPath: 'Halda stystu slóð',
    resolution: 'Halda hæstu upplausn, síðan stærstu skrá',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'svipaðar myndir'
      : mode === 'comics'
        ? 'svipaðar myndasögur'
        : 'nákvæm',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'ekkert merkt'
      : `eyða ${formatCount(files)} ${fileWordDat(files)}, ${bytes} losna`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'óákveðinn hópur', other: 'óákveðnir hópar' })}`,
  withoutKeep: (n: number) => `${formatCount(n)} ${groupWord(n)} án skrár sem verður eftir`,
  imaging: (done: number, total: number) =>
    `les myndir… ${formatCount(done)} af ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF sleppt`,
  apply: 'Beita',
  applyTitle: 'Merkja afritin eftir völdum reglum (kemur í stað merkinganna)',
  rulesButton: 'Reglur…',
  deleteButton: 'Eyða…',
  deleteTitle: 'Eyða merktu afritunum – þú staðfestir fyrst (F8)',
  ruleSetLabel: 'Reglusett',
  replaceManual: 'Beita reglunum og skipta út þínum eigin merkingum?',
  // decisions (column and group view)
  decisionColumn: 'Ákvörðun',
  decision: {
    keep: 'halda',
    delete: 'eyða',
    same: 'sama skrá',
    spare: 'harðtengill',
    undecided: 'óákveðið',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Annað nafn (harðtengill) á skrá í þessum hópi – sama skráin, aldrei eytt',
    spare: 'Þessi skrá hefur fleiri nöfn (harðtengla) – það myndi ekkert losna við að eyða þessu',
    undecided: 'Engin regla gerði upp á milli þessara skráa – ekkert er merkt',
  } as Record<string, string>,
  reasonManual: 'af þér',
  reasonLinks: 'hefur harðtengla',
  sameFileNoMark:
    'Sama skrá og önnur í hópnum (harðtengill) – það losnar ekkert við að eyða henni.',
  resolutionColumn: 'Dílar',
  pages: (n: number) => `${formatCount(n)} ${form(n, { one: 'blaðsíða', other: 'blaðsíður' })}`,
  distance: (n: number) =>
    n === 0 ? 'eins útlit' : `${n} ${form(n, { one: 'biti ólíkur', other: 'bitar ólíkir' })}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Hópur ${formatCount(g)} af ${formatCount(n)}`,
  groupRegion: 'Skrár í tvítakahópnum undir bendlinum',
  keepThis: 'Halda þessari (Enter)',
  noGroup: 'Settu bendilinn á tvítak til að sjá hópinn hér.',
  // rules
  rule: {
    oldest: 'elsta skrá (breytt)',
    newest: 'nýjasta skrá (breytt)',
    shortestName: 'stysta nafn',
    longestName: 'lengsta nafn',
    shortestPath: 'stysta slóð',
    longestPath: 'lengsta slóð',
    pathPattern: 'slóð passar við mynstur',
    inFolder: 'er í möppu',
    noCopySuffix: 'nafn án „copy“ (Kopie, copy, (1) …)',
    largerResolution: 'hærri upplausn',
    largerFile: 'stærri skrá',
    firstFound: 'fannst fyrst',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'elsta',
    newest: 'nýjasta',
    shortestName: 'stysta nafn',
    longestName: 'lengsta nafn',
    shortestPath: 'stysta slóð',
    longestPath: 'lengsta slóð',
    pathPattern: 'mynstur',
    inFolder: 'mappa',
    noCopySuffix: 'ekki afritsnafn',
    largerResolution: 'upplausn',
    largerFile: 'stærri skrá',
    firstFound: 'fannst fyrst',
  } as Record<string, string>,
  preferKeep: 'halda þessum',
  preferDelete: 'eyða þessum',
  glob: 'Algildistákn',
  regex: 'Regluleg segð',
  caseSensitive: 'Greina há- og lágstafi',
  pattern: 'Mynstur',
  folder: 'Mappa',
  folderFromOther: 'Mappa hinnar hliðarinnar',
  ruleErrors: {
    emptyPattern: 'Regla {n}: sláðu inn mynstur.',
    badRegex: 'Regla {n}: reglulega segðin er ógild.',
    noFolder: 'Regla {n}: veldu möppu.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regla {n} er ógild.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Hvaða skrá verður eftir?',
  rulesIntro:
    'Reglunum er beitt í röð; sú fyrsta sem gerir upp á milli skráa í hópi ræður og þær næstu skera úr ef jafnt er. Ef engin gerir það er hópurinn áfram ómerktur.',
  addRule: 'Bæta við reglu',
  removeRule: 'Fjarlægja',
  moveUp: 'Upp',
  moveDown: 'Niður',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${form(decided, { one: 'hópur ákveðinn', other: 'hópar ákveðnir' })}, ${formatCount(undecided)} ${form(undecided, { one: 'óákveðinn', other: 'óákveðnir' })}`,
  presetName: 'Vista sem',
  save: 'Vista',
  deletePreset: 'Eyða setti',
  applyAndClose: 'Beita',
  close: 'Loka',
  rulesList: 'Reglur',
  // delete confirmation
  dedupeTitle: 'Eyða tvítökum',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} afrit úr ${formatCount(groups)} ${form(groups, { one: 'hópi', other: 'hópum' })} · ${bytes} losna`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – engu úr þeim er eytt` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Hvað verður um afritin',
  actionTrash: 'Í ruslakörfuna',
  actionPermanent: 'Eyða varanlega',
  actionMove: 'Færa í möppu',
  moveTarget: (path: string) => `Í: ${path}`,
  noMoveTarget: 'Hin hliðin sýnir enga möppu.',
  verifyContent:
    'Rétt áður er hvert afrit borið saman bæti fyrir bæti við skrána sem verður eftir.',
  verifyUnchanged:
    'Rétt áður er athugað að hver skrá sé óbreytt frá því að leitað var. Svipaðar skrár eru ekki sama skráin – skoðaðu myndirnar.',
  groupsTitle: 'Hópar',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} af ${n}`,
  previous: 'Fyrri',
  next: 'Næsta',
  stays: 'verður eftir',
  goes: 'fer',
  confirm: (n: number) => `Eyða ${formatCount(n)} ${form(n, { one: 'afriti', other: 'afritum' })}`,
  confirmMove: (n: number) => `Færa ${formatCount(n)} afrit`,
  confirmPermanent: 'Viltu örugglega eyða varanlega?',
  nothingMarked: 'Engin afrit eru merkt – beittu reglum eða merktu afrit fyrst.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${form(n, { one: 'skrá var látin óhreyfð', other: 'skrár voru látnar óhreyfðar' })} – sjá Verk.`,
};
