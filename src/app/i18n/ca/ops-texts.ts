import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elements`);

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copia',
  move: 'Mou',
  entries: (n: number) => entries(n),
  counting: 's’està comptant…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'fitxer' : 'fitxers'}, ${dirs} ${dirs === 1 ? 'carpeta' : 'carpetes'}, ${size}`,
  unreadable: (n: number) => ` (${n} ${n === 1 ? 'no llegible' : 'no llegibles'})`,
  to: 'A la carpeta',
  suggestions: 'Suggeriments',
  newName: 'Nom a la carpeta de destinació',
  ifExists: 'Si un fitxer ja existeix',
  conflictDefaults: {
    ask: 'Pregunta',
    overwrite: 'Sobreescriu',
    skip: 'Omet',
    overwriteIfNewer: 'Sobreescriu si és més recent',
    rename: 'Conserva tots dos (nom nou)',
  },
  background: 'Executa en segon pla (al costat d’altres tasques)',
  sameNames: (names: readonly string[]) =>
    `Hi ha elements de carpetes diferents amb el mateix nom (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}): a la carpeta de destinació coincideixen.`,
  sameNamesOverwrite:
    'Amb «Sobreescriu», un element posterior substitueix sense preguntar un d’anterior amb el mateix nom.',
  cancel: 'Cancel·la',
  ctrlEnter: 'Ctrl/⌘+Enter inicia · Esc cancel·la',
  targetIsFile: 'La destinació és un fitxer: trieu una carpeta.',
  sameFolder:
    'Les carpetes d’origen i de destinació són la mateixa: trieu una altra carpeta o un nom nou.',
  sameFolderMulti: 'Les carpetes d’origen i de destinació són la mateixa: trieu una altra carpeta.',
  emptyTarget: 'Introduïu una carpeta de destinació.',

  deleteTitle: 'Suprimeix',
  deletePermanentTitle: 'Suprimeix permanentment',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Voleu moure 1 element a la paperera?' : `Voleu moure ${n} elements a la paperera?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Voleu suprimir ${n === 1 ? '1 element' : `${num(n)} elements`} permanentment${detail ? ` (${detail})` : ''}? Aquesta acció no es pot desfer.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'fitxer' : 'fitxers'}, ${size}`,
  sizeUnknown: 'desconeguda – no s’ha pogut comptar',
  noCountInArchive: 'no es compta dins dels arxius',
  trashHint: (n: number) =>
    n === 1 ? 'El podeu restaurar des de la paperera.' : 'Els podeu restaurar des de la paperera.',
  moreEntries: (n: number) => `… i ${n} més`,
  deleteSize: 'Mida',
  sizeAtLeast: (size: string) => `almenys ${size}`,
  countedSoFar: (n: number) =>
    `${n === 1 ? '1 element comptat' : `${n} elements comptats`} fins ara – encara s’està comptant, podeu suprimir igualment`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'fitxer' : 'fitxers'}, ${num(dirs)} ${dirs === 1 ? 'carpeta' : 'carpetes'}`,
  toTrash: 'Mou a la paperera',
  deletePermanent: 'Suprimeix permanentment',

  dangerTitle: 'Atenció',
  danger: (d: Danger) =>
    d === 'root'
      ? 'arrel d’una unitat o d’un volum'
      : d === 'home'
        ? 'la vostra carpeta personal'
        : 'carpeta del sistema',
  dangerConfirm: 'Sé què estic fent: inclou aquests camins',

  mkdirTitle: 'Crea una carpeta',
  mkdirLabel: 'Nom de la carpeta',
  mkdirHelp: 'a/b/c crea carpetes imbricades.',
  mkdirConfirm: 'Crea',
  createFileTitle: 'Crea un fitxer',
  createFileLabel: 'Nom del fitxer',
  createFileConfirm: 'Crea',
  renameTitle: 'Canvia el nom',
  renameLabel: 'Nom nou',
  renameConfirm: 'Canvia el nom',
  renameAnyway: 'Canvia el nom igualment',
  currentName: 'Nom actual',
  emptyName: 'Introduïu un nom.',

  nothingSelected: 'No hi ha res seleccionat: marqueu elements o situeu el cursor en un.',
  noFolder: 'Aquest panell no mostra cap carpeta.',
  oneEntry: 'Per a canviar el nom cal exactament un element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 error' : `${n} errors`} – detalls a Tasques.`,
  failed: (title: string, message: string) => `${title}: ha fallat. ${message}`,
  otherPanel: 'Altre panell',
  thisPanel: 'Aquest panell',
  tabGroup: 'Pestanya',
  favouriteGroup: 'Preferit',
  recentGroup: 'Recent',
  link: 'Crea un enllaç',
  linkConfirm: 'Crea l’enllaç',
  linkName: 'Nom de l’enllaç',
  relative: 'Enllaç relatiu (continua sent vàlid si l’origen i l’enllaç es mouen junts)',
  ifLinkExists: 'Si el nom ja existeix',
  linkExists: {
    fail: 'Informa d’un error (no substitueix mai)',
    keepBoth: 'Conserva tots dos (nom nou)',
  },
  linkFromArchive: 'Els elements de dins d’un arxiu no es poden enllaçar: descomprimiu-los primer.',
};
