import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, dirs, entries } from './words';

const CANCEL_WHAT: Readonly<Record<CancelKind, string>> = {
  copy: 'a cópia',
  move: 'o movimento',
  delete: 'a eliminação',
  extract: 'a extração',
  pack: 'a compactação',
};

const done = (n: number) => count(n, 'concluído', 'concluídos');
const skippedFailed = (skipped: number, failed: number) =>
  `${count(skipped, 'ignorado', 'ignorados')} · ${count(failed, 'falhado', 'falhados')}`;

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tarefas',
  jobsTitle: 'Tarefas',
  noJobs: 'Não há tarefas.',
  pause: 'Pausar',
  resume: 'Retomar',
  cancel: 'Cancelar',
  answer: 'Responder…',
  clearFinished: 'Remover concluídas',
  details: 'Detalhes',
  colStatus: 'Estado',
  colProgress: 'Progresso',
  colBar: 'Concluído',
  colAction: 'Tarefa',
  colButtons: 'Ações',
  detailsOf: (title: string) => `Detalhes: ${title}`,
  selectHint: 'Clique numa tarefa para ver os detalhes.',
  close: 'Fechar',
  errors: (n: number) => count(n, 'erro', 'erros'),
  moreErrors: (n: number) => `… e mais ${n}`,
  copyError: 'Clique para copiar o erro',
  errorCopied: 'Erro copiado para a área de transferência',
  conflictTitle: 'O ficheiro já existe',
  conflictIntro: 'A pasta de destino já contém um ficheiro com este nome.',
  readOnlyTitle: 'Protegido contra escrita',
  readOnlyIntro: 'Este item está protegido contra escrita. Eliminá-lo mesmo assim?',
  entry: 'Item',
  source: 'Novo',
  target: 'Existente',
  overwrite: 'Substituir',
  skip: 'Ignorar',
  rename: 'Renomear',
  newer: 'Substituir se for mais recente',
  cancelJob: 'Cancelar a cópia',
  applyToAll: 'Aplicar a todos os conflitos seguintes',
  newName: 'Novo nome',
  later: 'Mais tarde',
  diskFullHint: 'Liberte algum espaço e escolha Retomar – ou cancele.',
  copyTitle: 'Copiar',
  copyMessage: (n: number) => `Copiar ${entries(n)} para`,
  copyConfirm: 'Copiar',
  nothingToCopy: 'Nada para copiar – marque itens ou coloque o cursor num deles.',
  noTarget: 'O outro painel não mostra nenhuma pasta.',
  quitTitle: 'Há tarefas em curso',
  quitMessage: (n: number) =>
    n === 1
      ? '1 tarefa ainda está em curso. Cancelá-la e sair?'
      : `${n} tarefas ainda estão em curso. Cancelá-las e sair?`,
  quitConfirm: 'Cancelar as tarefas e sair',
  startNow: 'Iniciar agora',
  startNowTitle: 'Iniciar agora?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Esta tarefa trabalha com os mesmos ficheiros ou pastas que outra tarefa por concluir:'
      : `Esta tarefa trabalha com os mesmos ficheiros ou pastas que ${n} outras tarefas por concluir:`,
  startNowDetail:
    'Executar ambas ao mesmo tempo pode fazer com que se atrapalhem – por exemplo, um ficheiro pode ser movido enquanto está a ser copiado.',
  startNowConfirm: 'Iniciar mesmo assim',
  undo: 'Desfazer',
  undoLabel: (title: string) => `Desfazer: ${title}`,
  retry: 'Tentar novamente',
  retryLabel: (title: string) => `Tentar novamente: ${title}`,
  retryFailed: 'Repetir os falhados',
  retryFailedLabel: (title: string) => `Repetir os itens falhados: ${title}`,
  retryRefused: (reason: string) => `Não foi possível repetir a tarefa: ${reason}`,
  of: (done: string, total: string) => `${done} de ${total}`,
  conflictHint: 'Alt+letra escolhe · Esc:',
  conflictKeys: {
    overwrite: ['', 'S', 'ubstituir'],
    skip: ['', 'I', 'gnorar'],
    rename: ['', 'R', 'enomear…'],
    newer: ['Substituir se for ', 'm', 'ais recente'],
    deleteAnyway: ['', 'E', 'liminar mesmo assim'],
    cancel: (kind: CancelKind) => ['', 'C', `ancelar ${CANCEL_WHAT[kind]}`],
  },
  summary: (ok: number, skipped: number, failed: number) =>
    `${done(ok)} · ${skippedFailed(skipped, failed)}`,
  left: (time: string) => `faltam ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} de ${total}`,
  processing: 'a processar (ffmpeg)',
  doneCount: (ok: number) => done(ok),
  skippedFailed,
  states: {
    queued: 'Em espera',
    planning: 'A preparar',
    running: 'Em curso',
    paused: 'Em pausa',
    waitingForDecision: 'À espera da sua resposta',
    done: 'Concluída',
    doneWithErrors: 'Concluída com erros',
    failed: 'Falhou',
    cancelled: 'Cancelada',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copiar' : 'Mover'} ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Mover ${what} para o Lixo` : `Eliminar ${what} permanentemente`,
    rename: (what: string, undo: boolean) =>
      undo ? `Desfazer a renomeação de ${what}` : `Renomear ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Agrupar ficheiros: ${transfer === 'copy' ? 'copiar' : 'mover'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      trash
        ? `Limpar ${where}: mover ${entries(n)} para o Lixo`
        : `Limpar ${where}: eliminar ${entries(n)} permanentemente`,
    search: (name: string, where: string) => `Procurar “${name}” em ${where}`,
    extract: (what: string, target: string) => `Extrair ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} de ${archive}`,
    pack: (what: string, target: string, name: string) => `Compactar ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Criar link para ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    duplicates: (where: string) => `Procurar duplicados em ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = count(n, 'duplicado', 'duplicados');
      return action === 'trash'
        ? `Mover ${what} para o Lixo`
        : action === 'permanent'
          ? `Eliminar ${what} permanentemente`
          : `Mover ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Somas de verificação ${algo} de ${what}`,
    verifyChecksums: (file: string) => `Verificar as somas de verificação de ${file}`,
    compare: (left: string, right: string) => `Comparar ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sincronizar ${left} ↔ ${right} (${count(n, 'operação', 'operações')})`,
    count: (what: string) => `Contar ${what}`,
    dirSize: (path: string) => `Tamanho da pasta ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? 'Uso do disco: analisar novamente' : `Uso do disco de ${what}`,
    volumeOf: (path: string) => `a unidade de ${path}`,
    simulate: (n: number) => `Tarefa de teste (${count(n, 'passo', 'passos')})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (em ${cwd})`,
    viewEntry: (path: string) => `Abrir do arquivo compactado: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Mover' : 'Copiar'} ${what} para ${target}`,
    archiveDelete: (what: string) => `Remover ${what} do arquivo compactado`,
    archiveMkdir: (name: string, parent: string) => `Criar a pasta ${name} em ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Alterar atributos de ${what}${recursive ? ' e do respetivo conteúdo' : ''}`,
    download: (n: number, target: string) => `Descarregar ${count(n, 'URL', 'URLs')} → ${target}`,
    fetchImage: (target: string) => `Guardar imagem do navegador → ${target}`,
    metadata: (what: string) => `Ler metadados de ${what}`,
    molePreview: 'Mole: pré-visualização',
    moleClean: 'Mole: limpeza',
    moleInstall: 'Instalar o Mole (Homebrew)',
    metadataInstall: 'Instalar o ExifTool (Homebrew)',
  },
};
