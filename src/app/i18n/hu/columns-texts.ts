import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Oszlopok',
  help: 'A Szóköz megjelenít vagy elrejt egy oszlopot, az Alt+↑ / Alt+↓ áthelyezi. A választás mindkét panelre és minden lapra érvényes; a szélességek laponként külön tárolódnak.',
  listLabel: 'A fájllista oszlopai',
  always: 'mindig látható',
  moveUp: 'Mozgatás fel',
  moveDown: 'Mozgatás le',
  defaults: 'Alapértelmezések',
  cancel: 'Mégse',
  ok: 'OK',
  shown: (name: string) => `${name}: látható`,
  hidden: (name: string) => `${name}: rejtett`,
  moved: (name: string, position: number, count: number) => `${name}: hely: ${position} / ${count}`,
  names: {
    name: 'Név',
    ext: 'Kiterjesztés',
    size: 'Méret',
    modifiedMs: 'Módosítva',
    createdMs: 'Létrehozva',
    accessedMs: 'Utolsó hozzáférés',
    attrs: 'Jogosultságok / attribútumok',
    type: 'Típus',
  },
};
