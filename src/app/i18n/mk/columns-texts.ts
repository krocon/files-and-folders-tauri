import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Колони',
  help: 'Space прикажува или скрива колона, Alt+↑ / Alt+↓ ја преместува. Изборот важи за двата панела и сите картички; ширините се посебни за секоја картичка.',
  listLabel: 'Колони на списокот со датотеки',
  always: 'секогаш прикажана',
  moveUp: 'Премести нагоре',
  moveDown: 'Премести надолу',
  defaults: 'Стандардно',
  cancel: 'Откажи',
  ok: 'Во ред',
  shown: (name: string) => `${name}: прикажана`,
  hidden: (name: string) => `${name}: скриена`,
  moved: (name: string, position: number, count: number) =>
    `${name}: позиција ${position} од ${count}`,
  names: {
    name: 'Име',
    ext: 'Наставка',
    size: 'Големина',
    modifiedMs: 'Изменето',
    createdMs: 'Создадено',
    accessedMs: 'Последен пристап',
    attrs: 'Дозволи / атрибути',
    type: 'Тип',
  },
};
