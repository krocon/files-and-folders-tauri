import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Stulpeliai',
  help: 'Tarpas rodo arba slepia stulpelį, Alt+↑ / Alt+↓ jį perkelia. Pasirinkimas taikomas abiem skydeliams ir visoms kortelėms; pločiai kiekvienoje kortelėje savi.',
  listLabel: 'Failų sąrašo stulpeliai',
  always: 'rodomas visada',
  moveUp: 'Perkelti aukštyn',
  moveDown: 'Perkelti žemyn',
  defaults: 'Numatytieji',
  cancel: 'Atšaukti',
  ok: 'Gerai',
  shown: (name: string) => `${name}: rodomas`,
  hidden: (name: string) => `${name}: paslėptas`,
  moved: (name: string, position: number, count: number) =>
    `${name}: vieta ${position} iš ${count}`,
  names: {
    name: 'Pavadinimas',
    ext: 'Plėtinys',
    size: 'Dydis',
    modifiedMs: 'Pakeista',
    createdMs: 'Sukurta',
    accessedMs: 'Paskutinė prieiga',
    attrs: 'Teisės / atributai',
    type: 'Tipas',
  },
};
