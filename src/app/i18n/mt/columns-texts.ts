import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolonni',
  help: 'Space juri jew jaħbi kolonna, Alt+↑ / Alt+↓ imexxiha. L-għażla tapplika għaż-żewġ pannelli u għat-tabs kollha; il-wisgħat huma ta’ kull tab għaliha.',
  listLabel: 'Kolonni tal-lista tal-fajls',
  always: 'dejjem murija',
  moveUp: 'Mexxi ’l fuq',
  moveDown: 'Mexxi ’l isfel',
  defaults: 'Valuri predefiniti',
  cancel: 'Ikkanċella',
  ok: 'OK',
  shown: (name: string) => `${name}: murija`,
  hidden: (name: string) => `${name}: moħbija`,
  moved: (name: string, position: number, count: number) =>
    `${name}: pożizzjoni ${position} minn ${count}`,
  names: {
    name: 'Isem',
    ext: 'Estensjoni',
    size: 'Daqs',
    modifiedMs: 'Immodifikat',
    createdMs: 'Maħluq',
    accessedMs: 'L-aħħar aċċess',
    attrs: 'Permessi / attributi',
    type: 'Tip',
  },
};
