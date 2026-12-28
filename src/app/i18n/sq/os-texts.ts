import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Disqet',
  readingDrives: 'Po lexohen disqet…',
  noDrives: '(nuk u gjet asnjë)',
  notReachable: 'nuk arrihet',
  nothingSelected: 'Nuk është zgjedhur asgjë – shënoni elemente ose vendosni kursorin te një.',
  noFolder: 'Ky panel nuk shfaq asnjë dosje.',
  noEditTool: 'Nuk është konfiguruar asnjë mjet „edit“ (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? n === 1
          ? 'U kopjua 1 emër'
          : `U kopjuan ${n} emra`
        : n === 1
          ? 'U kopjua 1 shteg'
          : `U kopjuan ${n} shtigje`
    }${json ? ' si JSON' : ''}.`,
  pasteNoFiles:
    'Kujtesa e fragmenteve nuk përmban skedarë – më parë kopjojini në menaxherin e skedarëve.',
  pasteGone: 'Skedarët në kujtesën e fragmenteve nuk ekzistojnë (më).',
  pasteSameFolder: 'Skedarët në kujtesën e fragmenteve janë tashmë në këtë dosje.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 element në kujtesën e fragmenteve nuk ekziston dhe u la jashtë.'
      : `${n} elemente në kujtesën e fragmenteve nuk ekzistojnë dhe u lanë jashtë.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} u nis.` : `${label} u nis ${n} herë.`,
  toolsHeading: 'Mjetet',
  toolsPalette: 'Hap me mjetin',
  configTitle: 'Konfigurimi i mjeteve',
  configIntro:
    'Mjetet konfigurohen në një skedar JSON (program + listë argumentesh, vendmbajtësit {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} për çdo argument; asgjë nuk kalon përmes një shell-i). Zërat në formatin e vjetër të files-and-folders (cmd, para, $file, $dir) konvertohen gjatë ngarkimit.',
  configFile: 'Skedari',
  configNoFile: '(dosja e konfigurimit të aplikacionit nuk është e disponueshme)',
  openFile: 'Hap tools.json',
  reload: 'Ringarko',
  close: 'Mbyll',
  warnings: 'Probleme',
  perFile: (limit: number) => `një nisje për çdo element, maks. ${limit}`,
  allFiles: (limit: number) => `të gjitha elementet në një nisje, maks. ${limit}`,
  noFiles: 'nuk duhen elemente',
  reloaded: (n: number) => (n === 1 ? 'U ngarkua 1 mjet.' : `U ngarkuan ${n} mjete.`),
  freeOf: (free: string, total: string) => `${free} të lira nga ${total}`,
};
