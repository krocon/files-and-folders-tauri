import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Käivitusmenüü',
  title: 'Käivitusmenüü muutmine',
  intro:
    'Teie enda kiirkäivitusmenüü (menüü Käivitus, Alt+S): programmid ja skriptid parameetritega, kaustad, kuhu hüpata, alammenüüd. Miski ei käivitu kesta kaudu – iga parameetrisõna on üks argument.',
  entries: 'Kirjed',
  noEntries: 'Kirjeid veel pole – lisage esimene allolevate nuppudega.',
  listHelp: 'Alt+↑/↓ nihutab, Alt+→/← viib eelneva alammenüü sisse / sealt välja, Delete eemaldab.',
  kinds: {
    program: 'Programm',
    folder: 'Kaust',
    submenu: 'Alammenüü',
    separator: 'Eraldaja',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Kaust',
  addSubmenu: 'Alammenüü',
  addSeparator: 'Eraldaja',
  addCurrentFolder: 'Praegune kaust',
  addCursorFile: 'Fail kursori all',
  addGroup: 'Lisa',
  arrangeGroup: 'Paiguta',
  moveUp: 'Üles',
  moveDown: 'Alla',
  indent: 'Alammenüüsse',
  outdent: 'Alammenüüst välja',
  remove: 'Eemalda',
  details: 'Kirje',
  noSelection: 'Valige vasakult kirje või lisage uus.',
  label: 'Pealkiri',
  program: 'Käsk (programm või skript)',
  programHelp:
    'PATH-ist leitav programmi nimi (code, notepad.exe) või absoluutne tee; ~ on teie kodukaust. macOS-is ka .app.',
  params: 'Parameetrid',
  paramsHelp:
    '%P%N fail kursori all (täielik tee) · %N selle nimi · %O nimi ilma laiendita · %E laiend · %P / %T aktiivse / teise paneeli kaust · %S kõik märgitud kirjed · %% protsendimärk. Jutumärgid ühendavad sõnu.',
  workingDir: 'Alguskaust',
  workingDirHelp: 'Tühi = aktiivse paneeli kaust. Lubatud on %P, %T ja ~.',
  terminal: 'Käivita terminaliaknas',
  terminalHelp: 'Näitab väljundit; aken jääb pärast avatuks.',
  folder: 'Kaust',
  folderHelp: 'Absoluutne tee või ~/… – aktiivne paneel läheb sinna.',
  shortcut: 'Kiirklahv',
  shortcutHelp: 'Valikuline, klahvistiku kirjaviisis, nt Alt+Shift+1 või Mod+Shift+E.',
  shortcutInvalid: 'See ei ole kehtiv kiirklahv.',
  shortcutTaken: (owner: string) => `Juba kasutusel: „${owner}”.`,
  separatorInfo: 'Eraldusjoon kirjete vahel.',
  submenuInfo: 'Sellesse alammenüüsse kuuluvad järgnevad suurema taandega kirjed.',
  newProgram: 'Uus programm',
  newFolder: 'Uus kaust',
  newSubmenu: 'Uus alammenüü',
  problems: {
    label: 'Pealkiri on tühi.',
    program: 'Käsk peab olema programmi nimi või absoluutne tee, ilma kohatäideteta.',
    folder: 'Kaust peab olema absoluutne tee (või algama märgiga ~).',
    params_quote: 'Parameetrites on sulgemata jutumärk.',
    params_files: '%S peab olema eraldi parameetrisõna.',
    working_dir: 'Alguskaust peab olema absoluutne (või algama %P, %T või märgiga ~).',
    too_deep: 'Liiga palju üksteise sees olevaid alammenüüsid.',
    too_long: 'Liiga palju parameetreid.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? 'Enne salvestamist tuleb parandada 1 kirje.'
      : `Enne salvestamist tuleb parandada ${n} kirjet.`,
  file: (path: string) => `Salvestatakse faili ${path}`,
  cancel: 'Loobu',
  save: 'Salvesta',
  saveFailed: (reason: string) => `Salvestamine nurjus: ${reason}`,
  loadFailed: (reason: string) => `Käivitusmenüüd ei saanud laadida: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Käivitati: ${label}` : `Käivitati ${n} korda: ${label}`,
  noFolder: 'Aktiivsel paneelil pole kausta.',
  tooMany: (max: number) => `Kõige rohkem ${max} kirjet.`,
};
