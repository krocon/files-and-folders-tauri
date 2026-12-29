import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Colofnau',
  help: 'Mae’r bylchwr yn dangos neu’n cuddio colofn, ac mae Alt+↑ / Alt+↓ yn ei symud. Mae’r dewis yn berthnasol i’r ddau banel a phob tab; mae’r lledau’n perthyn i bob tab ar wahân.',
  listLabel: 'Colofnau’r rhestr ffeiliau',
  always: 'dangosir bob amser',
  moveUp: 'Symud i fyny',
  moveDown: 'Symud i lawr',
  defaults: 'Rhagosodiadau',
  cancel: 'Canslo',
  ok: 'Iawn',
  shown: (name: string) => `${name}: wedi’i dangos`,
  hidden: (name: string) => `${name}: wedi’i chuddio`,
  moved: (name: string, position: number, count: number) => `${name}: safle ${position} o ${count}`,
  names: {
    name: 'Enw',
    ext: 'Estyniad',
    size: 'Maint',
    modifiedMs: 'Newidiwyd',
    createdMs: 'Crëwyd',
    accessedMs: 'Cyrchwyd ddiwethaf',
    attrs: 'Caniatadau / priodoleddau',
    type: 'Math',
  },
};
