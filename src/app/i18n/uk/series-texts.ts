import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, filesGen, foldersAcc } from './words';

const episodes = counted('епізод', 'епізоди', 'епізодів');
const seasonsLoc = counted('сезоні', 'сезонах', 'сезонах');

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Згрупувати серіали за сезонами – ${episodes(n)} у ${seasonsLoc(s)}`,
  titleScanning: 'Згрупувати серіали за сезонами',
  template: 'Назва папки',
  custom: 'Власний шаблон…',
  customTemplate: 'Шаблон ({n} = 1, {nn} = 01)',
  target: 'Призначення',
  targets: {
    other: 'Папка іншої панелі',
    source: 'Сама папка серіалу',
    otherSeries: 'Інша панель + папка з назвою серіалу',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Кілька серіалів змішалися б в одних папках сезонів – виберіть «Інша панель + папка з назвою серіалу» або «Сама папка серіалу».',
  blockedSeriesName: (name: string, why: string) => `«${name}» не може бути назвою папки: ${why}`,
  seriesCount: (n: number) => counted('папка серіалу', 'папки серіалів', 'папок серіалів')(n),
  noOtherPanel: '(на іншій панелі немає відкритої папки)',
  subtitles: 'Субтитри разом із відео',
  showIgnored: 'Показувати пропущені файли',
  videos: 'Відео',
  junk: 'Супровідні файли (пропускаються)',
  junkDirs: 'Папки',
  cleanup: 'Після переміщення прибрати в папках релізів (до смітника, з попереднім переглядом)',
  preview: 'Попередній перегляд',
  scanning: 'Збирання файлів …',
  colNr: '№',
  colSource: 'Джерело',
  colSeason: 'Сезон',
  colEpisode: 'Епізод',
  colTarget: 'Призначення',
  colInfo: 'Інфо',
  infoOk: 'OK',
  infoSubtitle: 'субтитри',
  infoInPlace: 'уже в папці свого сезону',
  infoCopied: (folder: string) => `уже в ${folder}`,
  infoUnrecognized: 'сезон/епізод не розпізнано',
  infoJunkDir: (name: string) => `у папці ${name}`,
  infoJunk: 'супровідний файл',
  infoNotVideo: 'не відео',
  infoDuplicate: 'епізод повторюється',
  infoInvalid: (why: string) => `недійсна назва папки: ${why}`,
  templateInvalid: 'У шаблоні має бути {n} або {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' – ' : ''}буде згруповано: ${ok}, пропущено: ${ignored}, інші: ${other}`,
  hintGaps: (list: string) => `Бракує епізодів: ${list}`,
  hintSeries: (names: string) => `Кілька серіалів у цій папці: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} знайдено двічі (буде взято всі)`,
  hintTruncated: 'Прочитано не все (забагато файлів або папок).',
  hintUnreadable: (n: number) => `Не вдалося прочитати ${foldersAcc(n)}.`,
  cancel: 'Скасувати',
  copy: 'Копіювати',
  move: 'Перемістити',
  noFolder: 'На цій панелі немає відкритої локальної папки',
  failed: (msg: string) => `Не вдалося згрупувати серіали: ${msg}`,
  withErrors: (n: number) => `Серіали згруповано – не вдалося для ${filesGen(n)}`,
  done: (n: number) => `Серіали згруповано: ${files(n)}`,
};
