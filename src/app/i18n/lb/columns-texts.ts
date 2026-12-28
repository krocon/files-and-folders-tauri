import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonnen',
  help: 'D’Espace-Tast weist oder verstoppt eng Kolonn, Alt+↑ / Alt+↓ réckelt se. D’Auswiel gëllt fir béid Säiten a fir all Tabs; d’Breeten huet all Tab fir sech.',
  listLabel: 'Kolonne vun der Fichierslëscht',
  always: 'ëmmer gewisen',
  moveUp: 'No uewe réckelen',
  moveDown: 'No ënne réckelen',
  defaults: 'Standard',
  cancel: 'Ofbriechen',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: gewisen`,
  hidden: (name: string) => `${name}: verstoppt`,
  moved: (name: string, position: number, count: number) =>
    `${name}: Positioun ${position} vun ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Numm',
    ext: 'Extensioun',
    size: 'Gréisst',
    modifiedMs: 'Geännert',
    createdMs: 'Ugeluecht',
    accessedMs: 'Leschten Zougrëff',
    attrs: 'Rechter / Attributer',
    type: 'Typ',
  },
};
