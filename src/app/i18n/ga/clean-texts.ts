import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, links, noun } from './words';

const samples = noun('sampla', 'shampla', 'sampla', 'sampla');
const extras = noun('chomhad breise', 'chomhad breise', 'gcomhad breise', 'comhad breise');
const hidden = noun(
  'iontráil fholaithe',
  'iontráil fholaithe',
  'n-iontráil fholaithe',
  'iontráil fholaithe',
);
const markedFiles = noun(
  'chomhad marcáilte',
  'chomhad mharcáilte',
  'gcomhad mharcáilte',
  'comhad marcáilte',
);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Glan fillteáin – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} – ${where}`,
  profile: 'Próifíl',
  profiles: {
    empty: 'Fillteáin fholmha amháin',
    release: 'Iarsmaí eisiúna',
    custom: 'Saincheaptha',
  },
  profileHelp: {
    empty: 'Fillteáin nach bhfuil aon rud iontu – nó .DS_Store, Thumbs.db, desktop.ini amháin.',
    release:
      'Má tá iarsmaí eisiúna amháin i bhfillteán (.nfo, .sfv, samplaí …), scriostar an fillteán iomlán. Is ábhar é gach rud eile agus fanann sé.',
    custom: 'D’ainmneacha agus do phatrúin féin.',
  },
  rules: 'Rialacha',
  extras: (names: string) => `Comhaid bhreise: ${names}`,
  samples: (shapes: string, endings: string) => `Samplaí: ${shapes} – físeáin amháin (${endings})`,
  loosened: 'níos leithne ná na réamhshocruithe',
  junkMax: 'Comhaid bhreise de réir patrúin suas go dtí (MiB)',
  sampleMax: 'Samplaí suas go dtí (MiB)',
  junkDirs:
    'Freisin fillteáin nach bhfuil iontu ach comhaid bhreise in aice le hábhar (Sample/ in aice leis an scannán)',
  emptyDirs: 'Scrios fillteáin fholmha',
  junk: 'Caith mar fhillteáin fholmha leo siúd nach bhfuil iontu ach',
  junkField: 'Ainmneacha nó patrúin comhad dramhaíola ar nós *.nfo (scartha le ;)',
  patterns: 'Scrios comhaid a mheaitseálann',
  patternsField: 'Patrúin ainmneacha comhad (* agus ?, scartha le ;)',
  listLabel: 'Fillteáin',
  colFolder: 'Fillteán',
  colVerdict: 'Breithiúnas',
  colRemoves: 'Scriostar',
  colKeeps: 'Fanann',
  verdict: {
    residue: 'iarsma',
    partial: 'go páirteach',
    keep: 'fanann',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `sampla níos mó ná ${limit}` : `${samples(n)} níos mó ná ${limit}`,
  tooLarge: (n: number, limit: string) => `${extras(n)} níos mó ná ${limit}`,
  hiddenFiles: (n: number) => hidden(n),
  links: (n: number) => links(n),
  blocked: (n: number) => `${entries(n)} nach féidir a sheiceáil`,
  junkKept: (n: number) =>
    n === 1
      ? `fanann ${extras(n)} toisc go bhfuil sé in aice le hábhar`
      : `fanann ${extras(n)} toisc go bhfuil siad in aice le hábhar`,
  onlyExtras: (n: number) => `${extras(n)} amháin agus gan aon rud eile`,
  danger: {
    root: 'ní scriostar fréamh tiomántáin ná imleabhair choíche',
    home: 'ní scriostar d’fhillteán baile choíche',
    system: 'ní scriostar fillteán córais choíche',
  },
  linkedRoot: 'thángthas air trí nasc – ní scriostar ina iomláine choíche é',
  ownFolder: 'fanann fillteán an phainéil féin',
  incomplete: 'níor cuardaíodh go hiomlán é',
  empty: 'folamh',
  details: (name: string) => `Sonraí – ${name}`,
  detailsNone: 'Sonraí',
  colWhat: 'Cad é',
  colEntry: 'Iontráil',
  colInfo: 'Cén fáth',
  goes: 'scriostar',
  stays: 'fanann',
  wholeFolder: '(an fillteán féin)',
  kindDir: 'fillteán',
  kindFile: 'comhad',
  emptyDir: 'fillteán folamh',
  matchesPattern: 'meaitseálann sé an patrún scriosta',
  junkInside: (n: number, size: string) => `le ${extras(n)} (${size})`,
  keepReason: {
    content: 'ábhar',
    tooLarge: (limit: string) => `comhad breise níos mó ná ${limit}`,
    sampleTooLarge: (limit: string) => `sampla níos mó ná ${limit}`,
    hidden: 'folaithe – ní bhaintear leis choíche',
    link: 'nasc – ní leantar é choíche',
    unreadable: 'doléite',
    otherFs: 'córas comhad eile',
    special: 'comhad speisialta',
    package: 'pacáiste – ní osclaítear choíche é',
  },
  moreKept: (n: number) => `… agus ${entries(n)} eile`,
  keysHelp: 'Spásbharra: roghnaigh nó díroghnaigh an fillteán · ↑ ↓: bog · Enter: glan',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', roghnaithe' : ''}`,
  scanning: 'Ag cuardach…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Glanfar ${dirs(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) => `Déantar neamhaird de ${markedFiles(n)}`,
  unreadable: (n: number) => `${dirs(n)} doléite`,
  truncated:
    'Stop an cuardach ag a theorainn – roghnaigh fillteán níos lú le haghaidh na coda eile',
  nothing: 'Níl aon rud le scriosadh',
  noneSelected: 'Níl aon fhillteán roghnaithe',
  tryRelease:
    'Níl na fillteáin folamh. Mura bhfuil iontu ach iarsmaí ar nós comhaid .nfo nó samplaí, bain triail as an bpróifíl “Iarsmaí eisiúna”.',
  tryReleaseButton: 'Iarsmaí eisiúna',
  mode: 'Scrios',
  trash: 'go dtí an bruscar',
  permanent: 'go buan',
  cancel: 'Cealaigh',
  delete: 'Glan',
  deletePermanent: 'Scrios go buan',
  noFolder: 'Níl fillteán ar taispeáint ar an taobh seo',
  failed: (msg: string) => `Theip ar an nglanadh: ${msg}`,
  withErrors: (n: number) => `Glanadh críochnaithe – fágadh ${entries(n)} san áit chéanna`,
  doneTrash: (n: number, size: string) =>
    `Glanadh ${entries(n)} – bogadh ${size} go dtí an bruscar`,
  donePermanent: (n: number, size: string) => `Glanadh ${entries(n)} – saoradh ${size}`,
};
