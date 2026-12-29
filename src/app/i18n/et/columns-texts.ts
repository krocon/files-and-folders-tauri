import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Veerud',
  help: 'Tühikuklahv näitab või peidab veeru, Alt+↑ / Alt+↓ nihutab seda. Valik kehtib mõlemale paneelile ja kõigile vahekaartidele; laiused on igal vahekaardil omad.',
  listLabel: 'Faililoendi veerud',
  always: 'alati nähtav',
  moveUp: 'Nihuta üles',
  moveDown: 'Nihuta alla',
  defaults: 'Vaikeväärtused',
  cancel: 'Loobu',
  ok: 'OK',
  shown: (name: string) => `${name}: nähtav`,
  hidden: (name: string) => `${name}: peidetud`,
  moved: (name: string, position: number, count: number) => `${name}: koht ${position} / ${count}`,
  names: {
    name: 'Nimi',
    ext: 'Laiend',
    size: 'Suurus',
    modifiedMs: 'Muudetud',
    createdMs: 'Loodud',
    accessedMs: 'Viimati avatud',
    attrs: 'Õigused / atribuudid',
    type: 'Tüüp',
  },
};
