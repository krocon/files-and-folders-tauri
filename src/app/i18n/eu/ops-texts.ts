import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => (n === 1 ? 'fitxategi 1' : `${num(n)} fitxategi`);
const dirs = (n: number) => (n === 1 ? 'karpeta 1' : `${num(n)} karpeta`);

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiatu',
  move: 'Eraman',
  entries: (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`),
  counting: 'zenbatzen…',
  counted: (f: number, d: number, size: string) =>
    `${f === 1 ? 'fitxategi 1' : `${f} fitxategi`}, ${d === 1 ? 'karpeta 1' : `${d} karpeta`}, ${size}`,
  unreadable: (n: number) => ` (irakurri ezin direnak: ${n})`,
  to: 'Helburu-karpeta',
  suggestions: 'Iradokizunak',
  newName: 'Izena helburu-karpetan',
  ifExists: 'Fitxategia lehendik badago',
  conflictDefaults: {
    ask: 'Galdetu',
    overwrite: 'Gainidatzi',
    skip: 'Saltatu',
    overwriteIfNewer: 'Gainidatzi berriagoa bada',
    rename: 'Mantendu biak (izen berria)',
  },
  background: 'Exekutatu atzeko planoan (beste atazen aldamenean)',
  sameNames: (names: readonly string[]) =>
    `Karpeta desberdinetako sarrerek izen bera dute (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – helburu-karpetan elkarrekin topo egiten dute.`,
  sameNamesOverwrite:
    '“Gainidatzi” aukerarekin, geroagoko sarrera batek izen bereko aurrekoa ordezten du galdetu gabe.',
  cancel: 'Utzi',
  ctrlEnter: 'Ctrl/⌘+Enter: hasi · Esc: utzi',
  targetIsFile: 'Helburua fitxategi bat da – aukeratu karpeta bat.',
  sameFolder:
    'Iturburu-karpeta eta helburu-karpeta bera dira – aukeratu beste karpeta bat edo izen berri bat.',
  sameFolderMulti: 'Iturburu-karpeta eta helburu-karpeta bera dira – aukeratu beste karpeta bat.',
  emptyTarget: 'Idatzi helburu-karpeta.',

  deleteTitle: 'Ezabatu',
  deletePermanentTitle: 'Ezabatu betiko',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Sarrera 1 zakarrontzira eraman?' : `${n} sarrera zakarrontzira eraman?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `${n === 1 ? 'Sarrera 1' : `${num(n)} sarrera`}${detail ? ` (${detail})` : ''} betiko ezabatu? Hau ezin da desegin.`,
  filesAndSize: (f: number, size: string) => `${files(f)}, ${size}`,
  sizeUnknown: 'ezezaguna – ezin izan da zenbatu',
  noCountInArchive: 'artxiboen barruan ez da zenbatzen',
  trashHint: (n: number) =>
    n === 1 ? 'Zakarrontzitik berreskura dezakezu.' : 'Zakarrontzitik berreskura ditzakezu.',
  moreEntries: (n: number) => `… eta beste ${n}`,
  deleteSize: 'Tamaina',
  sizeAtLeast: (size: string) => `gutxienez ${size}`,
  countedSoFar: (n: number) =>
    `${n === 1 ? 'sarrera 1 zenbatu da' : `${n} sarrera zenbatu dira`} orain arte – zenbatzen jarraitzen da, hala ere ezaba dezakezu`,
  filesAndDirs: (f: number, d: number) => `${files(f)}, ${dirs(d)}`,
  toTrash: 'Eraman zakarrontzira',
  deletePermanent: 'Ezabatu betiko',

  dangerTitle: 'Kontuz',
  danger: (d: Danger) =>
    d === 'root'
      ? 'unitatearen edo bolumenaren erroa'
      : d === 'home'
        ? 'zure karpeta nagusia'
        : 'sistemaren karpeta',
  dangerConfirm: 'Badakit zer egiten ari naizen – sartu bide-izen hauek ere',

  mkdirTitle: 'Sortu karpeta',
  mkdirLabel: 'Karpeta-izena',
  mkdirHelp: 'a/b/c idatziz gero, habiaratutako karpetak sortzen dira.',
  mkdirConfirm: 'Sortu',
  createFileTitle: 'Sortu fitxategia',
  createFileLabel: 'Fitxategi-izena',
  createFileConfirm: 'Sortu',
  renameTitle: 'Berrizendatu',
  renameLabel: 'Izen berria',
  renameConfirm: 'Berrizendatu',
  renameAnyway: 'Berrizendatu hala ere',
  currentName: 'Uneko izena',
  emptyName: 'Idatzi izen bat.',

  nothingSelected: 'Ez da ezer hautatu – markatu sarrerak edo jarri kurtsorea batean.',
  noFolder: 'Panel honek ez du karpetarik erakusten.',
  oneEntry: 'Berrizendatzeko, sarrera bakar bat behar da zehazki.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? 'errore 1' : `${n} errore`} – xehetasunak Atazak zerrendan.`,
  failed: (title: string, message: string) => `${title} – huts egin du: ${message}`,
  otherPanel: 'Beste panela',
  thisPanel: 'Panel hau',
  tabGroup: 'Fitxa',
  favouriteGroup: 'Gogokoa',
  recentGroup: 'Azkenak',
  /** Links (design 031 E8). */
  link: 'Sortu esteka',
  linkConfirm: 'Sortu esteka',
  linkName: 'Estekaren izena',
  relative:
    'Esteka erlatiboa (baliozkoa izaten jarraitzen du iturburua eta esteka elkarrekin eramaten badira)',
  ifLinkExists: 'Izena lehendik badago',
  linkExists: {
    fail: 'Eman errore baten berri (inoiz ez ordeztu)',
    keepBoth: 'Mantendu biak (izen berria)',
  },
  linkFromArchive: 'Artxibo baten barruko sarrerak ezin dira estekatu – despaketatu lehenik.',
};
