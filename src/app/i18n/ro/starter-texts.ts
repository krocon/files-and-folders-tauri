import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Meniul Start',
  title: 'Modifică meniul Start',
  intro:
    'Propriul meniu de lansare rapidă (meniul Start, Alt+S): programe și scripturi cu parametri, dosare la care să mergeți direct, submeniuri. Nimic nu trece printr-un shell – fiecare cuvânt al parametrilor este un argument.',
  entries: 'Intrări',
  noEntries: 'Nicio intrare încă – adăugați una cu butoanele de mai jos.',
  listHelp:
    'Alt+↑/↓ mută, Alt+→/← introduce în submeniul de deasupra / scoate din el, Delete elimină.',
  kinds: {
    program: 'Program',
    folder: 'Dosar',
    submenu: 'Submeniu',
    separator: 'Separator',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Dosar',
  addSubmenu: 'Submeniu',
  addSeparator: 'Separator',
  addCurrentFolder: 'Dosarul curent',
  addCursorFile: 'Fișierul de sub cursor',
  addGroup: 'Adaugă',
  arrangeGroup: 'Aranjează',
  moveUp: 'Sus',
  moveDown: 'Jos',
  indent: 'În submeniu',
  outdent: 'Afară din submeniu',
  remove: 'Elimină',
  details: 'Intrare',
  noSelection: 'Alegeți o intrare din stânga sau adăugați una.',
  label: 'Titlu',
  program: 'Comandă (program sau script)',
  programHelp:
    'Un nume de program găsit în PATH (code, notepad.exe) sau o cale absolută; ~ este dosarul personal. Pe macOS și un .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N fișierul de sub cursor (calea completă) · %N numele lui · %O numele fără extensie · %E extensia · %P / %T dosarul panoului activ / al celuilalt panou · %S toate elementele selectate · %% semnul procent. Ghilimelele grupează cuvinte.',
  workingDir: 'Dosar de pornire',
  workingDirHelp: 'Gol = dosarul panoului activ. %P, %T și ~ sunt permise.',
  terminal: 'Rulează într-o fereastră de terminal',
  terminalHelp: 'Afișează ieșirea; după aceea fereastra rămâne deschisă.',
  folder: 'Dosar',
  folderHelp: 'Cale absolută sau ~/… – panoul activ merge acolo.',
  shortcut: 'Scurtătură',
  shortcutHelp: 'Opțional, în notația scurtăturilor, ca Alt+Shift+1 sau Mod+Shift+E.',
  shortcutInvalid: 'Aceasta nu este o scurtătură validă.',
  shortcutTaken: (owner: string) => `Folosită deja de „${owner}”.`,
  separatorInfo: 'O linie de separare între intrări.',
  submenuInfo: 'Intrările de sub el, cu indentare mai mare, aparțin acestui submeniu.',
  newProgram: 'Program nou',
  newFolder: 'Dosar nou',
  newSubmenu: 'Submeniu nou',
  problems: {
    label: 'Titlul este gol.',
    program: 'Comanda trebuie să fie un nume de program sau o cale absolută, fără substituenți.',
    folder: 'Dosarul trebuie să fie o cale absolută (sau să înceapă cu ~).',
    params_quote: 'O pereche de ghilimele din parametri nu este închisă.',
    params_files: '%S trebuie să fie un cuvânt separat în parametri.',
    working_dir:
      'Dosarul de pornire trebuie să fie o cale absolută (sau să înceapă cu %P, %T ori ~).',
    too_deep: 'Prea multe submeniuri imbricate.',
    too_long: 'Prea mulți parametri.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `${counted('intrare trebuie corectată', 'intrări trebuie corectate')(n)} înainte de salvare.`,
  file: (path: string) => `Se salvează în ${path}`,
  cancel: 'Anulează',
  save: 'Salvează',
  saveFailed: (reason: string) => `Salvarea a eșuat: ${reason}`,
  loadFailed: (reason: string) => `Meniul Start nu a putut fi încărcat: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} a pornit` : `${label} a pornit de ${counted('ori', 'ori')(n)}`,
  noFolder: 'Panoul activ nu afișează niciun dosar.',
  tooMany: (max: number) => `Cel mult ${counted('intrare', 'intrări')(max)}.`,
};
