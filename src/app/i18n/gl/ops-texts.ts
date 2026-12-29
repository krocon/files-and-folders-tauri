import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  entries: (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`),
  counting: 'contando…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'ficheiro' : 'ficheiros'}, ${dirs} ${dirs === 1 ? 'cartafol' : 'cartafoles'}, ${size}`,
  unreadable: (n: number) => (n === 1 ? ' (1 non se pode ler)' : ` (${n} non se poden ler)`),
  to: 'Cartafol de destino',
  suggestions: 'Suxestións',
  newName: 'Nome no cartafol de destino',
  ifExists: 'Se un ficheiro xa existe',
  conflictDefaults: {
    ask: 'Preguntar',
    overwrite: 'Sobrescribir',
    skip: 'Omitir',
    overwriteIfNewer: 'Sobrescribir se é máis recente',
    rename: 'Conservar os dous (nome novo)',
  },
  background: 'Executar en segundo plano (xunto a outras tarefas)',
  sameNames: (names: readonly string[]) =>
    `Hai entradas de cartafoles distintos co mesmo nome (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}): coinciden no cartafol de destino.`,
  sameNamesOverwrite:
    'Con «Sobrescribir», unha entrada posterior substitúe unha anterior do mesmo nome sen preguntar.',
  cancel: 'Cancelar',
  ctrlEnter: 'Ctrl/⌘+Enter inicia · Esc cancela',
  targetIsFile: 'O destino é un ficheiro: escolla un cartafol.',
  sameFolder:
    'O cartafol de orixe e o de destino son o mesmo: escolla outro cartafol ou un nome novo.',
  sameFolderMulti: 'O cartafol de orixe e o de destino son o mesmo: escolla outro cartafol.',
  emptyTarget: 'Introduza un cartafol de destino.',

  deleteTitle: 'Eliminar',
  deletePermanentTitle: 'Eliminar definitivamente',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Mover 1 entrada á papeleira?' : `Mover ${n} entradas á papeleira?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Eliminar definitivamente ${n === 1 ? '1 entrada' : `${num(n)} entradas`}${detail ? ` (${detail})` : ''}? Isto non se pode desfacer.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'ficheiro' : 'ficheiros'}, ${size}`,
  sizeUnknown: 'descoñecido – non se puido contar',
  noCountInArchive: 'non se conta dentro dos arquivos comprimidos',
  trashHint: (n: number) =>
    n === 1 ? 'Pode restaurala desde a papeleira.' : 'Pode restauralas desde a papeleira.',
  moreEntries: (n: number) => `… e ${n} máis`,
  deleteSize: 'Tamaño',
  sizeAtLeast: (size: string) => `polo menos ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'entrada contada' : 'entradas contadas'} ata agora: o reconto segue, pero pode eliminar igualmente`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'ficheiro' : 'ficheiros'}, ${num(dirs)} ${dirs === 1 ? 'cartafol' : 'cartafoles'}`,
  toTrash: 'Mover á papeleira',
  deletePermanent: 'Eliminar definitivamente',

  dangerTitle: 'Atención',
  danger: (d: Danger) =>
    d === 'root'
      ? 'raíz dunha unidade ou dun volume'
      : d === 'home'
        ? 'o seu cartafol persoal'
        : 'cartafol do sistema',
  dangerConfirm: 'Sei o que estou a facer: incluír estas rutas',

  mkdirTitle: 'Crear un cartafol',
  mkdirLabel: 'Nome do cartafol',
  mkdirHelp: 'a/b/c crea cartafoles aniñados.',
  mkdirConfirm: 'Crear',
  createFileTitle: 'Crear un ficheiro',
  createFileLabel: 'Nome do ficheiro',
  createFileConfirm: 'Crear',
  renameTitle: 'Renomear',
  renameLabel: 'Nome novo',
  renameConfirm: 'Renomear',
  renameAnyway: 'Renomear igualmente',
  currentName: 'Nome actual',
  emptyName: 'Introduza un nome.',

  nothingSelected: 'Non hai nada seleccionado: marque entradas ou poña o cursor nunha.',
  noFolder: 'Este panel non mostra ningún cartafol.',
  oneEntry: 'Para renomear cómpre exactamente unha entrada.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 erro' : `${n} erros`} – detalles en Tarefas.`,
  failed: (title: string, message: string) => `Fallou «${title}»: ${message}`,
  otherPanel: 'Outro panel',
  thisPanel: 'Este panel',
  tabGroup: 'Lapela',
  favouriteGroup: 'Favorito',
  recentGroup: 'Recente',
  link: 'Crear unha ligazón',
  linkConfirm: 'Crear a ligazón',
  linkName: 'Nome da ligazón',
  relative: 'Ligazón relativa (segue valendo se a orixe e a ligazón se moven xuntas)',
  ifLinkExists: 'Se o nome xa existe',
  linkExists: {
    fail: 'Informar dun erro (nunca substituír)',
    keepBoth: 'Conservar os dous (nome novo)',
  },
  linkFromArchive:
    'Non se poden crear ligazóns a entradas de dentro dun arquivo comprimido: descomprímaas primeiro.',
};
