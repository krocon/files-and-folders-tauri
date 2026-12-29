import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonner',
  help: 'Mellemrum viser eller skjuler en kolonne, Alt+↑ / Alt+↓ flytter den. Valget gælder for begge paneler og alle faner; bredderne hører til den enkelte fane.',
  listLabel: 'Fillistens kolonner',
  always: 'vises altid',
  moveUp: 'Flyt op',
  moveDown: 'Flyt ned',
  defaults: 'Standard',
  cancel: 'Annullér',
  ok: 'OK',
  shown: (name: string) => `${name}: vises`,
  hidden: (name: string) => `${name}: skjult`,
  moved: (name: string, position: number, count: number) =>
    `${name}: plads ${position} af ${count}`,
  names: {
    name: 'Navn',
    ext: 'Filtypenavn',
    size: 'Størrelse',
    modifiedMs: 'Ændret',
    createdMs: 'Oprettet',
    accessedMs: 'Senest åbnet',
    attrs: 'Rettigheder / attributter',
    type: 'Type',
  },
};
