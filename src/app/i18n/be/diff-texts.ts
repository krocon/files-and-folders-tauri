import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Параўнанне: ${left} ↔ ${right}`,
  loading: 'Параўнанне …',
  ignoreWhitespace: 'Не ўлічваць прабелы',
  ignoreCase: 'Не ўлічваць рэгістр',
  wholeFile: 'Увесь файл',
  previous: 'Папярэдняе',
  next: 'Наступнае',
  external: (tool: string) => `Адкрыць у ${tool}`,
  close: 'Закрыць',
  colLine: '#',
  identical: 'Змесціва аднолькавае.',
  identicalWith: 'Змесціва аднолькавае (з выбранымі параметрамі).',
  changes: (n: number) => counted('адрозненне', 'адрозненні', 'адрозненняў')(n),
  position: (i: number, n: number) => `адрозненне ${i} з ${n}`,
  skipped: (n: number) =>
    `… ${counted('аднолькавы радок', 'аднолькавыя радкі', 'аднолькавых радкоў')(n)} …`,
  truncated: 'Паказана не ўсё – для астатняга скарыстайцеся вонкавым інструментам.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Файлы аднолькавыя (байт у байт).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${form(bytes, { one: 'Адрозніваецца', few: 'Адрозніваюцца', other: 'Адрозніваецца' })} ${counted('байт', 'байты', 'байтаў')(bytes)} у ${counted('дыяпазоне', 'дыяпазонах', 'дыяпазонах')(ranges)}`,
  binarySizes: 'Памеры адрозніваюцца.',
  firstAt: (offset: string) => `Першае адрозненне па зрушэнні ${offset}`,
  needTwo: 'Пазначце роўна два файлы або пастаўце курсор на файл на кожнай панэлі',
  noOtherFile: 'На іншай панэлі пад курсорам няма файла',
  notFiles: 'Параўноўваць можна толькі файлы',
  same: 'Гэта адзін і той жа файл',
};
