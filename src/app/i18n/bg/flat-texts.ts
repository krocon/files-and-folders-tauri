import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Плосък изглед: ${folder}`,
  headerTitle: (root: string) => `Всички файлове под ${root} – Mod+B: назад към нормалния изглед`,
  tabTitle: (path: string) => `Плосък изглед: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Прочитане…',
  refreshing: 'Обновяване…',
  truncated: (n: number) => `ограничение ${formatCount(n)} – непълно`,
  cancelled: 'спряно – непълно',
  showDirs: 'Показване на папките',
  normalView: 'Нормален изглед',
  normalViewTitle: 'Назад към нормалния изглед (Mod+B)',
  finished: (n: number) => `Плосък изглед: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Плосък изглед: ${entries(n, formatCount(n))} – списъкът е непълен (ограничение)`,
  pathColumn: 'Път',
  notHere: 'За плоския изглед е нужна локална папка',
};
