import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты дизайна 026 (импорт старой конфигурации). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Импорт из Files and Folders (старая версия)',
  intro:
    'Переносит изменения из старой версии (files-and-folders-mr): сочетания клавиш, кнопки, типы файлов, шаблоны поиска, инструменты, цветовые схемы и две настройки.',
  folder: 'Папка старой установки',
  folderHelp: 'Папка репозитория, apps/fnf-api/src/assets или её подпапка assets.',
  search: 'Найти',
  searching: 'Поиск…',
  found: (root) => `Найдено: ${root}`,
  notFound: (path) => `Конфигурация старой версии в ${path} не найдена.`,
  areasLegend: 'Что импортировать',
  areaNames: {
    shortcuts: 'Сочетания клавиш',
    buttons: 'Кнопки',
    fileTypes: 'Типы файлов',
    search: 'Шаблоны поиска',
    tools: 'Инструменты',
    colors: 'Цветовые схемы',
    setup: 'Настройки',
  },
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' },
  shortcutsOf: (os) => `Сочетания клавиш (${os})`,
  toImport: (n) => `${n} к импорту`,
  conflicts: (n) => `${n} ${ruForm(n, 'конфликт', 'конфликта', 'конфликтов')}`,
  skipped: (n) => `${n} не перенесено`,
  unchanged: (n) => `${n} без изменений`,
  nothingNew: 'ничего нового',
  notFoundArea: 'не найдено',
  details: 'Подробности',
  conflictsHeading: 'Конфликты',
  skippedHeading: 'Не перенесено',
  shortcutConflict: (shortcut, from, to) => `${shortcut}: ${from} → ${to}`,
  replaced: (name) => `${name} – ваша собственная запись будет заменена`,
  copied: (name) => `${name} – уже существует, добавлено как копия`,
  changedSetting: (name) => `${name} – ваше собственное значение будет заменено`,
  reasons: {
    table_navigation: 'клавиши навигации теперь принадлежат списку файлов',
    no_equivalent: 'эта функция больше не существует',
    unknown_action: 'неизвестное действие',
    never_fired: 'никогда не работало в старой версии',
    meta_key: 'использует клавишу Windows',
    unknown_key: 'неизвестная клавиша',
    removed: 'удалено в старой версии – остаётся без изменений',
    too_many: 'слишком много записей',
    old_script: 'использует скрипт старой версии',
    invalid: 'некорректная запись',
    not_applicable: 'не требуется – диалоги открываются в главном окне',
    too_big: 'файл слишком большой',
    broken: 'файл повреждён или некорректен',
    unreadable: 'не удалось прочитать файл',
    invalid_shortcut: 'некорректное сочетание клавиш',
    reserved: 'зарезервированное сочетание клавиш',
  },
  toolsWarning: 'Инструменты запускают программы – проверьте их после импорта.',
  modeLegend: 'При конфликтах',
  merge: 'Объединить – приоритет у импорта',
  replace: 'Заменить мои записи в выбранных разделах',
  modeHelp: 'Цветовые схемы всегда добавляются. Инструменты: замена сохраняет настройку терминала.',
  backupsNote: 'Рядом с каждым изменённым файлом сохраняется резервная копия (.bak).',
  importButton: 'Импортировать',
  close: 'Закрыть',
  confirmTitle: 'Импортировать старую конфигурацию?',
  confirmConflicts: (n) =>
    `${ruForm(n, `Изменится ${n} существующая запись`, `Изменятся ${n} существующие записи`, `Изменятся ${n} существующих записей`)} (см. «Подробности»). Рядом с файлами сохраняются резервные копии.`,
  confirmReplace:
    'Замена: ваши собственные записи в выбранных разделах будут удалены. Рядом с файлами сохраняются резервные копии.',
  importing: 'Импорт…',
  done: (areas) => `Импортировано: ${areas}.`,
  doneNothing: 'Ничего не было импортировано.',
  backups: (n) =>
    ruForm(
      n,
      `Создана ${n} резервная копия.`,
      `Созданы ${n} резервные копии.`,
      `Создано ${n} резервных копий.`,
    ),
  partFailed: (part, path) => `Не удалось записать ${part} (${path}).`,
  partSkipped: (part) =>
    `Пропущено (${part}): существующий файл не удалось прочитать или он относится к более новой версии.`,
  sourceChanged:
    'Инструменты не импортированы: файл старой версии изменился после предпросмотра – выполните поиск заново.',
  tooManyTools:
    'Инструменты не импортированы: инструментов оказалось бы слишком много (не более 200).',
  valueRefused: (key) =>
    `${key} не изменено: импортированное значение слишком велико или некорректно.`,
  toolShortcut: (tool, shortcut, owner) =>
    `${tool}: ${shortcut} принадлежит «${owner}» – инструмент останется без сочетания клавиш`,
  colorFailed: (name, reason) => `${name}: ${reason}`,
  failed: (reason) => `Ошибка импорта: ${reason}`,
};
