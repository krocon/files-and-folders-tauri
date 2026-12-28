import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Comando da shell',
  placeholder: 'Introduzir comando da shell',
  placeholderArchive: 'Não disponível dentro de um arquivo compactado',
  placeholderNoFolder: 'Este painel não mostra nenhuma pasta',
  placeholderDisabled: 'A barra da shell está desativada nas definições',
  suggestions: 'Comandos do histórico',
  output: 'Saída da shell',
  stop: 'Parar',
  stopTitle: 'Parar o comando (Esc)',
  copy: 'Copiar',
  copyTitle: 'Copiar a saída',
  clear: 'Limpar',
  clearTitle: 'Limpar a saída',
  collapse: 'Ocultar a saída',
  expand: 'Mostrar a saída',
  resize: 'Altura da saída da shell',
  running: 'em execução…',
  interactiveHint:
    'Os programas interativos (vim, ssh, top) precisam de um terminal: Abrir terminal aqui.',
  trimmed: '… linhas mais antigas foram removidas',
  dropped: (kb: number) => `… ${kb} KB da saída omitidos`,
  exitCode: (code: number) => `Código de saída ${code}`,
  signal: (sig: number) => `Terminado pelo sinal ${sig}`,
  cancelled: 'Cancelado',
  stillRunning: 'Um comando ainda está em execução – Esc cancela-o.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Comando concluído.'
      : `Comando concluído com o código de saída ${code}.`,
  copied: 'Saída copiada.',
  loginEnvUnavailable: (reason: string) =>
    `Não foi possível ler o PATH da shell de login (${reason}); é usado o PATH da aplicação mais os locais habituais. Definições → Shell.`,
  loginEnvReasons: {
    timeout: 'sem resposta em 10 s',
    noEof: 'a shell terminou, mas um programa iniciado por ela mantém a saída aberta',
    exitStatus: 'a shell terminou com um erro antes de mostrar o seu ambiente',
    incomplete: 'a shell terminou antes de mostrar o seu ambiente',
    noPath: 'o seu ambiente não tem PATH',
    spawn: 'não foi possível iniciar a shell',
    tooLarge: 'demasiada saída',
    notPosix: 'não é uma shell POSIX',
    unknown: 'motivo desconhecido',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell de login',
    loginInteractive: 'shell de login com .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH de login: desativado (Definições → Shell).',
  loginStatusNotPosix: 'PATH de login: não é usado neste sistema.',
  loginStatusRunning: (shell: string) => `PATH de login: ainda a consultar ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH de login: lido de ${shell} (${mode}) em ${ms} ms, ${count(entries, 'entrada', 'entradas')}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH de login: não lido de ${shell} (${mode}): ${reason}, após ${ms} ms. Os comandos usam o PATH da aplicação mais os locais habituais.`,
};
