import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Meni za pokretanje',
  title: 'Promjena menija za pokretanje',
  intro:
    'Vaš vlastiti meni za brzo pokretanje (meni Pokretanje, Alt+S): programi i skripte s parametrima, fascikle na koje želite preći, podmeniji. Ništa ne ide kroz shell – svaka riječ parametara je jedan argument.',
  entries: 'Stavke',
  noEntries: 'Još nema stavki – dodajte ih pomoću dugmadi ispod.',
  listHelp: 'Alt+↑/↓ premješta, Alt+→/← u podmeni iznad / iz njega, Delete uklanja.',
  kinds: {
    program: 'Program',
    folder: 'Fascikla',
    submenu: 'Podmeni',
    separator: 'Razdjelnik',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Fascikla',
  addSubmenu: 'Podmeni',
  addSeparator: 'Razdjelnik',
  addCurrentFolder: 'Trenutna fascikla',
  addCursorFile: 'Datoteka kod kursora',
  addGroup: 'Dodaj',
  arrangeGroup: 'Rasporedi',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  indent: 'U podmeni',
  outdent: 'Iz podmenija',
  remove: 'Ukloni',
  details: 'Stavka',
  noSelection: 'Izaberite stavku lijevo ili dodajte novu.',
  label: 'Naslov',
  program: 'Naredba (program ili skripta)',
  programHelp:
    'Ime programa koje se nalazi u PATH-u (code, notepad.exe) ili apsolutna putanja; ~ je vaša lična fascikla. Na macOS-u i .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N datoteka kod kursora (puna putanja) · %N njeno ime · %O ime bez ekstenzije · %E ekstenzija · %P / %T fascikla aktivnog / drugog panela · %S sve označene stavke · %% znak procenta. Navodnici grupiraju riječi.',
  workingDir: 'Početna fascikla',
  workingDirHelp: 'Prazno = fascikla aktivnog panela. Dozvoljeni su %P, %T i ~.',
  terminal: 'Pokreni u prozoru terminala',
  terminalHelp: 'Prikazuje izlaz; prozor nakon toga ostaje otvoren.',
  folder: 'Fascikla',
  folderHelp: 'Apsolutna putanja ili ~/… – aktivni panel prelazi tamo.',
  shortcut: 'Prečica',
  shortcutHelp: 'Nije obavezno; zapis kao Alt+Shift+1 ili Mod+Shift+E.',
  shortcutInvalid: 'Ovo nije ispravna prečica.',
  shortcutTaken: (owner: string) => `Već je koristi „${owner}”.`,
  separatorInfo: 'Linija koja razdvaja stavke.',
  submenuInfo: 'Ovom podmeniju pripadaju stavke ispod njega koje su više uvučene.',
  newProgram: 'Novi program',
  newFolder: 'Nova fascikla',
  newSubmenu: 'Novi podmeni',
  problems: {
    label: 'Naslov je prazan.',
    program: 'Naredba mora biti ime programa ili apsolutna putanja, bez zamjenskih oznaka.',
    folder: 'Fascikla mora biti apsolutna putanja (ili počinjati sa ~).',
    params_quote: 'Navodnik u parametrima nije zatvoren.',
    params_files: '%S mora biti zasebna riječ u parametrima.',
    working_dir: 'Početna fascikla mora biti apsolutna (ili počinjati sa %P, %T ili ~).',
    too_deep: 'Previše ugniježđenih podmenija.',
    too_long: 'Previše parametara.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) => `Prije čuvanja treba ispraviti ${entriesAcc(n)}.`,
  file: (path: string) => `Sačuvano u ${path}`,
  cancel: 'Otkaži',
  save: 'Sačuvaj',
  saveFailed: (reason: string) => `Čuvanje nije uspjelo: ${reason}`,
  loadFailed: (reason: string) => `Meni za pokretanje nije moguće učitati: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1
      ? `Pokrenuto: ${label}`
      : `Pokrenuto: ${label}, ${n} ${form(n, { one: 'put', few: 'puta', other: 'puta' })}`,
  noFolder: 'U aktivnom panelu nema fascikle.',
  tooMany: (max: number) => `Najviše ${entries(max)}.`,
};
