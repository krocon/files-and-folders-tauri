import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menu Iniciar',
  title: 'Alterar o menu Iniciar',
  intro:
    'O seu próprio menu de início rápido (menu Iniciar, Alt+S): programas e scripts com parâmetros, pastas de destino, submenus. Nada passa por uma shell – cada palavra dos parâmetros é um argumento.',
  entries: 'Entradas',
  noEntries: 'Ainda não há entradas – adicione uma com os botões abaixo.',
  listHelp: 'Alt+↑/↓ desloca, Alt+→/← coloca no submenu acima / retira dele, Delete remove.',
  kinds: {
    program: 'Programa',
    folder: 'Pasta',
    submenu: 'Submenu',
    separator: 'Linha divisória',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Pasta',
  addSubmenu: 'Submenu',
  addSeparator: 'Linha divisória',
  addCurrentFolder: 'Pasta atual',
  addCursorFile: 'Ficheiro sob o cursor',
  addGroup: 'Adicionar',
  arrangeGroup: 'Ordenar',
  moveUp: 'Para cima',
  moveDown: 'Para baixo',
  indent: 'Para o submenu',
  outdent: 'Para fora do submenu',
  remove: 'Remover',
  details: 'Entrada',
  noSelection: 'Escolha uma entrada à esquerda ou adicione uma.',
  label: 'Título',
  program: 'Comando (programa ou script)',
  programHelp:
    'Um nome de programa encontrado no PATH (code, notepad.exe) ou um caminho absoluto; ~ é a sua pasta pessoal. No macOS também uma .app.',
  params: 'Parâmetros',
  paramsHelp:
    '%P%N ficheiro sob o cursor (caminho completo) · %N o seu nome · %O nome sem extensão · %E extensão · %P / %T pasta do painel ativo / do outro painel · %S todos os itens marcados · %% um sinal de percentagem. As aspas agrupam palavras.',
  workingDir: 'Pasta de arranque',
  workingDirHelp: 'Vazio = pasta do painel ativo. São permitidos %P, %T e ~.',
  terminal: 'Executar numa janela de terminal',
  terminalHelp: 'Mostra a saída; a janela fica aberta depois.',
  folder: 'Pasta',
  folderHelp: 'Caminho absoluto ou ~/… – o painel ativo vai para lá.',
  shortcut: 'Atalho',
  shortcutHelp: 'Opcional, na notação de atalhos, como Alt+Shift+1 ou Mod+Shift+E.',
  shortcutInvalid: 'Este não é um atalho válido.',
  shortcutTaken: (owner: string) => `Já é usado por “${owner}”.`,
  separatorInfo: 'Uma linha divisória entre entradas.',
  submenuInfo: 'As entradas seguintes com maior avanço pertencem a este submenu.',
  newProgram: 'Novo programa',
  newFolder: 'Nova pasta',
  newSubmenu: 'Novo submenu',
  problems: {
    label: 'O título está vazio.',
    program:
      'O comando tem de ser um nome de programa ou um caminho absoluto, sem marcadores de posição.',
    folder: 'A pasta tem de ser um caminho absoluto (ou começar por ~).',
    params_quote: 'Falta fechar umas aspas nos parâmetros.',
    params_files: '%S tem de ser uma palavra isolada nos parâmetros.',
    working_dir: 'A pasta de arranque tem de ser um caminho absoluto (ou começar por %P, %T ou ~).',
    too_deep: 'Demasiados submenus uns dentro dos outros.',
    too_long: 'Demasiados parâmetros.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `${count(n, 'entrada precisa', 'entradas precisam')} de correção antes de guardar.`,
  file: (path: string) => `Guardado em ${path}`,
  cancel: 'Cancelar',
  save: 'Guardar',
  saveFailed: (reason: string) => `Falha ao guardar: ${reason}`,
  loadFailed: (reason: string) => `Não foi possível carregar o menu Iniciar: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label}: iniciado` : `${label}: iniciado ${n} vezes`,
  noFolder: 'Não há nenhuma pasta no painel ativo.',
  tooMany: (max: number) => `No máximo ${max} entradas.`,
};
