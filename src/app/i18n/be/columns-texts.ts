import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Слупкі',
  help: 'Прабел паказвае або хавае слупок, Alt+↑ / Alt+↓ перамяшчае яго. Выбар дзейнічае для абедзвюх панэляў і ўсіх укладак; шырыня ў кожнай укладкі свая.',
  listLabel: 'Слупкі спіса файлаў',
  always: 'паказваецца заўсёды',
  moveUp: 'Перамясціць уверх',
  moveDown: 'Перамясціць уніз',
  defaults: 'Прадвызначана',
  cancel: 'Скасаваць',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: паказваецца`,
  hidden: (name: string) => `${name}: схавана`,
  moved: (name: string, position: number, count: number) => `${name}: месца ${position} з ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Назва',
    ext: 'Пашырэнне',
    size: 'Памер',
    modifiedMs: 'Зменена',
    createdMs: 'Створана',
    accessedMs: 'Апошні доступ',
    attrs: 'Правы доступу / атрыбуты',
    type: 'Тып',
  },
};
