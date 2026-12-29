// Made from ../sr/starter-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Startni meni',
  title: 'Izmena startnog menija',
  intro:
    'Vaš meni za brzo pokretanje (meni „Start“, Alt+S): programi i skripte sa parametrima, fascikle u koje možete da pređete, podmeniji. Ništa se ne pokreće kroz ljusku – svaka reč parametra je jedan argument.',
  entries: 'Stavke',
  noEntries: 'Još nema stavki – dodajte ih dugmadima ispod.',
  listHelp: 'Alt+↑/↓ pomera, Alt+→/← u podmeni iznad ili iz njega, Delete uklanja.',
  kinds: {
    program: 'Program',
    folder: 'Fascikla',
    submenu: 'Podmeni',
    separator: 'Razdvajač',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Fascikla',
  addSubmenu: 'Podmeni',
  addSeparator: 'Razdvajač',
  addCurrentFolder: 'Trenutna fascikla',
  addCursorFile: 'Datoteka pod kursorom',
  addGroup: 'Dodaj',
  arrangeGroup: 'Rasporedi',
  moveUp: 'Nagore',
  moveDown: 'Nadole',
  indent: 'U podmeni',
  outdent: 'Iz podmenija',
  remove: 'Ukloni',
  details: 'Stavka',
  noSelection: 'Izaberite stavku levo ili dodajte novu.',
  label: 'Naslov',
  program: 'Komanda (program ili skripta)',
  programHelp:
    'Ime programa koje se nalazi u promenljivoj PATH (code, notepad.exe) ili apsolutna putanja; ~ je vaša lična fascikla. Na sistemu macOS i .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N datoteka pod kursorom (puna putanja) · %N njeno ime · %O ime bez ekstenzije · %E ekstenzija · %P / %T fascikla aktivnog / drugog panela · %S sve označene stavke · %% znak procenta. Navodnici spajaju reči.',
  workingDir: 'Početna fascikla',
  workingDirHelp: 'Prazno = fascikla aktivnog panela. Dozvoljeni su %P, %T i ~.',
  terminal: 'Pokreni u prozoru terminala',
  terminalHelp: 'Prikazuje izlaz; prozor posle toga ostaje otvoren.',
  folder: 'Fascikla',
  folderHelp: 'Apsolutna putanja ili ~/… – aktivni panel prelazi tamo.',
  shortcut: 'Prečica',
  shortcutHelp: 'Opcionalno, zapis kao Alt+Shift+1 ili Mod+Shift+E.',
  shortcutInvalid: 'Ovo nije ispravna prečica.',
  shortcutTaken: (owner: string) => `Već je koristi „${owner}“.`,
  separatorInfo: 'Linija koja razdvaja stavke.',
  submenuInfo: 'Stavke ispod njega koje su više uvučene pripadaju ovom podmeniju.',
  newProgram: 'Novi program',
  newFolder: 'Nova fascikla',
  newSubmenu: 'Novi podmeni',
  problems: {
    label: 'Naslov je prazan.',
    program: 'Komanda mora da bude ime programa ili apsolutna putanja, bez čuvara mesta.',
    folder: 'Fascikla mora da bude apsolutna putanja (ili da počinje sa ~).',
    params_quote: 'Navodnik u parametrima nije zatvoren.',
    params_files: '%S mora da bude posebna reč u parametrima.',
    working_dir:
      'Početna fascikla mora da bude apsolutna putanja (ili da počinje sa %P, %T ili ~).',
    too_deep: 'Previše ugnežđenih podmenija.',
    too_long: 'Previše parametara.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `${n} ${form(n, {
      one: 'stavku treba ispraviti',
      few: 'stavke treba ispraviti',
      other: 'stavki treba ispraviti',
    })} pre čuvanja.`,
  file: (path: string) => `Čuva se u ${path}`,
  cancel: 'Otkaži',
  save: 'Sačuvaj',
  saveFailed: (reason: string) => `Čuvanje nije uspelo: ${reason}`,
  loadFailed: (reason: string) => `Učitavanje startnog menija nije uspelo: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Pokrenuto: ${label}` : `Pokrenuto: ${label}, ${n} puta`,
  noFolder: 'U aktivnom panelu nema fascikle.',
  tooMany: (max: number) => `Najviše ${entries(max)}.`,
};
