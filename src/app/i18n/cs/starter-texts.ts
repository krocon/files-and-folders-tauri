import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty nabídky Start. */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Nabídka Start',
  title: 'Upravit nabídku Start',
  intro:
    'Vaše vlastní nabídka pro rychlé spouštění (nabídka Start, Alt+S): programy a skripty s parametry, složky, do kterých chcete skočit, podnabídky. Nic neběží přes shell – každé slovo parametrů je jeden argument.',
  entries: 'Položky',
  noEntries: 'Zatím žádné položky – přidejte je tlačítky níže.',
  listHelp: 'Alt+↑/↓ přesouvá, Alt+→/← do podnabídky výše / z ní ven, Delete odebírá.',
  kinds: {
    program: 'Program',
    folder: 'Složka',
    submenu: 'Podnabídka',
    separator: 'Oddělovač',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Složka',
  addSubmenu: 'Podnabídka',
  addSeparator: 'Oddělovač',
  addCurrentFolder: 'Současná složka',
  addCursorFile: 'Soubor pod kurzorem',
  addGroup: 'Přidat',
  arrangeGroup: 'Uspořádat',
  moveUp: 'Nahoru',
  moveDown: 'Dolů',
  indent: 'Do podnabídky',
  outdent: 'Z podnabídky',
  remove: 'Odebrat',
  details: 'Položka',
  noSelection: 'Vyberte položku vlevo nebo nějakou přidejte.',
  label: 'Název',
  program: 'Příkaz (program nebo skript)',
  programHelp:
    'Název programu nalezeného v PATH (code, notepad.exe) nebo absolutní cesta; ~ je vaše domovská složka. V macOS také .app.',
  params: 'Parametry',
  paramsHelp:
    '%P%N soubor pod kurzorem (úplná cesta) · %N jeho název · %O název bez přípony · %E přípona · %P / %T složka aktivního / druhého panelu · %S všechny označené položky · %% znak procenta. Uvozovky spojují slova.',
  workingDir: 'Počáteční složka',
  workingDirHelp: 'Prázdné = složka aktivního panelu. Povoleno je %P, %T a ~.',
  terminal: 'Spustit v okně terminálu',
  terminalHelp: 'Zobrazí výstup; okno pak zůstane otevřené.',
  folder: 'Složka',
  folderHelp: 'Absolutní cesta nebo ~/… – přejde do ní aktivní panel.',
  shortcut: 'Zkratka',
  shortcutHelp: 'Nepovinné, zápis jako Alt+Shift+1 nebo Mod+Shift+E.',
  shortcutInvalid: 'Toto není platná zkratka.',
  shortcutTaken: (owner: string) => `Už ji používá „${owner}“.`,
  separatorInfo: 'Dělicí čára mezi položkami.',
  submenuInfo: 'Do této podnabídky patří položky pod ní, které jsou více odsazené.',
  newProgram: 'Nový program',
  newFolder: 'Nová složka',
  newSubmenu: 'Nová podnabídka',
  problems: {
    label: 'Název je prázdný.',
    program: 'Příkaz musí být název programu nebo absolutní cesta, bez zástupných symbolů.',
    folder: 'Složka musí být absolutní cesta (nebo začínat ~).',
    params_quote: 'Uvozovka v parametrech není uzavřena.',
    params_files: '%S musí být samostatné slovo parametrů.',
    working_dir: 'Počáteční složka musí být absolutní (nebo začínat %P, %T či ~).',
    too_deep: 'Příliš mnoho vnořených podnabídek.',
    too_long: 'Příliš mnoho parametrů.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `Před uložením je třeba opravit ${n} ${form(n, { one: 'položku', few: 'položky', other: 'položek' })}.`,
  file: (path: string) => `Uloženo v ${path}`,
  cancel: 'Zrušit',
  save: 'Uložit',
  saveFailed: (reason: string) => `Uložení se nezdařilo: ${reason}`,
  loadFailed: (reason: string) => `Nabídku Start se nepodařilo načíst: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} – spuštěno` : `${label} – spuštěno ${n}krát`,
  noFolder: 'V aktivním panelu není žádná složka.',
  tooMany: (max: number) =>
    `Nejvýše ${max} ${form(max, { one: 'položka', few: 'položky', other: 'položek' })}.`,
};
