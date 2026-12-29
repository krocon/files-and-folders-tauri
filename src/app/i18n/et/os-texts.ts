import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Draivid',
  readingDrives: 'Draivide lugemine…',
  noDrives: '(ühtegi ei leitud)',
  notReachable: 'pole kättesaadav',
  nothingSelected: 'Midagi pole valitud – märkige kirjed või viige kursor mõnele kirjele.',
  noFolder: 'See paneel ei näita ühtegi kausta.',
  noEditTool: 'Tööriista „edit” pole seadistatud (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `Kopeeriti ${n} ${what === 'names' ? (n === 1 ? 'nimi' : 'nime') : n === 1 ? 'tee' : 'teed'}${json ? ' JSON-ina' : ''}.`,
  pasteNoFiles: 'Lõikelaual pole faile – kopeerige need kõigepealt failihalduris.',
  pasteGone: 'Lõikelaual olevaid faile pole (enam) olemas.',
  pasteSameFolder: 'Lõikelaual olevad failid on juba selles kaustas.',
  pasteMissing: (n: number) =>
    n === 1
      ? 'Lõikelaual on 1 üksus, mida pole olemas; see jäeti välja.'
      : `Lõikelaual on ${n} üksust, mida pole olemas; need jäeti välja.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Käivitati: ${label}.` : `Käivitati ${n} korda: ${label}.`,
  toolsHeading: 'Tööriistad',
  toolsPalette: 'Ava tööriistaga',
  configTitle: 'Tööriistade seadistus',
  configIntro:
    'Tööriistad seadistatakse JSON-failis (programm + argumentide loend, argumentides kohatäited {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir}; miski ei käi läbi kesta). Vana files-and-folders-vormingu kirjed (cmd, para, $file, $dir) teisendatakse laadimisel.',
  configFile: 'Fail',
  configNoFile: '(rakenduse seadistuskaust pole saadaval)',
  openFile: 'Ava tools.json',
  reload: 'Laadi uuesti',
  close: 'Sule',
  warnings: 'Probleemid',
  perFile: (limit: number) => `iga kirje jaoks eraldi käivitus, kuni ${limit}`,
  allFiles: (limit: number) => `kõik kirjed ühe käivitusega, kuni ${limit}`,
  noFiles: 'kirjeid pole vaja',
  reloaded: (n: number) => `Laaditi ${n} ${n === 1 ? 'tööriist' : 'tööriista'}.`,
  freeOf: (free: string, total: string) => `vaba ${free} / ${total}`,
};
