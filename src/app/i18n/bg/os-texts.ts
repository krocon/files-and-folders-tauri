import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const tools = (n: number) => `${n} ${form(n, { one: 'инструмент', other: 'инструмента' })}`;

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Устройства',
  readingDrives: 'Прочитане на устройствата…',
  noDrives: '(няма намерени)',
  notReachable: 'недостъпно',
  nothingSelected: 'Нищо не е избрано – маркирайте елементи или поставете курсора върху някой.',
  noFolder: 'Този панел не показва папка.',
  noEditTool: 'Не е конфигуриран инструмент „edit“ (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${
      what === 'names'
        ? form(n, { one: 'име е копирано', other: 'имена са копирани' })
        : form(n, { one: 'път е копиран', other: 'пътя са копирани' })
    }${json ? ' като JSON' : ''}.`,
  pasteNoFiles: 'В клипборда няма файлове – първо ги копирайте във файловия мениджър.',
  pasteGone: 'Файловете в клипборда не съществуват (вече).',
  pasteSameFolder: 'Файловете в клипборда вече са в тази папка.',
  pasteMissing: (n: number) =>
    `${n} ${form(n, { one: 'елемент в клипборда не съществува и беше пропуснат', other: 'елемента в клипборда не съществуват и бяха пропуснати' })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label}: стартирано.` : `${label}: стартирано ${n} пъти.`,
  toolsHeading: 'Инструменти',
  toolsPalette: 'Отваряне с инструмент',
  configTitle: 'Конфигуриране на инструментите',
  configIntro:
    'Инструментите се конфигурират в JSON файл (програма + списък с аргументи, заместители {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} за всеки аргумент; нищо не минава през обвивка). Записи в стария формат на files-and-folders (cmd, para, $file, $dir) се преобразуват при зареждането.',
  configFile: 'Файл',
  configNoFile: '(папката с конфигурацията на приложението не е достъпна)',
  openFile: 'Отваряне на tools.json',
  reload: 'Презареждане',
  close: 'Затваряне',
  warnings: 'Проблеми',
  perFile: (limit: number) => `по едно стартиране за елемент, макс. ${limit}`,
  allFiles: (limit: number) => `всички елементи в едно стартиране, макс. ${limit}`,
  noFiles: 'не са нужни елементи',
  reloaded: (n: number) => `${form(n, { one: 'Зареден е', other: 'Заредени са' })} ${tools(n)}.`,
  freeOf: (free: string, total: string) => `${free} свободни от ${total}`,
};
