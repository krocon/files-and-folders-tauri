import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolumner',
  help: 'Mellanslag visar eller döljer en kolumn, Alt+↑ / Alt+↓ flyttar den. Valet gäller för båda panelerna och alla flikar; bredderna hör till varje flik.',
  listLabel: 'Fillistans kolumner',
  always: 'visas alltid',
  moveUp: 'Flytta upp',
  moveDown: 'Flytta ner',
  defaults: 'Standardvärden',
  cancel: 'Avbryt',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: visas`,
  hidden: (name: string) => `${name}: dold`,
  moved: (name: string, position: number, count: number) =>
    `${name}: position ${position} av ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Namn',
    ext: 'Filtillägg',
    size: 'Storlek',
    modifiedMs: 'Ändrad',
    createdMs: 'Skapad',
    accessedMs: 'Senaste åtkomst',
    attrs: 'Behörigheter/attribut',
    type: 'Typ',
  },
};
