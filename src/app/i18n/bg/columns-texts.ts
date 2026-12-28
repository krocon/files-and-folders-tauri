import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Колони',
  help: 'Интервал показва или скрива колона, Alt+↑ / Alt+↓ я премества. Изборът важи за двата панела и всички раздели; ширината се пази за всеки раздел.',
  listLabel: 'Колони на списъка с файлове',
  always: 'винаги се показва',
  moveUp: 'Преместване нагоре',
  moveDown: 'Преместване надолу',
  defaults: 'По подразбиране',
  cancel: 'Отказ',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: показва се`,
  hidden: (name: string) => `${name}: скрита`,
  moved: (name: string, position: number, count: number) =>
    `${name}: позиция ${position} от ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Име',
    ext: 'Разширение',
    size: 'Размер',
    modifiedMs: 'Променен',
    createdMs: 'Създаден',
    accessedMs: 'Последен достъп',
    attrs: 'Права / атрибути',
    type: 'Тип',
  },
};
