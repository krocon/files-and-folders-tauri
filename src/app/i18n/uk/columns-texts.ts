import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Стовпці',
  help: 'Пробіл показує або приховує стовпець, Alt+↑ / Alt+↓ переміщує його. Вибір діє для обох панелей і всіх вкладок; ширина в кожної вкладки своя.',
  listLabel: 'Стовпці списку файлів',
  always: 'показується завжди',
  moveUp: 'Перемістити вгору',
  moveDown: 'Перемістити вниз',
  defaults: 'Типові значення',
  cancel: 'Скасувати',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: показано`,
  hidden: (name: string) => `${name}: приховано`,
  moved: (name: string, position: number, count: number) =>
    `${name}: позиція ${position} з ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Назва',
    ext: 'Розширення',
    size: 'Розмір',
    modifiedMs: 'Змінено',
    createdMs: 'Створено',
    accessedMs: 'Останній доступ',
    attrs: 'Права / атрибути',
    type: 'Тип',
  },
};
