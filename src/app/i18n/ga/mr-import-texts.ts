import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts, entries, noun } from './words';

const backups = noun('chúltaca', 'chúltaca', 'gcúltaca', 'cúltaca');

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Iompórtáil ó Files and Folders (seanleagan)',
  intro:
    'Tugann sé leis an méid a d’athraigh tú sa seanleagan (files-and-folders-mr): aicearraí, cnaipí, cineálacha comhad, patrúin chuardaigh, uirlisí, scéimeanna dathanna agus dhá shocrú.',
  folder: 'Fillteán na sean-suiteála',
  folderHelp: 'Fillteán an stórais, apps/fnf-api/src/assets nó an fillteán assets atá aige.',
  search: 'Cuardaigh',
  searching: 'Ag cuardach…',
  found: (root: string) => `Aimsithe: ${root}`,
  notFound: (path: string) => `Níor aimsíodh aon chumraíocht den seanleagan san fhillteán ${path}.`,
  areasLegend: 'Cad atá le hiompórtáil',
  areaNames: {
    shortcuts: 'Aicearraí méarchláir',
    buttons: 'Cnaipí',
    fileTypes: 'Cineálacha comhad',
    search: 'Patrúin chuardaigh',
    tools: 'Uirlisí',
    colors: 'Scéimeanna dathanna',
    setup: 'Socruithe',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Aicearraí méarchláir (${os})`,
  toImport: (n: number) => `${n} le hiompórtáil`,
  conflicts: (n: number) => conflicts(n),
  skipped: (n: number) => `${n} nár aistríodh`,
  unchanged: (n: number) => `${n} gan athrú`,
  nothingNew: 'gan aon rud nua',
  notFoundArea: 'gan aimsiú',
  details: 'Sonraí',
  conflictsHeading: 'Coimhlintí',
  skippedHeading: 'Nár aistríodh',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – cuirtear in ionad d’iontrála féin é`,
  copied: (name: string) => `${name} – ann cheana, cuirtear leis mar chóip é`,
  changedSetting: (name: string) => `${name} – cuirtear in ionad do luacha féin é`,
  reasons: {
    table_navigation: 'baineann eochracha nascleanúna leis an liosta comhad anois',
    no_equivalent: 'níl an fheidhm seo ann a thuilleadh',
    unknown_action: 'gníomh anaithnid',
    never_fired: 'níor oibrigh sé riamh sa seanleagan',
    meta_key: 'úsáideann sé an eochair Windows',
    unknown_key: 'eochair anaithnid',
    removed: 'baineadh é sa seanleagan – fanann sé mar atá',
    too_many: 'an iomarca iontrálacha',
    old_script: 'úsáideann sé script ón seanleagan',
    invalid: 'iontráil neamhbhailí',
    not_applicable: 'gan ghá leis – osclaítear dialóga sa phríomhfhuinneog',
    too_big: 'tá an comhad rómhór',
    broken: 'tá an comhad neamhbhailí',
    unreadable: 'níorbh fhéidir an comhad a léamh',
    invalid_shortcut: 'aicearra neamhbhailí',
    reserved: 'aicearra in áirithe',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Tosaíonn uirlisí cláir – seiceáil iad tar éis na hiompórtála.',
  modeLegend: 'I gcás coimhlinte',
  merge: 'Cumaisc – is ag an iompórtáil atá an focal deiridh',
  replace: 'Ionadaigh m’iontrálacha féin sna réimsí roghnaithe',
  modeHelp:
    'Cuirtear scéimeanna dathanna leis i gcónaí. Uirlisí: le hionadú, coinnítear socrú an teirminéil.',
  backupsNote: 'Coinnítear cúltaca (.bak) in aice le gach comhad a athraítear.',
  importButton: 'Iompórtáil',
  close: 'Dún',
  confirmTitle: 'An tseanchumraíocht a iompórtáil?',
  confirmConflicts: (n: number) =>
    `Athrófar ${entries(n)} atá ann cheana (féach “Sonraí”). Coinnítear cúltacaí in aice leis na comhaid.`,
  confirmReplace:
    'Ionadú: caitear amach d’iontrálacha féin sna réimsí roghnaithe. Coinnítear cúltacaí in aice leis na comhaid.',
  importing: 'Á iompórtáil…',
  done: (areas: string) => `Iompórtáladh: ${areas}.`,
  doneNothing: 'Níor iompórtáladh aon rud.',
  backups: (n: number) => `Rinneadh ${backups(n)}.`,
  partFailed: (part: string, path: string) => `${part}: níorbh fhéidir é seo a scríobh (${path}).`,
  partSkipped: (part: string) =>
    `${part}: scipeáladh é seo – níorbh fhéidir an comhad atá ann a léamh nó baineann sé le leagan níos nuaí.`,
  sourceChanged:
    'Níor iompórtáladh uirlisí: d’athraigh comhad an tseanleagain tar éis an réamhamhairc – cuardaigh arís.',
  tooManyTools: 'Níor iompórtáladh uirlisí: bheadh an iomarca uirlisí ann (200 ar a mhéad).',
  valueRefused: (key: string) =>
    `Níor athraíodh ${key}: tá an luach iompórtáilte rómhór nó neamhbhailí.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: is le ${owner} an t-aicearra ${shortcut} – ní fhaigheann an uirlis aon aicearra`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Theip ar an iompórtáil: ${reason}`,
};
