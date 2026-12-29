import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'слика', few: 'слике', other: 'слика' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Преглед слика',
  gridLabel: (folder: string) => `Слике у ${folder}`,
  back: 'Затвори',
  backTitle: 'Назад на панеле (Mod+Shift+I или Esc)',
  tree: 'Стабло фасцикли',
  treeTitle: 'Прикажи или сакриј стабло фасцикли',
  treeLabel: 'Фасцикле',
  treeResize: 'Ширина стабла фасцикли',
  up: 'Надређена фасцикла',
  subfolders: 'Укључи потфасцикле',
  sortLabel: 'Редослед',
  sorts: { name: 'Име', date: 'Датум', size: 'Величина', type: 'Тип' } as Readonly<
    Record<string, string>
  >,
  filter: 'Филтер',
  filterPlaceholder: 'Име садржи…',
  clearFilter: 'Обриши филтер',
  sizeLabel: 'Величина плочица',
  smaller: 'Мање плочице (Mod+-)',
  larger: 'Веће плочице (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} од ${formatCount(total)} ${form(total, { one: 'слике', few: 'слике', other: 'слика' })}`,
  marked: (n: number, size: string) => `означено: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} од ${formatCount(n)}${marked ? ', означено' : ''}`,
  loading: 'Тражење слика…',
  empty: 'У овој фасцикли нема слика.',
  emptyRecursive: 'Нема слика у овој фасцикли ни у њеним потфасциклама.',
  emptyFilter: 'Ниједна слика не одговара филтеру.',
  truncated: (n: number) => `само првих ${formatCount(n)} слика – ограничење`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'фасциклу није било могуће прочитати',
      few: 'фасцикле није било могуће прочитати',
      other: 'фасцикли није било могуће прочитати',
    })}`,
  failed: (why: string) => `Фасцикла не може да се прикаже: ${why}`,
  notLocal: 'Преглед слика ради само са локалним фасциклама.',
  notHere: 'Није доступно у прегледу слика',
  noPreview: 'нема прегледа',
  largeLabel: (name: string) => `Слика ${name}`,
  close: 'Затвори (Esc)',
  modeWindow: 'У прозору',
  modeScreen: 'Цео екран',
  toggleMode: 'Прозор или цео екран (F)',
  fit: 'Уклопи (Z)',
  actual: '100 % (Z)',
  previous: 'Претходна слика (←)',
  next: 'Следећа слика (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ова слика не може да се прикаже.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
