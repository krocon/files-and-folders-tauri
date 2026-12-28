import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Исчисти го Mac (Mole)',
  checking: 'Се бара Mole…',
  unsupported: 'Mole е достапен само на macOS.',
  missing: 'Mole не е инсталиран.',
  installInfo:
    'Mole е бесплатна програма за чистење на Mac (GPL-3.0, од tw93). Files and Folders може да го инсталира Mole со Homebrew од homebrew-core. Апликацијата не го испорачува и не го ажурира – за ажурирањата се грижи Homebrew.',
  noBrew:
    'Homebrew не е најден, па Mole не може да се инсталира од тука. Прво инсталирајте Homebrew или извршете го ова во терминал:',
  install: 'Инсталирај со Homebrew',
  homepage: 'Отвори ја страницата на проектот',
  copyCommand: 'Копирај команда',
  installing: 'Се инсталира Mole со Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} е престар – на Files and Folders му е потребна 1.53.0 или понова верзија. Ажурирајте го во терминал:`
      : 'Овој Mole не ја кажува својата верзија – на Files and Folders му е потребна 1.53.0 или понова. Ажурирајте го во терминал:',
  scanning:
    'Чекор 1 од 2 – преглед. Mole проверува што би можело да се исчисти; сѐ уште ништо не се брише.',
  stepsLabel: 'Области што Mole ги помина',
  stepDone: 'завршено',
  stepRunning: 'во тек',
  starting: 'Се стартува…',
  idle: 'Сѐ уште нема преглед.',
  makePreview: 'Направи преглед',
  refresh: 'Освежи го прегледот',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Област',
  colPath: 'Патека',
  colSize: 'Големина',
  tableLabel: 'Што би отстранил Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Исто така, без патека',
  systemSkipped: 'Системските кешови остануваат недопрени (за нив е потребен sudo).',
  summary: (space: string, items: number) => `Можно: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, { one: 'заштитен шаблон', other: 'заштитени шаблони' })}`,
  showWhitelist: 'Прикажи список на заштитени',
  notRecognised:
    'Files and Folders не го препозна форматот на овој преглед. Ова е оригиналниот текст на Mole:',
  adminSession:
    'Mole можеби има администраторски пристап на овој Mac (sudo без лозинка). Тогаш би ги чистел и системските кешови – Files and Folders не го прави тоа. Наместо тоа извршете го ова во терминал:',
  reveal: 'Прикажи во панел',
  protect: 'Заштити',
  protectHint:
    '„Заштити“ ја додава патеката во списокот на заштитени (whitelist) на Mole. Mole потоа можеби ќе задржи повеќе од оваа една ставка (папките над неа).',
  clean: 'Исчисти…',
  close: 'Затвори',
  cancel: 'Откажи',
  cleaning: 'Чекор 2 од 2 – Mole чисти…',
  done: 'Mole заврши.',
  cancelledClean: 'Откажано. Она што Mole дотогаш го избриша останува избришано.',
  newPreview: 'Нов преглед',
  retry: 'Обиди се повторно',
  failed: 'Тоа не успеа.',
  confirmTitle: 'Да се исчисти сега?',
  confirmPermanent: 'Mole брише трајно – не во корпата за отпадоци.',
  confirmTrashCount: (n: number) => `Mole ја празни корпата за отпадоци (${entries(n)}).`,
  confirmTrashMaybe: 'Mole ја празни корпата за отпадоци, ако дотогаш не е празна.',
  confirmDecides:
    'Mole одлучува повторно кога се извршува. Може да биде повеќе или помалку отколку во прегледот.',
  confirmTools: 'За ова Mole извршува и други програми (на пример Homebrew, npm).',
  confirmSpace: (space: string) => `Прегледот најде околу ${space}.`,
  confirmClean: 'Исчисти',
};
