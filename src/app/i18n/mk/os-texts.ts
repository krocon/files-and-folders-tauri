import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Дискови',
  readingDrives: 'Се читаат дисковите…',
  noDrives: '(не се најдени)',
  notReachable: 'недостапен',
  nothingSelected: 'Ништо не е избрано – означете ставки или поставете го курсорот на некоја.',
  noFolder: 'Овој панел не прикажува папка.',
  noEditTool: 'Не е конфигурирана алатка „edit“ (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? form(n, { one: `Копирано е ${n} име`, other: `Копирани се ${n} имиња` })
        : form(n, { one: `Копирана е ${n} патека`, other: `Копирани се ${n} патеки` })
    }${json ? ' како JSON' : ''}.`,
  pasteNoFiles:
    'Во таблата со исечоци нема датотеки – прво копирајте ги во управувачот со датотеки.',
  pasteGone: 'Датотеките во таблата со исечоци (веќе) не постојат.',
  pasteSameFolder: 'Датотеките во таблата со исечоци веќе се во оваа папка.',
  pasteMissing: (n: number) =>
    `${n} ${form(n, {
      one: 'ставка во таблата со исечоци не постои и е изоставена',
      other: 'ставки во таблата со исечоци не постојат и се изоставени',
    })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `Стартувано: ${label}.`
      : `Стартувано ${n} ${form(n, { one: 'пат', other: 'пати' })}: ${label}.`,
  toolsHeading: 'Алатки',
  toolsPalette: 'Отвори со алатка',
  configTitle: 'Конфигурација на алатките',
  configIntro:
    'Алатките се конфигурираат во JSON-датотека (програма + список на аргументи, ознаки за место {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} по аргумент; ништо не оди преку школка). Ставките во стариот формат на files-and-folders (cmd, para, $file, $dir) се претвораат при вчитување.',
  configFile: 'Датотека',
  configNoFile: '(папката за конфигурација на апликацијата не е достапна)',
  openFile: 'Отвори tools.json',
  reload: 'Вчитај повторно',
  close: 'Затвори',
  warnings: 'Проблеми',
  perFile: (limit: number) => `едно стартување по ставка, најмногу ${limit}`,
  allFiles: (limit: number) => `сите ставки во едно стартување, најмногу ${limit}`,
  noFiles: 'не се потребни ставки',
  reloaded: (n: number) =>
    form(n, { one: `Вчитана е ${n} алатка.`, other: `Вчитани се ${n} алатки.` }),
  freeOf: (free: string, total: string) => `${free} слободно од ${total}`,
};
