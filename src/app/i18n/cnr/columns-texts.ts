import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolone',
  help: 'Razmaknica prikazuje ili sakriva kolonu, Alt+↑ / Alt+↓ je pomjera. Izbor važi za oba panela i sve kartice; širine pripadaju svakoj kartici posebno.',
  listLabel: 'Kolone spiska datoteka',
  always: 'uvijek prikazano',
  moveUp: 'Pomjeri nagore',
  moveDown: 'Pomjeri nadole',
  defaults: 'Podrazumijevano',
  cancel: 'Otkaži',
  ok: 'U redu',
  shown: (name: string) => `${name}: prikazano`,
  hidden: (name: string) => `${name}: sakriveno`,
  moved: (name: string, position: number, count: number) =>
    `${name}: mjesto ${position} od ${count}`,
  names: {
    name: 'Ime',
    ext: 'Ekstenzija',
    size: 'Veličina',
    modifiedMs: 'Izmijenjeno',
    createdMs: 'Napravljeno',
    accessedMs: 'Posljednji pristup',
    attrs: 'Dozvole / atributi',
    type: 'Tip',
  },
};
