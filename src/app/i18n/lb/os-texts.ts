import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Lafwierker',
  readingDrives: 'Lafwierker gi gelies…',
  noDrives: '(keng fonnt)',
  notReachable: 'net z’erreechen',
  nothingSelected: 'Näischt ausgewielt – markéiert Elementer oder setzt de Cursor op eent dovun.',
  noFolder: 'Dës Säit weist keen Dossier.',
  noEditTool: 'Et ass keen Tool „edit“ konfiguréiert (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? (n === 1 ? 'Numm' : 'Nimm') : n === 1 ? 'Pad' : 'Pied'}${json ? ' als JSON' : ''} kopéiert.`,
  pasteNoFiles:
    'An der Zwëschenoflag si keng Fichieren – kopéiert se fir d’éischt am Fichiersmanager.',
  pasteGone: 'D’Fichieren an der Zwëschenoflag existéieren net (méi).',
  pasteSameFolder: 'D’Fichieren an der Zwëschenoflag si schonn an dësem Dossier.',
  pasteMissing: (n: number) =>
    n === 1
      ? `${n} Element an der Zwëschenoflag existéiert net a gouf ewechgelooss.`
      : `${n} Elementer an der Zwëschenoflag existéieren net a goufen ewechgelooss.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} gestart.` : `${label} ${n}-mol gestart.`,
  toolsHeading: 'Tools',
  toolsPalette: 'Mat engem Tool opmaachen',
  configTitle: 'Tools konfiguréieren',
  configIntro:
    'D’Tools ginn an engem JSON-Fichier konfiguréiert (Programm + Lëscht vun Argumenter, Platzhalter {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} pro Argument; näischt geet iwwer eng Shell). Elementer am ale Format vu files-and-folders (cmd, para, $file, $dir) gi beim Lueden ëmgewandelt.',
  configFile: 'Fichier',
  configNoFile: '(Konfiguratiounsdossier vun der App net disponibel)',
  openFile: 'tools.json opmaachen',
  reload: 'Nei lueden',
  close: 'Zoumaachen',
  warnings: 'Problemer',
  perFile: (limit: number) => `ee Start pro Element, max. ${limit}`,
  allFiles: (limit: number) => `all Elementer an engem Start, max. ${limit}`,
  noFiles: 'keng Elementer néideg',
  reloaded: (n: number) => (n === 1 ? `${n} Tool gelueden.` : `${n} Tools gelueden.`),
  freeOf: (free: string, total: string) => `${free} fräi vun ${total}`,
};
