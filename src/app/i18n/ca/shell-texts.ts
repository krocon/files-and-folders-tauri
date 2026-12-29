import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Ordre del shell',
  placeholder: 'Introduïu una ordre del shell',
  placeholderArchive: 'No està disponible dins d’un arxiu',
  placeholderNoFolder: 'Aquest panell no mostra cap carpeta',
  placeholderDisabled: 'La barra del shell està desactivada a les preferències',
  suggestions: 'Ordres de l’historial',
  output: 'Sortida del shell',
  stop: 'Atura',
  stopTitle: 'Atura l’ordre (Esc)',
  copy: 'Copia',
  copyTitle: 'Copia la sortida',
  clear: 'Neteja',
  clearTitle: 'Neteja la sortida',
  collapse: 'Amaga la sortida',
  expand: 'Mostra la sortida',
  resize: 'Alçada de la sortida del shell',
  running: 's’està executant…',
  interactiveHint:
    'Els programes interactius (vim, ssh, top) necessiten un terminal: Obre el terminal aquí.',
  trimmed: '… s’han eliminat línies més antigues',
  dropped: (kb: number) => `… s’han omès ${kb} KB de sortida`,
  exitCode: (code: number) => `Codi de sortida ${code}`,
  signal: (sig: number) => `Finalitzada pel senyal ${sig}`,
  cancelled: 'Cancel·lada',
  stillRunning: 'Encara s’està executant una ordre: Esc la cancel·la.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'L’ordre ha acabat.'
      : `L’ordre ha acabat amb el codi de sortida ${code}.`,
  copied: 'S’ha copiat la sortida.',
  loginEnvUnavailable: (reason: string) =>
    `No s’ha pogut llegir el PATH del shell d’inici de sessió (${reason}); es fa servir el PATH de l’aplicació i les ubicacions habituals. Preferències → Shell.`,
  loginEnvReasons: {
    timeout: 'cap resposta en 10 s',
    noEof: 'el shell ha acabat, però un programa que va iniciar manté oberta la sortida',
    exitStatus: 'el shell ha acabat amb un error abans d’escriure el seu entorn',
    incomplete: 'el shell ha acabat abans d’escriure el seu entorn',
    noPath: 'el seu entorn no té cap PATH',
    spawn: 'no s’ha pogut iniciar el shell',
    tooLarge: 'massa sortida',
    notPosix: 'no és un shell POSIX',
    unknown: 'motiu desconegut',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell d’inici de sessió',
    loginInteractive: 'shell d’inici de sessió amb .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH d’inici de sessió: desactivat (Preferències → Shell).',
  loginStatusNotPosix: 'PATH d’inici de sessió: no es fa servir en aquest sistema.',
  loginStatusRunning: (shell: string) =>
    `PATH d’inici de sessió: encara s’està consultant ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH d’inici de sessió: llegit de ${shell} (${mode}) en ${ms} ms, ${entries} ${entries === 1 ? 'entrada' : 'entrades'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH d’inici de sessió: no s’ha llegit de ${shell} (${mode}): ${reason}, després de ${ms} ms. Les ordres fan servir el PATH de l’aplicació i les ubicacions habituals.`,
};
