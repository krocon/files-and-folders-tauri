import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonner',
  help: 'Mellomrom viser eller skjuler en kolonne, Alt+↑ / Alt+↓ flytter den. Valget gjelder begge paneler og alle faner; breddene hører til hver enkelt fane.',
  listLabel: 'Kolonner i fillisten',
  always: 'vises alltid',
  moveUp: 'Flytt opp',
  moveDown: 'Flytt ned',
  defaults: 'Standardverdier',
  cancel: 'Avbryt',
  ok: 'OK',
  shown: (name: string) => `${name}: vises`,
  hidden: (name: string) => `${name}: skjult`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posisjon ${position} av ${count}`,
  names: {
    name: 'Navn',
    ext: 'Filendelse',
    size: 'Størrelse',
    modifiedMs: 'Endret',
    createdMs: 'Opprettet',
    accessedMs: 'Sist åpnet',
    attrs: 'Rettigheter / attributter',
    type: 'Type',
  },
};
