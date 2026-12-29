import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Імпорт із Files and Folders (стара версія)',
  intro:
    'Переносить те, що ви змінили у старій версії (files-and-folders-mr): сполучення клавіш, кнопки, типи файлів, маски пошуку, інструменти, колірні схеми та два налаштування.',
  folder: 'Папка старої інсталяції',
  folderHelp: 'Папка репозиторію, apps/fnf-api/src/assets або її папка assets.',
  search: 'Шукати',
  searching: 'Пошук…',
  found: (root: string) => `Знайдено: ${root}`,
  notFound: (path: string) => `Конфігурацію старої версії в ${path} не знайдено.`,
  areasLegend: 'Що імпортувати',
  areaNames: {
    shortcuts: 'Сполучення клавіш',
    buttons: 'Кнопки',
    fileTypes: 'Типи файлів',
    search: 'Маски пошуку',
    tools: 'Інструменти',
    colors: 'Колірні схеми',
    setup: 'Налаштування',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Сполучення клавіш (${os})`,
  toImport: (n: number) => `до імпорту: ${n}`,
  conflicts: (n: number) => counted('конфлікт', 'конфлікти', 'конфліктів')(n),
  skipped: (n: number) => `не перенесено: ${n}`,
  unchanged: (n: number) => `без змін: ${n}`,
  nothingNew: 'нічого нового',
  notFoundArea: 'не знайдено',
  details: 'Подробиці',
  conflictsHeading: 'Конфлікти',
  skippedHeading: 'Не перенесено',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – ваш власний запис буде замінено`,
  copied: (name: string) => `${name} – уже існує, буде додано як копію`,
  changedSetting: (name: string) => `${name} – ваше власне значення буде замінено`,
  reasons: {
    table_navigation: 'клавіші навігації тепер належать списку файлів',
    no_equivalent: 'цієї функції більше не існує',
    unknown_action: 'невідома дія',
    never_fired: 'ніколи не працювало у старій версії',
    meta_key: 'використовує клавішу Windows',
    unknown_key: 'невідома клавіша',
    removed: 'вилучено у старій версії – залишається як є',
    too_many: 'забагато записів',
    old_script: 'використовує скрипт старої версії',
    invalid: 'недійсний запис',
    not_applicable: 'не потрібно – діалоги відкриваються в головному вікні',
    too_big: 'файл завеликий',
    broken: 'файл недійсний',
    unreadable: 'не вдалося прочитати файл',
    invalid_shortcut: 'недійсне сполучення клавіш',
    reserved: 'зарезервоване сполучення клавіш',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Інструменти запускають програми – перевірте їх після імпорту.',
  modeLegend: 'У разі конфліктів',
  merge: 'Об’єднати – перевагу має імпорт',
  replace: 'Замінити мої власні записи у вибраних розділах',
  modeHelp: 'Колірні схеми завжди додаються. Інструменти: заміна зберігає налаштування термінала.',
  backupsNote: 'Поруч із кожним зміненим файлом зберігається резервна копія (.bak).',
  importButton: 'Імпортувати',
  close: 'Закрити',
  confirmTitle: 'Імпортувати стару конфігурацію?',
  confirmConflicts: (n: number) =>
    `${counted(
      'наявний запис зміниться',
      'наявні записи зміняться',
      'наявних записів зміниться',
    )(n)} (див. «Подробиці»). Резервні копії зберігаються поруч із файлами.`,
  confirmReplace:
    'Заміна: ваші власні записи у вибраних розділах буде відкинуто. Резервні копії зберігаються поруч із файлами.',
  importing: 'Імпортування…',
  done: (areas: string) => `Імпортовано: ${areas}.`,
  doneNothing: 'Нічого не імпортовано.',
  backups: (n: number) =>
    `Створено ${counted('резервну копію', 'резервні копії', 'резервних копій')(n)}.`,
  partFailed: (part: string, path: string) => `${part}: не вдалося записати (${path}).`,
  partSkipped: (part: string) =>
    `${part}: пропущено, бо наявний файл не вдалося прочитати або він належить новішій версії.`,
  sourceChanged:
    'Інструменти не імпортовано: файл старої версії змінився після попереднього перегляду – шукайте ще раз.',
  tooManyTools: 'Інструменти не імпортовано: їх було б забагато (щонайбільше 200).',
  valueRefused: (key: string) =>
    `${key}: не змінено, бо імпортоване значення завелике або недійсне.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} уже належить «${owner}» – інструмент не отримає сполучення клавіш`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Не вдалося імпортувати: ${reason}`,
};
