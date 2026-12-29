import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Плаский вигляд: ${folder}`,
  headerTitle: (root: string) =>
    `Усі файли в ${root} та вкладених папках – Mod+B: назад до звичайного вигляду`,
  tabTitle: (path: string) => `Плаский вигляд: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Читання…',
  refreshing: 'Оновлення…',
  truncated: (n: number) => `обмеження ${formatCount(n)} – неповний`,
  cancelled: 'зупинено – неповний',
  showDirs: 'Показувати папки',
  normalView: 'Звичайний вигляд',
  normalViewTitle: 'Назад до звичайного вигляду (Mod+B)',
  finished: (n: number) => `Плаский вигляд: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Плаский вигляд: ${entries(n, formatCount(n))} – список неповний (обмеження)`,
  pathColumn: 'Шлях',
  notHere: 'Для плаского вигляду потрібна локальна папка',
};
