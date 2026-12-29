import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Плоскі выгляд: ${folder}`,
  headerTitle: (root: string) =>
    `Усе файлы ў ${root} і ўкладзеных папках – Mod+B: назад да звычайнага выгляду`,
  tabTitle: (path: string) => `Плоскі выгляд: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Чытанне спіса…',
  refreshing: 'Абнаўленне…',
  truncated: (n: number) => `мяжа ${formatCount(n)} – не ўсё`,
  cancelled: 'спынена – не ўсё',
  showDirs: 'Паказваць папкі',
  normalView: 'Звычайны выгляд',
  normalViewTitle: 'Назад да звычайнага выгляду (Mod+B)',
  finished: (n: number) => `Плоскі выгляд: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Плоскі выгляд: ${entries(n, formatCount(n))} – спіс няпоўны (мяжа)`,
  pathColumn: 'Шлях',
  notHere: 'Для плоскага выгляду патрэбна лакальная папка',
};
