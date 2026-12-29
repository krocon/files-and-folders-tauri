import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Импортиране от Files and Folders (стара версия)',
  intro:
    'Пренася промененото от вас в старата версия (files-and-folders-mr): клавишни комбинации, бутони, типове файлове, маски за търсене, инструменти, цветови схеми и две настройки.',
  folder: 'Папка на старата инсталация',
  folderHelp: 'Папката на хранилището, apps/fnf-api/src/assets или нейната папка assets.',
  search: 'Търсене',
  searching: 'Търсене…',
  found: (root: string) => `Намерено: ${root}`,
  notFound: (path: string) => `В ${path} няма намерена конфигурация на старата версия.`,
  areasLegend: 'Какво да се импортира',
  areaNames: {
    shortcuts: 'Клавишни комбинации',
    buttons: 'Бутони',
    fileTypes: 'Типове файлове',
    search: 'Маски за търсене',
    tools: 'Инструменти',
    colors: 'Цветови схеми',
    setup: 'Настройки',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Клавишни комбинации (${os})`,
  toImport: (n: number) => `${n} за импортиране`,
  conflicts: (n: number) => `${n} ${form(n, { one: 'конфликт', other: 'конфликта' })}`,
  skipped: (n: number) => `${n} без пренасяне`,
  unchanged: (n: number) => `${n} без промяна`,
  nothingNew: 'нищо ново',
  notFoundArea: 'не е намерено',
  details: 'Подробности',
  conflictsHeading: 'Конфликти',
  skippedHeading: 'Без пренасяне',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – вашият собствен запис се заменя`,
  copied: (name: string) => `${name} – вече съществува, добавя се като копие`,
  changedSetting: (name: string) => `${name} – вашата собствена стойност се заменя`,
  reasons: {
    table_navigation: 'клавишите за придвижване вече са на списъка с файлове',
    no_equivalent: 'тази функция вече не съществува',
    unknown_action: 'неизвестно действие',
    never_fired: 'никога не е работило в старата версия',
    meta_key: 'използва клавиша Windows',
    unknown_key: 'неизвестен клавиш',
    removed: 'премахнато в старата версия – остава както е',
    too_many: 'твърде много записи',
    old_script: 'използва скрипт на старата версия',
    invalid: 'невалиден запис',
    not_applicable: 'не е нужно – диалозите се отварят в главния прозорец',
    too_big: 'файлът е твърде голям',
    broken: 'файлът е невалиден',
    unreadable: 'файлът не можа да се прочете',
    invalid_shortcut: 'невалидна клавишна комбинация',
    reserved: 'запазена клавишна комбинация',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Инструментите стартират програми – проверете ги след импортирането.',
  modeLegend: 'При конфликти',
  merge: 'Обединяване – импортираното е с предимство',
  replace: 'Замяна на собствените ми записи в избраните области',
  modeHelp:
    'Цветовите схеми винаги се добавят. Инструменти: замяната запазва настройката за терминала.',
  backupsNote: 'До всеки променен файл се пази резервно копие (.bak).',
  importButton: 'Импортиране',
  close: 'Затваряне',
  confirmTitle: 'Да се импортира ли старата конфигурация?',
  confirmConflicts: (n: number) =>
    `${form(n, { one: 'Променя се', other: 'Променят се' })} ${n} ${form(n, { one: 'съществуващ запис', other: 'съществуващи записа' })} (вижте „Подробности“). До файловете се пазят резервни копия.`,
  confirmReplace:
    'Замяна: собствените ви записи в избраните области отпадат. До файловете се пазят резервни копия.',
  importing: 'Импортиране…',
  done: (areas: string) => `Импортирано: ${areas}.`,
  doneNothing: 'Нищо не е импортирано.',
  backups: (n: number) =>
    `${form(n, { one: 'Създадено е', other: 'Създадени са' })} ${n} ${form(n, { one: 'резервно копие', other: 'резервни копия' })}.`,
  partFailed: (part: string, path: string) => `Неуспешен запис – ${part} (${path}).`,
  partSkipped: (part: string) =>
    `Пропуснато – ${part}: съществуващият файл не можа да се прочете или е от по-нова версия.`,
  sourceChanged:
    'Инструментите не са импортирани: файлът на старата версия е променен след предварителния преглед – потърсете отново.',
  tooManyTools: 'Инструментите не са импортирани: биха станали твърде много (най-много 200).',
  valueRefused: (key: string) =>
    `${key} не е променено: импортираната стойност е твърде голяма или невалидна.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} е на ${owner} – инструментът остава без клавишна комбинация`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Импортирането е неуспешно: ${reason}`,
};
