import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Paleidimo meniu',
  title: 'Keisti paleidimo meniu',
  intro:
    'Jūsų pačių greitojo paleidimo meniu (meniu „Paleisti“, Alt+S): programos ir scenarijai su parametrais, aplankai, į kuriuos norite pereiti, pomeniu. Niekas nevykdoma per apvalkalą – kiekvienas parametrų žodis yra vienas argumentas.',
  entries: 'Įrašai',
  noEntries: 'Įrašų dar nėra – pridėkite žemiau esančiais mygtukais.',
  listHelp:
    'Alt+↑/↓ perkelia, Alt+→/← įkelia į aukščiau esantį pomeniu arba iškelia iš jo, Delete pašalina.',
  kinds: {
    program: 'Programa',
    folder: 'Aplankas',
    submenu: 'Pomeniu',
    separator: 'Skirtukas',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Aplankas',
  addSubmenu: 'Pomeniu',
  addSeparator: 'Skirtukas',
  addCurrentFolder: 'Dabartinis aplankas',
  addCursorFile: 'Failas ties žymekliu',
  addGroup: 'Pridėti',
  arrangeGroup: 'Išdėstyti',
  moveUp: 'Aukštyn',
  moveDown: 'Žemyn',
  indent: 'Į pomeniu',
  outdent: 'Iš pomeniu',
  remove: 'Pašalinti',
  details: 'Įrašas',
  noSelection: 'Kairėje pasirinkite įrašą arba pridėkite naują.',
  label: 'Pavadinimas',
  program: 'Komanda (programa arba scenarijus)',
  programHelp:
    'Programos pavadinimas, randamas per PATH (code, notepad.exe), arba absoliutusis kelias; ~ yra jūsų namų aplankas. Sistemoje macOS – ir .app.',
  params: 'Parametrai',
  paramsHelp:
    '%P%N – failas ties žymekliu (visas kelias) · %N – jo pavadinimas · %O – pavadinimas be plėtinio · %E – plėtinys · %P / %T – aktyviojo / kito skydelio aplankas · %S – visi pažymėti elementai · %% – procento ženklas. Kabutės sujungia žodžius.',
  workingDir: 'Pradinis aplankas',
  workingDirHelp: 'Tuščia = aktyviojo skydelio aplankas. Galima naudoti %P, %T ir ~.',
  terminal: 'Vykdyti terminalo lange',
  terminalHelp: 'Rodo išvestį; po to langas lieka atidarytas.',
  folder: 'Aplankas',
  folderHelp: 'Absoliutusis kelias arba ~/… – į jį pereina aktyvusis skydelis.',
  shortcut: 'Spartusis klavišas',
  shortcutHelp: 'Nebūtina; užrašoma kaip Alt+Shift+1 arba Mod+Shift+E.',
  shortcutInvalid: 'Tai nėra tinkamas spartusis klavišas.',
  shortcutTaken: (owner: string) => `Jau naudoja „${owner}“.`,
  separatorInfo: 'Skiriamoji linija tarp įrašų.',
  submenuInfo: 'Šiam pomeniu priklauso žemiau esantys įrašai su didesne įtrauka.',
  newProgram: 'Nauja programa',
  newFolder: 'Naujas aplankas',
  newSubmenu: 'Naujas pomeniu',
  problems: {
    label: 'Pavadinimas tuščias.',
    program: 'Komanda turi būti programos pavadinimas arba absoliutusis kelias, be vietaženklių.',
    folder: 'Aplankas turi būti absoliutusis kelias (arba prasidėti ~).',
    params_quote: 'Parametruose neuždarytos kabutės.',
    params_files: '%S turi būti atskiras parametrų žodis.',
    working_dir: 'Pradinis aplankas turi būti absoliutusis kelias (arba prasidėti %P, %T ar ~).',
    too_deep: 'Per daug vienas kitame esančių pomeniu.',
    too_long: 'Per daug parametrų.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `Prieš įrašant reikia pataisyti ${n} ${form(n, { one: 'įrašą', few: 'įrašus', other: 'įrašų' })}.`,
  file: (path: string) => `Laikoma faile ${path}`,
  cancel: 'Atšaukti',
  save: 'Įrašyti',
  saveFailed: (reason: string) => `Įrašyti nepavyko: ${reason}`,
  loadFailed: (reason: string) => `Nepavyko įkelti paleidimo meniu: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1
      ? `Paleista: ${label}`
      : `Paleista ${n} ${form(n, { one: 'kartą', few: 'kartus', other: 'kartų' })}: ${label}`,
  noFolder: 'Aktyviajame skydelyje nėra aplanko.',
  tooMany: (max: number) => `Įrašų gali būti ne daugiau kaip ${max}.`,
};
