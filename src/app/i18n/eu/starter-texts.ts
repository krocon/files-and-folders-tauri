import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Abiarazleen menua',
  title: 'Aldatu abiarazleen menua',
  intro:
    'Abiarazte bizkorreko zure menua (Abiarazi menua, Alt+S): programak eta scriptak parametroekin, bertara joateko karpetak, azpimenuak. Ezer ez da shell batetik igarotzen – parametroen hitz bakoitza argumentu bat da.',
  entries: 'Sarrerak',
  noEntries: 'Oraindik ez dago sarrerarik – gehitu bat beheko botoiekin.',
  listHelp:
    'Alt+↑/↓ mugitu, Alt+→/← sartu goiko azpimenuan / atera bertatik, Delete teklak kentzen du.',
  kinds: {
    program: 'Programa',
    folder: 'Karpeta',
    submenu: 'Azpimenua',
    separator: 'Bereizlea',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Karpeta',
  addSubmenu: 'Azpimenua',
  addSeparator: 'Bereizlea',
  addCurrentFolder: 'Uneko karpeta',
  addCursorFile: 'Kurtsorearen azpiko fitxategia',
  addGroup: 'Gehitu',
  arrangeGroup: 'Antolatu',
  moveUp: 'Gora',
  moveDown: 'Behera',
  indent: 'Azpimenura',
  outdent: 'Azpimenutik kanpora',
  remove: 'Kendu',
  details: 'Sarrera',
  noSelection: 'Aukeratu sarrera bat ezkerrean edo gehitu bat.',
  label: 'Izenburua',
  program: 'Komandoa (programa edo scripta)',
  programHelp:
    'PATH aldagaian aurkitutako programa-izen bat (code, notepad.exe) edo bide-izen absolutu bat; ~ zure karpeta nagusia da. macOS sisteman .app bat ere bai.',
  params: 'Parametroak',
  paramsHelp:
    '%P%N kurtsorearen azpiko fitxategia (bide-izen osoa) · %N haren izena · %O izena luzapenik gabe · %E luzapena · %P / %T panel aktiboko / beste paneleko karpeta · %S markatutako sarrera guztiak · %% ehuneko ikurra. Komatxoek hitzak elkartzen dituzte.',
  workingDir: 'Hasierako karpeta',
  workingDirHelp: 'Hutsik = panel aktiboaren karpeta. %P, %T eta ~ onartzen dira.',
  terminal: 'Exekutatu terminal-leiho batean',
  terminalHelp: 'Irteera erakusten du; leihoa irekita geratzen da ondoren.',
  folder: 'Karpeta',
  folderHelp: 'Bide-izen absolutua edo ~/… – panel aktiboa bertara doa.',
  shortcut: 'Laster-tekla',
  shortcutHelp: 'Aukerakoa, tekla-mapako idazkera, hala nola Alt+Shift+1 edo Mod+Shift+E.',
  shortcutInvalid: 'Hau ez da baliozko laster-tekla.',
  shortcutTaken: (owner: string) => `Hartuta dago dagoeneko: “${owner}”.`,
  separatorInfo: 'Sarreren arteko marra bereizlea.',
  submenuInfo: 'Azpian koska handiagoarekin dauden sarrerak azpimenu honenak dira.',
  newProgram: 'Programa berria',
  newFolder: 'Karpeta berria',
  newSubmenu: 'Azpimenu berria',
  problems: {
    label: 'Izenburua hutsik dago.',
    program:
      'Komandoak programa-izen bat edo bide-izen absolutu bat izan behar du, leku-markarik gabe.',
    folder: 'Karpetak bide-izen absolutua izan behar du (edo ~ ikurrarekin hasi).',
    params_quote: 'Parametroetako komatxo bat ez dago itxita.',
    params_files: '%S parametro bereizi bat izan behar da.',
    working_dir: 'Hasierako karpetak absolutua izan behar du (edo %P, %T edo ~ bidez hasi).',
    too_deep: 'Habiaratutako azpimenu gehiegi.',
    too_long: 'Parametro gehiegi.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? 'Sarrera 1 zuzendu behar da gorde aurretik.'
      : `${n} sarrera zuzendu behar dira gorde aurretik.`,
  file: (path: string) => `Hemen gordetzen da: ${path}`,
  cancel: 'Utzi',
  save: 'Gorde',
  saveFailed: (reason: string) => `Gordetzeak huts egin du: ${reason}`,
  loadFailed: (reason: string) => `Ezin izan da abiarazleen menua kargatu: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} abiarazi da` : `${label} ${n} aldiz abiarazi da`,
  noFolder: 'Ez dago karpetarik panel aktiboan.',
  tooMany: (max: number) => `Gehienez ${max} sarrera.`,
};
