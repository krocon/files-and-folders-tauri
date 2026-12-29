import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts as conflictsOf, counted } from './words';

const existing = counted('entrata eżistenti', 'entrati eżistenti');
const backupsOf = counted('kopja ta’ riżerva', 'kopji ta’ riżerva');

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importa minn Files and Folders (il-verżjoni l-qadima)',
  intro:
    'Jieħu dak li biddilt fil-verżjoni l-qadima (files-and-folders-mr): shortcuts, buttuni, tipi ta’ fajls, mudelli tat-tiftix, għodod, skemi tal-kuluri u żewġ settings.',
  folder: 'Folder tal-installazzjoni l-qadima',
  folderHelp: 'Il-folder tar-repożitorju, apps/fnf-api/src/assets jew il-folder assets tiegħu.',
  search: 'Fittex',
  searching: 'Qed ifittex…',
  found: (root: string) => `Instab: ${root}`,
  notFound: (path: string) => `Ma nstabet l-ebda konfigurazzjoni tal-verżjoni l-qadima fi ${path}.`,
  areasLegend: 'X’timporta',
  areaNames: {
    shortcuts: 'Shortcuts tat-tastiera',
    buttons: 'Buttuni',
    fileTypes: 'Tipi ta’ fajls',
    search: 'Mudelli tat-tiftix',
    tools: 'Għodod',
    colors: 'Skemi tal-kuluri',
    setup: 'Settings',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Shortcuts tat-tastiera (${os})`,
  toImport: (n: number) => `${n} x’jiġu importati`,
  conflicts: (n: number) => conflictsOf(n),
  skipped: (n: number) => `${n} mhux trasferiti`,
  unchanged: (n: number) => `${n} mhux mibdula`,
  nothingNew: 'xejn ġdid',
  notFoundArea: 'ma nstabx',
  details: 'Dettalji',
  conflictsHeading: 'Kunflitti',
  skippedHeading: 'Mhux trasferiti',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – l-entrata tiegħek tiġi sostitwita`,
  copied: (name: string) => `${name} – diġà jeżisti, jiżdied bħala kopja`,
  changedSetting: (name: string) => `${name} – il-valur tiegħek jiġi sostitwit`,
  reasons: {
    table_navigation: 'it-tasti tan-navigazzjoni issa huma tal-lista tal-fajls',
    no_equivalent: 'din il-funzjoni m’għadhiex teżisti',
    unknown_action: 'azzjoni mhux magħrufa',
    never_fired: 'qatt ma ħadem fil-verżjoni l-qadima',
    meta_key: 'juża t-tast ta’ Windows',
    unknown_key: 'tast mhux magħruf',
    removed: 'imneħħi fil-verżjoni l-qadima – jibqa’ kif inhu',
    too_many: 'wisq entrati',
    old_script: 'juża script tal-verżjoni l-qadima',
    invalid: 'entrata mhux valida',
    not_applicable: 'mhux meħtieġ – id-djalogi jinfetħu fit-tieqa prinċipali',
    too_big: 'il-fajl huwa kbir wisq',
    broken: 'il-fajl mhuwiex validu',
    unreadable: 'il-fajl ma setax jinqara',
    invalid_shortcut: 'shortcut mhux validu',
    reserved: 'shortcut riżervat',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'L-għodod iħaddmu programmi – iċċekkjahom wara l-importazzjoni.',
  modeLegend: 'F’każ ta’ kunflitti',
  merge: 'Għaqqad – l-importazzjoni tirbaħ',
  replace: 'Issostitwixxi l-entrati tiegħi fl-oqsma magħżula',
  modeHelp:
    'L-iskemi tal-kuluri dejjem jiżdiedu. Għodod: is-sostituzzjoni żżomm is-setting tat-terminal.',
  backupsNote: 'Kopja ta’ riżerva (.bak) tinżamm ħdejn kull fajl li jinbidel.',
  importButton: 'Importa',
  close: 'Agħlaq',
  confirmTitle: 'Timporta l-konfigurazzjoni l-qadima?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Tinbidel 1 entrata eżistenti' : `Jinbidlu ${existing(n)}`} (ara “Dettalji”). Il-kopji ta’ riżerva jinżammu ħdejn il-fajls.`,
  confirmReplace:
    'Sostituzzjoni: l-entrati tiegħek fl-oqsma magħżula jintremew. Il-kopji ta’ riżerva jinżammu ħdejn il-fajls.',
  importing: 'Qed jiġi importat…',
  done: (areas: string) => `Importati: ${areas}.`,
  doneNothing: 'Ma ġie importat xejn.',
  backups: (n: number) => (n === 1 ? 'Saret 1 kopja ta’ riżerva.' : `Saru ${backupsOf(n)}.`),
  partFailed: (part: string, path: string) => `${part}: il-kitba ma rnexxietx (${path}).`,
  partSkipped: (part: string) =>
    `${part}: maqbuż, għax il-fajl eżistenti ma setax jinqara jew huwa ta’ verżjoni aktar ġdida.`,
  sourceChanged:
    'L-għodod ma ġewx importati: il-fajl tal-verżjoni l-qadima nbidel wara d-dehra proviżorja – erġa’ fittex.',
  tooManyTools: 'L-għodod ma ġewx importati: ikun hemm wisq għodod (l-iktar 200).',
  valueRefused: (key: string) =>
    `${key} ma nbidilx: il-valur importat huwa kbir wisq jew mhux validu.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} huwa ta’ ${owner} – l-għodda ma tingħatax shortcut`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `L-importazzjoni falliet: ${reason}`,
};
