import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const entries = (n: number) => `${formatCount(n)} ${ru(n, 'элемент', 'элемента', 'элементов')}`;

/** Русские тексты плоского вида (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Плоский вид: ${folder}`,
  headerTitle: (root) => `Все файлы внутри ${root} – Mod+B: вернуться к обычному виду`,
  tabTitle: (path) => `Плоский вид: ${path}`,
  entries,
  listing: 'Загрузка списка…',
  refreshing: 'Обновление…',
  truncated: (n) => `лимит ${formatCount(n)} – не полностью`,
  cancelled: 'остановлено – не полностью',
  showDirs: 'Показывать папки',
  normalView: 'Обычный вид',
  normalViewTitle: 'Вернуться к обычному виду (Mod+B)',
  finished: (n) => `Плоский вид: ${entries(n)}`,
  finishedTruncated: (n) => `Плоский вид: ${entries(n)} – список неполный (лимит)`,
  pathColumn: 'Путь',
  notHere: 'Для плоского вида нужна локальная папка',
};
