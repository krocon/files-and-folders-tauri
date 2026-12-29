import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Увоз из старе верзије програма Files and Folders',
  intro:
    'Преузима оно што сте изменили у старој верзији (files-and-folders-mr): пречице, дугмад, типове датотека, обрасце за претрагу, алатке, шеме боја и два подешавања.',
  folder: 'Фасцикла старе инсталације',
  folderHelp: 'Фасцикла репозиторијума, apps/fnf-api/src/assets или њена фасцикла assets.',
  search: 'Тражи',
  searching: 'Тражење…',
  found: (root: string) => `Пронађено: ${root}`,
  notFound: (path: string) => `У ${path} није пронађена конфигурација старе верзије.`,
  areasLegend: 'Шта увести',
  areaNames: {
    shortcuts: 'Тастерске пречице',
    buttons: 'Дугмад',
    fileTypes: 'Типови датотека',
    search: 'Обрасци за претрагу',
    tools: 'Алатке',
    colors: 'Шеме боја',
    setup: 'Подешавања',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Тастерске пречице (${os})`,
  toImport: (n: number) => `за увоз: ${n}`,
  conflicts: (n: number) => `${n} ${form(n, { one: 'сукоб', few: 'сукоба', other: 'сукоба' })}`,
  skipped: (n: number) => `није пренето: ${n}`,
  unchanged: (n: number) => `неизмењено: ${n}`,
  nothingNew: 'ништа ново',
  notFoundArea: 'није пронађено',
  details: 'Детаљи',
  conflictsHeading: 'Сукоби',
  skippedHeading: 'Није пренето',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – ваша ставка се замењује`,
  copied: (name: string) => `${name} – већ постоји, додаје се као копија`,
  changedSetting: (name: string) => `${name} – ваша вредност се замењује`,
  reasons: {
    table_navigation: 'навигациони тастери сада припадају списку датотека',
    no_equivalent: 'ова функција више не постоји',
    unknown_action: 'непозната радња',
    never_fired: 'никада није радило у старој верзији',
    meta_key: 'користи Windows тастер',
    unknown_key: 'непознат тастер',
    removed: 'уклоњено у старој верзији – остаје како јесте',
    too_many: 'превише ставки',
    old_script: 'користи скрипту старе верзије',
    invalid: 'неисправна ставка',
    not_applicable: 'није потребно – дијалози се отварају у главном прозору',
    too_big: 'датотека је превелика',
    broken: 'датотека није исправна',
    unreadable: 'датотеку није било могуће прочитати',
    invalid_shortcut: 'неисправна пречица',
    reserved: 'резервисана пречица',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Алатке покрећу програме – проверите их после увоза.',
  modeLegend: 'При сукобу',
  merge: 'Споји – увоз има предност',
  replace: 'Замени моје ставке у изабраним областима',
  modeHelp: 'Шеме боја се увек додају. Алатке: замена задржава подешавање терминала.',
  backupsNote: 'Поред сваке датотеке која се мења чува се резервна копија (.bak).',
  importButton: 'Увези',
  close: 'Затвори',
  confirmTitle: 'Увести стару конфигурацију?',
  confirmConflicts: (n: number) =>
    `${form(n, {
      one: `Мења се ${n} постојећа ставка`,
      few: `Мењају се ${n} постојеће ставке`,
      other: `Мења се ${n} постојећих ставки`,
    })} (погледајте „Детаљи“). Резервне копије се чувају поред датотека.`,
  confirmReplace:
    'Замена: ваше ставке у изабраним областима се одбацују. Резервне копије се чувају поред датотека.',
  importing: 'Увожење…',
  done: (areas: string) => `Увезено: ${areas}.`,
  doneNothing: 'Ништа није увезено.',
  backups: (n: number) =>
    form(n, {
      one: `Направљена је ${n} резервна копија.`,
      few: `Направљене су ${n} резервне копије.`,
      other: `Направљено је ${n} резервних копија.`,
    }),
  partFailed: (part: string, path: string) => `${part}: уписивање није успело (${path}).`,
  partSkipped: (part: string) =>
    `${part}: прескочено, јер постојећу датотеку није било могуће прочитати или припада новијој верзији.`,
  sourceChanged:
    'Алатке нису увезене: датотека старе верзије је измењена после прегледа – тражите поново.',
  tooManyTools: 'Алатке нису увезене: било би превише алатки (највише 200).',
  valueRefused: (key: string) =>
    `${key} није промењено: увезена вредност је превелика или неисправна.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} припада радњи ${owner} – алатка не добија пречицу`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Увоз није успео: ${reason}`,
};
