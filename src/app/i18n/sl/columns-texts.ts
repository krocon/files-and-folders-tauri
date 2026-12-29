import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Stolpci',
  help: 'Preslednica pokaže ali skrije stolpec, Alt+↑ / Alt+↓ ga premakne. Izbira velja za obe podokni in vse zavihke; širine ima vsak zavihek svoje.',
  listLabel: 'Stolpci seznama datotek',
  always: 'vedno prikazano',
  moveUp: 'Premakni gor',
  moveDown: 'Premakni dol',
  defaults: 'Privzeto',
  cancel: 'Prekliči',
  ok: 'V redu',
  shown: (name) => `${name}: prikazano`,
  hidden: (name) => `${name}: skrito`,
  moved: (name, position, count) => `${name}: mesto ${position} od ${count}`,
  names: {
    name: 'Ime',
    ext: 'Končnica',
    size: 'Velikost',
    modifiedMs: 'Spremenjeno',
    createdMs: 'Ustvarjeno',
    accessedMs: 'Zadnji dostop',
    attrs: 'Dovoljenja / atributi',
    type: 'Vrsta',
  },
};
