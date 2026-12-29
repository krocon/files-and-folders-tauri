import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty výběru sloupců a režimů zobrazení. */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Sloupce',
  help: 'Mezerník zobrazí nebo skryje sloupec, Alt+↑ / Alt+↓ ho přesune. Volba platí pro oba panely a všechny karty; šířky má každá karta vlastní.',
  listLabel: 'Sloupce seznamu souborů',
  always: 'zobrazen vždy',
  moveUp: 'Posunout nahoru',
  moveDown: 'Posunout dolů',
  defaults: 'Výchozí',
  cancel: 'Zrušit',
  ok: 'OK',
  shown: (name: string) => `${name}: zobrazeno`,
  hidden: (name: string) => `${name}: skryto`,
  moved: (name: string, position: number, count: number) =>
    `${name}: pozice ${position} z ${count}`,
  names: {
    name: 'Název',
    ext: 'Přípona',
    size: 'Velikost',
    modifiedMs: 'Změněno',
    createdMs: 'Vytvořeno',
    accessedMs: 'Poslední přístup',
    attrs: 'Oprávnění / atributy',
    type: 'Typ',
  },
};
