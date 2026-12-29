import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number, shown: string | number = n) =>
  `${shown} ${n === 1 ? 'skedar' : 'skedarë'}`;

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopjo',
  move: 'Zhvendos',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elemente`),
  counting: 'po numërohet…',
  counted: (f: number, dirs: number, size: string) => `${files(f)}, ${dirs} dosje, ${size}`,
  unreadable: (n: number) => (n === 1 ? ' (1 nuk lexohet)' : ` (${n} nuk lexohen)`),
  to: 'Në dosjen',
  suggestions: 'Sugjerime',
  newName: 'Emri në dosjen e destinacionit',
  ifExists: 'Nëse një skedar ekziston',
  conflictDefaults: {
    ask: 'Pyet',
    overwrite: 'Mbishkruaj',
    skip: 'Kapërce',
    overwriteIfNewer: 'Mbishkruaj nëse është më i ri',
    rename: 'Mbaji të dy (emër i ri)',
  },
  background: 'Kryej në sfond (krahas detyrave të tjera)',
  sameNames: (names: readonly string[]) =>
    `Elemente nga dosje të ndryshme kanë të njëjtin emër (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – në dosjen e destinacionit ato përplasen.`,
  sameNamesOverwrite:
    'Me „Mbishkruaj“, një element i mëvonshëm e zëvendëson pa pyetur një të mëparshëm me të njëjtin emër.',
  cancel: 'Anulo',
  ctrlEnter: 'Ctrl/⌘+Enter nis · Esc anulon',
  targetIsFile: 'Destinacioni është skedar – zgjidhni një dosje.',
  sameFolder:
    'Dosja burim dhe dosja e destinacionit janë e njëjta – zgjidhni një dosje tjetër ose një emër të ri.',
  sameFolderMulti:
    'Dosja burim dhe dosja e destinacionit janë e njëjta – zgjidhni një dosje tjetër.',
  emptyTarget: 'Shkruani dosjen e destinacionit.',

  deleteTitle: 'Fshi',
  deletePermanentTitle: 'Fshi përgjithmonë',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Të zhvendoset 1 element në kosh?' : `Të zhvendosen ${n} elemente në kosh?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Të fshij përgjithmonë ${n === 1 ? '1 element' : `${num(n)} elemente`}${detail ? ` (${detail})` : ''}? Kjo nuk mund të zhbëhet.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'e panjohur – numërimi nuk u bë dot',
  noCountInArchive: 'brenda arkivave nuk numërohet',
  trashHint: (n: number) =>
    n === 1 ? 'Mund ta riktheni nga koshi.' : 'Mund t’i riktheni nga koshi.',
  moreEntries: (n: number) => (n === 1 ? '… dhe 1 tjetër' : `… dhe ${n} të tjera`),
  deleteSize: 'Madhësia',
  sizeAtLeast: (size: string) => `të paktën ${size}`,
  countedSoFar: (n: number) =>
    `Deri tani ${n === 1 ? 'u numërua 1 element' : `u numëruan ${n} elemente`} – numërimi vazhdon, mund të fshini gjithsesi`,
  filesAndDirs: (f: number, dirs: number) => `${files(f, num(f))}, ${num(dirs)} dosje`,
  toTrash: 'Zhvendos në kosh',
  deletePermanent: 'Fshi përgjithmonë',

  dangerTitle: 'Kujdes',
  danger: (d: Danger) =>
    d === 'root'
      ? 'rrënja e një disku ose vëllimi'
      : d === 'home'
        ? 'dosja juaj personale'
        : 'dosje sistemi',
  dangerConfirm: 'E di çfarë po bëj – përfshi këto shtigje',

  mkdirTitle: 'Krijo dosje',
  mkdirLabel: 'Emri i dosjes',
  mkdirHelp: 'a/b/c krijon dosje njëra brenda tjetrës.',
  mkdirConfirm: 'Krijo',
  createFileTitle: 'Krijo skedar',
  createFileLabel: 'Emri i skedarit',
  createFileConfirm: 'Krijo',
  renameTitle: 'Riemërto',
  renameLabel: 'Emri i ri',
  renameConfirm: 'Riemërto',
  renameAnyway: 'Riemërto gjithsesi',
  currentName: 'Emri aktual',
  emptyName: 'Shkruani një emër.',

  nothingSelected: 'Nuk është zgjedhur asgjë – shënoni elemente ose vendosni kursorin te një.',
  noFolder: 'Ky panel nuk shfaq asnjë dosje.',
  oneEntry: 'Për riemërtim duhet saktësisht një element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 gabim' : `${n} gabime`} – detajet te Detyrat.`,
  failed: (title: string, message: string) => `${title} – dështoi: ${message}`,
  otherPanel: 'Paneli tjetër',
  thisPanel: 'Ky panel',
  tabGroup: 'Skedë',
  favouriteGroup: 'E preferuar',
  recentGroup: 'E fundit',
  link: 'Krijo lidhje',
  linkConfirm: 'Krijo lidhje',
  linkName: 'Emri i lidhjes',
  relative: 'Lidhje relative (mbetet e vlefshme kur burimi dhe lidhja zhvendosen së bashku)',
  ifLinkExists: 'Nëse emri ekziston',
  linkExists: {
    fail: 'Raporto një gabim (mos zëvendëso kurrë)',
    keepBoth: 'Mbaji të dy (emër i ri)',
  },
  linkFromArchive:
    'Për elementet brenda një arkivi nuk mund të krijohen lidhje – më parë çpaketojini.',
};
