import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Мени „Старт“',
  title: 'Промени го менито „Старт“',
  intro:
    'Ваше сопствено мени за брзо стартување (мени „Старт“, Alt+S): програми и скрипти со параметри, папки за брз скок, подменија. Ништо не се извршува преку школка – секој збор од параметрите е еден аргумент.',
  entries: 'Ставки',
  noEntries: 'Сѐ уште нема ставки – додајте една со копчињата подолу.',
  listHelp: 'Alt+↑/↓ преместува, Alt+→/← во подменито погоре / надвор од него, Delete отстранува.',
  kinds: {
    program: 'Програма',
    folder: 'Папка',
    submenu: 'Подмени',
    separator: 'Разделник',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Папка',
  addSubmenu: 'Подмени',
  addSeparator: 'Разделник',
  addCurrentFolder: 'Тековна папка',
  addCursorFile: 'Датотека под курсорот',
  addGroup: 'Додај',
  arrangeGroup: 'Подреди',
  moveUp: 'Нагоре',
  moveDown: 'Надолу',
  indent: 'Во подмени',
  outdent: 'Надвор од подмени',
  remove: 'Отстрани',
  details: 'Ставка',
  noSelection: 'Изберете ставка лево или додајте нова.',
  label: 'Наслов',
  program: 'Команда (програма или скрипта)',
  programHelp:
    'Име на програма што се наоѓа во PATH (code, notepad.exe) или апсолутна патека; ~ е вашата домашна папка. На macOS може и .app.',
  params: 'Параметри',
  paramsHelp:
    '%P%N датотека под курсорот (целосна патека) · %N нејзиното име · %O име без наставка · %E наставка · %P / %T папка на активниот / другиот панел · %S сите означени ставки · %% знак за процент. Наводниците групираат зборови.',
  workingDir: 'Почетна папка',
  workingDirHelp: 'Празно = папката на активниот панел. Дозволени се %P, %T и ~.',
  terminal: 'Изврши во прозорец на терминал',
  terminalHelp: 'Го прикажува излезот; прозорецот потоа останува отворен.',
  folder: 'Папка',
  folderHelp: 'Апсолутна патека или ~/… – активниот панел оди таму.',
  shortcut: 'Кратенка',
  shortcutHelp: 'Незадолжително, запис како Alt+Shift+1 или Mod+Shift+E.',
  shortcutInvalid: 'Ова не е важечка кратенка.',
  shortcutTaken: (owner: string) => `Веќе ја користи „${owner}“.`,
  separatorInfo: 'Линија што ги одделува ставките.',
  submenuInfo: 'Ставките под него со поголемо вовлекување припаѓаат на ова подмени.',
  newProgram: 'Нова програма',
  newFolder: 'Нова папка',
  newSubmenu: 'Ново подмени',
  problems: {
    label: 'Насловот е празен.',
    program: 'Командата мора да биде име на програма или апсолутна патека, без ознаки за место.',
    folder: 'Папката мора да биде апсолутна патека (или да почнува со ~).',
    params_quote: 'Наводник во параметрите не е затворен.',
    params_files: '%S мора да биде посебен збор во параметрите.',
    working_dir: 'Почетната папка мора да биде апсолутна (или да почнува со %P, %T или ~).',
    too_deep: 'Премногу вгнездени подменија.',
    too_long: 'Премногу параметри.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `${n} ${form(n, { one: 'ставка треба да се поправи', other: 'ставки треба да се поправат' })} пред зачувување.`,
  file: (path: string) => `Зачувано во ${path}`,
  cancel: 'Откажи',
  save: 'Зачувај',
  saveFailed: (reason: string) => `Зачувувањето не успеа: ${reason}`,
  loadFailed: (reason: string) => `Менито „Старт“ не можеше да се вчита: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1
      ? `Стартувано: ${label}`
      : `Стартувано ${n} ${form(n, { one: 'пат', other: 'пати' })}: ${label}`,
  noFolder: 'Во активниот панел нема папка.',
  tooMany: (max: number) => `Најмногу ${max} ставки.`,
};
