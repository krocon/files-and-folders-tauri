import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonnas',
  help: 'Atstarpe parāda vai paslēpj kolonnu, Alt+↑ / Alt+↓ to pārvieto. Izvēle attiecas uz abiem paneļiem un visām cilnēm; platums katrai cilnei ir savs.',
  listLabel: 'Failu saraksta kolonnas',
  always: 'vienmēr redzama',
  moveUp: 'Pārvietot augšup',
  moveDown: 'Pārvietot lejup',
  defaults: 'Noklusējums',
  cancel: 'Atcelt',
  ok: 'Labi',
  shown: (name: string) => `${name}: redzama`,
  hidden: (name: string) => `${name}: paslēpta`,
  moved: (name: string, position: number, count: number) =>
    `${name}: ${position}. vieta no ${count}`,
  names: {
    name: 'Nosaukums',
    ext: 'Paplašinājums',
    size: 'Lielums',
    modifiedMs: 'Modificēts',
    createdMs: 'Izveidots',
    accessedMs: 'Pēdējā piekļuve',
    attrs: 'Atļaujas / atribūti',
    type: 'Tips',
  },
};
