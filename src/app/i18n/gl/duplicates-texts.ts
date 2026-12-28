import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Buscar duplicados',
  searchIn: 'Buscar en',
  markedFolders: (n: number) => (n === 1 ? '1 cartafol marcado' : `${n} cartafoles marcados`),
  folders: (n: number) => (n === 1 ? '1 cartafol' : `${n} cartafoles`),
  compare: 'Son iguais se teñen',
  compareContent: 'o mesmo contido (tamaño e despois SHA-256)',
  compareSize: 'só o mesmo tamaño (rápido, só un indicio)',
  sameName: 'e o mesmo nome',
  minSize: 'Ignorar os ficheiros de menos de',
  hidden: 'Entradas ocultas',
  excludes: 'Excluír',
  maxFiles: 'Máx. de ficheiros para comparar',
  find: 'Buscar',
  cancel: 'Cancelar',
  invalidNumber: 'Introduza un número.',
  tooLarge: (max: number) => `Como máximo ${formatCount(max)}.`,
  noFolder: 'Non hai ningún cartafol onde buscar.',
  header: 'Duplicados',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'grupo' : 'grupos'}, ${formatCount(files)} ficheiros, ${redundant} redundantes`,
  scanning: (files: number) =>
    `analizando… ${formatCount(files)} ${files === 1 ? 'ficheiro' : 'ficheiros'}`,
  hashing: (done: string, total: string) => `comparando os contidos… ${done} de ${total}`,
  keep: 'Conservar:',
  keepNewest: 'o máis recente',
  keepOldest: 'o máis antigo',
  keepFirst: 'o primeiro',
  keepTitle: 'Marca todos os ficheiros de cada grupo menos un; F8 elimina os marcados (papeleira)',
  groupColumn: 'Grupo',
  sizeOnlyHeader: 'só o mesmo tamaño – os contidos non se compararon, non se propón que conservar',
  sizeOnlyDelete:
    'Estes ficheiros só teñen o mesmo tamaño: os seus contidos non se compararon e ben poden ser distintos.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Todos os ficheiros de 1 grupo de duplicados están marcados: non quedaría ningunha copia.'
      : `Todos os ficheiros de ${n} grupos de duplicados están marcados: non quedaría ningunha copia deles.`,
  mode: 'Buscar',
  modeExact: 'duplicados exactos (mesmo contido)',
  modeImages: 'imaxes semellantes',
  modeComics: 'cómics semellantes (.cbz, .cbr, .cb7)',
  names: 'Patróns de nomes de ficheiro',
  namesHint: 'p. ex. *.jpg;*.png – baleiro = todos',
  paranoid: 'comparar tamén byte a byte (máis lento)',
  similarity: 'Semellanza',
  strict: 'estrita',
  loose: 'laxa',
  thresholdValue: (n: number) =>
    n === 1 ? 'pode diferir 1 de 64 bits' : `poden diferir ${n} de 64 bits`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC e AVIF non son compatibles',
  ruleSet: 'Despois marcar con',
  ruleSetHint: 'só marca: non se elimina nada antes de que o confirme',
  noRules: 'sen regras (non marcar nada)',
  builtIn: {
    copyNamesThenOldest: 'Fóra os ficheiros con nome de copia; se non, conservar o máis antigo',
    oldest: 'Conservar o máis antigo',
    newest: 'Conservar o máis recente',
    shortestPath: 'Conservar a ruta máis curta',
    resolution: 'Conservar a resolución máis alta e despois o ficheiro máis grande',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'imaxes semellantes'
      : mode === 'comics'
        ? 'cómics semellantes'
        : 'exactos',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'nada marcado'
      : `eliminar ${formatCount(files)} ${files === 1 ? 'ficheiro' : 'ficheiros'}, libera ${bytes}`,
  undecided: (n: number) =>
    n === 1 ? '1 grupo sen decidir' : `${formatCount(n)} grupos sen decidir`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 grupo sen ningún ficheiro que conservar'
      : `${formatCount(n)} grupos sen ningún ficheiro que conservar`,
  imaging: (done: number, total: number) =>
    `lendo as imaxes… ${formatCount(done)} de ${formatCount(total)}`,
  unsupported: (n: number) =>
    n === 1 ? 'omitido 1 HEIC/AVIF' : `omitidos ${formatCount(n)} HEIC/AVIF`,
  apply: 'Aplicar',
  applyTitle: 'Marcar as copias segundo as regras escollidas (substitúe as marcas)',
  rulesButton: 'Regras…',
  deleteButton: 'Eliminar…',
  deleteTitle: 'Eliminar as copias marcadas; antes pídese confirmación (F8)',
  ruleSetLabel: 'Conxunto de regras',
  replaceManual: 'Aplicar as regras e substituír as súas propias marcas?',
  decisionColumn: 'Decisión',
  decision: {
    keep: 'conservar',
    delete: 'eliminar',
    same: 'mesmo ficheiro',
    spare: 'ligazón dura',
    undecided: 'sen decidir',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Outro nome (ligazón dura) dun ficheiro deste grupo: o mesmo ficheiro, nunca se elimina',
    spare: 'Este ficheiro ten outros nomes (ligazóns duras): eliminar este non liberaría nada',
    undecided: 'Ningunha regra distinguiu estes ficheiros: non se marca nada',
  } as Record<string, string>,
  reasonManual: 'decidido por vostede',
  reasonLinks: 'ten ligazóns duras',
  sameFileNoMark: 'É o mesmo ficheiro ca outro do grupo (ligazón dura): eliminalo non libera nada.',
  resolutionColumn: 'Píxeles',
  pages: (n: number) => (n === 1 ? '1 páxina' : `${formatCount(n)} páxinas`),
  distance: (n: number) =>
    n === 0 ? 'aspecto idéntico' : n === 1 ? 'difire 1 bit' : `difiren ${n} bits`,
  groupOf: (g: number, n: number) => `Grupo ${formatCount(g)} de ${formatCount(n)}`,
  groupRegion: 'Ficheiros do grupo de duplicados no cursor',
  keepThis: 'Conservar este (Enter)',
  noGroup: 'Poña o cursor nun duplicado para ver aquí o seu grupo.',
  rule: {
    oldest: 'ficheiro máis antigo (modificación)',
    newest: 'ficheiro máis recente (modificación)',
    shortestName: 'nome máis curto',
    longestName: 'nome máis longo',
    shortestPath: 'ruta máis curta',
    longestPath: 'ruta máis longa',
    pathPattern: 'a ruta coincide cun patrón',
    inFolder: 'está nun cartafol',
    noCopySuffix: 'nome sen «copia» (Kopie, copy, (1) …)',
    largerResolution: 'maior resolución',
    largerFile: 'ficheiro máis grande',
    firstFound: 'atopado primeiro',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'máis antigo',
    newest: 'máis recente',
    shortestName: 'nome máis curto',
    longestName: 'nome máis longo',
    shortestPath: 'ruta máis curta',
    longestPath: 'ruta máis longa',
    pathPattern: 'patrón',
    inFolder: 'cartafol',
    noCopySuffix: 'sen nome de copia',
    largerResolution: 'resolución',
    largerFile: 'ficheiro máis grande',
    firstFound: 'atopado primeiro',
  } as Record<string, string>,
  preferKeep: 'conservar estes',
  preferDelete: 'eliminar estes',
  glob: 'Comodíns (glob)',
  regex: 'Expresión regular',
  caseSensitive: 'Distinguir maiúsculas de minúsculas',
  pattern: 'Patrón',
  folder: 'Cartafol',
  folderFromOther: 'Cartafol do outro lado',
  ruleErrors: {
    emptyPattern: 'Regra {n}: introduza un patrón.',
    badRegex: 'Regra {n}: a expresión regular non é válida.',
    noFolder: 'Regra {n}: escolla un cartafol.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'A regra {n} non é válida.').replace('{n}', String(n)),
  rulesTitle: 'Que ficheiro queda?',
  rulesIntro:
    'As regras aplícanse por orde; decide a primeira que distinga os ficheiros dun grupo e as seguintes resolven os empates. Se ningunha o consegue, o grupo queda sen marcar.',
  addRule: 'Engadir unha regra',
  removeRule: 'Retirar',
  moveUp: 'Subir',
  moveDown: 'Baixar',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'grupo decidido' : 'grupos decididos'}, ${formatCount(undecided)} sen decidir`,
  presetName: 'Gardar como',
  save: 'Gardar',
  deletePreset: 'Eliminar o conxunto',
  applyAndClose: 'Aplicar',
  close: 'Pechar',
  rulesList: 'Regras',
  dedupeTitle: 'Eliminar duplicados',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'copia' : 'copias'} de ${formatCount(groups)} ${groups === 1 ? 'grupo' : 'grupos'} · quedan libres ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – non se elimina nada deles` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Que se fai coas copias',
  actionTrash: 'Á papeleira',
  actionPermanent: 'Eliminar definitivamente',
  actionMove: 'Mover a un cartafol',
  moveTarget: (path: string) => `A: ${path}`,
  noMoveTarget: 'O outro lado non mostra ningún cartafol.',
  verifyContent: 'Xusto antes, cada copia compárase byte a byte co ficheiro que queda.',
  verifyUnchanged:
    'Xusto antes compróbase que cada ficheiro non cambiou desde a busca. Os ficheiros semellantes non son iguais: mire as imaxes.',
  groupsTitle: 'Grupos',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} de ${n}`,
  previous: 'Anterior',
  next: 'Seguinte',
  stays: 'queda',
  goes: 'elimínase',
  confirm: (n: number) => (n === 1 ? 'Eliminar 1 copia' : `Eliminar ${formatCount(n)} copias`),
  confirmMove: (n: number) => (n === 1 ? 'Mover 1 copia' : `Mover ${formatCount(n)} copias`),
  confirmPermanent: 'Seguro que quere eliminar definitivamente?',
  nothingMarked: 'Non hai copias marcadas: aplique regras ou marque copias primeiro.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${n === 1 ? 'non se tocou' : 'non se tocaron'} ${formatCount(n)} ${n === 1 ? 'ficheiro' : 'ficheiros'} (vexa Tarefas).`,
};
