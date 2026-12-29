import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Coloane',
  help: 'Spațiu afișează sau ascunde o coloană, Alt+↑ / Alt+↓ o mută. Alegerea este valabilă pentru ambele panouri și toate filele; lățimile aparțin fiecărei file.',
  listLabel: 'Coloanele listei de fișiere',
  always: 'afișată mereu',
  moveUp: 'Mută în sus',
  moveDown: 'Mută în jos',
  defaults: 'Valori implicite',
  cancel: 'Anulează',
  ok: 'OK',
  shown: (name: string) => `${name}: afișată`,
  hidden: (name: string) => `${name}: ascunsă`,
  moved: (name: string, position: number, count: number) =>
    `${name}: poziția ${position} din ${count}`,
  names: {
    name: 'Nume',
    ext: 'Extensie',
    size: 'Dimensiune',
    modifiedMs: 'Modificat',
    createdMs: 'Creat',
    accessedMs: 'Ultima accesare',
    attrs: 'Permisiuni / atribute',
    type: 'Tip',
  },
};
