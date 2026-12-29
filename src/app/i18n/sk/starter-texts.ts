import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texts of the starter menu (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Ponuka Štart',
  title: 'Zmeniť ponuku Štart',
  intro:
    'Vaša vlastná ponuka rýchleho spustenia (ponuka Štart, Alt+S): programy a skripty s parametrami, priečinky, do ktorých chcete prejsť, podponuky. Nič sa nespúšťa cez shell – každé slovo parametrov je jeden argument.',
  entries: 'Položky',
  noEntries: 'Zatiaľ žiadne položky – pridajte ich tlačidlami nižšie.',
  listHelp: 'Alt+↑/↓ posúva, Alt+→/← do podponuky vyššie / von z nej, Delete odoberá.',
  kinds: {
    program: 'Program',
    folder: 'Priečinok',
    submenu: 'Podponuka',
    separator: 'Oddeľovač',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Priečinok',
  addSubmenu: 'Podponuka',
  addSeparator: 'Oddeľovač',
  addCurrentFolder: 'Aktuálny priečinok',
  addCursorFile: 'Súbor pod kurzorom',
  addGroup: 'Pridať',
  arrangeGroup: 'Usporiadať',
  moveUp: 'Nahor',
  moveDown: 'Nadol',
  indent: 'Do podponuky',
  outdent: 'Von z podponuky',
  remove: 'Odobrať',
  details: 'Položka',
  noSelection: 'Vyberte položku vľavo alebo pridajte novú.',
  label: 'Názov',
  program: 'Príkaz (program alebo skript)',
  programHelp:
    'Názov programu nájdený v PATH (code, notepad.exe) alebo absolútna cesta; ~ je váš domovský priečinok. V macOS aj .app.',
  params: 'Parametre',
  paramsHelp:
    '%P%N súbor pod kurzorom (úplná cesta) · %N jeho názov · %O názov bez prípony · %E prípona · %P / %T priečinok aktívneho / druhého panela · %S všetky označené položky · %% znak percenta. Úvodzovky spájajú slová.',
  workingDir: 'Počiatočný priečinok',
  workingDirHelp: 'Prázdne = priečinok aktívneho panela. Povolené sú %P, %T a ~.',
  terminal: 'Spustiť v okne terminálu',
  terminalHelp: 'Zobrazí výstup; okno potom zostane otvorené.',
  folder: 'Priečinok',
  folderHelp: 'Absolútna cesta alebo ~/… – aktívny panel tam prejde.',
  shortcut: 'Skratka',
  shortcutHelp: 'Voliteľné, zápis ako Alt+Shift+1 alebo Mod+Shift+E.',
  shortcutInvalid: 'Toto nie je platná skratka.',
  shortcutTaken: (owner: string) => `Už ju používa „${owner}“.`,
  separatorInfo: 'Deliaca čiara medzi položkami.',
  submenuInfo: 'Do tejto podponuky patria položky pod ňou s väčším odsadením.',
  newProgram: 'Nový program',
  newFolder: 'Nový priečinok',
  newSubmenu: 'Nová podponuka',
  problems: {
    label: 'Názov je prázdny.',
    program: 'Príkaz musí byť názov programu alebo absolútna cesta, bez zástupných znakov.',
    folder: 'Priečinok musí byť absolútna cesta (alebo sa začínať znakom ~).',
    params_quote: 'Úvodzovky v parametroch nie sú ukončené.',
    params_files: '%S musí byť samostatné slovo parametrov.',
    working_dir: 'Počiatočný priečinok musí byť absolútna cesta (alebo sa začínať %P, %T alebo ~).',
    too_deep: 'Príliš veľa vnorených podponúk.',
    too_long: 'Príliš veľa parametrov.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) => `Pred uložením treba opraviť: ${entries(n)}.`,
  file: (path: string) => `Uložené v ${path}`,
  cancel: 'Zrušiť',
  save: 'Uložiť',
  saveFailed: (reason: string) => `Uloženie zlyhalo: ${reason}`,
  loadFailed: (reason: string) => `Ponuku Štart sa nepodarilo načítať: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label}: spustené` : `${label}: spustené ${n}-krát`,
  noFolder: 'V aktívnom paneli nie je žiadny priečinok.',
  tooMany: (max: number) =>
    `Najviac ${max} ${form(max, { one: 'položka', few: 'položky', other: 'položiek' })}.`,
};
