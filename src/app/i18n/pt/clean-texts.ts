import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, dirs, entries, files } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Limpar pastas – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} em ${where}`,
  profile: 'Perfil',
  profiles: {
    empty: 'Só pastas vazias',
    release: 'Restos de releases',
    custom: 'Personalizado',
  },
  profileHelp: {
    empty: 'Pastas que não contêm nada – ou só .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Uma pasta que só contém restos de uma release (.nfo, .sfv, amostras …) é eliminada por inteiro. Tudo o resto é conteúdo e fica.',
    custom: 'Os seus próprios nomes e padrões.',
  },
  rules: 'Regras',
  extras: (names: string) => `Extras: ${names}`,
  samples: (shapes: string, endings: string) => `Amostras: ${shapes} – só vídeos (${endings})`,
  loosened: 'mais abrangente do que as predefinições',
  junkMax: 'Extras por padrão até (MiB)',
  sampleMax: 'Amostras até (MiB)',
  junkDirs: 'Também pastas que só contêm extras junto ao conteúdo (Sample/ ao lado do filme)',
  emptyDirs: 'Eliminar pastas vazias',
  junk: 'Tratar como vazias as pastas que só contêm',
  junkField: 'Nomes de ficheiros inúteis ou padrões como *.nfo (separados por ;)',
  patterns: 'Eliminar ficheiros que correspondam a',
  patternsField: 'Padrões de nomes de ficheiro (* e ?, separados por ;)',
  listLabel: 'Pastas',
  colFolder: 'Pasta',
  colVerdict: 'Avaliação',
  colRemoves: 'Elimina',
  colKeeps: 'Fica',
  verdict: {
    residue: 'resto',
    partial: 'em parte',
    keep: 'fica',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `amostra maior do que ${limit}` : `${n} amostras maiores do que ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extra maior do que ${limit}` : `${n} extras maiores do que ${limit}`,
  hiddenFiles: (n: number) => count(n, 'item oculto', 'itens ocultos'),
  links: (n: number) => count(n, 'link', 'links'),
  blocked: (n: number) =>
    count(n, 'item que não pode ser verificado', 'itens que não podem ser verificados'),
  junkKept: (n: number) =>
    count(n, 'extra fica junto ao conteúdo', 'extras ficam junto ao conteúdo'),
  onlyExtras: (n: number) => `só ${count(n, 'extra', 'extras')}`,
  danger: {
    root: 'a raiz de uma unidade ou volume nunca é eliminada',
    home: 'a sua pasta pessoal nunca é eliminada',
    system: 'uma pasta do sistema nunca é eliminada',
  },
  linkedRoot: 'acedida através de um link – nunca é eliminada por inteiro',
  ownFolder: 'a própria pasta do painel fica',
  incomplete: 'pesquisa incompleta',
  empty: 'vazia',
  details: (name: string) => `Detalhes – ${name}`,
  detailsNone: 'Detalhes',
  colWhat: 'O quê',
  colEntry: 'Item',
  colInfo: 'Porquê',
  goes: 'é eliminado',
  stays: 'fica',
  wholeFolder: '(a própria pasta)',
  kindDir: 'pasta',
  kindFile: 'ficheiro',
  emptyDir: 'pasta vazia',
  matchesPattern: 'corresponde ao padrão de eliminação',
  junkInside: (n: number, size: string) => `com ${count(n, 'extra', 'extras')} (${size})`,
  keepReason: {
    content: 'conteúdo',
    tooLarge: (limit: string) => `extra maior do que ${limit}`,
    sampleTooLarge: (limit: string) => `amostra maior do que ${limit}`,
    hidden: 'oculto – nunca é tocado',
    link: 'link – nunca é seguido',
    unreadable: 'ilegível',
    otherFs: 'outro sistema de ficheiros',
    special: 'ficheiro especial',
    package: 'pacote – nunca é aberto',
  },
  moreKept: (n: number) => `… e mais ${entries(n)}`,
  keysHelp:
    'Espaço seleciona a pasta ou retira a seleção · ↑ ↓ mudam de linha · Enter inicia a limpeza',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', selecionada' : ''}`,
  scanning: 'A procurar…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${count(roots, 'pasta é limpa', 'pastas são limpas')} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    count(n, 'ficheiro marcado é ignorado', 'ficheiros marcados são ignorados'),
  unreadable: (n: number) => count(n, 'pasta ilegível', 'pastas ilegíveis'),
  truncated: 'A pesquisa parou no seu limite – escolha uma pasta mais pequena para o resto',
  nothing: 'Nada para eliminar',
  noneSelected: 'Nenhuma pasta selecionada',
  tryRelease:
    'As pastas não estão vazias. Se só contiverem restos como ficheiros .nfo ou amostras, experimente o perfil “Restos de releases”.',
  tryReleaseButton: 'Restos de releases',
  mode: 'Eliminar',
  trash: 'para o Lixo',
  permanent: 'permanentemente',
  cancel: 'Cancelar',
  delete: 'Limpar',
  deletePermanent: 'Eliminar permanentemente',
  noFolder: 'Este lado não mostra nenhuma pasta',
  failed: (msg: string) => `Falha na limpeza: ${msg}`,
  withErrors: (n: number) =>
    `Limpeza concluída – ${count(n, 'item ficou', 'itens ficaram')} no lugar`,
  doneTrash: (n: number, size: string) =>
    `Limpeza de ${entries(n)} concluída – ${size} movidos para o Lixo`,
  donePermanent: (n: number, size: string) =>
    `Limpeza de ${entries(n)} concluída – ${size} libertados`,
};
