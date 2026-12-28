import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonat',
  help: 'Space shfaq ose fsheh një kolonë, Alt+↑ / Alt+↓ e lëviz. Zgjedhja vlen për të dy panelet dhe të gjitha skedat; gjerësitë i ka secila skedë të vetat.',
  listLabel: 'Kolonat e listës së skedarëve',
  always: 'shfaqet gjithmonë',
  moveUp: 'Lëviz lart',
  moveDown: 'Lëviz poshtë',
  defaults: 'Parazgjedhjet',
  cancel: 'Anulo',
  ok: 'OK',
  shown: (name: string) => `${name}: shfaqet`,
  hidden: (name: string) => `${name}: e fshehur`,
  moved: (name: string, position: number, count: number) =>
    `${name}: pozicioni ${position} nga ${count}`,
  names: {
    name: 'Emri',
    ext: 'Prapashtesa',
    size: 'Madhësia',
    modifiedMs: 'Ndryshuar',
    createdMs: 'Krijuar',
    accessedMs: 'Qasja e fundit',
    attrs: 'Lejet / atributet',
    type: 'Lloji',
  },
};
