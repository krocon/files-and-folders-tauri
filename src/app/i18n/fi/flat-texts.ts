import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { grouped } from './words';

const entries = (n: number) => grouped(n, 'kohde', 'kohdetta');

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Litteä näkymä: ${folder}`,
  headerTitle: (root: string) =>
    `Kaikki tiedostot kansiossa ${root} ja sen alikansioissa – Mod+B: takaisin tavalliseen näkymään`,
  tabTitle: (path: string) => `Litteä näkymä: ${path}`,
  entries,
  listing: 'Luetellaan…',
  refreshing: 'Päivitetään…',
  truncated: (n: number) => `raja ${formatCount(n)} – epätäydellinen`,
  cancelled: 'pysäytetty – epätäydellinen',
  showDirs: 'Näytä kansiot',
  normalView: 'Tavallinen näkymä',
  normalViewTitle: 'Takaisin tavalliseen näkymään (Mod+B)',
  finished: (n: number) => `Litteä näkymä: ${entries(n)}`,
  finishedTruncated: (n: number) => `Litteä näkymä: ${entries(n)} – luettelo epätäydellinen (raja)`,
  pathColumn: 'Polku',
  notHere: 'Litteä näkymä tarvitsee paikallisen kansion',
};
