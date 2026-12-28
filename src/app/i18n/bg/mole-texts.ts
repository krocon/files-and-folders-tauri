import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Почистване на Mac (Mole)',
  checking: 'Търсене на Mole…',
  unsupported: 'Mole е наличен само за macOS.',
  missing: 'Mole не е инсталиран.',
  installInfo:
    'Mole е безплатна програма за почистване на Mac (GPL-3.0, от tw93). Files and Folders може да я инсталира с Homebrew от homebrew-core. Не разпространява Mole и не го актуализира – актуализациите остават за Homebrew.',
  noBrew:
    'Homebrew не е намерен, затова Mole не може да се инсталира оттук. Първо инсталирайте Homebrew или изпълнете това в терминал:',
  install: 'Инсталиране с Homebrew',
  homepage: 'Отваряне на страницата на проекта',
  copyCommand: 'Копиране на командата',
  installing: 'Инсталиране на Mole с Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} е твърде стар – за Files and Folders е нужна версия 1.53.0 или по-нова. Актуализирайте го в терминал:`
      : 'Този Mole не съобщава версията си – за Files and Folders е нужна 1.53.0 или по-нова. Актуализирайте го в терминал:',
  scanning:
    'Стъпка 1 от 2 – предварителен преглед. Mole проверява какво може да се почисти; още нищо не се изтрива.',
  stepsLabel: 'Области, през които Mole е минал',
  stepDone: 'готово',
  stepRunning: 'в процес',
  starting: 'Стартиране…',
  idle: 'Още няма предварителен преглед.',
  makePreview: 'Създаване на предварителен преглед',
  refresh: 'Обновяване на прегледа',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Област',
  colPath: 'Път',
  colSize: 'Размер',
  tableLabel: 'Какво би премахнал Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Освен това, без път',
  systemSkipped: 'Системните кешове остават недокоснати (за тях е нужен sudo).',
  summary: (space: string, items: number) => `Възможно: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, { one: 'защитена маска', other: 'защитени маски' })}`,
  showWhitelist: 'Показване на списъка със защитените',
  notRecognised:
    'Files and Folders не разпозна формата на този предварителен преглед. Това е текстът на самия Mole:',
  adminSession:
    'Възможно е Mole да има администраторски достъп на този Mac (sudo без парола). Тогава би почистил и системните кешове – Files and Folders не прави това. Вместо това изпълнете в терминал:',
  reveal: 'Показване в панела',
  protect: 'Защита',
  protectHint:
    '„Защита“ добавя пътя към списъка на Mole със защитените пътища. След това Mole може да запази повече от този елемент (папките над него).',
  clean: 'Почистване…',
  close: 'Затваряне',
  cancel: 'Отказ',
  cleaning: 'Стъпка 2 от 2 – Mole почиства…',
  done: 'Mole приключи.',
  cancelledClean: 'Прекратено. Изтритото от Mole дотогава остава изтрито.',
  newPreview: 'Нов предварителен преглед',
  retry: 'Нов опит',
  failed: 'Това не проработи.',
  confirmTitle: 'Да се почисти ли сега?',
  confirmPermanent: 'Mole изтрива окончателно – не в кошчето.',
  confirmTrashCount: (n: number) => `Mole изпразва кошчето (${entries(n)}).`,
  confirmTrashMaybe: 'Mole изпразва кошчето, ако дотогава в него има нещо.',
  confirmDecides:
    'Mole решава отново, когато се изпълнява. Може да е повече или по-малко от предварителния преглед.',
  confirmTools: 'За това Mole изпълнява и други програми (например Homebrew, npm).',
  confirmSpace: (space: string) => `Предварителният преглед намери около ${space}.`,
  confirmClean: 'Почистване',
};
