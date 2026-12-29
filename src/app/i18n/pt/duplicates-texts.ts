import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, countF, dirs, filesF } from './words';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Procurar duplicados',
  searchIn: 'Procurar em',
  markedFolders: (n: number) => count(n, 'pasta marcada', 'pastas marcadas'),
  folders: (n: number) => dirs(n),
  compare: 'Igual significa',
  compareContent: 'mesmo conteúdo (tamanho, depois SHA-256)',
  compareSize: 'só o mesmo tamanho (rápido, apenas um indício)',
  sameName: 'e o mesmo nome',
  minSize: 'Ignorar ficheiros mais pequenos do que',
  hidden: 'Itens ocultos',
  excludes: 'Exceto',
  maxFiles: 'Máx. de ficheiros a comparar',
  find: 'Procurar',
  cancel: 'Cancelar',
  invalidNumber: 'Introduza um número.',
  tooLarge: (max: number) => `No máximo ${formatCount(max)}.`,
  noFolder: 'Não há nenhuma pasta onde procurar.',
  header: 'Duplicados',
  summary: (groups: number, files: number, redundant: string) =>
    `${countF(groups, 'grupo', 'grupos')}, ${filesF(files)}, ${redundant} redundantes`,
  scanning: (files: number) => `a analisar… ${filesF(files)}`,
  hashing: (done: string, total: string) => `a comparar conteúdos… ${done} de ${total}`,
  keep: 'Manter:',
  keepNewest: 'mais recente',
  keepOldest: 'mais antigo',
  keepFirst: 'primeiro',
  keepTitle: 'Marca todos os ficheiros de cada grupo menos um – F8 elimina os marcados (Lixo)',
  groupColumn: 'Grupo',
  sizeOnlyHeader:
    'só o mesmo tamanho – conteúdos não comparados, sem ajudas para escolher o que manter',
  sizeOnlyDelete:
    'Estes ficheiros só têm o mesmo tamanho – os seus conteúdos não foram comparados e podem perfeitamente ser diferentes.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Todos os ficheiros de 1 grupo de duplicados estão marcados – não restaria nenhuma cópia.'
      : `Todos os ficheiros de ${n} grupos de duplicados estão marcados – não restaria nenhuma cópia deles.`,
  mode: 'Procurar',
  modeExact: 'duplicados exatos (mesmo conteúdo)',
  modeImages: 'imagens semelhantes',
  modeComics: 'comics semelhantes (.cbz, .cbr, .cb7)',
  names: 'Padrões de nomes de ficheiro',
  namesHint: 'p. ex. *.jpg;*.png – vazio = todos',
  paranoid: 'comparar também byte a byte (mais lento)',
  similarity: 'Semelhança',
  strict: 'rigorosa',
  loose: 'tolerante',
  thresholdValue: (n: number) =>
    n === 1 ? `${n} de 64 bits pode ser diferente` : `${n} de 64 bits podem ser diferentes`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC e AVIF não são suportados',
  ruleSet: 'Depois marcar com',
  ruleSetHint: 'só marca – nada é eliminado antes de confirmar',
  noRules: 'sem regras (não marcar nada)',
  builtIn: {
    copyNamesThenOldest: 'Eliminar ficheiros com nome de cópia, senão manter o mais antigo',
    oldest: 'Manter o mais antigo',
    newest: 'Manter o mais recente',
    shortestPath: 'Manter o caminho mais curto',
    resolution: 'Manter a resolução mais alta, depois o ficheiro maior',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'imagens semelhantes'
      : mode === 'comics'
        ? 'comics semelhantes'
        : 'exatos',
  toDelete: (files: number, bytes: string) =>
    files === 0 ? 'nada marcado' : `eliminar ${filesF(files)}, liberta ${bytes}`,
  undecided: (n: number) => countF(n, 'grupo por decidir', 'grupos por decidir'),
  withoutKeep: (n: number) =>
    countF(n, 'grupo sem ficheiro a manter', 'grupos sem ficheiro a manter'),
  imaging: (done: number, total: number) =>
    `a ler imagens… ${formatCount(done)} de ${formatCount(total)}`,
  unsupported: (n: number) => countF(n, 'HEIC/AVIF ignorado', 'HEIC/AVIF ignorados'),
  apply: 'Aplicar',
  applyTitle: 'Marcar as cópias segundo as regras escolhidas (substitui as marcações)',
  rulesButton: 'Regras…',
  deleteButton: 'Eliminar…',
  deleteTitle: 'Eliminar as cópias marcadas – só depois de confirmar (F8)',
  ruleSetLabel: 'Conjunto de regras',
  replaceManual: 'Aplicar as regras e substituir as suas próprias marcações?',
  decisionColumn: 'Decisão',
  decision: {
    keep: 'manter',
    delete: 'eliminar',
    same: 'mesmo ficheiro',
    spare: 'hard link',
    undecided: 'por decidir',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Outro nome (hard link) de um ficheiro deste grupo – o mesmo ficheiro, nunca é eliminado',
    spare:
      'Este ficheiro tem outros nomes (hard links) – eliminar este não libertaria espaço nenhum',
    undecided: 'Nenhuma regra distinguiu estes ficheiros – nada está marcado',
  } as Record<string, string>,
  reasonManual: 'por si',
  reasonLinks: 'tem hard links',
  sameFileNoMark:
    'É o mesmo ficheiro que outro do grupo (hard link) – eliminá-lo não liberta espaço nenhum.',
  resolutionColumn: 'Píxeis',
  pages: (n: number) => countF(n, 'página', 'páginas'),
  distance: (n: number) =>
    n === 0 ? 'aspeto idêntico' : count(n, 'bit diferente', 'bits diferentes'),
  groupOf: (g: number, n: number) => `Grupo ${formatCount(g)} de ${formatCount(n)}`,
  groupRegion: 'Ficheiros do grupo de duplicados sob o cursor',
  keepThis: 'Manter este (Enter)',
  noGroup: 'Coloque o cursor num duplicado para ver aqui o seu grupo.',
  rule: {
    oldest: 'ficheiro mais antigo (modificação)',
    newest: 'ficheiro mais recente (modificação)',
    shortestName: 'nome mais curto',
    longestName: 'nome mais longo',
    shortestPath: 'caminho mais curto',
    longestPath: 'caminho mais longo',
    pathPattern: 'o caminho corresponde a um padrão',
    inFolder: 'está numa pasta',
    noCopySuffix: 'nome sem “cópia” (Kopie, copy, (1) …)',
    largerResolution: 'resolução mais alta',
    largerFile: 'ficheiro maior',
    firstFound: 'encontrado primeiro',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'mais antigo',
    newest: 'mais recente',
    shortestName: 'nome mais curto',
    longestName: 'nome mais longo',
    shortestPath: 'caminho mais curto',
    longestPath: 'caminho mais longo',
    pathPattern: 'padrão',
    inFolder: 'pasta',
    noCopySuffix: 'sem nome de cópia',
    largerResolution: 'resolução',
    largerFile: 'ficheiro maior',
    firstFound: 'encontrado primeiro',
  } as Record<string, string>,
  preferKeep: 'manter estes',
  preferDelete: 'eliminar estes',
  glob: 'Glob',
  regex: 'Expressão regular',
  caseSensitive: 'Distinguir maiúsculas/minúsculas',
  pattern: 'Padrão',
  folder: 'Pasta',
  folderFromOther: 'Pasta do outro lado',
  ruleErrors: {
    emptyPattern: 'Regra {n}: introduza um padrão.',
    badRegex: 'Regra {n}: a expressão regular é inválida.',
    noFolder: 'Regra {n}: escolha uma pasta.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'A regra {n} é inválida.').replace('{n}', String(n)),
  rulesTitle: 'Que ficheiro fica?',
  rulesIntro:
    'As regras são aplicadas por ordem; decide a primeira que distinguir os ficheiros de um grupo, e as seguintes resolvem os empates. Se nenhuma o fizer, o grupo fica por marcar.',
  addRule: 'Adicionar regra',
  removeRule: 'Remover',
  moveUp: 'Para cima',
  moveDown: 'Para baixo',
  rulesPreview: (decided: number, undecided: number) =>
    `${countF(decided, 'grupo decidido', 'grupos decididos')}, ${formatCount(undecided)} por decidir`,
  presetName: 'Guardar como',
  save: 'Guardar',
  deletePreset: 'Eliminar conjunto',
  applyAndClose: 'Aplicar',
  close: 'Fechar',
  rulesList: 'Regras',
  dedupeTitle: 'Eliminar duplicados',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${countF(files, 'cópia', 'cópias')} de ${countF(groups, 'grupo', 'grupos')} · ${bytes} ficam livres`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ${withoutKeep === 1 ? 'nada dele' : 'nada deles'} é eliminado`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'O que acontece às cópias',
  actionTrash: 'Mover para o Lixo',
  actionPermanent: 'Eliminar permanentemente',
  actionMove: 'Mover para uma pasta',
  moveTarget: (path: string) => `Para: ${path}`,
  noMoveTarget: 'O outro lado não mostra nenhuma pasta.',
  verifyContent: 'Imediatamente antes, cada cópia é comparada byte a byte com o ficheiro que fica.',
  verifyUnchanged:
    'Imediatamente antes, verifica-se se cada ficheiro continua inalterado desde a pesquisa. Ficheiros semelhantes não são iguais – veja as imagens.',
  groupsTitle: 'Grupos',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} de ${n}`,
  previous: 'Anterior',
  next: 'Seguinte',
  stays: 'fica',
  goes: 'sai',
  confirm: (n: number) => `Eliminar ${countF(n, 'cópia', 'cópias')}`,
  confirmMove: (n: number) => `Mover ${countF(n, 'cópia', 'cópias')}`,
  confirmPermanent: 'Eliminar mesmo permanentemente?',
  nothingMarked: 'Não há cópias marcadas – aplique primeiro regras ou marque cópias.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${countF(n, 'ficheiro não foi tocado', 'ficheiros não foram tocados')} – consulte Tarefas.`,
};
