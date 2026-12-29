import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Ravni prikaz: ${folder}`,
  headerTitle: (root: string) => `Sve datoteke ispod ${root} – Mod+B: nazad na običan prikaz`,
  tabTitle: (path: string) => `Ravni prikaz: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Čitanje…',
  refreshing: 'Ažuriranje…',
  truncated: (n: number) => `granica ${formatCount(n)} – nepotpuno`,
  cancelled: 'zaustavljeno – nepotpuno',
  showDirs: 'Prikaži fascikle',
  normalView: 'Običan prikaz',
  normalViewTitle: 'Nazad na običan prikaz (Mod+B)',
  finished: (n: number) => `Ravni prikaz: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Ravni prikaz: ${entries(n, formatCount(n))} – lista je nepotpuna (granica)`,
  pathColumn: 'Putanja',
  notHere: 'Ravni prikaz zahtijeva lokalnu fasciklu',
};
