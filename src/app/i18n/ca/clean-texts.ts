import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetes`);

const files = (n: number) => (n === 1 ? '1 fitxer' : `${n} fitxers`);

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elements`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Neteja les carpetes – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} a ${where}`,
  profile: 'Perfil',
  profiles: {
    empty: 'Només les carpetes buides',
    release: 'Restes de llançaments',
    custom: 'Personalitzat',
  },
  profileHelp: {
    empty: 'Carpetes que no contenen res, o només .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Una carpeta que només conté restes d’un llançament (.nfo, .sfv, mostres…) se suprimeix sencera. Tota la resta és contingut i es conserva.',
    custom: 'Els vostres noms i patrons.',
  },
  rules: 'Regles',
  extras: (names: string) => `Extres: ${names}`,
  samples: (shapes: string, endings: string) => `Mostres: ${shapes} – només vídeos (${endings})`,
  loosened: 'més ampli que els valors per defecte',
  junkMax: 'Extres segons patró fins a (MiB)',
  sampleMax: 'Mostres fins a (MiB)',
  junkDirs:
    'També les carpetes que només contenen extres al costat del contingut (Sample/ al costat de la pel·lícula)',
  emptyDirs: 'Suprimeix les carpetes buides',
  junk: 'Considera buides les carpetes que només contenen',
  junkField: 'Noms o patrons de fitxers sobrers, com ara *.nfo (separats per ;)',
  patterns: 'Suprimeix els fitxers que coincideixen amb',
  patternsField: 'Patrons de nom de fitxer (* i ?, separats per ;)',
  listLabel: 'Carpetes',
  colFolder: 'Carpeta',
  colVerdict: 'Veredicte',
  colRemoves: 'Se suprimeix',
  colKeeps: 'Es conserva',
  verdict: {
    residue: 'restes',
    partial: 'en part',
    keep: 'es conserva',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `mostra més gran que ${limit}` : `${n} mostres més grans que ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extra més gran que ${limit}` : `${n} extres més grans que ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 element ocult' : `${n} elements ocults`),
  links: (n: number) => (n === 1 ? '1 enllaç' : `${n} enllaços`),
  blocked: (n: number) =>
    n === 1 ? '1 element que no es pot comprovar' : `${n} elements que no es poden comprovar`,
  junkKept: (n: number) =>
    n === 1
      ? '1 extra es conserva al costat del contingut'
      : `${n} extres es conserven al costat del contingut`,
  onlyExtras: (n: number) => (n === 1 ? 'només 1 extra' : `només ${n} extres`),
  danger: {
    root: 'l’arrel d’una unitat o d’un volum no se suprimeix mai',
    home: 'la vostra carpeta personal no se suprimeix mai',
    system: 'una carpeta del sistema no se suprimeix mai',
  },
  linkedRoot: 's’hi arriba per un enllaç – no se suprimeix mai sencera',
  ownFolder: 'la carpeta del panell mateix es conserva',
  incomplete: 'no s’hi ha cercat del tot',
  empty: 'buida',
  details: (name: string) => `Detalls – ${name}`,
  detailsNone: 'Detalls',
  colWhat: 'Què',
  colEntry: 'Element',
  colInfo: 'Motiu',
  goes: 'se suprimeix',
  stays: 'es conserva',
  wholeFolder: '(la carpeta mateixa)',
  kindDir: 'carpeta',
  kindFile: 'fitxer',
  emptyDir: 'carpeta buida',
  matchesPattern: 'coincideix amb el patró de supressió',
  junkInside: (n: number, size: string) =>
    n === 1 ? `amb 1 extra (${size})` : `amb ${n} extres (${size})`,
  keepReason: {
    content: 'contingut',
    tooLarge: (limit: string) => `extra més gran que ${limit}`,
    sampleTooLarge: (limit: string) => `mostra més gran que ${limit}`,
    hidden: 'ocult – no es toca mai',
    link: 'enllaç – no se segueix mai',
    unreadable: 'no es pot llegir',
    otherFs: 'un altre sistema de fitxers',
    special: 'fitxer especial',
    package: 'paquet – no s’obre mai',
  },
  moreKept: (n: number) => `… i ${entries(n)} més`,
  keysHelp:
    'Espai selecciona o desselecciona la carpeta · ↑ ↓ mouen el cursor · Enter fa la neteja',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', seleccionada' : ''}`,
  scanning: 'S’està cercant…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Es neteja 1 carpeta' : `Es netegen ${roots} carpetes`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? 's’ignora 1 fitxer marcat' : `s’ignoren ${n} fitxers marcats`,
  unreadable: (n: number) =>
    n === 1 ? '1 carpeta no es pot llegir' : `${n} carpetes no es poden llegir`,
  truncated:
    'La cerca s’ha aturat en arribar al límit: trieu una carpeta més petita per a la resta',
  nothing: 'No hi ha res per suprimir',
  noneSelected: 'No hi ha cap carpeta seleccionada',
  tryRelease:
    'Les carpetes no són buides. Si a dins només hi ha restes com ara fitxers .nfo o mostres, proveu el perfil «Restes de llançaments».',
  tryReleaseButton: 'Restes de llançaments',
  mode: 'Suprimeix',
  trash: 'movent a la paperera',
  permanent: 'permanentment',
  cancel: 'Cancel·la',
  delete: 'Neteja',
  deletePermanent: 'Suprimeix permanentment',
  noFolder: 'Aquest costat no mostra cap carpeta',
  failed: (msg: string) => `La neteja ha fallat: ${msg}`,
  withErrors: (n: number) =>
    n === 1
      ? 'Neteja acabada – 1 element s’ha deixat al seu lloc'
      : `Neteja acabada – ${n} elements s’han deixat al seu lloc`,
  doneTrash: (n: number, size: string) =>
    `Neteja feta: ${entries(n)} – ${size} moguts a la paperera`,
  donePermanent: (n: number, size: string) => `Neteja feta: ${entries(n)} – ${size} alliberats`,
};
