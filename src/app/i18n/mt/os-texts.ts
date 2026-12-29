import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, tools } from './words';

const names = counted('isem', 'ismijiet');
const paths = counted('mogħdija', 'mogħdijiet');
const times = counted('darba', 'darbiet');

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Drives',
  readingDrives: 'Qed jinqraw id-drives…',
  noDrives: '(ma nstab l-ebda wieħed)',
  notReachable: 'ma jistax jintlaħaq',
  nothingSelected: 'Xejn magħżul – immarka elementi jew poġġi l-kursur fuq wieħed.',
  noFolder: 'Dan il-pannell ma juri l-ebda folder.',
  noEditTool: 'L-ebda għodda “edit” mhi kkonfigurata (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? `${names(n)} ${n === 1 ? 'ikkopjat' : 'ikkopjati'}`
        : `${paths(n)} ${n === 1 ? 'kkopjata' : 'ikkopjati'}`
    }${json ? ' bħala JSON' : ''}.`,
  pasteNoFiles: 'Il-clipboard ma fihx fajls – l-ewwel ikkopjahom fil-file manager.',
  pasteGone: 'Il-fajls fil-clipboard ma jeżistux (jew m’għadhomx jeżistu).',
  pasteSameFolder: 'Il-fajls fil-clipboard diġà jinsabu f’dan il-folder.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 element fil-clipboard ma jeżistix u tħalla barra.'
      : `${entries(n)} fil-clipboard ma jeżistux u tħallew barra.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} beda.` : `${label} beda ${times(n)}.`,
  toolsHeading: 'Għodod',
  toolsPalette: 'Iftaħ b’għodda',
  configTitle: 'Konfigurazzjoni tal-għodod',
  configIntro:
    'L-għodod huma kkonfigurati f’fajl JSON (programm + lista ta’ argumenti, placeholders {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} f’kull argument; xejn ma jgħaddi minn shell). Entrati fil-format il-qadim ta’ files-and-folders (cmd, para, $file, $dir) jiġu kkonvertiti waqt it-tagħbija.',
  configFile: 'Fajl',
  configNoFile: '(il-folder tal-konfigurazzjoni tal-app mhuwiex disponibbli)',
  openFile: 'Iftaħ tools.json',
  reload: 'Erġa’ għabbi',
  close: 'Agħlaq',
  warnings: 'Problemi',
  perFile: (limit: number) => `bidu wieħed għal kull element, mass. ${limit}`,
  allFiles: (limit: number) => `l-elementi kollha f’bidu wieħed, mass. ${limit}`,
  noFiles: 'ma jeħtieġx elementi',
  reloaded: (n: number) => (n === 1 ? 'Tgħabbiet 1 għodda.' : `Tgħabbew ${tools(n)}.`),
  freeOf: (free: string, total: string) => `${free} ħielsa minn ${total}`,
};
