import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Імпарт з Files and Folders (старая версія)',
  intro:
    'Пераносіць тое, што вы змянілі ў старой версіі (files-and-folders-mr): спалучэнні клавіш, кнопкі, тыпы файлаў, шаблоны пошуку, інструменты, каляровыя схемы і дзве налады.',
  folder: 'Папка старога ўсталявання',
  folderHelp: 'Папка рэпазіторыя, apps/fnf-api/src/assets або яе папка assets.',
  search: 'Шукаць',
  searching: 'Пошук…',
  found: (root: string) => `Знойдзена: ${root}`,
  notFound: (path: string) => `У ${path} не знойдзена канфігурацыі старой версіі.`,
  areasLegend: 'Што імпартаваць',
  areaNames: {
    shortcuts: 'Спалучэнні клавіш',
    buttons: 'Кнопкі',
    fileTypes: 'Тыпы файлаў',
    search: 'Шаблоны пошуку',
    tools: 'Інструменты',
    colors: 'Каляровыя схемы',
    setup: 'Налады',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Спалучэнні клавіш (${os})`,
  toImport: (n: number) => `да імпарту: ${n}`,
  conflicts: (n: number) => counted('канфлікт', 'канфлікты', 'канфліктаў')(n),
  skipped: (n: number) => `не перанесена: ${n}`,
  unchanged: (n: number) => `без змен: ${n}`,
  nothingNew: 'нічога новага',
  notFoundArea: 'не знойдзена',
  details: 'Падрабязнасці',
  conflictsHeading: 'Канфлікты',
  skippedHeading: 'Не перанесена',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – ваш уласны запіс замяняецца`,
  copied: (name: string) => `${name} – ужо існуе, дадаецца як копія`,
  changedSetting: (name: string) => `${name} – ваша ўласнае значэнне замяняецца`,
  reasons: {
    table_navigation: 'клавішы навігацыі цяпер належаць спісу файлаў',
    no_equivalent: 'гэтай функцыі больш не існуе',
    unknown_action: 'невядомае дзеянне',
    never_fired: 'ніколі не працавала ў старой версіі',
    meta_key: 'выкарыстоўвае клавішу Windows',
    unknown_key: 'невядомая клавіша',
    removed: 'прыбрана ў старой версіі – застаецца як ёсць',
    too_many: 'занадта шмат запісаў',
    old_script: 'выкарыстоўвае скрыпт старой версіі',
    invalid: 'несапраўдны запіс',
    not_applicable: 'не патрэбна – дыялогавыя вокны адкрываюцца ў галоўным акне',
    too_big: 'файл завялікі',
    broken: 'файл пашкоджаны',
    unreadable: 'не ўдалося прачытаць файл',
    invalid_shortcut: 'несапраўднае спалучэнне клавіш',
    reserved: 'зарэзерваванае спалучэнне клавіш',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Інструменты запускаюць праграмы – праверце іх пасля імпарту.',
  modeLegend: 'Пры канфліктах',
  merge: 'Аб’яднаць – імпарт мае перавагу',
  replace: 'Замяніць мае ўласныя запісы ў выбраных раздзелах',
  modeHelp:
    'Каляровыя схемы заўсёды дадаюцца. Інструменты: пры замене налада тэрмінала захоўваецца.',
  backupsNote: 'Побач з кожным змененым файлам захоўваецца рэзервовая копія (.bak).',
  importButton: 'Імпартаваць',
  close: 'Закрыць',
  confirmTitle: 'Імпартаваць старую канфігурацыю?',
  confirmConflicts: (n: number) =>
    `${form(n, { one: 'Зменіцца', few: 'Зменяцца', other: 'Зменіцца' })} ${counted('наяўны запіс', 'наяўныя запісы', 'наяўных запісаў')(n)} (гл. «Падрабязнасці»). Рэзервовыя копіі захоўваюцца побач з файламі.`,
  confirmReplace:
    'Замена: вашы ўласныя запісы ў выбраных раздзелах будуць адкінуты. Рэзервовыя копіі захоўваюцца побач з файламі.',
  importing: 'Імпартаванне…',
  done: (areas: string) => `Імпартавана: ${areas}.`,
  doneNothing: 'Нічога не імпартавана.',
  backups: (n: number) =>
    `${form(n, { one: 'Створана', few: 'Створаны', other: 'Створана' })} ${counted('рэзервовая копія', 'рэзервовыя копіі', 'рэзервовых копій')(n)}.`,
  partFailed: (part: string, path: string) => `${part}: не ўдалося запісаць (${path}).`,
  partSkipped: (part: string) =>
    `${part}: прапушчана – наяўны файл не ўдалося прачытаць, або ён належыць навейшай версіі.`,
  sourceChanged:
    'Інструменты не імпартаваны: файл старой версіі змяніўся пасля папярэдняга прагляду – выканайце пошук зноў.',
  tooManyTools: 'Інструменты не імпартаваны: іх было б занадта шмат (не больш за 200).',
  valueRefused: (key: string) =>
    `${key}: не зменена – імпартаванае значэнне завялікае або несапраўднае.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} належыць «${owner}» – інструмент не атрымае спалучэння клавіш`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Не ўдалося імпартаваць: ${reason}`,
};
