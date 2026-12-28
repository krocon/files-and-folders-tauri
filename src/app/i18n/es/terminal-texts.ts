import type { PartialTranslation } from '../../core/i18n/i18n';
import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';

/** Textos en español del panel de terminal (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminales',
  newTab: 'Nuevo terminal',
  newTabWith: 'Nuevo terminal con…',
  closeTab: (name) => `Cerrar ${name}`,
  split: 'Dividir',
  find: 'Buscar en la salida',
  cdHere: 'Ir a la carpeta del panel activo',
  hide: 'Ocultar terminal',
  resize: 'Altura del terminal',
  screen: (name) => `Terminal ${name}`,
  empty: 'No hay ningún terminal en ejecución.',
  start: 'Iniciar terminal',
  starting: 'Iniciando…',
  exited: (code) =>
    code === null
      ? 'El shell ha finalizado.'
      : `El shell ha finalizado (código de salida ${code}).`,
  closePane: 'Cerrar',
  restart: 'Iniciar de nuevo',
  failed: (reason) => `No se pudo iniciar el terminal. ${reason}`,
  findLabel: 'Buscar',
  findPlaceholder: 'Buscar en la salida',
  findNext: 'Coincidencia siguiente',
  findPrev: 'Coincidencia anterior',
  findClose: 'Cerrar búsqueda',
  findCount: (index, count) => (count === 0 ? 'Sin coincidencias' : `${index} de ${count}`),
  tooMany: 'Hay demasiados terminales abiertos – cierra uno primero.',
  cdBusy: 'En este terminal se está ejecutando un programa a pantalla completa.',
  pasteAsk: (lines) =>
    `¿Pegar ${lines} ${lines === 1 ? 'línea' : 'líneas'}? Este shell ejecuta cada línea de inmediato.`,
  paste: 'Pegar',
  pasteCancel: 'Cancelar',
  noFolder: 'Este panel no muestra ninguna carpeta local.',
  announceOpen: 'Terminal mostrado',
  announceHidden: 'Terminal oculto',
};
