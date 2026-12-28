import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWordDat, errorWord, fileWord, folderWord, form } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Afrita',
  move: 'Færa',
  entries: (n: number) => `${n} atriði`,
  counting: 'tel…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${fileWord(files)}, ${dirs} ${folderWord(dirs)}, ${size}`,
  unreadable: (n: number) => ` (ekki hægt að lesa ${n})`,
  to: 'Í möppu',
  suggestions: 'Tillögur',
  newName: 'Nafn í áfangamöppunni',
  ifExists: 'Ef skrá er þegar til',
  conflictDefaults: {
    ask: 'Spyrja',
    overwrite: 'Skrifa yfir',
    skip: 'Sleppa',
    overwriteIfNewer: 'Skrifa yfir ef nýrri',
    rename: 'Halda báðum (nýtt nafn)',
  },
  background: 'Keyra í bakgrunni (samhliða öðrum verkum)',
  sameNames: (names: readonly string[]) =>
    `Atriði úr ólíkum möppum heita sama nafni (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – þau lenda saman í áfangamöppunni.`,
  sameNamesOverwrite:
    'Með „Skrifa yfir“ kemur síðara atriði í stað fyrra atriðis með sama nafni án þess að spurt sé.',
  cancel: 'Hætta við',
  ctrlEnter: 'Ctrl/⌘+Enter ræsir · Esc hættir við',
  targetIsFile: 'Áfangastaðurinn er skrá – veldu möppu.',
  sameFolder: 'Uppruna- og áfangamappa er sú sama – veldu aðra möppu eða nýtt nafn.',
  sameFolderMulti: 'Uppruna- og áfangamappa er sú sama – veldu aðra möppu.',
  emptyTarget: 'Sláðu inn áfangamöppu.',

  deleteTitle: 'Eyða',
  deletePermanentTitle: 'Eyða varanlega',
  deleteTrashMessage: (n: number) => `Færa ${n} atriði í ruslakörfuna?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Eyða ${num(n)} ${entryWordDat(n)} varanlega${detail ? ` (${detail})` : ''}? Ekki er hægt að afturkalla þetta.`,
  filesAndSize: (files: number, size: string) => `${num(files)} ${fileWord(files)}, ${size}`,
  sizeUnknown: 'óþekkt – ekki tókst að telja',
  noCountInArchive: 'ekki talið inni í safnskrám',
  trashHint: (n: number) =>
    n === 1
      ? 'Þú getur endurheimt það úr ruslakörfunni.'
      : 'Þú getur endurheimt þau úr ruslakörfunni.',
  moreEntries: (n: number) => `… og ${n} í viðbót`,
  deleteSize: 'Stærð',
  sizeAtLeast: (size: string) => `að minnsta kosti ${size}`,
  countedSoFar: (n: number) =>
    `${n} atriði ${form(n, { one: 'talið', other: 'talin' })} hingað til – talning stendur enn yfir, þú getur samt eytt`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${fileWord(files)}, ${num(dirs)} ${folderWord(dirs)}`,
  toTrash: 'Færa í ruslakörfu',
  deletePermanent: 'Eyða varanlega',

  dangerTitle: 'Varúð',
  danger: (d: Danger) =>
    d === 'root' ? 'rót drifs eða diskhluta' : d === 'home' ? 'heimamappan þín' : 'kerfismappa',
  dangerConfirm: 'Ég veit hvað ég er að gera – hafa þessar slóðir með',

  mkdirTitle: 'Búa til möppu',
  mkdirLabel: 'Heiti möppu',
  mkdirHelp: 'a/b/c býr til möppur hverja inni í annarri.',
  mkdirConfirm: 'Búa til',
  createFileTitle: 'Búa til skrá',
  createFileLabel: 'Skráarheiti',
  createFileConfirm: 'Búa til',
  renameTitle: 'Endurnefna',
  renameLabel: 'Nýtt nafn',
  renameConfirm: 'Endurnefna',
  renameAnyway: 'Endurnefna samt',
  currentName: 'Núverandi nafn',
  emptyName: 'Sláðu inn nafn.',

  nothingSelected: 'Ekkert valið – merktu atriði eða settu bendilinn á eitt.',
  noFolder: 'Þetta spjald sýnir enga möppu.',
  oneEntry: 'Til að endurnefna þarf nákvæmlega eitt atriði.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} ${errorWord(n)} – nánar undir Verk.`,
  failed: (title: string, message: string) => `${title} – mistókst: ${message}`,
  otherPanel: 'Hitt spjaldið',
  thisPanel: 'Þetta spjald',
  tabGroup: 'Flipi',
  favouriteGroup: 'Eftirlæti',
  recentGroup: 'Nýlegt',
  /** Links (design 031 E8). */
  link: 'Búa til tengil',
  linkConfirm: 'Búa til tengil',
  linkName: 'Heiti tengilsins',
  relative: 'Afstæður tengill (gildir áfram ef uppruni og tengill eru færðir saman)',
  ifLinkExists: 'Ef nafnið er þegar til',
  linkExists: {
    fail: 'Tilkynna villu (skipta aldrei út)',
    keepBoth: 'Halda báðum (nýtt nafn)',
  },
  linkFromArchive: 'Ekki er hægt að búa til tengla á atriði í safnskrá – afpakkaðu þeim fyrst.',
};
