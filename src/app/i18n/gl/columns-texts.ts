import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Columnas',
  help: 'Espazo mostra ou oculta unha columna, Alt+↑ / Alt+↓ móvea. A escolla vale para os dous paneis e todas as lapelas; os anchos son de cada lapela.',
  listLabel: 'Columnas da lista de ficheiros',
  always: 'sempre visible',
  moveUp: 'Subir',
  moveDown: 'Baixar',
  defaults: 'Predeterminadas',
  cancel: 'Cancelar',
  ok: 'Aceptar',
  shown: (name: string) => `${name}: visible`,
  hidden: (name: string) => `${name}: oculta`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posición ${position} de ${count}`,
  names: {
    name: 'Nome',
    ext: 'Extensión',
    size: 'Tamaño',
    modifiedMs: 'Modificación',
    createdMs: 'Creación',
    accessedMs: 'Último acceso',
    attrs: 'Permisos / atributos',
    type: 'Tipo',
  },
};
