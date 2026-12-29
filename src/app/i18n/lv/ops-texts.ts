import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, files as countFiles, folders, form } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopēt',
  move: 'Pārvietot',
  entries: (n: number) => entries(n),
  counting: 'skaita…',
  counted: (files: number, dirs: number, size: string) =>
    `${countFiles(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) =>
    ` (${n} ${form(n, { zero: 'nenolasāmu', one: 'nenolasāms', other: 'nenolasāmi' })})`,
  to: 'Uz mapi',
  suggestions: 'Ieteikumi',
  newName: 'Nosaukums mērķa mapē',
  ifExists: 'Ja fails jau pastāv',
  conflictDefaults: {
    ask: 'Jautāt',
    overwrite: 'Pārrakstīt',
    skip: 'Izlaist',
    overwriteIfNewer: 'Pārrakstīt, ja jaunāks',
    rename: 'Paturēt abus (jauns nosaukums)',
  },
  background: 'Izpildīt fonā (līdztekus citiem uzdevumiem)',
  sameNames: (names: readonly string[]) =>
    `Vienumiem no dažādām mapēm ir vienāds nosaukums (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – mērķa mapē tie saduras.`,
  sameNamesOverwrite:
    'Ar „Pārrakstīt” vēlāks vienums bez jautāšanas aizstāj agrāku vienumu, kuram ir tāds pats nosaukums.',
  cancel: 'Atcelt',
  ctrlEnter: 'Ctrl/⌘+Enter sāk · Esc atceļ',
  targetIsFile: 'Mērķis ir fails – izvēlieties mapi.',
  sameFolder:
    'Avota un mērķa mape ir viena un tā pati – izvēlieties citu mapi vai jaunu nosaukumu.',
  sameFolderMulti: 'Avota un mērķa mape ir viena un tā pati – izvēlieties citu mapi.',
  emptyTarget: 'Ievadiet mērķa mapi.',

  deleteTitle: 'Dzēst',
  deletePermanentTitle: 'Dzēst neatgriezeniski',
  deleteTrashMessage: (n: number) => `Vai pārvietot ${entriesAcc(n)} uz atkritni?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Vai neatgriezeniski dzēst ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? To nevar atsaukt.`,
  filesAndSize: (files: number, size: string) => `${countFiles(files, num(files))}, ${size}`,
  sizeUnknown: 'nav zināms – nevarēja saskaitīt',
  noCountInArchive: 'arhīvos netiek skaitīts',
  trashHint: (n: number) =>
    n === 1 ? 'To varat atjaunot no atkritnes.' : 'Tos varat atjaunot no atkritnes.',
  moreEntries: (n: number) => `… un vēl ${n}`,
  deleteSize: 'Lielums',
  sizeAtLeast: (size: string) => `vismaz ${size}`,
  countedSoFar: (n: number) =>
    `līdz šim saskaitīts: ${entries(n)} – skaitīšana turpinās, dzēst var jau tagad`,
  filesAndDirs: (files: number, dirs: number) =>
    `${countFiles(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Pārvietot uz atkritni',
  deletePermanent: 'Dzēst neatgriezeniski',

  dangerTitle: 'Uzmanību',
  danger: (d: Danger) =>
    d === 'root' ? 'diska vai sējuma sakne' : d === 'home' ? 'jūsu mājas mape' : 'sistēmas mape',
  dangerConfirm: 'Es zinu, ko daru – iekļaut šos ceļus',

  mkdirTitle: 'Izveidot mapi',
  mkdirLabel: 'Mapes nosaukums',
  mkdirHelp: 'a/b/c izveido ligzdotas mapes.',
  mkdirConfirm: 'Izveidot',
  createFileTitle: 'Izveidot failu',
  createFileLabel: 'Faila nosaukums',
  createFileConfirm: 'Izveidot',
  renameTitle: 'Pārdēvēt',
  renameLabel: 'Jaunais nosaukums',
  renameConfirm: 'Pārdēvēt',
  renameAnyway: 'Tik un tā pārdēvēt',
  currentName: 'Pašreizējais nosaukums',
  emptyName: 'Ievadiet nosaukumu.',

  nothingSelected:
    'Nekas nav izvēlēts – atzīmējiet vienumus vai novietojiet kursoru uz kāda no tiem.',
  noFolder: 'Šajā panelī nav parādīta mape.',
  oneEntry: 'Pārdēvēšanai vajadzīgs tieši viens vienums.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – detaļas skatiet „Uzdevumi”.`,
  failed: (title: string, message: string) => `${title} – neizdevās: ${message}`,
  otherPanel: 'Otrs panelis',
  thisPanel: 'Šis panelis',
  tabGroup: 'Cilne',
  favouriteGroup: 'Izlase',
  recentGroup: 'Nesenās',
  /** Links (design 031 E8). */
  link: 'Izveidot saiti',
  linkConfirm: 'Izveidot saiti',
  linkName: 'Saites nosaukums',
  relative: 'Relatīva saite (paliek derīga, ja avots un saite tiek pārvietoti kopā)',
  ifLinkExists: 'Ja nosaukums jau pastāv',
  linkExists: {
    fail: 'Ziņot par kļūdu (nekad neaizstāt)',
    keepBoth: 'Paturēt abus (jauns nosaukums)',
  },
  linkFromArchive: 'Arhīva vienumiem nevar izveidot saites – vispirms izpakojiet tos.',
};
