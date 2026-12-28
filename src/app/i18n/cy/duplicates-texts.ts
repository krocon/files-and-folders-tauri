import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { copyWord, files, folders, form, markedF } from './words';

const count = (n: number) => files(formatCount(n));
const groups = (n: number) => `${formatCount(n)} grŵp`;
const copies = (n: number) => `${formatCount(n)} ${copyWord(n)}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Canfod dyblygion',
  searchIn: 'Chwilio yn',
  markedFolders: (n: number) => `${folders(n)} ${markedF(n)}`,
  folders: (n: number) => folders(n),
  compare: 'Ystyr “yr un fath”',
  compareContent: 'yr un cynnwys (maint, yna SHA-256)',
  compareSize: 'yr un maint yn unig (cyflym, dim ond awgrym)',
  sameName: 'a’r un enw',
  minSize: 'Anwybyddu ffeiliau sy’n llai na',
  hidden: 'Cofnodion cudd',
  excludes: 'Eithrio',
  maxFiles: 'Uchafswm y ffeiliau i’w cymharu',
  find: 'Canfod',
  cancel: 'Canslo',
  invalidNumber: 'Rhowch rif.',
  tooLarge: (max: number) => `${formatCount(max)} ar y mwyaf.`,
  noFolder: 'Nid oes ffolder i chwilio ynddi.',
  // result tab
  header: 'Dyblygion',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g)}, ${count(f)}, ${redundant} yn ddiangen`,
  scanning: (f: number) => `yn sganio… ${count(f)}`,
  hashing: (done: string, total: string) => `yn cymharu cynnwys… ${done} o ${total}`,
  keep: 'Cadw:',
  keepNewest: 'y ddiweddaraf',
  keepOldest: 'yr hynaf',
  keepFirst: 'y gyntaf',
  keepTitle:
    'Yn marcio pob ffeil ond un ym mhob grŵp – mae F8 wedyn yn dileu’r rhai sydd wedi’u marcio (i’r sbwriel)',
  groupColumn: 'Grŵp',
  sizeOnlyHeader: 'yr un maint yn unig – ni chymharwyd y cynnwys, dim cymorth cadw',
  sizeOnlyDelete:
    'Dim ond yr un maint sydd gan y ffeiliau hyn – ni chymharwyd eu cynnwys, a gallent yn hawdd fod yn wahanol.',
  wholeGroups: (n: number) =>
    `Mae pob ffeil mewn ${n} grŵp o ddyblygion wedi’i marcio – ni fyddai’r un copi ${n === 1 ? 'ohoni' : 'ohonynt'} ar ôl.`,
  // design 042: modes, filter, rules
  mode: 'Canfod',
  modeExact: 'dyblygion union (yr un cynnwys)',
  modeImages: 'delweddau tebyg',
  modeComics: 'comics tebyg (.cbz, .cbr, .cb7)',
  names: 'Patrymau enwau ffeiliau',
  namesHint: 'e.e. *.jpg;*.png – gwag = popeth',
  paranoid: 'cymharu fesul beit hefyd (arafach)',
  similarity: 'Tebygrwydd',
  strict: 'llym',
  loose: 'llac',
  thresholdValue: (n: number) => `gall ${n} o 64 did fod yn wahanol`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – ni chefnogir HEIC ac AVIF',
  ruleSet: 'Yna marcio â',
  ruleSetHint: 'marcio yn unig – ni chaiff dim ei ddileu cyn i chi gadarnhau',
  noRules: 'dim rheolau (marcio dim)',
  builtIn: {
    copyNamesThenOldest: 'Dileu ffeiliau y mae eu henw’n edrych fel copi, fel arall cadw’r hynaf',
    oldest: 'Cadw’r hynaf',
    newest: 'Cadw’r ddiweddaraf',
    shortestPath: 'Cadw’r llwybr byrraf',
    resolution: 'Cadw’r cydraniad uchaf, yna’r ffeil fwyaf',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'delweddau tebyg' : mode === 'comics' ? 'comics tebyg' : 'union',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'dim byd wedi’i farcio' : `dileu ${count(f)}, rhyddhau ${bytes}`,
  undecided: (n: number) => `${groups(n)} heb benderfyniad`,
  withoutKeep: (n: number) => `${groups(n)} heb ffeil i’w chadw`,
  imaging: (done: number, total: number) =>
    `yn darllen delweddau… ${formatCount(done)} o ${formatCount(total)}`,
  unsupported: (n: number) => `hepgorwyd ${formatCount(n)} HEIC/AVIF`,
  apply: 'Cymhwyso',
  applyTitle: 'Marcio’r copïau yn ôl y rheolau a ddewiswyd (yn disodli’r marciau)',
  rulesButton: 'Rheolau…',
  deleteButton: 'Dileu…',
  deleteTitle: 'Dileu’r copïau sydd wedi’u marcio – byddwch yn cadarnhau yn gyntaf (F8)',
  ruleSetLabel: 'Set o reolau',
  replaceManual: 'Cymhwyso’r rheolau a disodli eich marciau eich hun?',
  // decisions (column and group view)
  decisionColumn: 'Penderfyniad',
  decision: {
    keep: 'cadw',
    delete: 'dileu',
    same: 'yr un ffeil',
    spare: 'dolen galed',
    undecided: 'heb benderfynu',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Enw arall (dolen galed) ar ffeil yn y grŵp hwn – yr un ffeil, ni chaiff byth ei dileu',
    spare:
      'Mae gan y ffeil hon enwau eraill (dolenni caled) – ni fyddai dileu’r un yma yn rhyddhau dim',
    undecided: 'Ni wnaeth yr un rheol wahaniaethu rhwng y ffeiliau hyn – nid oes dim wedi’i farcio',
  } as Record<string, string>,
  reasonManual: 'gennych chi',
  reasonLinks: 'mae ganddi ddolenni caled',
  sameFileNoMark:
    'Yr un ffeil ag un arall yn y grŵp (dolen galed) – nid yw ei dileu’n rhyddhau dim.',
  resolutionColumn: 'Picseli',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { two: 'dudalen', many: 'thudalen', one: 'dudalen', other: 'tudalen' })}`,
  distance: (n: number) =>
    n === 0 ? 'yn edrych yr un fath' : `${n} ${form(n, { two: 'ddid', other: 'did' })} yn wahanol`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Grŵp ${formatCount(g)} o ${formatCount(n)}`,
  groupRegion: 'Ffeiliau’r grŵp o ddyblygion dan y cyrchwr',
  keepThis: 'Cadw hon (Enter)',
  noGroup: 'Rhowch y cyrchwr ar ddyblygyn i weld ei grŵp yma.',
  // rules
  rule: {
    oldest: 'ffeil hynaf (newidiwyd)',
    newest: 'ffeil ddiweddaraf (newidiwyd)',
    shortestName: 'enw byrraf',
    longestName: 'enw hiraf',
    shortestPath: 'llwybr byrraf',
    longestPath: 'llwybr hiraf',
    pathPattern: 'llwybr yn cyfateb i batrwm',
    inFolder: 'mewn ffolder benodol',
    noCopySuffix: 'enw heb “copi” (Kopie, copy, (1) …)',
    largerResolution: 'cydraniad uwch',
    largerFile: 'ffeil fwy',
    firstFound: 'canfuwyd gyntaf',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'hynaf',
    newest: 'diweddaraf',
    shortestName: 'enw byrraf',
    longestName: 'enw hiraf',
    shortestPath: 'llwybr byrraf',
    longestPath: 'llwybr hiraf',
    pathPattern: 'patrwm',
    inFolder: 'ffolder',
    noCopySuffix: 'nid enw copi',
    largerResolution: 'cydraniad',
    largerFile: 'ffeil fwy',
    firstFound: 'canfuwyd gyntaf',
  } as Record<string, string>,
  preferKeep: 'cadw’r rhain',
  preferDelete: 'dileu’r rhain',
  glob: 'Glob',
  regex: 'Mynegiad rheolaidd',
  caseSensitive: 'Cyfateb priflythrennau/llythrennau bach',
  pattern: 'Patrwm',
  folder: 'Ffolder',
  folderFromOther: 'Ffolder yr ochr arall',
  ruleErrors: {
    emptyPattern: 'Rheol {n}: rhowch batrwm.',
    badRegex: 'Rheol {n}: mae’r mynegiad rheolaidd yn annilys.',
    noFolder: 'Rheol {n}: dewiswch ffolder.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Mae rheol {n} yn annilys.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Pa ffeil sy’n aros?',
  rulesIntro:
    'Mae’r rheolau’n rhedeg yn eu trefn; y gyntaf sy’n gwahaniaethu rhwng ffeiliau grŵp sy’n penderfynu, ac mae’r rhai nesaf yn torri’r ddadl os yw’n gyfartal. Os nad oes yr un yn gwneud hynny, nid yw’r grŵp yn cael ei farcio.',
  addRule: 'Ychwanegu rheol',
  removeRule: 'Tynnu',
  moveUp: 'I fyny',
  moveDown: 'I lawr',
  rulesPreview: (decided: number, undecided: number) =>
    `Penderfynwyd ar ${groups(decided)}, ${formatCount(undecided)} heb benderfyniad`,
  presetName: 'Cadw fel',
  save: 'Cadw',
  deletePreset: 'Dileu’r set',
  applyAndClose: 'Cymhwyso',
  close: 'Cau',
  rulesList: 'Rheolau',
  // delete confirmation
  dedupeTitle: 'Dileu dyblygion',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${copies(f)} o ${groups(g)} · caiff ${bytes} ei ryddhau`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ni chaiff dim ohonynt ei ddileu`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Beth sy’n digwydd i’r copïau',
  actionTrash: 'I’r sbwriel',
  actionPermanent: 'Dileu’n barhaol',
  actionMove: 'Symud i ffolder',
  moveTarget: (path: string) => `I: ${path}`,
  noMoveTarget: 'Nid yw’r ochr arall yn dangos ffolder.',
  verifyContent: 'Yn union cyn hynny, cymherir pob copi fesul beit â’r ffeil sy’n aros.',
  verifyUnchanged:
    'Yn union cyn hynny, gwirir nad yw’r un ffeil wedi newid ers y chwiliad. Nid yw ffeiliau tebyg yr un fath – edrychwch ar y lluniau.',
  groupsTitle: 'Grwpiau',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} o ${n}`,
  previous: 'Blaenorol',
  next: 'Nesaf',
  stays: 'yn aros',
  goes: 'yn mynd',
  confirm: (n: number) => `Dileu ${copies(n)}`,
  confirmMove: (n: number) => `Symud ${copies(n)}`,
  confirmPermanent: 'Ydych chi’n siŵr eich bod am ddileu’n barhaol?',
  nothingMarked: 'Nid oes copïau wedi’u marcio – cymhwyswch reolau neu marciwch gopïau yn gyntaf.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ni chyffyrddwyd â ${count(n)} – gweler Tasgau.`,
};
