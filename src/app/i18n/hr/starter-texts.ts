import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entriesAcc, entriesGen, form } from './words';

/** Texts of the starter menu (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Izbornik Start',
  title: 'Promijeni izbornik Start',
  intro:
    'Vaš vlastiti izbornik za brzo pokretanje (izbornik Start, Alt+S): programi i skripte s parametrima, mape na koje se ide, podizbornici. Ništa ne prolazi kroz ljusku – svaka riječ parametara jedan je argument.',
  entries: 'Stavke',
  noEntries: 'Još nema stavki – dodajte neku gumbima u nastavku.',
  listHelp: 'Alt+↑/↓ pomiče, Alt+→/← premješta u podizbornik iznad / iz njega, Delete uklanja.',
  kinds: {
    program: 'Program',
    folder: 'Mapa',
    submenu: 'Podizbornik',
    separator: 'Razdjelnik',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Mapa',
  addSubmenu: 'Podizbornik',
  addSeparator: 'Razdjelnik',
  addCurrentFolder: 'Trenutačna mapa',
  addCursorFile: 'Datoteka pod kursorom',
  addGroup: 'Dodaj',
  arrangeGroup: 'Rasporedi',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  indent: 'U podizbornik',
  outdent: 'Iz podizbornika',
  remove: 'Ukloni',
  details: 'Stavka',
  noSelection: 'Odaberite stavku lijevo ili dodajte novu.',
  label: 'Naslov',
  program: 'Naredba (program ili skripta)',
  programHelp:
    'Naziv programa iz PATH-a (code, notepad.exe) ili apsolutna putanja; ~ je vaša osobna mapa. U sustavu macOS i .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N datoteka pod kursorom (puna putanja) · %N njezin naziv · %O naziv bez nastavka · %E nastavak · %P / %T mapa aktivnog / drugog panela · %S sve označene stavke · %% znak postotka. Navodnici povezuju riječi.',
  workingDir: 'Početna mapa',
  workingDirHelp: 'Prazno = mapa aktivnog panela. Dopušteni su %P, %T i ~.',
  terminal: 'Pokreni u prozoru terminala',
  terminalHelp: 'Prikazuje ispis; prozor nakon toga ostaje otvoren.',
  folder: 'Mapa',
  folderHelp: 'Apsolutna putanja ili ~/… – aktivni panel prelazi tamo.',
  shortcut: 'Prečac',
  shortcutHelp: 'Neobavezno, u zapisu prečaca kao što je Alt+Shift+1 ili Mod+Shift+E.',
  shortcutInvalid: 'Ovo nije valjan prečac.',
  shortcutTaken: (owner) => `Već ga upotrebljava „${owner}”.`,
  separatorInfo: 'Crta koja razdvaja stavke.',
  submenuInfo: 'Stavke ispod njega koje su više uvučene pripadaju ovom podizborniku.',
  newProgram: 'Novi program',
  newFolder: 'Nova mapa',
  newSubmenu: 'Novi podizbornik',
  problems: {
    label: 'Naslov je prazan.',
    program: 'Naredba mora biti naziv programa ili apsolutna putanja, bez rezerviranih mjesta.',
    folder: 'Mapa mora biti apsolutna putanja (ili počinjati s ~).',
    params_quote: 'Navodnik u parametrima nije zatvoren.',
    params_files: '%S mora biti zasebna riječ parametara.',
    working_dir: 'Početna mapa mora biti apsolutna (ili počinjati s %P, %T ili ~).',
    too_deep: 'Previše ugniježđenih podizbornika.',
    too_long: 'Previše parametara.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n) => `Prije spremanja treba ispraviti ${entriesAcc(n)}.`,
  file: (path) => `Spremljeno u ${path}`,
  cancel: 'Odustani',
  save: 'Spremi',
  saveFailed: (reason) => `Spremanje nije uspjelo: ${reason}`,
  loadFailed: (reason) => `Izbornik Start nije se mogao učitati: ${reason}`,
  invalidEntry: (label, problem) => `${label}: ${problem}`,
  started: (label, n) =>
    n === 1
      ? `${label}: pokrenuto`
      : `${label}: pokrenuto ${n} ${form(n, { one: 'put', other: 'puta' })}`,
  noFolder: 'U aktivnom panelu nema mape.',
  tooMany: (max) => `Najviše ${entriesGen(max)}.`,
};
