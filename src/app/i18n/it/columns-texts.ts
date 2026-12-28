import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Colonne',
  help: 'Spazio mostra o nasconde una colonna, Alt+↑ / Alt+↓ la sposta. La scelta vale per entrambi i pannelli e tutte le schede; le larghezze sono proprie di ogni scheda.',
  listLabel: 'Colonne dell’elenco file',
  always: 'sempre visibile',
  moveUp: 'Sposta su',
  moveDown: 'Sposta giù',
  defaults: 'Predefinite',
  cancel: 'Annulla',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: visibile`,
  hidden: (name: string) => `${name}: nascosta`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posizione ${position} di ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Nome',
    ext: 'Estensione',
    size: 'Dimensione',
    modifiedMs: 'Ultima modifica',
    createdMs: 'Creazione',
    accessedMs: 'Ultimo accesso',
    attrs: 'Permessi / attributi',
    type: 'Tipo',
  },
};
