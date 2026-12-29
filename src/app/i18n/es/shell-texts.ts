import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SHELL_EN } from '../../features/shell/shell-texts';

/** Textos en español de la barra de shell (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Comando de shell',
  placeholder: 'Introducir comando de shell',
  placeholderArchive: 'No disponible dentro de un archivo comprimido',
  placeholderNoFolder: 'Este panel no muestra ninguna carpeta',
  placeholderDisabled: 'La barra de shell está desactivada en los ajustes',
  suggestions: 'Comandos del historial',
  output: 'Salida del shell',
  stop: 'Detener',
  stopTitle: 'Detener el comando (Esc)',
  copy: 'Copiar',
  copyTitle: 'Copiar la salida',
  clear: 'Limpiar',
  clearTitle: 'Limpiar la salida',
  collapse: 'Ocultar salida',
  expand: 'Mostrar salida',
  resize: 'Altura de la salida del shell',
  running: 'en ejecución…',
  interactiveHint:
    'Los programas interactivos (vim, ssh, top) necesitan un terminal: Abrir terminal aquí.',
  trimmed: '… se eliminaron las líneas más antiguas',
  dropped: (kb) => `… se omitieron ${kb} KB de salida`,
  exitCode: (code) => `Código de salida ${code}`,
  signal: (sig) => `Finalizado por señal ${sig}`,
  cancelled: 'Cancelado',
  stillRunning: 'Un comando sigue en ejecución – Esc lo cancela.',
  finished: (code) =>
    code === 0 || code === null
      ? 'Comando finalizado.'
      : `Comando finalizado con código de salida ${code}.`,
  copied: 'Salida copiada.',
  loginEnvUnavailable: (reason) =>
    `No se pudo leer el PATH del shell de inicio de sesión (${reason}); se usa el PATH de la aplicación más las ubicaciones estándar. Ajustes → Shell.`,
  loginEnvReasons: {
    timeout: 'sin respuesta en 10 s',
    noEof: 'el shell terminó, pero un programa que inició mantiene la salida abierta',
    exitStatus: 'el shell terminó con un error antes de imprimir su entorno',
    incomplete: 'el shell terminó antes de imprimir su entorno',
    noPath: 'su entorno no tiene PATH',
    spawn: 'no se pudo iniciar el shell',
    tooLarge: 'demasiada salida',
    notPosix: 'no es un shell POSIX',
    unknown: 'motivo desconocido',
  },
  loginModes: {
    login: 'shell de inicio de sesión',
    loginInteractive: 'shell de inicio de sesión con .zshrc/.bashrc',
  },
  loginStatusOff: 'PATH de inicio de sesión: desactivado (Ajustes → Shell).',
  loginStatusNotPosix: 'PATH de inicio de sesión: no se usa en este sistema.',
  loginStatusRunning: (shell) => `PATH de inicio de sesión: consultando a ${shell} …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `PATH de inicio de sesión: leído de ${shell} (${mode}) en ${ms} ms, ${entries} ${entries === 1 ? 'entrada' : 'entradas'}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `PATH de inicio de sesión: no se leyó de ${shell} (${mode}): ${reason}, tras ${ms} ms. Los comandos usan el PATH de la aplicación más las ubicaciones estándar.`,
};
