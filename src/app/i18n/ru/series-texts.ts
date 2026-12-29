import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SG_EN } from '../../features/seriesgroup/series-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

const files = (n: number) => `${n} ${ru(n, 'файл', 'файла', 'файлов')}`;
const episodes = (n: number) => `${n} ${ru(n, 'серия', 'серии', 'серий')}`;
const seasonsIn = (n: number) => `${n} ${ru(n, 'сезоне', 'сезонах', 'сезонах')}`;

/** Русские тексты диалога «Сгруппировать сериалы по сезонам» (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) => `Сгруппировать сериалы по сезонам – ${episodes(n)} в ${seasonsIn(s)}`,
  titleScanning: 'Сгруппировать сериалы по сезонам',
  template: 'Имя папки',
  custom: 'Свой шаблон…',
  customTemplate: 'Шаблон ({n} = 1, {nn} = 01)',
  target: 'Назначение',
  targets: {
    other: 'Папка на другой стороне',
    source: 'Сама папка сериала',
    otherSeries: 'Другая сторона + папка с названием сериала',
  },
  blockedMixed:
    'Несколько сериалов смешались бы в одних папках сезонов – выберите «Другая сторона + папка с названием сериала» или «Сама папка сериала».',
  blockedSeriesName: (name, why) => `«${name}» не может быть именем папки: ${why}`,
  seriesCount: (n) => `${n} ${ru(n, 'папка сериала', 'папки сериалов', 'папок сериалов')}`,
  noOtherPanel: '(на другой стороне не открыта папка)',
  subtitles: 'Переносить субтитры вместе с видео',
  showIgnored: 'Показать игнорируемые файлы',
  videos: 'Видео',
  junk: 'Дополнения (игнорируются)',
  junkDirs: 'Папки',
  cleanup: 'После перемещения очистить папки релизов (в корзину, с предпросмотром)',
  preview: 'Предпросмотр',
  scanning: 'Сбор файлов …',
  colNr: '№',
  colSource: 'Источник',
  colSeason: 'Сезон',
  colEpisode: 'Серия',
  colTarget: 'Назначение',
  colInfo: 'Инфо',
  infoOk: 'OK',
  infoSubtitle: 'субтитры',
  infoInPlace: 'уже в папке сезона',
  infoCopied: (folder) => `уже в ${folder}`,
  infoUnrecognized: 'сезон/серия не распознаны',
  infoJunkDir: (name) => `в папке ${name}`,
  infoJunk: 'дополнение',
  infoNotVideo: 'не видео',
  infoDuplicate: 'дубликат серии',
  infoInvalid: (why) => `недопустимое имя папки: ${why}`,
  templateInvalid: 'Шаблон должен содержать {n} или {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} к группировке, ${ignored} игнорируется, ${other} прочих`,
  hintGaps: (list) => `Отсутствующие серии: ${list}`,
  hintSeries: (names) => `Несколько сериалов в этой папке: ${names}`,
  hintDuplicates: (n) =>
    `${episodes(n)} ${ru(n, 'найдена дважды', 'найдены дважды', 'найдено дважды')} (все будут включены)`,
  hintTruncated: 'Прочитано не всё (слишком много файлов или папок).',
  hintUnreadable: (n) => `Не удалось прочитать ${n} ${ru(n, 'папку', 'папки', 'папок')}.`,
  cancel: 'Отмена',
  copy: 'Копировать',
  move: 'Переместить',
  noFolder: 'На этой стороне не открыта локальная папка',
  failed: (msg) => `Не удалось сгруппировать сериалы: ${msg}`,
  withErrors: (n) => `Сериалы сгруппированы – ошибки: ${files(n)}`,
  done: (n) => `Сериалы сгруппированы: ${files(n)}`,
};
