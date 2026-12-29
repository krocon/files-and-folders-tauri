import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { items, noun, tools } from './words';

const names = noun('ainm', 'ainm', 'n-ainm', 'ainm');
const paths = noun('chonair', 'chonair', 'gconair', 'conair');

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Tiomántáin',
  readingDrives: 'Tiomántáin á léamh…',
  noDrives: '(níor aimsíodh ceann ar bith)',
  notReachable: 'gan teacht air',
  nothingSelected: 'Níl aon rud roghnaithe – marcáil iontrálacha nó cuir an cúrsóir ar cheann acu.',
  noFolder: 'Níl fillteán ar taispeáint sa phainéal seo.',
  noEditTool: 'Níl aon uirlis “edit” cumraithe (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `Cóipeáladh ${what === 'names' ? names(n) : paths(n)}${json ? ' mar JSON' : ''}.`,
  pasteNoFiles: 'Níl aon chomhad sa ghearrthaisce – cóipeáil iad sa bhainisteoir comhad ar dtús.',
  pasteGone: 'Níl na comhaid sa ghearrthaisce ann (a thuilleadh).',
  pasteSameFolder: 'Tá na comhaid sa ghearrthaisce san fhillteán seo cheana.',
  pasteMissing: (n: number) =>
    n === 1
      ? `Níl ${items(n)} sa ghearrthaisce ann agus fágadh ar lár í.`
      : `Níl ${items(n)} sa ghearrthaisce ann agus fágadh ar lár iad.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Tosaíodh ${label}.` : `Tosaíodh ${label} (×${n}).`,
  toolsHeading: 'Uirlisí',
  toolsPalette: 'Oscail le huirlis',
  configTitle: 'Cumraíocht uirlisí',
  configIntro:
    'Cumraítear uirlisí i gcomhad JSON (clár + liosta argóintí, ionadchoinneálaithe {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} in aghaidh na hargóinte; ní théann aon rud trí bhlaosc). Tiontaítear iontrálacha i seanfhormáid files-and-folders (cmd, para, $file, $dir) agus iad á lódáil.',
  configFile: 'Comhad',
  configNoFile: '(níl fillteán cumraíochta na haipe ar fáil)',
  openFile: 'Oscail tools.json',
  reload: 'Athlódáil',
  close: 'Dún',
  warnings: 'Fadhbanna',
  perFile: (limit: number) => `tosú amháin in aghaidh na hiontrála, uasmhéid ${limit}`,
  allFiles: (limit: number) => `gach iontráil in aon tosú amháin, uasmhéid ${limit}`,
  noFiles: 'níl iontrálacha de dhíth',
  reloaded: (n: number) => `Lódáladh ${tools(n)}.`,
  freeOf: (free: string, total: string) => `${free} saor as ${total}`,
};
