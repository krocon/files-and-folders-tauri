import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, errors, files as filesOf, folders } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Ikkopja',
  move: 'Mexxi',
  entries: (n: number) => entries(n),
  counting: 'qed jgħodd…',
  counted: (files: number, dirs: number, size: string) =>
    `${filesOf(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => (n === 1 ? ' (1 ma jinqarax)' : ` (${n} ma jinqrawx)`),
  to: 'Fil-folder',
  suggestions: 'Suġġerimenti',
  newName: 'Isem fil-folder tad-destinazzjoni',
  ifExists: 'Jekk fajl diġà jeżisti',
  conflictDefaults: {
    ask: 'Staqsi',
    overwrite: 'Ikteb fuqu',
    skip: 'Aqbeż',
    overwriteIfNewer: 'Ikteb fuqu jekk aktar riċenti',
    rename: 'Żomm it-tnejn (isem ġdid)',
  },
  background: 'Ħaddem fl-isfond (flimkien ma’ kompiti oħra)',
  sameNames: (names: readonly string[]) =>
    `Elementi minn folders differenti għandhom l-istess isem (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – fil-folder tad-destinazzjoni jiltaqgħu.`,
  sameNamesOverwrite:
    'B’“Ikteb fuqu”, element li jiġi wara jissostitwixxi wieħed ta’ qablu bl-istess isem mingħajr ma jistaqsi.',
  cancel: 'Ikkanċella',
  ctrlEnter: 'Ctrl/⌘+Enter jibda · Esc jikkanċella',
  targetIsFile: 'Id-destinazzjoni hija fajl – agħżel folder.',
  sameFolder:
    'Il-folder tas-sors u dak tad-destinazzjoni huma l-istess – agħżel folder ieħor jew isem ġdid.',
  sameFolderMulti:
    'Il-folder tas-sors u dak tad-destinazzjoni huma l-istess – agħżel folder ieħor.',
  emptyTarget: 'Daħħal folder tad-destinazzjoni.',

  deleteTitle: 'Ħassar',
  deletePermanentTitle: 'Ħassar b’mod permanenti',
  deleteTrashMessage: (n: number) => `Tmexxi ${entries(n)} fil-landa taż-żibel?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Tħassar ${entries(n, num(n))} b’mod permanenti${detail ? ` (${detail})` : ''}? Dan ma jistax jitreġġa’ lura.`,
  filesAndSize: (files: number, size: string) => `${filesOf(files, num(files))}, ${size}`,
  sizeUnknown: 'mhux magħruf – ma setax jingħadd',
  noCountInArchive: 'ma jingħaddx ġewwa arkivji',
  trashHint: (n: number) =>
    n === 1 ? 'Tista’ ġġibu lura mil-landa taż-żibel.' : 'Tista’ ġġibhom lura mil-landa taż-żibel.',
  moreEntries: (n: number) => (n === 1 ? '… u 1 ieħor' : `… u ${n} oħra`),
  deleteSize: 'Daqs',
  sizeAtLeast: (size: string) => `mill-inqas ${size}`,
  countedSoFar: (n: number) =>
    `${n === 1 ? '1 element magħdud' : `${entries(n)} magħduda`} s’issa – għadu jgħodd, xorta tista’ tħassar`,
  filesAndDirs: (files: number, dirs: number) =>
    `${filesOf(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Mexxi fil-landa taż-żibel',
  deletePermanent: 'Ħassar b’mod permanenti',

  dangerTitle: 'Attenzjoni',
  danger: (d: Danger) =>
    d === 'root'
      ? 'l-għerq ta’ drive jew volum'
      : d === 'home'
        ? 'il-folder personali tiegħek'
        : 'folder tas-sistema',
  dangerConfirm: 'Naf x’qed nagħmel – inkludi dawn il-mogħdijiet',

  mkdirTitle: 'Oħloq folder',
  mkdirLabel: 'Isem tal-folder',
  mkdirHelp: 'a/b/c joħloq folders wieħed ġewwa l-ieħor.',
  mkdirConfirm: 'Oħloq',
  createFileTitle: 'Oħloq fajl',
  createFileLabel: 'Isem tal-fajl',
  createFileConfirm: 'Oħloq',
  renameTitle: 'Biddel l-isem',
  renameLabel: 'Isem ġdid',
  renameConfirm: 'Biddel l-isem',
  renameAnyway: 'Biddel l-isem xorta waħda',
  currentName: 'Isem attwali',
  emptyName: 'Daħħal isem.',

  nothingSelected: 'Xejn magħżul – immarka elementi jew poġġi l-kursur fuq wieħed.',
  noFolder: 'Dan il-pannell ma juri l-ebda folder.',
  oneEntry: 'Biex tbiddel l-isem trid tagħżel eżattament element wieħed.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – id-dettalji f’Kompiti.`,
  failed: (title: string, message: string) => `${title} – ma rnexxiex: ${message}`,
  otherPanel: 'Pannell ieħor',
  thisPanel: 'Dan il-pannell',
  tabGroup: 'Tab',
  favouriteGroup: 'Favorit',
  recentGroup: 'Riċenti',
  link: 'Oħloq link',
  linkConfirm: 'Oħloq link',
  linkName: 'Isem tal-link',
  relative: 'Link relattiv (jibqa’ validu meta s-sors u l-link jitmexxew flimkien)',
  ifLinkExists: 'Jekk l-isem diġà jeżisti',
  linkExists: {
    fail: 'Irrapporta żball (qatt ma tissostitwixxi)',
    keepBoth: 'Żomm it-tnejn (isem ġdid)',
  },
  linkFromArchive: 'Ma jistgħux jinħolqu links għal elementi ġewwa arkivju – l-ewwel estrattahom.',
};
