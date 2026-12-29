import type { PartialTranslation } from '../../core/i18n/i18n';
import type { COLUMNS_EN } from '../../features/columns/columns-texts';

/** Textos en español de la selección de columnas y modos de vista (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Columnas',
  help: 'Espacio muestra u oculta una columna, Alt+↑ / Alt+↓ la mueve. La selección se aplica a ambos paneles y a todas las pestañas; los anchos pertenecen a cada pestaña.',
  listLabel: 'Columnas de la lista de archivos',
  always: 'siempre visible',
  moveUp: 'Subir',
  moveDown: 'Bajar',
  defaults: 'Predeterminados',
  cancel: 'Cancelar',
  ok: 'OK',
  shown: (name) => `${name}: mostrada`,
  hidden: (name) => `${name}: oculta`,
  moved: (name, position, count) => `${name}: posición ${position} de ${count}`,
  names: {
    name: 'Nombre',
    ext: 'Extensión',
    size: 'Tamaño',
    modifiedMs: 'Modificado',
    createdMs: 'Creado',
    accessedMs: 'Último acceso',
    attrs: 'Permisos / atributos',
    type: 'Tipo',
  },
};
