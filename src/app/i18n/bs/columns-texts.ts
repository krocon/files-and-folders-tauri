import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolone',
  help: 'Space prikazuje ili skriva kolonu, Alt+↑ / Alt+↓ je premješta. Izbor važi za oba panela i sve kartice; širine pripadaju svakoj kartici posebno.',
  listLabel: 'Kolone liste datoteka',
  always: 'uvijek prikazano',
  moveUp: 'Pomjeri gore',
  moveDown: 'Pomjeri dolje',
  defaults: 'Zadano',
  cancel: 'Otkaži',
  ok: 'U redu',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: prikazano`,
  hidden: (name: string) => `${name}: skriveno`,
  moved: (name: string, position: number, count: number) =>
    `${name}: položaj ${position} od ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Ime',
    ext: 'Ekstenzija',
    size: 'Veličina',
    modifiedMs: 'Izmijenjeno',
    createdMs: 'Kreirano',
    accessedMs: 'Posljednji pristup',
    attrs: 'Dozvole / atributi',
    type: 'Vrsta',
  },
};
