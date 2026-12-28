import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Увоз од Files and Folders (стара верзија)',
  intro:
    'Го презема она што сте го промениле во старата верзија (files-and-folders-mr): кратенки, копчиња, типови датотеки, шаблони за пребарување, алатки, шеми на бои и две поставки.',
  folder: 'Папка на старата инсталација',
  folderHelp: 'Папката на складиштето, apps/fnf-api/src/assets или нејзината папка assets.',
  search: 'Пребарај',
  searching: 'Се пребарува…',
  found: (root: string) => `Најдено: ${root}`,
  notFound: (path: string) => `Во ${path} не е најдена конфигурација од старата верзија.`,
  areasLegend: 'Што да се увезе',
  areaNames: {
    shortcuts: 'Кратенки на тастатурата',
    buttons: 'Копчиња',
    fileTypes: 'Типови датотеки',
    search: 'Шаблони за пребарување',
    tools: 'Алатки',
    colors: 'Шеми на бои',
    setup: 'Поставки',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Кратенки на тастатурата (${os})`,
  toImport: (n: number) => `${n} за увоз`,
  conflicts: (n: number) => `${n} ${form(n, { one: 'конфликт', other: 'конфликти' })}`,
  skipped: (n: number) => `${n} ${form(n, { one: 'непренесена', other: 'непренесени' })}`,
  unchanged: (n: number) => `${n} ${form(n, { one: 'непроменета', other: 'непроменети' })}`,
  nothingNew: 'ништо ново',
  notFoundArea: 'не е најдено',
  details: 'Детали',
  conflictsHeading: 'Конфликти',
  skippedHeading: 'Не е пренесено',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – вашата сопствена ставка се заменува`,
  copied: (name: string) => `${name} – веќе постои, се додава како копија`,
  changedSetting: (name: string) => `${name} – вашата сопствена вредност се заменува`,
  reasons: {
    table_navigation: 'тастерите за навигација сега му припаѓаат на списокот со датотеки',
    no_equivalent: 'оваа функција веќе не постои',
    unknown_action: 'непознато дејство',
    never_fired: 'никогаш не работеше во старата верзија',
    meta_key: 'го користи тастерот Windows',
    unknown_key: 'непознат тастер',
    removed: 'отстрането во старата верзија – останува како што е',
    too_many: 'премногу ставки',
    old_script: 'користи скрипта од старата верзија',
    invalid: 'неважечка ставка',
    not_applicable: 'не е потребно – дијалозите се отвораат во главниот прозорец',
    too_big: 'датотеката е преголема',
    broken: 'датотеката е неважечка',
    unreadable: 'датотеката не можеше да се прочита',
    invalid_shortcut: 'неважечка кратенка',
    reserved: 'резервирана кратенка',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Алатките стартуваат програми – проверете ги по увозот.',
  modeLegend: 'При конфликти',
  merge: 'Спои – предност има увозот',
  replace: 'Замени ги моите ставки во избраните области',
  modeHelp:
    'Шемите на бои секогаш се додаваат. Алатки: замената ја задржува поставката за терминалот.',
  backupsNote: 'До секоја датотека што се менува се чува резервна копија (.bak).',
  importButton: 'Увези',
  close: 'Затвори',
  confirmTitle: 'Да се увезе старата конфигурација?',
  confirmConflicts: (n: number) =>
    `${n} ${form(n, { one: 'постојна ставка се менува', other: 'постојни ставки се менуваат' })} (видете „Детали“). Резервните копии се чуваат до датотеките.`,
  confirmReplace:
    'Замена: вашите сопствени ставки во избраните области се отфрлаат. Резервните копии се чуваат до датотеките.',
  importing: 'Се увезува…',
  done: (areas: string) => `Увезено: ${areas}.`,
  doneNothing: 'Ништо не е увезено.',
  backups: (n: number) =>
    `${form(n, { one: 'Направена е', other: 'Направени се' })} ${n} ${form(n, { one: 'резервна копија', other: 'резервни копии' })}.`,
  partFailed: (part: string, path: string) => `${part}: запишувањето не успеа (${path}).`,
  partSkipped: (part: string) =>
    `${part}: прескокнато – постојната датотека не можеше да се прочита или е од понова верзија.`,
  sourceChanged:
    'Алатките не се увезени: датотеката од старата верзија се промени по прегледот – пребарајте повторно.',
  tooManyTools: 'Алатките не се увезени: би имало премногу алатки (најмногу 200).',
  valueRefused: (key: string) =>
    `${key} не е променето: увезената вредност е преголема или неважечка.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} му припаѓа на ${owner} – алатката не добива кратенка`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Увозот не успеа: ${reason}`,
};
