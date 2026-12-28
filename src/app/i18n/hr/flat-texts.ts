import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Ravni prikaz: ${folder}`,
  headerTitle: (root) => `Sve datoteke ispod ${root} – Mod+B: natrag na uobičajeni prikaz`,
  tabTitle: (path) => `Ravni prikaz: ${path}`,
  entries: (n) => entries(n, formatCount(n)),
  listing: 'Izrada popisa…',
  refreshing: 'Osvježavanje…',
  truncated: (n) => `ograničenje ${formatCount(n)} – nepotpuno`,
  cancelled: 'zaustavljeno – nepotpuno',
  showDirs: 'Prikaži mape',
  normalView: 'Uobičajeni prikaz',
  normalViewTitle: 'Natrag na uobičajeni prikaz (Mod+B)',
  finished: (n) => `Ravni prikaz: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n) =>
    `Ravni prikaz: ${entries(n, formatCount(n))} – popis je nepotpun (ograničenje)`,
  pathColumn: 'Putanja',
  notHere: 'Za ravni prikaz potrebna je lokalna mapa',
};
