import type { PartialTranslation } from '../../core/i18n/i18n';
import type { COLUMNS_EN } from '../../features/columns/columns-texts';

/** Polskie teksty wyboru kolumn i trybów widoku (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Kolumny',
  help: 'Spacja pokazuje lub ukrywa kolumnę, Alt+↑ / Alt+↓ ją przesuwa. Wybór dotyczy obu paneli i wszystkich kart; szerokości należą do każdej karty osobno.',
  listLabel: 'Kolumny listy plików',
  always: 'zawsze widoczna',
  moveUp: 'Przesuń w górę',
  moveDown: 'Przesuń w dół',
  defaults: 'Domyślne',
  cancel: 'Anuluj',
  ok: 'OK',
  shown: (name) => `${name}: widoczna`,
  hidden: (name) => `${name}: ukryta`,
  moved: (name, position, count) => `${name}: pozycja ${position} z ${count}`,
  names: {
    name: 'Nazwa',
    ext: 'Rozszerzenie',
    size: 'Rozmiar',
    modifiedMs: 'Zmodyfikowano',
    createdMs: 'Utworzono',
    accessedMs: 'Ostatni dostęp',
    attrs: 'Uprawnienia / atrybuty',
    type: 'Typ',
  },
};
