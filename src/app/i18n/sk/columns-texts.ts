import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the column choice and the view modes (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Stĺpce',
  help: 'Medzerník zobrazí alebo skryje stĺpec, Alt+↑ / Alt+↓ ho posunie. Výber platí pre oba panely a všetky karty; šírky má každá karta vlastné.',
  listLabel: 'Stĺpce zoznamu súborov',
  always: 'vždy zobrazený',
  moveUp: 'Posunúť nahor',
  moveDown: 'Posunúť nadol',
  defaults: 'Predvolené',
  cancel: 'Zrušiť',
  ok: 'OK',
  /** Announced after a change (live region). */
  shown: (name: string) => `${name}: zobrazený`,
  hidden: (name: string) => `${name}: skrytý`,
  moved: (name: string, position: number, count: number) =>
    `${name}: pozícia ${position} z ${count}`,
  /** Full names of the columns (the header of the list uses short ones). */
  names: {
    name: 'Názov',
    ext: 'Prípona',
    size: 'Veľkosť',
    modifiedMs: 'Zmenené',
    createdMs: 'Vytvorené',
    accessedMs: 'Posledný prístup',
    attrs: 'Oprávnenia / atribúty',
    type: 'Typ',
  },
};
