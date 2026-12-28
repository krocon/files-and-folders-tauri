import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Orde do shell',
  placeholder: 'Escriba unha orde do shell',
  placeholderArchive: 'Non dispoñible dentro dun arquivo comprimido',
  placeholderNoFolder: 'Este panel non mostra ningún cartafol',
  placeholderDisabled: 'A barra do shell está desactivada nos axustes',
  suggestions: 'Ordes do historial',
  output: 'Saída do shell',
  stop: 'Deter',
  stopTitle: 'Deter a orde (Esc)',
  copy: 'Copiar',
  copyTitle: 'Copiar a saída',
  clear: 'Limpar',
  clearTitle: 'Limpar a saída',
  collapse: 'Ocultar a saída',
  expand: 'Mostrar a saída',
  resize: 'Altura da saída do shell',
  running: 'en execución…',
  interactiveHint:
    'Os programas interactivos (vim, ssh, top) precisan un terminal: Abrir un terminal aquí.',
  trimmed: '… retiráronse liñas máis antigas',
  dropped: (kb: number) => `… omitíronse ${kb} KB da saída`,
  exitCode: (code: number) => `Código de saída ${code}`,
  signal: (sig: number) => `Rematada polo sinal ${sig}`,
  cancelled: 'Cancelada',
  stillRunning: 'Aínda se está a executar unha orde: Esc cancélaa.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'A orde rematou.' : `A orde rematou co código de saída ${code}.`,
  copied: 'Copiouse a saída.',
  loginEnvUnavailable: (reason: string) =>
    `Non se puido ler o PATH do shell de inicio de sesión (${reason}); úsase o PATH da aplicación máis os lugares habituais. Axustes → Shell.`,
  loginEnvReasons: {
    timeout: 'sen resposta en 10 s',
    noEof: 'o shell rematou, pero un programa que iniciou mantén aberta a saída',
    exitStatus: 'o shell rematou cun erro antes de mostrar o seu contorno',
    incomplete: 'o shell rematou antes de mostrar o seu contorno',
    noPath: 'o seu contorno non ten PATH',
    spawn: 'non se puido iniciar o shell',
    tooLarge: 'saída de máis',
    notPosix: 'non é un shell POSIX',
    unknown: 'motivo descoñecido',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell de inicio de sesión',
    loginInteractive: 'shell de inicio de sesión con .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH de inicio de sesión: desactivado (Axustes → Shell).',
  loginStatusNotPosix: 'PATH de inicio de sesión: non se usa neste sistema.',
  loginStatusRunning: (shell: string) =>
    `PATH de inicio de sesión: aínda se está a consultar ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH de inicio de sesión: lido de ${shell} (${mode}) en ${ms} ms, ${entries === 1 ? '1 entrada' : `${entries} entradas`}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH de inicio de sesión: non se leu de ${shell} (${mode}): ${reason}, despois de ${ms} ms. As ordes usan o PATH da aplicación máis os lugares habituais.`,
};
