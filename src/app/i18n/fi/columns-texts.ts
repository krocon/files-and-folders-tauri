import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Sarakkeet',
  help: 'Välilyönti näyttää tai piilottaa sarakkeen, Alt+↑ / Alt+↓ siirtää sitä. Valinta koskee molempia paneeleja ja kaikkia välilehtiä; leveydet ovat välilehtikohtaisia.',
  listLabel: 'Tiedostoluettelon sarakkeet',
  always: 'näytetään aina',
  moveUp: 'Siirrä ylös',
  moveDown: 'Siirrä alas',
  defaults: 'Oletukset',
  cancel: 'Peruuta',
  ok: 'OK',
  shown: (name: string) => `${name}: näytetään`,
  hidden: (name: string) => `${name}: piilotettu`,
  moved: (name: string, position: number, count: number) => `${name}: sija ${position}/${count}`,
  names: {
    name: 'Nimi',
    ext: 'Tunniste',
    size: 'Koko',
    modifiedMs: 'Muokattu',
    createdMs: 'Luotu',
    accessedMs: 'Viimeksi käytetty',
    attrs: 'Oikeudet / määritteet',
    type: 'Tyyppi',
  },
};
