import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => `${formatCount(n)} atriði`;

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Flöt sýn: ${folder}`,
  headerTitle: (root: string) => `Allar skrár undir ${root} – Mod+B: til baka í venjulega sýn`,
  tabTitle: (path: string) => `Flöt sýn: ${path}`,
  entries: (n: number) => entries(n),
  listing: 'Sæki lista…',
  refreshing: 'Uppfæri…',
  truncated: (n: number) => `hámark ${formatCount(n)} – ófullkomið`,
  cancelled: 'stöðvað – ófullkomið',
  showDirs: 'Sýna möppur',
  normalView: 'Venjuleg sýn',
  normalViewTitle: 'Til baka í venjulega sýn (Mod+B)',
  finished: (n: number) => `Flöt sýn: ${entries(n)}`,
  finishedTruncated: (n: number) => `Flöt sýn: ${entries(n)} – listinn er ófullkominn (hámark)`,
  pathColumn: 'Slóð',
  notHere: 'Flöt sýn þarf staðbundna möppu',
};
