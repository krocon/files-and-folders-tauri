import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files as countFiles, groups as countGroups, markedDirs, noun } from './words';

const dupGroups = noun('ghrúpa dúblach', 'ghrúpa dúblach', 'ngrúpa dúblach', 'grúpa dúblach');
const undecidedGroups = noun(
  'ghrúpa gan chinneadh',
  'ghrúpa gan chinneadh',
  'ngrúpa gan chinneadh',
  'grúpa gan chinneadh',
);
const copies = noun('chóip', 'chóip', 'gcóip', 'cóip');
const pages = noun('leathanach', 'leathanach', 'leathanach', 'leathanach');
const bits = noun('ghiotán', 'ghiotán', 'ngiotán', 'giotán');

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Aimsigh dúblaigh',
  searchIn: 'Cuardaigh i',
  markedFolders: (n: number) => markedDirs(n),
  folders: (n: number) => dirs(n),
  compare: 'Ciallaíonn “mar an gcéanna”',
  compareContent: 'an t-ábhar céanna (méid, ansin SHA-256)',
  compareSize: 'an mhéid chéanna amháin (tapa, níl ann ach leid)',
  sameName: 'agus an t-ainm céanna',
  minSize: 'Déan neamhaird de chomhaid níos lú ná',
  hidden: 'Iontrálacha folaithe',
  excludes: 'Eisiamh',
  maxFiles: 'Uasmhéid comhad le cur i gcomparáid',
  find: 'Aimsigh',
  cancel: 'Cealaigh',
  invalidNumber: 'Cuir isteach uimhir.',
  tooLarge: (max: number) => `${formatCount(max)} ar a mhéad.`,
  noFolder: 'Níl aon fhillteán ann le cuardach.',
  header: 'Dúblaigh',
  summary: (groups: number, files: number, redundant: string) =>
    `${countGroups(groups, formatCount(groups))}, ${countFiles(files, formatCount(files))}, ${redundant} iomarcach`,
  scanning: (files: number) => `á scanadh… ${countFiles(files, formatCount(files))}`,
  hashing: (done: string, total: string) => `ábhar á chur i gcomparáid… ${done} as ${total}`,
  keep: 'Coinnigh:',
  keepNewest: 'an ceann is nuaí',
  keepOldest: 'an ceann is sine',
  keepFirst: 'an chéad cheann',
  keepTitle:
    'Marcálann sé gach comhad i ngach grúpa ach ceann amháin – scriosann F8 na comhaid mharcáilte ansin (go dtí an bruscar)',
  groupColumn: 'Grúpa',
  sizeOnlyHeader:
    'an mhéid chéanna amháin – níor cuireadh an t-ábhar i gcomparáid, gan chúntóirí coinneála',
  sizeOnlyDelete:
    'Níl i gcoiteann ag na comhaid seo ach a méid – níor cuireadh a n-ábhar i gcomparáid, agus is maith a d’fhéadfadh difríocht a bheith eatarthu.',
  wholeGroups: (n: number) =>
    n === 1
      ? `Tá gach comhad de ${dupGroups(n)} marcáilte – ní bheadh aon chóip de fágtha.`
      : `Tá gach comhad de ${dupGroups(n)} marcáilte – ní bheadh aon chóip díobh fágtha.`,
  mode: 'Aimsigh',
  modeExact: 'dúblaigh bheachta (an t-ábhar céanna)',
  modeImages: 'íomhánna cosúla',
  modeComics: 'greannáin chosúla (.cbz, .cbr, .cb7)',
  names: 'Patrúin ainmneacha comhad',
  namesHint: 'm.sh. *.jpg;*.png – folamh = gach ceann',
  paranoid: 'cuir i gcomparáid beart ar bheart freisin (níos moille)',
  similarity: 'Cosúlacht',
  strict: 'dian',
  loose: 'scaoilte',
  thresholdValue: (n: number) => `ceadaítear difríocht: ${n} as 64 giotán`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – ní thacaítear le HEIC ná AVIF',
  ruleSet: 'Ansin marcáil le',
  ruleSetHint: 'marcáil amháin – ní scriostar aon rud sula ndeimhníonn tú é',
  noRules: 'gan rialacha (ná marcáil aon rud)',
  builtIn: {
    copyNamesThenOldest:
      'Imíonn comhaid a bhfuil cuma cóipe ar a n-ainm; seachas sin, coinnigh an ceann is sine',
    oldest: 'Coinnigh an ceann is sine',
    newest: 'Coinnigh an ceann is nuaí',
    shortestPath: 'Coinnigh an chonair is giorra',
    resolution: 'Coinnigh an taifeach is airde, ansin an comhad is mó',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'íomhánna cosúla'
      : mode === 'comics'
        ? 'greannáin chosúla'
        : 'beacht',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'níl aon rud marcáilte'
      : `scrios ${countFiles(files, formatCount(files))}, ${bytes} saor`,
  undecided: (n: number) => undecidedGroups(n, formatCount(n)),
  withoutKeep: (n: number) => `${countGroups(n, formatCount(n))} gan chomhad le coinneáil`,
  imaging: (done: number, total: number) =>
    `íomhánna á léamh… ${formatCount(done)} as ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF scipeáilte`,
  apply: 'Cuir i bhfeidhm',
  applyTitle: 'Marcáil na cóipeanna de réir na rialacha roghnaithe (in ionad na marcanna reatha)',
  rulesButton: 'Rialacha…',
  deleteButton: 'Scrios…',
  deleteTitle: 'Scrios na cóipeanna marcáilte – deimhníonn tú é ar dtús (F8)',
  ruleSetLabel: 'Tacar rialacha',
  replaceManual: 'Na rialacha a chur i bhfeidhm agus iad a chur in ionad do mharcanna féin?',
  decisionColumn: 'Cinneadh',
  decision: {
    keep: 'coinnigh',
    delete: 'scrios',
    same: 'an comhad céanna',
    spare: 'nasc crua',
    undecided: 'gan chinneadh',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Ainm eile (nasc crua) ar chomhad sa ghrúpa seo – an comhad céanna, ní scriostar choíche é',
    spare:
      'Tá ainmneacha eile (naisc chrua) ar an gcomhad seo – ní shaorfaí aon spás dá scriosfaí an ceann seo',
    undecided: 'Níor aimsigh aon riail difríocht idir na comhaid seo – níl aon rud marcáilte',
  } as Record<string, string>,
  reasonManual: 'socraithe agatsa',
  reasonLinks: 'tá naisc chrua aige',
  sameFileNoMark:
    'Is ionann an comhad seo agus comhad eile sa ghrúpa (nasc crua) – ní shaorfaí aon spás dá scriosfaí é.',
  resolutionColumn: 'Picteilíní',
  pages: (n: number) => pages(n, formatCount(n)),
  distance: (n: number) => (n === 0 ? 'an chuma chéanna' : `difríocht: ${bits(n)}`),
  groupOf: (g: number, n: number) => `Grúpa ${formatCount(g)} as ${formatCount(n)}`,
  groupRegion: 'Comhaid an ghrúpa dúblach faoin gcúrsóir',
  keepThis: 'Coinnigh an ceann seo (Enter)',
  noGroup: 'Cuir an cúrsóir ar dhúblach chun a ghrúpa a fheiceáil anseo.',
  rule: {
    oldest: 'an comhad is sine (athraithe)',
    newest: 'an comhad is nuaí (athraithe)',
    shortestName: 'an t-ainm is giorra',
    longestName: 'an t-ainm is faide',
    shortestPath: 'an chonair is giorra',
    longestPath: 'an chonair is faide',
    pathPattern: 'meaitseálann an chonair patrún',
    inFolder: 'tá sé i bhfillteán áirithe',
    noCopySuffix: 'ainm gan “cóip” (Kopie, copy, (1) …)',
    largerResolution: 'taifeach níos airde',
    largerFile: 'comhad níos mó',
    firstFound: 'an chéad cheann a aimsíodh',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'is sine',
    newest: 'is nuaí',
    shortestName: 'an t-ainm is giorra',
    longestName: 'an t-ainm is faide',
    shortestPath: 'an chonair is giorra',
    longestPath: 'an chonair is faide',
    pathPattern: 'patrún',
    inFolder: 'fillteán',
    noCopySuffix: 'ní ainm cóipe é',
    largerResolution: 'taifeach',
    largerFile: 'comhad níos mó',
    firstFound: 'aimsithe ar dtús',
  } as Record<string, string>,
  preferKeep: 'coinnigh iad seo',
  preferDelete: 'scrios iad seo',
  glob: 'Glob',
  regex: 'Slonn ionadaíochta',
  caseSensitive: 'Meaitseáil an cás',
  pattern: 'Patrún',
  folder: 'Fillteán',
  folderFromOther: 'Fillteán an taoibh eile',
  ruleErrors: {
    emptyPattern: 'Riail {n}: cuir isteach patrún.',
    badRegex: 'Riail {n}: tá an slonn ionadaíochta neamhbhailí.',
    noFolder: 'Riail {n}: roghnaigh fillteán.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Tá riail {n} neamhbhailí.').replace('{n}', String(n)),
  rulesTitle: 'Cé acu comhad a fhanann?',
  rulesIntro:
    'Cuirtear na rialacha i bhfeidhm in ord; is í an chéad riail a aimsíonn difríocht idir comhaid grúpa a shocraíonn an scéal, agus réitíonn na rialacha ina diaidh aon chomhscór. Mura n-aimsíonn aon cheann acu difríocht, fanann an grúpa gan mharcáil.',
  addRule: 'Cuir riail leis',
  removeRule: 'Bain',
  moveUp: 'Suas',
  moveDown: 'Síos',
  rulesPreview: (decided: number, undecided: number) =>
    `Cinneadh déanta: ${countGroups(decided, formatCount(decided))}, gan chinneadh: ${formatCount(undecided)}`,
  presetName: 'Sábháil mar',
  save: 'Sábháil',
  deletePreset: 'Scrios an tacar',
  applyAndClose: 'Cuir i bhfeidhm',
  close: 'Dún',
  rulesList: 'Rialacha',
  dedupeTitle: 'Scrios dúblaigh',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${copies(files, formatCount(files))} as ${countGroups(groups, formatCount(groups))} · saorfar ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ní scriostar aon rud astu` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Cad a tharlaíonn do na cóipeanna',
  actionTrash: 'Go dtí an bruscar',
  actionPermanent: 'Scrios go buan',
  actionMove: 'Bog isteach i bhfillteán',
  moveTarget: (path: string) => `Isteach i: ${path}`,
  noMoveTarget: 'Níl fillteán ar taispeáint ar an taobh eile.',
  verifyContent:
    'Díreach roimhe sin, cuirtear gach cóip i gcomparáid, beart ar bheart, leis an gcomhad a fhanann.',
  verifyUnchanged:
    'Díreach roimhe sin, seiceáiltear nár athraigh aon chomhad ó rinneadh an cuardach. Ní hionann comhaid chosúla agus comhaid atá mar an gcéanna – féach ar na pictiúir.',
  groupsTitle: 'Grúpaí',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} as ${n}`,
  previous: 'Siar',
  next: 'Ar aghaidh',
  stays: 'fanann',
  goes: 'imíonn',
  confirm: (n: number) => `Scrios ${copies(n, formatCount(n))}`,
  confirmMove: (n: number) => `Bog ${copies(n, formatCount(n))}`,
  confirmPermanent: 'An bhfuil tú cinnte gur mian leat iad a scriosadh go buan?',
  nothingMarked: 'Níl aon chóip marcáilte – cuir rialacha i bhfeidhm nó marcáil cóipeanna ar dtús.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: níor baineadh le ${countFiles(n, formatCount(n))} – féach Tascanna.`,
};
