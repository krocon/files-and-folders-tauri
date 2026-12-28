import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Meghajtók',
  readingDrives: 'Meghajtók beolvasása…',
  noDrives: '(nem található)',
  notReachable: 'nem érhető el',
  nothingSelected: 'Nincs kijelölve semmi – jelöljön ki elemeket, vagy vigye a kurzort egy elemre.',
  noFolder: 'Ez a panel nem mutat mappát.',
  noEditTool: 'Nincs beállítva „edit” nevű eszköz (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? 'név' : 'útvonal'} másolva${json ? ' JSON formátumban' : ''}.`,
  pasteNoFiles: 'A vágólapon nincsenek fájlok – előbb másolja őket a fájlkezelőben.',
  pasteGone: 'A vágólapon lévő fájlok (már) nem léteznek.',
  pasteSameFolder: 'A vágólapon lévő fájlok már ebben a mappában vannak.',
  pasteMissing: (n: number) => `A vágólapról ${n} elem kimaradt, mert nem létezik.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} elindítva.` : `${label} elindítva, ${n} alkalommal.`,
  toolsHeading: 'Eszközök',
  toolsPalette: 'Megnyitás eszközzel',
  configTitle: 'Eszközök beállítása',
  configIntro:
    'Az eszközök egy JSON-fájlban állíthatók be (program + argumentumlista, argumentumonként {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} helyőrzőkkel; semmi sem fut shellen keresztül). A régi files-and-folders formátumú bejegyzéseket (cmd, para, $file, $dir) a program betöltéskor átalakítja.',
  configFile: 'Fájl',
  configNoFile: '(az alkalmazás konfigurációs mappája nem érhető el)',
  openFile: 'tools.json megnyitása',
  reload: 'Újratöltés',
  close: 'Bezárás',
  warnings: 'Problémák',
  perFile: (limit: number) => `elemenként egy indítás, max. ${limit}`,
  allFiles: (limit: number) => `minden elem egyetlen indításban, max. ${limit}`,
  noFiles: 'nem kellenek elemek',
  reloaded: (n: number) => `${n} eszköz betöltve.`,
  freeOf: (free: string, total: string) => `${free} szabad, összesen ${total}`,
};
