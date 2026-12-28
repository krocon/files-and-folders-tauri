import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

const counted = (n: number) => entries(n, formatCount(n));

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Plokščiasis rodinys: ${folder}`,
  headerTitle: (root: string) =>
    `Visi failai, esantys žemiau ${root} – Mod+B: grįžti į įprastą rodinį`,
  tabTitle: (path: string) => `Plokščiasis rodinys: ${path}`,
  entries: (n: number) => counted(n),
  listing: 'Sudaromas sąrašas…',
  refreshing: 'Atnaujinama…',
  truncated: (n: number) => `riba ${formatCount(n)} – nepilna`,
  cancelled: 'sustabdyta – nepilna',
  showDirs: 'Rodyti aplankus',
  normalView: 'Įprastas rodinys',
  normalViewTitle: 'Grįžti į įprastą rodinį (Mod+B)',
  finished: (n: number) => `Plokščiasis rodinys: ${counted(n)}`,
  finishedTruncated: (n: number) => `Plokščiasis rodinys: ${counted(n)} – sąrašas nepilnas (riba)`,
  pathColumn: 'Kelias',
  notHere: 'Plokščiajam rodiniui reikia vietinio aplanko',
};
