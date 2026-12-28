// Made from ../sr/flat-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Ravan prikaz: ${folder}`,
  headerTitle: (root: string) => `Sve datoteke ispod ${root} – Mod+B: nazad na običan prikaz`,
  tabTitle: (path: string) => `Ravan prikaz: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Pravljenje spiska…',
  refreshing: 'Ažuriranje…',
  truncated: (n: number) => `ograničenje ${formatCount(n)} – nepotpuno`,
  cancelled: 'zaustavljeno – nepotpuno',
  showDirs: 'Prikaži fascikle',
  normalView: 'Običan prikaz',
  normalViewTitle: 'Nazad na običan prikaz (Mod+B)',
  finished: (n: number) => `Ravan prikaz: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Ravan prikaz: ${entries(n, formatCount(n))} – spisak je nepotpun (ograničenje)`,
  pathColumn: 'Putanja',
  notHere: 'Za ravan prikaz je potrebna lokalna fascikla',
};
