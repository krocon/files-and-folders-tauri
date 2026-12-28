import type { PartialTranslation } from '../../core/i18n/i18n';
import type { COLUMNS_EN } from '../../features/columns/columns-texts';

/** Русские тексты выбора столбцов и режимов просмотра (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Столбцы',
  help: 'Пробел показывает или скрывает столбец, Alt+↑ / Alt+↓ перемещает его. Выбор применяется к обеим панелям и всем вкладкам; ширина столбцов сохраняется отдельно для каждой вкладки.',
  listLabel: 'Столбцы списка файлов',
  always: 'всегда отображается',
  moveUp: 'Вверх',
  moveDown: 'Вниз',
  defaults: 'По умолчанию',
  cancel: 'Отмена',
  ok: 'OK',
  shown: (name) => `${name}: показан`,
  hidden: (name) => `${name}: скрыт`,
  moved: (name, position, count) => `${name}: позиция ${position} из ${count}`,
  names: {
    name: 'Имя',
    ext: 'Расширение',
    size: 'Размер',
    modifiedMs: 'Изменён',
    createdMs: 'Создан',
    accessedMs: 'Последний доступ',
    attrs: 'Права / атрибуты',
    type: 'Тип',
  },
};
