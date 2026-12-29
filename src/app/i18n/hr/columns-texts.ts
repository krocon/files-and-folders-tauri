import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Stupci',
  help: 'Razmaknica prikazuje ili skriva stupac, Alt+↑ / Alt+↓ ga pomiče. Odabir vrijedi za oba panela i sve kartice; širine pripadaju pojedinoj kartici.',
  listLabel: 'Stupci popisa datoteka',
  always: 'uvijek prikazano',
  moveUp: 'Pomakni gore',
  moveDown: 'Pomakni dolje',
  defaults: 'Zadano',
  cancel: 'Odustani',
  ok: 'U redu',
  /** Announced after a change (live region). */
  shown: (name) => `${name}: prikazano`,
  hidden: (name) => `${name}: skriveno`,
  moved: (name, position, count) => `${name}: položaj ${position} od ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Naziv',
    ext: 'Nastavak',
    size: 'Veličina',
    modifiedMs: 'Izmijenjeno',
    createdMs: 'Stvoreno',
    accessedMs: 'Posljednji pristup',
    attrs: 'Dopuštenja / atributi',
    type: 'Vrsta',
  },
};
