import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const images = (n: number) => counted('выява', 'выявы', 'выяў')(n, formatCount(n));

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Агляд выяў',
  gridLabel: (folder: string) => `Выявы ў папцы ${folder}`,
  back: 'Закрыць',
  backTitle: 'Назад да панэляў (Mod+Shift+I або Esc)',
  tree: 'Дрэва папак',
  treeTitle: 'Паказаць або схаваць дрэва папак',
  treeLabel: 'Папкі',
  treeResize: 'Шырыня дрэва папак',
  up: 'Бацькоўская папка',
  subfolders: 'З укладзенымі папкамі',
  sortLabel: 'Парадак',
  sorts: { name: 'Назва', date: 'Дата', size: 'Памер', type: 'Тып' } as Readonly<
    Record<string, string>
  >,
  filter: 'Фільтр',
  filterPlaceholder: 'Назва змяшчае…',
  clearFilter: 'Ачысціць фільтр',
  sizeLabel: 'Памер плітак',
  smaller: 'Меншыя пліткі (Mod+-)',
  larger: 'Большыя пліткі (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} з ${counted('выявы', 'выяў', 'выяў')(total, formatCount(total))}`,
  marked: (n: number, size: string) => `пазначана: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} з ${formatCount(n)}${marked ? ', пазначана' : ''}`,
  loading: 'Пошук выяў…',
  empty: 'У гэтай папцы няма выяў.',
  emptyRecursive: 'Няма выяў ні ў гэтай папцы, ні ва ўкладзеных.',
  emptyFilter: 'Фільтру не адпавядае ніводная выява.',
  truncated: (n: number) => `толькі першыя ${images(n)} – мяжа`,
  unreadable: (n: number) =>
    `не ўдалося прачытаць ${counted('папку', 'папкі', 'папак')(n, formatCount(n))}`,
  failed: (why: string) => `Не ўдалося паказаць папку: ${why}`,
  notLocal: 'Агляд выяў працуе толькі з лакальнымі папкамі.',
  notHere: 'Недаступна ў аглядзе выяў',
  noPreview: 'няма прагляду',
  largeLabel: (name: string) => `Выява ${name}`,
  close: 'Закрыць (Esc)',
  modeWindow: 'У акне',
  modeScreen: 'На ўвесь экран',
  toggleMode: 'Акно або ўвесь экран (F)',
  fit: 'Па памеры акна (Z)',
  actual: '100 % (Z)',
  previous: 'Папярэдняя выява (←)',
  next: 'Наступная выява (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Гэтую выяву немагчыма паказаць.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
