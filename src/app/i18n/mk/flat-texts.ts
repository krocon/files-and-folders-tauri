import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const entries = (n: number) =>
  `${n === 1 ? '1' : formatCount(n)} ${form(n, { one: 'ставка', other: 'ставки' })}`;

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Рамен приказ: ${folder}`,
  headerTitle: (root: string) => `Сите датотеки под ${root} – Mod+B: назад на нормалниот приказ`,
  tabTitle: (path: string) => `Рамен приказ: ${path}`,
  entries,
  listing: 'Се составува список…',
  refreshing: 'Се ажурира…',
  truncated: (n: number) => `граница ${formatCount(n)} – нецелосно`,
  cancelled: 'запрено – нецелосно',
  showDirs: 'Прикажи папки',
  normalView: 'Нормален приказ',
  normalViewTitle: 'Назад на нормалниот приказ (Mod+B)',
  finished: (n: number) => `Рамен приказ: ${entries(n)}`,
  finishedTruncated: (n: number) => `Рамен приказ: ${entries(n)} – списокот е нецелосен (граница)`,
  pathColumn: 'Патека',
  notHere: 'За рамниот приказ е потребна локална папка',
};
