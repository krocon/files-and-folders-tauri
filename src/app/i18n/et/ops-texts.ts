import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const fileWord = (n: number) => (n === 1 ? 'fail' : 'faili');
const dirWord = (n: number) => (n === 1 ? 'kaust' : 'kausta');
const entryWord = (n: number) => (n === 1 ? 'kirje' : 'kirjet');

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopeeri',
  move: 'Teisalda',
  entries: (n: number) => `${n} ${entryWord(n)}`,
  counting: 'loendamine…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${fileWord(files)}, ${dirs} ${dirWord(dirs)}, ${size}`,
  unreadable: (n: number) => ` (loetamatuid: ${n})`,
  to: 'Sihtkaust',
  suggestions: 'Soovitused',
  newName: 'Nimi sihtkaustas',
  ifExists: 'Kui fail on juba olemas',
  conflictDefaults: {
    ask: 'Küsi',
    overwrite: 'Kirjuta üle',
    skip: 'Jäta vahele',
    overwriteIfNewer: 'Kirjuta üle, kui uuem',
    rename: 'Säilita mõlemad (uus nimi)',
  },
  background: 'Käivita taustal (teiste tegumite kõrval)',
  sameNames: (names: readonly string[]) =>
    `Eri kaustade kirjetel on sama nimi (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – sihtkaustas satuvad need kokku.`,
  sameNamesOverwrite:
    'Valikuga „Kirjuta üle” asendab hilisem kirje varasema samanimelise ilma küsimata.',
  cancel: 'Loobu',
  ctrlEnter: 'Ctrl/⌘+Enter alustab · Esc loobub',
  targetIsFile: 'Siht on fail – valige kaust.',
  sameFolder: 'Lähte- ja sihtkaust on samad – valige teine kaust või uus nimi.',
  sameFolderMulti: 'Lähte- ja sihtkaust on samad – valige teine kaust.',
  emptyTarget: 'Sisestage sihtkaust.',

  deleteTitle: 'Kustutamine',
  deletePermanentTitle: 'Jäädav kustutamine',
  deleteTrashMessage: (n: number) => `Kas teisaldada ${n} ${entryWord(n)} prügikasti?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Kas kustutada ${n === 1 ? '1 kirje' : `${num(n)} kirjet`} jäädavalt${detail ? ` (${detail})` : ''}? Seda ei saa tagasi võtta.`,
  filesAndSize: (files: number, size: string) => `${num(files)} ${fileWord(files)}, ${size}`,
  sizeUnknown: 'teadmata – loendamine ei õnnestunud',
  noCountInArchive: 'arhiivides ei loendata',
  trashHint: (n: number) =>
    n === 1 ? 'Saate selle prügikastist taastada.' : 'Saate need prügikastist taastada.',
  moreEntries: (n: number) => `… ja veel ${n}`,
  deleteSize: 'Suurus',
  sizeAtLeast: (size: string) => `vähemalt ${size}`,
  countedSoFar: (n: number) =>
    `seni loendatud ${n} ${entryWord(n)} – loendamine kestab, kuid võite siiski kustutada`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${fileWord(files)}, ${num(dirs)} ${dirWord(dirs)}`,
  toTrash: 'Teisalda prügikasti',
  deletePermanent: 'Kustuta jäädavalt',

  dangerTitle: 'Ettevaatust',
  danger: (d: Danger) =>
    d === 'root' ? 'draivi või köite juurkaust' : d === 'home' ? 'teie kodukaust' : 'süsteemikaust',
  dangerConfirm: 'Tean, mida teen – kaasa ka need asukohad',

  mkdirTitle: 'Kausta loomine',
  mkdirLabel: 'Kausta nimi',
  mkdirHelp: 'a/b/c loob üksteise sees olevad kaustad.',
  mkdirConfirm: 'Loo',
  createFileTitle: 'Faili loomine',
  createFileLabel: 'Faili nimi',
  createFileConfirm: 'Loo',
  renameTitle: 'Ümbernimetamine',
  renameLabel: 'Uus nimi',
  renameConfirm: 'Nimeta ümber',
  renameAnyway: 'Nimeta ikkagi ümber',
  currentName: 'Praegune nimi',
  emptyName: 'Sisestage nimi.',

  nothingSelected: 'Midagi pole valitud – märkige kirjed või viige kursor mõnele kirjele.',
  noFolder: 'See paneel ei näita ühtegi kausta.',
  oneEntry: 'Ümbernimetamiseks peab olema valitud täpselt üks kirje.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} viga – üksikasjad on tegumite loendis.`,
  failed: (title: string, message: string) => `${title} – nurjus: ${message}`,
  otherPanel: 'Teine paneel',
  thisPanel: 'See paneel',
  tabGroup: 'Vahekaart',
  favouriteGroup: 'Lemmik',
  recentGroup: 'Hiljutine',
  link: 'Lingi loomine',
  linkConfirm: 'Loo link',
  linkName: 'Lingi nimi',
  relative: 'Suhteline link (jääb kehtima, kui allikas ja link teisaldatakse koos)',
  ifLinkExists: 'Kui nimi on juba olemas',
  linkExists: {
    fail: 'Teata veast (ära kunagi asenda)',
    keepBoth: 'Säilita mõlemad (uus nimi)',
  },
  linkFromArchive: 'Arhiivi sees olevaid kirjeid ei saa linkida – pakkige need enne lahti.',
};
