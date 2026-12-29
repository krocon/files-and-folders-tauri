import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Раван приказ: ${folder}`,
  headerTitle: (root: string) => `Све датотеке испод ${root} – Mod+B: назад на обичан приказ`,
  tabTitle: (path: string) => `Раван приказ: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Прављење списка…',
  refreshing: 'Ажурирање…',
  truncated: (n: number) => `ограничење ${formatCount(n)} – непотпуно`,
  cancelled: 'заустављено – непотпуно',
  showDirs: 'Прикажи фасцикле',
  normalView: 'Обичан приказ',
  normalViewTitle: 'Назад на обичан приказ (Mod+B)',
  finished: (n: number) => `Раван приказ: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Раван приказ: ${entries(n, formatCount(n))} – списак је непотпун (ограничење)`,
  pathColumn: 'Путања',
  notHere: 'За раван приказ је потребна локална фасцикла',
};
