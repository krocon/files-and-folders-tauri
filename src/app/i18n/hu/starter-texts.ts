import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Start menü',
  title: 'Start menü módosítása',
  intro:
    'Saját gyorsindító menü (Start menü, Alt+S): programok és szkriptek paraméterekkel, mappák, amelyekre ugrani lehet, almenük. Semmi sem fut shellen keresztül – minden paraméterszó egy argumentum.',
  entries: 'Bejegyzések',
  noEntries: 'Még nincsenek bejegyzések – az alábbi gombokkal adhat hozzá egyet.',
  listHelp:
    'Alt+↑/↓: áthelyezés, Alt+→/←: be a felette lévő almenübe / ki belőle, Delete: eltávolítás.',
  kinds: {
    program: 'Program',
    folder: 'Mappa',
    submenu: 'Almenü',
    separator: 'Elválasztó',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Mappa',
  addSubmenu: 'Almenü',
  addSeparator: 'Elválasztó',
  addCurrentFolder: 'Aktuális mappa',
  addCursorFile: 'A kurzornál lévő fájl',
  addGroup: 'Hozzáadás',
  arrangeGroup: 'Elrendezés',
  moveUp: 'Fel',
  moveDown: 'Le',
  indent: 'Almenübe',
  outdent: 'Ki az almenüből',
  remove: 'Eltávolítás',
  details: 'Bejegyzés',
  noSelection: 'Válasszon egy bejegyzést a bal oldalon, vagy adjon hozzá egyet.',
  label: 'Cím',
  program: 'Parancs (program vagy szkript)',
  programHelp:
    'A PATH-ban megtalálható programnév (code, notepad.exe) vagy abszolút útvonal; a ~ a saját mappát jelenti. macOS rendszeren .app is lehet.',
  params: 'Paraméterek',
  paramsHelp:
    '%P%N: a kurzornál lévő fájl (teljes útvonal) · %N: a neve · %O: név kiterjesztés nélkül · %E: kiterjesztés · %P / %T: az aktív / másik panel mappája · %S: az összes kijelölt elem · %%: százalékjel. Az idézőjelek egybefogják a szavakat.',
  workingDir: 'Kezdőmappa',
  workingDirHelp: 'Üres = az aktív panel mappája. A %P, a %T és a ~ használható.',
  terminal: 'Futtatás terminálablakban',
  terminalHelp: 'Megmutatja a kimenetet; az ablak utána nyitva marad.',
  folder: 'Mappa',
  folderHelp: 'Abszolút útvonal vagy ~/… – az aktív panel ide ugrik.',
  shortcut: 'Gyorsbillentyű',
  shortcutHelp:
    'Nem kötelező; a billentyűkiosztás írásmódja szerint, például Alt+Shift+1 vagy Mod+Shift+E.',
  shortcutInvalid: 'Ez nem érvényes gyorsbillentyű.',
  shortcutTaken: (owner: string) => `Már használatban van: „${owner}”.`,
  separatorInfo: 'Elválasztó vonal a bejegyzések között.',
  submenuInfo: 'Az alatta lévő, beljebb kezdődő bejegyzések ehhez az almenühöz tartoznak.',
  newProgram: 'Új program',
  newFolder: 'Új mappa',
  newSubmenu: 'Új almenü',
  problems: {
    label: 'A cím üres.',
    program: 'A parancsnak programnévnek vagy abszolút útvonalnak kell lennie, helyőrzők nélkül.',
    folder: 'A mappának abszolút útvonalnak kell lennie (vagy ~ jellel kell kezdődnie).',
    params_quote: 'A paraméterekben egy idézőjel nincs lezárva.',
    params_files: 'A %S csak önálló paraméterszó lehet.',
    working_dir:
      'A kezdőmappának abszolút útvonalnak kell lennie (vagy így kell kezdődnie: %P, %T vagy ~).',
    too_deep: 'Túl sok egymásba ágyazott almenü.',
    too_long: 'Túl sok paraméter.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) => `${n} bejegyzést mentés előtt javítani kell.`,
  file: (path: string) => `Mentés helye: ${path}`,
  cancel: 'Mégse',
  save: 'Mentés',
  saveFailed: (reason: string) => `A mentés nem sikerült: ${reason}`,
  loadFailed: (reason: string) => `A Start menüt nem sikerült betölteni: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} elindítva` : `${label} elindítva, ${n} alkalommal`,
  noFolder: 'Az aktív panelen nincs mappa.',
  tooMany: (max: number) => `Legfeljebb ${max} bejegyzés.`,
};
