import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Colúin',
  help: 'Taispeánann nó folaíonn an spásbharra colún, bogann Alt+↑ / Alt+↓ é. Baineann an rogha leis an dá phainéal agus le gach cluaisín; is le gach cluaisín a leithid féin.',
  listLabel: 'Colúin an liosta comhad',
  always: 'ar taispeáint i gcónaí',
  moveUp: 'Bog suas',
  moveDown: 'Bog síos',
  defaults: 'Réamhshocruithe',
  cancel: 'Cealaigh',
  ok: 'OK',
  shown: (name: string) => `${name}: ar taispeáint`,
  hidden: (name: string) => `${name}: folaithe`,
  moved: (name: string, position: number, count: number) =>
    `${name}: ionad ${position} as ${count}`,
  names: {
    name: 'Ainm',
    ext: 'Iarmhír',
    size: 'Méid',
    modifiedMs: 'Athraithe',
    createdMs: 'Cruthaithe',
    accessedMs: 'Rochtain dheireanach',
    attrs: 'Ceadanna / tréithe',
    type: 'Cineál',
  },
};
