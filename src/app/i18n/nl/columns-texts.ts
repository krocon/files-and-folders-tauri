import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolommen',
  help: 'Spatie toont of verbergt een kolom, Alt+↑ / Alt+↓ verplaatst hem. De keuze geldt voor beide panelen en alle tabbladen; de breedtes horen bij elk tabblad.',
  listLabel: 'Kolommen van de bestandslijst',
  always: 'altijd getoond',
  moveUp: 'Omhoog',
  moveDown: 'Omlaag',
  defaults: 'Standaardwaarden',
  cancel: 'Annuleren',
  ok: 'OK',
  shown: (name: string) => `${name}: getoond`,
  hidden: (name: string) => `${name}: verborgen`,
  moved: (name: string, position: number, count: number) =>
    `${name}: positie ${position} van ${count}`,
  names: {
    name: 'Naam',
    ext: 'Extensie',
    size: 'Grootte',
    modifiedMs: 'Gewijzigd',
    createdMs: 'Aangemaakt',
    accessedMs: 'Laatst geopend',
    attrs: 'Rechten / kenmerken',
    type: 'Type',
  },
};
