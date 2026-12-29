import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Чишћење рачунара Mac (Mole)',
  checking: 'Тражење програма Mole…',
  unsupported: 'Mole је доступан само на систему macOS.',
  missing: 'Mole није инсталиран.',
  installInfo:
    'Mole је бесплатан програм за чишћење рачунара Mac (GPL-3.0, аутор tw93). Files and Folders може да га инсталира помоћу програма Homebrew из homebrew-core. Не испоручује Mole и не ажурира га – за ажурирања је задужен Homebrew.',
  noBrew:
    'Homebrew није пронађен, па Mole не може да се инсталира одавде. Најпре инсталирајте Homebrew или покрените ово у терминалу:',
  install: 'Инсталирај помоћу Homebrew',
  homepage: 'Отвори страницу пројекта',
  copyCommand: 'Копирај команду',
  installing: 'Инсталирање програма Mole помоћу програма Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} је престар – програму Files and Folders је потребна верзија 1.53.0 или новија. Ажурирајте га у терминалу:`
      : 'Овај Mole не наводи своју верзију – програму Files and Folders је потребна верзија 1.53.0 или новија. Ажурирајте га у терминалу:',
  scanning: 'Корак 1 од 2 – преглед. Mole тражи шта би могло да се почисти; још се ништа не брише.',
  stepsLabel: 'Области кроз које је Mole прошао',
  stepDone: 'завршено',
  stepRunning: 'у току',
  starting: 'Покретање…',
  idle: 'Још нема прегледа.',
  makePreview: 'Направи преглед',
  refresh: 'Освежи преглед',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Област',
  colPath: 'Путања',
  colSize: 'Величина',
  tableLabel: 'Шта би Mole уклонио',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Такође, без путање',
  systemSkipped: 'Системске кеш датотеке остају нетакнуте (за њих је потребан sudo).',
  summary: (space: string, items: number) => `Могуће: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, {
      one: 'заштићен образац',
      few: 'заштићена обрасца',
      other: 'заштићених образаца',
    })}`,
  showWhitelist: 'Прикажи листу заштићених',
  notRecognised:
    'Files and Folders није препознао формат овог прегледа. Ово је изворни текст програма Mole:',
  adminSession:
    'Mole можда има администраторски приступ на овом рачунару (sudo без лозинке). Тада би почистио и системске кеш датотеке – Files and Folders то не ради. Уместо тога покрените ово у терминалу:',
  reveal: 'Прикажи у панелу',
  protect: 'Заштити',
  protectHint:
    '„Заштити“ додаје путању на листу заштићених путања програма Mole (whitelist). Mole тада може да задржи и више од ове једне ставке (фасцикле изнад ње).',
  clean: 'Почисти…',
  close: 'Затвори',
  cancel: 'Откажи',
  cleaning: 'Корак 2 од 2 – Mole чисти…',
  done: 'Mole је завршио.',
  cancelledClean: 'Отказано. Оно што је Mole до тада избрисао остаје избрисано.',
  newPreview: 'Нови преглед',
  retry: 'Покушај поново',
  failed: 'То није успело.',
  confirmTitle: 'Почистити сада?',
  confirmPermanent: 'Mole брише трајно – не у корпу за отпатке.',
  confirmTrashCount: (n: number) => `Mole празни корпу за отпатке (${entries(n)}).`,
  confirmTrashMaybe: 'Mole празни корпу за отпатке, ако тада не буде празна.',
  confirmDecides:
    'Mole поново одлучује када се покрене. Може да буде више или мање него у прегледу.',
  confirmTools: 'Mole за ово покреће и друге програме (на пример Homebrew, npm).',
  confirmSpace: (space: string) => `Преглед је пронашао око ${space}.`,
  confirmClean: 'Почисти',
};
