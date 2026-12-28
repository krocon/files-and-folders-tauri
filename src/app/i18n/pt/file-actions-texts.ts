import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Ações de duplo clique',
  intro:
    'O que um duplo clique num ficheiro correspondente faz em vez de o abrir – com ou sem teclas pressionadas (Shift, ⌘/Ctrl, Alt). Vale a primeira regra a contar de cima com as mesmas teclas e um padrão correspondente. Nada passa por uma shell – cada palavra do comando é um argumento. É executado em segundo plano, a menos que escolha uma janela de terminal. As regras correspondentes também estão no menu de contexto do ficheiro (clique direito).',
  rules: 'Regras',
  noRules: 'Ainda não há regras – adicione uma com o botão abaixo.',
  listHelp: 'Alt+↑/↓ desloca, Delete remove.',
  add: 'Adicionar',
  remove: 'Remover',
  moveUp: 'Para cima',
  moveDown: 'Para baixo',
  newPattern: '(sem padrão)',
  noSelection: 'Escolha uma regra à esquerda ou adicione uma.',
  trigger: 'Acionador',
  triggers: { doubleClick: 'Duplo clique' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Teclas pressionadas (nenhuma assinalada = sem tecla)',
  modifierNames: {
    macos: { mod: 'Comando', alt: 'Opção', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} em ${pattern || '(sem padrão)'}`,
  shadowed: 'Nunca é executada: a mesma regra está acima dela.',
  shadowedHint:
    'Uma regra acima tem o mesmo acionador, as mesmas teclas e o mesmo padrão, por isso esta nunca é executada. Altere as teclas ou o padrão, ou remova-a.',
  pattern: 'Padrão de ficheiros',
  patternHelp:
    'Por exemplo *.js – vários separados por ; ou espaços; maiúsculas e minúsculas são indiferentes.',
  confirm: 'Perguntar antes de executar',
  terminal: 'Executar numa janela de terminal',
  command: 'Comando',
  commandHelp:
    'Por exemplo node %N – é executado na pasta do ficheiro. %N ou %name nome do ficheiro · %P%N caminho completo · %O nome sem extensão · %E extensão · %T pasta do outro painel · %% um sinal de percentagem. As aspas agrupam palavras.',
  problems: {
    trigger:
      'Este acionador ou uma das suas teclas é desconhecido nesta versão – escolha novamente um acionador e as teclas.',
    pattern: 'O padrão de ficheiros está vazio.',
    program:
      'O comando tem de começar pelo nome de um programa ou por um caminho absoluto, sem marcadores de posição.',
    params_quote: 'Falta fechar umas aspas no comando.',
    params_files: '%S tem de ser uma palavra isolada.',
    too_long: 'O comando tem demasiadas palavras.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Corrija primeiro as regras assinaladas.',
  help: 'Ajuda',
  cancel: 'Cancelar',
  save: 'Guardar',
  saveFailed: (reason: string) => `Falha ao guardar: ${reason}`,
  loadFailed: (reason: string) => `Não foi possível carregar as ações de duplo clique: ${reason}`,
  confirmTitle: 'Executar o comando?',
  confirmRun: 'Executar',
  started: (command: string, name: string) => `${command} iniciado para ${name}`,
  menuRun: (command: string) => `Executar: ${command}`,
  helpContent: {
    title: 'Ajuda: ações de duplo clique',
    close: 'Fechar',
    howHeading: 'Como funciona',
    how: 'Um duplo clique num ficheiro percorre as regras de cima para baixo. A primeira com as mesmas teclas pressionadas e um padrão correspondente executa o seu comando em vez de abrir o ficheiro. Se nenhuma corresponder, o ficheiro abre como habitualmente – também com uma tecla pressionada. As pastas, os arquivos compactados, as pastas de servidores e a vista de duplicados nunca são afetados, e Enter abre sempre o ficheiro normalmente.',
    fieldsHeading: 'Campos',
    fields: [
      {
        term: 'Acionador',
        text: 'O que desencadeia a regra. Por agora, é o duplo clique.',
      },
      {
        term: 'Teclas pressionadas',
        text: 'As teclas que têm de estar pressionadas durante o duplo clique – exatamente estas: uma regra para Shift+duplo clique não é executada com um duplo clique simples, e uma regra sem teclas não é executada com Shift+duplo clique. ⌘ no macOS corresponde a Ctrl no Windows e no Linux. Ctrl no macOS abre o menu de contexto e por isso não é oferecido. Alguns ambientes Linux movem a janela com Alt+arrastar; aí, Alt+duplo clique pode não chegar à aplicação.',
      },
      {
        term: 'Padrão de ficheiros',
        text: 'É comparado com o nome do ficheiro: * representa qualquer texto, ? um carácter. Vários padrões: *.js;*.mjs. Maiúsculas e minúsculas são indiferentes.',
      },
      {
        term: 'Perguntar antes de executar',
        text: 'Mostra primeiro o comando e o ficheiro. Aí, Enter significa Cancelar: só é executado através do botão vermelho.',
      },
      {
        term: 'Executar numa janela de terminal',
        text: 'Abre o Terminal (macOS), o cmd (Windows) ou o seu programa de terminal (Linux; $TERMINAL tem prioridade). Vê a saída e pode responder a perguntas; depois, a janela fica aberta com uma linha de comandos na pasta do ficheiro. Sem esta opção, o programa é executado de forma invisível e só é comunicado um arranque falhado.',
      },
      {
        term: 'Comando',
        text: 'Primeiro o programa, depois os argumentos. O programa é um nome encontrado no PATH ou um caminho completo; ~ é a sua pasta pessoal. É executado na pasta do ficheiro.',
      },
    ],
    placeholdersHeading: 'Marcadores de posição',
    placeholdersIntro:
      'Para o ficheiro /home/marc/docs/report final.js com /backup no outro painel:',
    placeholders: [
      'Nome do ficheiro',
      'Caminho completo',
      'Nome sem extensão',
      'Extensão sem o ponto',
      'Pasta do ficheiro',
      'Pasta do outro painel',
      'Um sinal de percentagem',
    ],
    placeholdersNote:
      'Um nome com espaços continua a ser um só argumento, por isso não precisa de aspas.',
    examplesHeading: 'Exemplos',
    examples: [
      'Executa um script; com uma janela de terminal vê o que ele escreve.',
      'Um argumento fixo depois do ficheiro.',
      'Cria report final.mp3 ao lado do ficheiro.',
      'Copia o ficheiro para o outro painel.',
    ],
    limitsHeading: 'Limites',
    keysHeading: 'Teclas pressionadas',
    keysExample:
      'Exemplo: duas regras para *.js – Shift+duplo clique executa node %N numa janela de terminal, ⌘/Ctrl+duplo clique executa code %N. Um duplo clique sem tecla não tem regra e abre o ficheiro como habitualmente.',
    keysNote:
      'Um clique com ⌘/Ctrl ou Shift marca ficheiros. Quando uma regra assume o duplo clique, as marcações voltam ao estado anterior ao primeiro clique – podem ver-se por um instante.',
    limits:
      'Os comandos não passam por uma shell, por isso |, && e > são transmitidos como texto simples. Para esses casos, escreva um pequeno script e execute-o. As aspas duplas agrupam várias palavras num só argumento. No Windows, não é possível transmitir aspas duplas numa janela de terminal.',
  },
};
