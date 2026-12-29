import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const episodes = (n: number) => `${n} ${form(n, { one: 'епизод', other: 'епизода' })}`;

const seasons = (n: number) => `${n} ${form(n, { one: 'сезон', other: 'сезона' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Групиране на сериали по сезони – ${episodes(n)} в ${seasons(s)}`,
  titleScanning: 'Групиране на сериали по сезони',
  template: 'Име на папка',
  custom: 'Собствен шаблон…',
  customTemplate: 'Шаблон ({n} = 1, {nn} = 01)',
  target: 'Цел',
  targets: {
    other: 'Папката от другата страна',
    source: 'Самата папка на сериала',
    otherSeries: 'Другата страна + папка с името на сериала',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Няколко сериала биха се смесили в едни и същи папки за сезони – изберете „Другата страна + папка с името на сериала“ или „Самата папка на сериала“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ не може да бъде име на папка: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'папка на сериал', other: 'папки на сериали' })}`,
  noOtherPanel: '(другата страна не показва папка)',
  subtitles: 'Субтитрите се вземат също',
  showIgnored: 'Показване на пренебрегнатите файлове',
  videos: 'Видео',
  junk: 'Придружаващи файлове (пренебрегват се)',
  junkDirs: 'Папки',
  cleanup:
    'След преместването почистване на папките на релийзите (в кошчето, с предварителен преглед)',
  preview: 'Предварителен преглед',
  scanning: 'Събиране на файловете …',
  colNr: '№',
  colSource: 'Източник',
  colSeason: 'Сезон',
  colEpisode: 'Епизод',
  colTarget: 'Цел',
  colInfo: 'Информация',
  infoOk: 'OK',
  infoSubtitle: 'субтитри',
  infoInPlace: 'вече е в папката на сезона си',
  infoCopied: (folder: string) => `вече е в ${folder}`,
  infoUnrecognized: 'няма открит сезон/епизод',
  infoJunkDir: (name: string) => `в папка ${name}`,
  infoJunk: 'придружаващ файл',
  infoNotVideo: 'не е видео',
  infoDuplicate: 'епизодът е два пъти',
  infoInvalid: (why: string) => `невалидно име на папка: ${why}`,
  templateInvalid: 'В шаблона трябва да има {n} или {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason ? `${perSeason} — ` : ''}за групиране: ${ok}, пренебрегнати: ${ignored}, други: ${other}`,
  hintGaps: (list: string) => `Липсващи епизоди: ${list}`,
  hintSeries: (names: string) => `Няколко сериала в тази папка: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${form(n, { one: 'е намерен', other: 'са намерени' })} два пъти (вземат се всички)`,
  hintTruncated: 'Не всичко е прочетено (твърде много файлове или папки).',
  hintUnreadable: (n: number) =>
    `${n} ${form(n, { one: 'папка не можа да се прочете', other: 'папки не можаха да се прочетат' })}.`,
  cancel: 'Отказ',
  copy: 'Копиране',
  move: 'Преместване',
  noFolder: 'Тази страна не показва локална папка',
  failed: (msg: string) => `Групирането на сериала е неуспешно: ${msg}`,
  withErrors: (n: number) => `Сериалът е групиран – неуспешно за ${files(n)}`,
  done: (n: number) => `Сериалът е групиран: ${files(n)}`,
};
