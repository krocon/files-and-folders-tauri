import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Zutabeak',
  help: 'Zuriune-teklak zutabe bat erakusten edo ezkutatzen du, Alt+↑ / Alt+↓ teklek mugitu egiten dute. Aukerak bi paneletan eta fitxa guztietan balio du; zabalerak fitxa bakoitzarenak dira.',
  listLabel: 'Fitxategi-zerrendaren zutabeak',
  always: 'beti ikusgai',
  moveUp: 'Eraman gora',
  moveDown: 'Eraman behera',
  defaults: 'Lehenetsiak',
  cancel: 'Utzi',
  ok: 'Ados',
  shown: (name: string) => `${name}: ikusgai`,
  hidden: (name: string) => `${name}: ezkutatuta`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posizioa ${position} / ${count}`,
  names: {
    name: 'Izena',
    ext: 'Luzapena',
    size: 'Tamaina',
    modifiedMs: 'Aldatze-data',
    createdMs: 'Sortze-data',
    accessedMs: 'Azken atzipena',
    attrs: 'Baimenak / atributuak',
    type: 'Mota',
  },
};
