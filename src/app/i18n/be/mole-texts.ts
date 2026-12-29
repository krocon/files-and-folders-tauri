import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Ачыстка Mac (Mole)',
  checking: 'Пошук Mole…',
  unsupported: 'Mole даступны толькі ў macOS.',
  missing: 'Mole не ўсталяваны.',
  installInfo:
    'Mole – бясплатная праграма для ачысткі Mac (GPL-3.0, аўтар tw93). Files and Folders можа ўсталяваць яе праз Homebrew з homebrew-core. Files and Folders не пастаўляе і не абнаўляе Mole – за абнаўленні адказвае Homebrew.',
  noBrew:
    'Homebrew не знойдзены, таму ўсталяваць Mole адсюль немагчыма. Спачатку ўсталюйце Homebrew або выканайце ў тэрмінале:',
  install: 'Усталяваць праз Homebrew',
  homepage: 'Адкрыць старонку праекта',
  copyCommand: 'Капіяваць каманду',
  installing: 'Усталяванне Mole праз Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} занадта стары – для Files and Folders патрэбна версія 1.53.0 або навейшая. Абнавіце яго ў тэрмінале:`
      : 'Гэты Mole не паведамляе сваёй версіі – для Files and Folders патрэбна 1.53.0 або навейшая. Абнавіце яго ў тэрмінале:',
  scanning:
    'Крок 1 з 2 – папярэдні прагляд. Mole шукае, што можна ачысціць; пакуль нічога не выдаляецца.',
  stepsLabel: 'Раздзелы, якія Mole ужо прайшоў',
  stepDone: 'гатова',
  stepRunning: 'выконваецца',
  starting: 'Запуск…',
  idle: 'Папярэдняга прагляду пакуль няма.',
  makePreview: 'Стварыць папярэдні прагляд',
  refresh: 'Абнавіць папярэдні прагляд',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Раздзел',
  colPath: 'Шлях',
  colSize: 'Памер',
  tableLabel: 'Што выдаліў бы Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Таксама, без шляху',
  systemSkipped: 'Сістэмныя кэшы не чапаюцца (для іх патрэбны sudo).',
  summary: (space: string, items: number) => `Магчыма вызваліць: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => `пад абаронай: ${counted('маска', 'маскі', 'масак')(n)}`,
  showWhitelist: 'Паказаць белы спіс',
  notRecognised:
    'Files and Folders не распазнаў фармат гэтага папярэдняга прагляду. Вось тэкст самога Mole:',
  adminSession:
    'Магчыма, Mole мае на гэтым Mac правы адміністратара (sudo без пароля). Тады ён ачысціў бы і сістэмныя кэшы – Files and Folders гэтага не робіць. Замест гэтага выканайце ў тэрмінале:',
  reveal: 'Паказаць на панэлі',
  protect: 'Абараніць',
  protectHint:
    '«Абараніць» дадае шлях у белы спіс Mole. Тады Mole можа захаваць больш, чым толькі гэты элемент (папкі над ім).',
  clean: 'Ачысціць…',
  close: 'Закрыць',
  cancel: 'Скасаваць',
  cleaning: 'Крок 2 з 2 – Mole выконвае ачыстку…',
  done: 'Mole скончыў.',
  cancelledClean: 'Скасавана. Тое, што Mole паспеў выдаліць, застаецца выдаленым.',
  newPreview: 'Новы папярэдні прагляд',
  retry: 'Паспрабаваць зноў',
  failed: 'Не атрымалася.',
  confirmTitle: 'Ачысціць зараз?',
  confirmPermanent: 'Mole выдаляе назаўсёды – не ў сметніцу.',
  confirmTrashCount: (n: number) => `Mole ачышчае сметніцу (${entries(n)}).`,
  confirmTrashMaybe: 'Mole ачышчае сметніцу, калі яна да таго часу не будзе пустой.',
  confirmDecides:
    'Падчас запуску Mole вырашае нанова. Можа быць выдалена больш або менш, чым у папярэднім праглядзе.',
  confirmTools: 'Для гэтага Mole запускае і іншыя праграмы (напрыклад, Homebrew, npm).',
  confirmSpace: (space: string) => `У папярэднім праглядзе знойдзена каля ${space}.`,
  confirmClean: 'Ачысціць',
};
