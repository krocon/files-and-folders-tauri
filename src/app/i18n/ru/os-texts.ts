import type { PartialTranslation } from '../../core/i18n/i18n';
import type { OS_EN } from '../../features/osintegration/os-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты интеграции с ОС (design 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Диски',
  readingDrives: 'Чтение дисков…',
  noDrives: '(не найдены)',
  notReachable: 'недоступен',
  nothingSelected: 'Ничего не выбрано – отметьте элементы или наведите курсор на один из них.',
  noFolder: 'На этой панели не открыта папка.',
  noEditTool: 'Инструмент «edit» не настроен (tools.json).',
  copied: (n, what, json) =>
    `${what === 'names' ? `Скопировано ${n} ${ruForm(n, 'имя', 'имени', 'имён')}` : ruForm(n, `Скопирован ${n} путь`, `Скопированы ${n} пути`, `Скопировано ${n} путей`)}${json ? ' (JSON)' : ''}.`,
  pasteNoFiles: 'В буфере обмена нет файлов – сначала скопируйте их в файловом менеджере.',
  pasteGone: 'Файлы из буфера обмена больше не существуют.',
  pasteSameFolder: 'Файлы из буфера обмена уже находятся в этой папке.',
  pasteMissing: (n) =>
    `${n} ${ruForm(n, 'элемент в буфере обмена не существует и был пропущен', 'элемента в буфере обмена не существуют и были пропущены', 'элементов в буфере обмена не существуют и были пропущены')}.`,
  toolStarted: (label, n) =>
    n === 1 ? `${label}: запущено.` : `${label}: запущено ${n} ${ruForm(n, 'раз', 'раза', 'раз')}.`,
  toolsHeading: 'Инструменты',
  toolsPalette: 'Открыть инструментом',
  configTitle: 'Настройка инструментов',
  configIntro:
    'Инструменты настраиваются в файле JSON (программа + список аргументов, подстановки {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} для каждого аргумента; команды выполняются без оболочки). Записи в старом формате files-and-folders (cmd, para, $file, $dir) преобразуются при загрузке.',
  configFile: 'Файл',
  configNoFile: '(папка конфигурации приложения недоступна)',
  openFile: 'Открыть tools.json',
  reload: 'Перезагрузить',
  close: 'Закрыть',
  warnings: 'Проблемы',
  perFile: (limit) => `один запуск на элемент, макс. ${limit}`,
  allFiles: (limit) => `все элементы за один запуск, макс. ${limit}`,
  noFiles: 'элементы не требуются',
  reloaded: (n) =>
    `${ruForm(n, `Загружен ${n} инструмент`, `Загружены ${n} инструмента`, `Загружено ${n} инструментов`)}.`,
  freeOf: (free, total) => `свободно ${free} из ${total}`,
};
