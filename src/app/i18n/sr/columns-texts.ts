import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Колоне',
  help: 'Размакница приказује или сакрива колону, Alt+↑ / Alt+↓ је помера. Избор важи за оба панела и све картице; ширине припадају свакој картици посебно.',
  listLabel: 'Колоне списка датотека',
  always: 'увек приказано',
  moveUp: 'Помери нагоре',
  moveDown: 'Помери надоле',
  defaults: 'Подразумевано',
  cancel: 'Откажи',
  ok: 'У реду',
  shown: (name: string) => `${name}: приказано`,
  hidden: (name: string) => `${name}: сакривено`,
  moved: (name: string, position: number, count: number) =>
    `${name}: место ${position} од ${count}`,
  names: {
    name: 'Име',
    ext: 'Екстензија',
    size: 'Величина',
    modifiedMs: 'Измењено',
    createdMs: 'Направљено',
    accessedMs: 'Последњи приступ',
    attrs: 'Дозволе / атрибути',
    type: 'Тип',
  },
};
