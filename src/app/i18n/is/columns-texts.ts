import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Dálkar',
  help: 'Bilslá sýnir eða felur dálk, Alt+↑ / Alt+↓ færir hann. Valið gildir fyrir bæði spjöldin og alla flipa; breiddirnar tilheyra hverjum flipa.',
  listLabel: 'Dálkar skráalistans',
  always: 'alltaf sýnt',
  moveUp: 'Færa upp',
  moveDown: 'Færa niður',
  defaults: 'Sjálfgefið',
  cancel: 'Hætta við',
  ok: 'Í lagi',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: sýnt`,
  hidden: (name: string) => `${name}: falið`,
  moved: (name: string, position: number, count: number) => `${name}: sæti ${position} af ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Nafn',
    ext: 'Skráarending',
    size: 'Stærð',
    modifiedMs: 'Breytt',
    createdMs: 'Stofnað',
    accessedMs: 'Síðast opnað',
    attrs: 'Heimildir / eigindi',
    type: 'Tegund',
  },
};
