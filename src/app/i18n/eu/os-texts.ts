import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unitateak',
  readingDrives: 'Unitateak irakurtzen…',
  noDrives: '(ez da bat ere aurkitu)',
  notReachable: 'ezin da iritsi',
  nothingSelected: 'Ez da ezer hautatu – markatu sarrerak edo jarri kurtsorea batean.',
  noFolder: 'Panel honek ez du karpetarik erakusten.',
  noEditTool: 'Ez dago “edit” tresnarik konfiguratuta (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) => {
    const word = what === 'names' ? 'izen' : 'bide-izen';
    return `${n === 1 ? `${word} 1 kopiatu da` : `${n} ${word} kopiatu dira`}${json ? ' JSON gisa' : ''}.`;
  },
  pasteNoFiles: 'Arbelean ez dago fitxategirik – kopiatu lehenik fitxategi-kudeatzailean.',
  pasteGone: 'Arbeleko fitxategiak ez dira (jada) existitzen.',
  pasteSameFolder: 'Arbeleko fitxategiak karpeta honetan daude dagoeneko.',
  pasteMissing: (n: number) =>
    n === 1
      ? 'Arbeleko elementu 1 ez da existitzen eta kanpoan utzi da.'
      : `Arbeleko ${n} elementu ez dira existitzen eta kanpoan utzi dira.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} abiarazi da.` : `${label} ${n} aldiz abiarazi da.`,
  toolsHeading: 'Tresnak',
  toolsPalette: 'Ireki tresna batekin',
  configTitle: 'Tresnen konfigurazioa',
  configIntro:
    'Tresnak JSON fitxategi batean konfiguratzen dira (programa + argumentuen zerrenda, {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} leku-markak argumentu bakoitzean; ezer ez da shell batetik igarotzen). files-and-folders formatu zaharreko sarrerak (cmd, para, $file, $dir) kargatzean bihurtzen dira.',
  configFile: 'Fitxategia',
  configNoFile: '(aplikazioaren konfigurazio-karpeta ez dago erabilgarri)',
  openFile: 'Ireki tools.json',
  reload: 'Birkargatu',
  close: 'Itxi',
  warnings: 'Arazoak',
  perFile: (limit: number) => `abiarazte bat sarrera bakoitzeko, gehienez ${limit}`,
  allFiles: (limit: number) => `sarrera guztiak abiarazte bakarrean, gehienez ${limit}`,
  noFiles: 'ez da sarrerarik behar',
  reloaded: (n: number) => (n === 1 ? 'Tresna 1 kargatu da.' : `${n} tresna kargatu dira.`),
  freeOf: (free: string, total: string) => `${free} libre, guztira ${total}`,
};
