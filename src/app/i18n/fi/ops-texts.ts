import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, errors, files as fileCount, folders, word } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopioi',
  move: 'Siirrä',
  entries,
  counting: 'lasketaan…',
  counted: (files: number, dirs: number, size: string) =>
    `${fileCount(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} ei luettavissa)`,
  to: 'Kohdekansio',
  suggestions: 'Ehdotukset',
  newName: 'Nimi kohdekansiossa',
  ifExists: 'Jos tiedosto on jo olemassa',
  conflictDefaults: {
    ask: 'Kysy',
    overwrite: 'Korvaa',
    skip: 'Ohita',
    overwriteIfNewer: 'Korvaa, jos uudempi',
    rename: 'Säilytä molemmat (uusi nimi)',
  },
  background: 'Suorita taustalla (muiden tehtävien rinnalla)',
  sameNames: (names: readonly string[]) =>
    `Eri kansioiden kohteilla on sama nimi (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – ne kohtaavat kohdekansiossa.`,
  sameNamesOverwrite:
    'Kun valittuna on ”Korvaa”, myöhempi kohde korvaa aiemman samannimisen kysymättä.',
  cancel: 'Peruuta',
  ctrlEnter: 'Ctrl/⌘+Enter aloittaa · Esc peruuttaa',
  targetIsFile: 'Kohde on tiedosto – valitse kansio.',
  sameFolder: 'Lähdekansio ja kohdekansio ovat samat – valitse toinen kansio tai uusi nimi.',
  sameFolderMulti: 'Lähdekansio ja kohdekansio ovat samat – valitse toinen kansio.',
  emptyTarget: 'Anna kohdekansio.',

  deleteTitle: 'Poista',
  deletePermanentTitle: 'Poista pysyvästi',
  deleteTrashMessage: (n: number) => `Siirretäänkö ${entries(n)} roskakoriin?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Poistetaanko ${num(n)} ${word(n, 'kohde', 'kohdetta')} pysyvästi${detail ? ` (${detail})` : ''}? Tätä ei voi kumota.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${word(files, 'tiedosto', 'tiedostoa')}, ${size}`,
  sizeUnknown: 'tuntematon – ei voitu laskea',
  noCountInArchive: 'ei lasketa arkistojen sisällä',
  trashHint: (n: number) =>
    n === 1 ? 'Voit palauttaa sen roskakorista.' : 'Voit palauttaa ne roskakorista.',
  moreEntries: (n: number) => `… ja ${n} muuta`,
  deleteSize: 'Koko',
  sizeAtLeast: (size: string) => `vähintään ${size}`,
  countedSoFar: (n: number) =>
    `laskettu toistaiseksi ${entries(n)} – laskenta jatkuu, voit silti poistaa`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${word(files, 'tiedosto', 'tiedostoa')}, ${num(dirs)} ${word(dirs, 'kansio', 'kansiota')}`,
  toTrash: 'Siirrä roskakoriin',
  deletePermanent: 'Poista pysyvästi',

  dangerTitle: 'Varoitus',
  danger: (d: Danger) =>
    d === 'root' ? 'aseman tai taltion juuri' : d === 'home' ? 'kotikansiosi' : 'järjestelmäkansio',
  dangerConfirm: 'Tiedän, mitä olen tekemässä – ota nämä polut mukaan',

  mkdirTitle: 'Luo kansio',
  mkdirLabel: 'Kansion nimi',
  mkdirHelp: 'a/b/c luo sisäkkäiset kansiot.',
  mkdirConfirm: 'Luo',
  createFileTitle: 'Luo tiedosto',
  createFileLabel: 'Tiedoston nimi',
  createFileConfirm: 'Luo',
  renameTitle: 'Nimeä uudelleen',
  renameLabel: 'Uusi nimi',
  renameConfirm: 'Nimeä uudelleen',
  renameAnyway: 'Nimeä silti uudelleen',
  currentName: 'Nykyinen nimi',
  emptyName: 'Anna nimi.',

  nothingSelected: 'Mitään ei ole valittu – valitse kohteita tai siirrä kohdistin kohteeseen.',
  noFolder: 'Tässä paneelissa ei ole kansiota.',
  oneEntry: 'Uudelleennimeäminen vaatii tasan yhden kohteen.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – lisätietoja kohdassa Tehtävät.`,
  failed: (title: string, message: string) => `${title} epäonnistui: ${message}`,
  otherPanel: 'Toinen paneeli',
  thisPanel: 'Tämä paneeli',
  tabGroup: 'Välilehti',
  favouriteGroup: 'Suosikki',
  recentGroup: 'Viimeisimmät',
  link: 'Luo linkki',
  linkConfirm: 'Luo linkki',
  linkName: 'Linkin nimi',
  relative: 'Suhteellinen linkki (toimii edelleen, kun lähde ja linkki siirretään yhdessä)',
  ifLinkExists: 'Jos nimi on jo olemassa',
  linkExists: {
    fail: 'Ilmoita virheestä (älä koskaan korvaa)',
    keepBoth: 'Säilytä molemmat (uusi nimi)',
  },
  linkFromArchive: 'Arkistossa oleviin kohteisiin ei voi luoda linkkiä – pura ne ensin.',
};
