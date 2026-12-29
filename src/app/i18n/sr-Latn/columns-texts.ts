// Made from ../sr/columns-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolone',
  help: 'Razmaknica prikazuje ili sakriva kolonu, Alt+↑ / Alt+↓ je pomera. Izbor važi za oba panela i sve kartice; širine pripadaju svakoj kartici posebno.',
  listLabel: 'Kolone spiska datoteka',
  always: 'uvek prikazano',
  moveUp: 'Pomeri nagore',
  moveDown: 'Pomeri nadole',
  defaults: 'Podrazumevano',
  cancel: 'Otkaži',
  ok: 'U redu',
  shown: (name: string) => `${name}: prikazano`,
  hidden: (name: string) => `${name}: sakriveno`,
  moved: (name: string, position: number, count: number) =>
    `${name}: mesto ${position} od ${count}`,
  names: {
    name: 'Ime',
    ext: 'Ekstenzija',
    size: 'Veličina',
    modifiedMs: 'Izmenjeno',
    createdMs: 'Napravljeno',
    accessedMs: 'Poslednji pristup',
    attrs: 'Dozvole / atributi',
    type: 'Tip',
  },
};
