import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Columnes',
  help: 'Espai mostra o amaga una columna, Alt+↑ / Alt+↓ la mou. La tria val per als dos panells i totes les pestanyes; les amplades són de cada pestanya.',
  listLabel: 'Columnes de la llista de fitxers',
  always: 'es mostra sempre',
  moveUp: 'Mou amunt',
  moveDown: 'Mou avall',
  defaults: 'Valors per defecte',
  cancel: 'Cancel·la',
  ok: 'D’acord',
  shown: (name: string) => `${name}: es mostra`,
  hidden: (name: string) => `${name}: amagada`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posició ${position} de ${count}`,
  names: {
    name: 'Nom',
    ext: 'Extensió',
    size: 'Mida',
    modifiedMs: 'Modificació',
    createdMs: 'Creació',
    accessedMs: 'Últim accés',
    attrs: 'Permisos / atributs',
    type: 'Tipus',
  },
};
