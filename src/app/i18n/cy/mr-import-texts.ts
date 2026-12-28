import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { copyWord, entries, form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Mewnforio o Files and Folders (hen fersiwn)',
  intro:
    'Yn trosglwyddo’r hyn a newidioch yn yr hen fersiwn (files-and-folders-mr): llwybrau byr, botymau, mathau o ffeiliau, patrymau chwilio, offer, cynlluniau lliw a dau osodiad.',
  folder: 'Ffolder gosod yr hen fersiwn',
  folderHelp: 'Ffolder y storfa (repository), apps/fnf-api/src/assets neu ei ffolder assets.',
  search: 'Chwilio',
  searching: 'Yn chwilio…',
  found: (root: string) => `Canfuwyd: ${root}`,
  notFound: (path: string) => `Ni chanfuwyd ffurfweddiad yr hen fersiwn yn ${path}.`,
  areasLegend: 'Beth i’w fewnforio',
  areaNames: {
    shortcuts: 'Llwybrau byr bysellfwrdd',
    buttons: 'Botymau',
    fileTypes: 'Mathau o ffeiliau',
    search: 'Patrymau chwilio',
    tools: 'Offer',
    colors: 'Cynlluniau lliw',
    setup: 'Gosodiadau',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Llwybrau byr bysellfwrdd (${os})`,
  toImport: (n: number) => `${n} i’w mewnforio`,
  conflicts: (n: number) => `${n} ${form(n, { two: 'wrthdaro', other: 'gwrthdaro' })}`,
  skipped: (n: number) => `${n} heb eu trosglwyddo`,
  unchanged: (n: number) => `${n} heb newid`,
  nothingNew: 'dim byd newydd',
  notFoundArea: 'heb ei ganfod',
  details: 'Manylion',
  conflictsHeading: 'Achosion o wrthdaro',
  skippedHeading: 'Heb eu trosglwyddo',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – disodlir eich cofnod eich hun`,
  copied: (name: string) => `${name} – yn bodoli eisoes, ychwanegir fel copi`,
  changedSetting: (name: string) => `${name} – disodlir eich gwerth eich hun`,
  reasons: {
    table_navigation: 'mae bysellau llywio’n perthyn i’r rhestr ffeiliau bellach',
    no_equivalent: 'nid yw’r swyddogaeth hon yn bodoli mwyach',
    unknown_action: 'gweithred anhysbys',
    never_fired: 'erioed wedi gweithio yn yr hen fersiwn',
    meta_key: 'yn defnyddio’r fysell Windows',
    unknown_key: 'bysell anhysbys',
    removed: 'wedi’i dynnu yn yr hen fersiwn – yn aros fel y mae',
    too_many: 'gormod o gofnodion',
    old_script: 'yn defnyddio sgript o’r hen fersiwn',
    invalid: 'cofnod annilys',
    not_applicable: 'nid oes ei angen – mae deialogau’n agor yn y brif ffenestr',
    too_big: 'mae’r ffeil yn rhy fawr',
    broken: 'mae’r ffeil yn annilys',
    unreadable: 'methwyd darllen y ffeil',
    invalid_shortcut: 'llwybr byr annilys',
    reserved: 'llwybr byr wedi’i gadw i’r system',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Mae offer yn cychwyn rhaglenni – gwiriwch nhw ar ôl mewnforio.',
  modeLegend: 'Os oes gwrthdaro',
  merge: 'Cyfuno – y mewnforiad sy’n ennill',
  replace: 'Disodli fy nghofnodion fy hun yn y meysydd a ddewiswyd',
  modeHelp: 'Ychwanegir cynlluniau lliw bob amser. Offer: mae disodli’n cadw gosodiad y derfynell.',
  backupsNote: 'Cedwir copi wrth gefn (.bak) wrth ochr pob ffeil sy’n newid.',
  importButton: 'Mewnforio',
  close: 'Cau',
  confirmTitle: 'Mewnforio’r hen ffurfweddiad?',
  confirmConflicts: (n: number) =>
    `Bydd ${entries(n)} sy’n bodoli eisoes yn newid (gweler “Manylion”). Cedwir copïau wrth gefn wrth ochr y ffeiliau.`,
  confirmReplace:
    'Disodli: collir eich cofnodion eich hun yn y meysydd a ddewiswyd. Cedwir copïau wrth gefn wrth ochr y ffeiliau.',
  importing: 'Yn mewnforio…',
  done: (areas: string) => `Mewnforiwyd: ${areas}.`,
  doneNothing: 'Ni fewnforiwyd dim.',
  backups: (n: number) => `Gwnaed ${n} ${copyWord(n)} wrth gefn.`,
  partFailed: (part: string, path: string) => `Methwyd ysgrifennu ${part} (${path}).`,
  partSkipped: (part: string) =>
    `Hepgorwyd ${part}: methwyd darllen y ffeil bresennol neu mae’n perthyn i fersiwn mwy newydd.`,
  sourceChanged:
    'Ni fewnforiwyd offer: newidiodd ffeil yr hen fersiwn ar ôl y rhagolwg – chwiliwch eto.',
  tooManyTools: 'Ni fewnforiwyd offer: byddai gormod o offer (200 ar y mwyaf).',
  valueRefused: (key: string) =>
    `Ni newidiwyd ${key}: mae’r gwerth a fewnforiwyd yn rhy fawr neu’n annilys.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: mae ${shortcut} yn perthyn i ${owner} – nid yw’r offeryn yn cael llwybr byr`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Methodd y mewnforio: ${reason}`,
};
