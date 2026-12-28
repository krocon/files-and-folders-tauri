import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Cerca duplicats',
  searchIn: 'Cerca a',
  markedFolders: (n: number) => (n === 1 ? '1 carpeta marcada' : `${n} carpetes marcades`),
  folders: (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetes`),
  compare: 'Iguals vol dir',
  compareContent: 'el mateix contingut (mida i després SHA-256)',
  compareSize: 'només la mateixa mida (ràpid, només és un indici)',
  sameName: 'i el mateix nom',
  minSize: 'Ignora els fitxers més petits que',
  hidden: 'Elements ocults',
  excludes: 'Exclou',
  maxFiles: 'Màx. de fitxers per comparar',
  find: 'Cerca',
  cancel: 'Cancel·la',
  invalidNumber: 'Introduïu un nombre.',
  tooLarge: (max: number) => `Com a màxim ${formatCount(max)}.`,
  noFolder: 'No hi ha cap carpeta on cercar.',
  header: 'Duplicats',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'grup' : 'grups'}, ${formatCount(files)} ${files === 1 ? 'fitxer' : 'fitxers'}, ${redundant} redundants`,
  scanning: (files: number) =>
    `s’està analitzant… ${formatCount(files)} ${files === 1 ? 'fitxer' : 'fitxers'}`,
  hashing: (done: string, total: string) => `s’estan comparant els continguts… ${done} de ${total}`,
  keep: 'Conserva:',
  keepNewest: 'el més recent',
  keepOldest: 'el més antic',
  keepFirst: 'el primer',
  keepTitle: 'Marca tots els fitxers de cada grup menys un: F8 suprimeix els marcats (paperera)',
  groupColumn: 'Grup',
  sizeOnlyHeader:
    'només la mateixa mida – continguts sense comparar, sense ajuda per a triar què es conserva',
  sizeOnlyDelete:
    'Aquests fitxers només tenen la mateixa mida: no se n’ha comparat el contingut i poden ser ben diferents.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Tots els fitxers d’1 grup de duplicats estan marcats: no en quedaria cap còpia.'
      : `Tots els fitxers de ${n} grups de duplicats estan marcats: no en quedaria cap còpia.`,
  mode: 'Cerca',
  modeExact: 'duplicats exactes (el mateix contingut)',
  modeImages: 'imatges semblants',
  modeComics: 'còmics semblants (.cbz, .cbr, .cb7)',
  names: 'Patrons de nom de fitxer',
  namesHint: 'p. ex. *.jpg;*.png – buit = tots',
  paranoid: 'compara també byte per byte (més lent)',
  similarity: 'Semblança',
  strict: 'estricta',
  loose: 'laxa',
  thresholdValue: (n: number) =>
    n === 1 ? 'pot diferir 1 de 64 bits' : `poden diferir ${n} de 64 bits`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC i AVIF no són compatibles',
  ruleSet: 'Després marca amb',
  ruleSetHint: 'només marca: no se suprimeix res abans que ho confirmeu',
  noRules: 'cap regla (no marca res)',
  builtIn: {
    copyNamesThenOldest: 'Descarta els fitxers amb nom de còpia; si no, conserva el més antic',
    oldest: 'Conserva el més antic',
    newest: 'Conserva el més recent',
    shortestPath: 'Conserva el camí més curt',
    resolution: 'Conserva la resolució més alta i després el fitxer més gran',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'imatges semblants'
      : mode === 'comics'
        ? 'còmics semblants'
        : 'exactes',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'no hi ha res marcat'
      : `suprimeix ${formatCount(files)} ${files === 1 ? 'fitxer' : 'fitxers'}, ${bytes} alliberats`,
  undecided: (n: number) =>
    n === 1 ? '1 grup sense decidir' : `${formatCount(n)} grups sense decidir`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 grup sense cap fitxer per conservar'
      : `${formatCount(n)} grups sense cap fitxer per conservar`,
  imaging: (done: number, total: number) =>
    `s’estan llegint les imatges… ${formatCount(done)} de ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF ${n === 1 ? 'omès' : 'omesos'}`,
  apply: 'Aplica',
  applyTitle: 'Marca les còpies segons les regles triades (substitueix les marques)',
  rulesButton: 'Regles…',
  deleteButton: 'Suprimeix…',
  deleteTitle: 'Suprimeix les còpies marcades; abans ho heu de confirmar (F8)',
  ruleSetLabel: 'Conjunt de regles',
  replaceManual: 'Voleu aplicar les regles i substituir les vostres marques?',
  decisionColumn: 'Decisió',
  decision: {
    keep: 'conserva',
    delete: 'suprimeix',
    same: 'mateix fitxer',
    spare: 'enllaç dur',
    undecided: 'sense decidir',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Un altre nom (enllaç dur) d’un fitxer d’aquest grup: és el mateix fitxer, no se suprimeix mai',
    spare: 'Aquest fitxer té altres noms (enllaços durs): suprimir aquest no alliberaria espai',
    undecided: 'Cap regla no ha distingit aquests fitxers: no hi ha res marcat',
  } as Record<string, string>,
  reasonManual: 'triat per vós',
  reasonLinks: 'té enllaços durs',
  sameFileNoMark:
    'És el mateix fitxer que un altre del grup (enllaç dur): suprimir-lo no allibera espai.',
  resolutionColumn: 'Píxels',
  pages: (n: number) => (n === 1 ? '1 pàgina' : `${formatCount(n)} pàgines`),
  distance: (n: number) =>
    n === 0 ? 'aspecte idèntic' : n === 1 ? '1 bit diferent' : `${n} bits diferents`,
  groupOf: (g: number, n: number) => `Grup ${formatCount(g)} de ${formatCount(n)}`,
  groupRegion: 'Fitxers del grup de duplicats sota el cursor',
  keepThis: 'Conserva aquest (Enter)',
  noGroup: 'Situeu el cursor en un duplicat per a veure’n el grup aquí.',
  rule: {
    oldest: 'fitxer més antic (modificació)',
    newest: 'fitxer més recent (modificació)',
    shortestName: 'nom més curt',
    longestName: 'nom més llarg',
    shortestPath: 'camí més curt',
    longestPath: 'camí més llarg',
    pathPattern: 'el camí coincideix amb un patró',
    inFolder: 'és en una carpeta',
    noCopySuffix: 'nom sense «còpia» (Kopie, copy, (1) …)',
    largerResolution: 'resolució més alta',
    largerFile: 'fitxer més gran',
    firstFound: 'trobat primer',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'més antic',
    newest: 'més recent',
    shortestName: 'nom més curt',
    longestName: 'nom més llarg',
    shortestPath: 'camí més curt',
    longestPath: 'camí més llarg',
    pathPattern: 'patró',
    inFolder: 'carpeta',
    noCopySuffix: 'sense nom de còpia',
    largerResolution: 'resolució',
    largerFile: 'fitxer més gran',
    firstFound: 'trobat primer',
  } as Record<string, string>,
  preferKeep: 'conserva aquests',
  preferDelete: 'suprimeix aquests',
  glob: 'Comodins',
  regex: 'Expressió regular',
  caseSensitive: 'Distingeix majúscules i minúscules',
  pattern: 'Patró',
  folder: 'Carpeta',
  folderFromOther: 'Carpeta de l’altre costat',
  ruleErrors: {
    emptyPattern: 'Regla {n}: introduïu un patró.',
    badRegex: 'Regla {n}: l’expressió regular no és vàlida.',
    noFolder: 'Regla {n}: trieu una carpeta.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'La regla {n} no és vàlida.').replace('{n}', String(n)),
  rulesTitle: 'Quin fitxer es conserva?',
  rulesIntro:
    'Les regles s’apliquen per ordre; decideix la primera que distingeix els fitxers d’un grup i les següents desfan els empats. Si no ho fa cap, el grup es queda sense marcar.',
  addRule: 'Afegeix una regla',
  removeRule: 'Elimina',
  moveUp: 'Amunt',
  moveDown: 'Avall',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'grup decidit' : 'grups decidits'}, ${formatCount(undecided)} sense decidir`,
  presetName: 'Desa com a',
  save: 'Desa',
  deletePreset: 'Suprimeix el conjunt',
  applyAndClose: 'Aplica',
  close: 'Tanca',
  rulesList: 'Regles',
  dedupeTitle: 'Suprimeix els duplicats',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'còpia' : 'còpies'} de ${formatCount(groups)} ${groups === 1 ? 'grup' : 'grups'} · s’alliberen ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – no se’n suprimeix res` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Què es fa amb les còpies',
  actionTrash: 'A la paperera',
  actionPermanent: 'Suprimeix permanentment',
  actionMove: 'Mou a una carpeta',
  moveTarget: (path: string) => `A: ${path}`,
  noMoveTarget: 'L’altre costat no mostra cap carpeta.',
  verifyContent: 'Just abans, cada còpia es compara byte per byte amb el fitxer que es conserva.',
  verifyUnchanged:
    'Just abans, es comprova que cada fitxer no hagi canviat des de la cerca. Els fitxers semblants no són iguals: mireu les imatges.',
  groupsTitle: 'Grups',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} de ${n}`,
  previous: 'Anterior',
  next: 'Següent',
  stays: 'es conserva',
  goes: 'se suprimeix',
  confirm: (n: number) => (n === 1 ? 'Suprimeix 1 còpia' : `Suprimeix ${formatCount(n)} còpies`),
  confirmMove: (n: number) => (n === 1 ? 'Mou 1 còpia' : `Mou ${formatCount(n)} còpies`),
  confirmPermanent: 'Segur que ho voleu suprimir permanentment?',
  nothingMarked: 'No hi ha cap còpia marcada: apliqueu les regles o marqueu còpies primer.',
  dedupeFinished: (title: string, n: number) =>
    n === 1
      ? `${title}: 1 fitxer s’ha deixat com estava – vegeu Tasques.`
      : `${title}: ${formatCount(n)} fitxers s’han deixat com estaven – vegeu Tasques.`,
};
