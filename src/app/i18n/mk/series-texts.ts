import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form } from './words';

const episodes = (n: number) => `${n} ${form(n, { one: 'епизода', other: 'епизоди' })}`;
const seasons = (n: number) => `${n} ${form(n, { one: 'сезона', other: 'сезони' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Групирај серии по сезона – ${episodes(n)} во ${seasons(s)}`,
  titleScanning: 'Групирај серии по сезона',
  template: 'Име на папка',
  custom: 'Сопствен образец…',
  customTemplate: 'Образец ({n} = 1, {nn} = 01)',
  target: 'Цел',
  targets: {
    other: 'Папка од другата страна',
    source: 'Самата папка на серијата',
    otherSeries: 'Другата страна + папка со име на серијата',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Повеќе серии би се измешале во исти папки за сезони – изберете „Другата страна + папка со име на серијата“ или „Самата папка на серијата“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ не може да биде име на папка: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'папка на серија', other: 'папки на серии' })}`,
  noOtherPanel: '(другата страна не прикажува папка)',
  subtitles: 'Титловите одат заедно',
  showIgnored: 'Прикажи игнорирани датотеки',
  videos: 'Видеа',
  junk: 'Додатоци (игнорирани)',
  junkDirs: 'Папки',
  cleanup: 'По преместувањето исчисти ги папките на изданијата (корпа за отпадоци, со преглед)',
  preview: 'Преглед',
  scanning: 'Се собираат датотеки …',
  colNr: 'Бр.',
  colSource: 'Извор',
  colSeason: 'Сезона',
  colEpisode: 'Епизода',
  colTarget: 'Цел',
  colInfo: 'Инфо',
  infoOk: 'Во ред',
  infoSubtitle: 'титл',
  infoInPlace: 'веќе е во својата папка за сезона',
  infoCopied: (folder: string) => `веќе е во ${folder}`,
  infoUnrecognized: 'не е најдена сезона/епизода',
  infoJunkDir: (name: string) => `во папката ${name}`,
  infoJunk: 'додаток',
  infoNotVideo: 'не е видео',
  infoDuplicate: 'епизодата е двапати',
  infoInvalid: (why: string) => `неважечко име на папка: ${why}`,
  templateInvalid: 'Образецот мора да содржи {n} или {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} за групирање, ${ignored} ${form(ignored, { one: 'игнорирана', other: 'игнорирани' })}, ${other} ${form(other, { one: 'друга', other: 'други' })}`,
  hintGaps: (list: string) => `Епизоди што недостасуваат: ${list}`,
  hintSeries: (names: string) => `Повеќе серии во оваа папка: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${form(n, { one: 'најдена', other: 'најдени' })} двапати (сите се земаат)`,
  hintTruncated: 'Не е прочитано сѐ (премногу датотеки или папки).',
  hintUnreadable: (n: number) =>
    `${dirs(n)} ${form(n, { one: 'не можеше да се прочита', other: 'не можеа да се прочитаат' })}.`,
  cancel: 'Откажи',
  copy: 'Копирај',
  move: 'Премести',
  noFolder: 'Оваа страна не прикажува локална папка',
  failed: (msg: string) => `Групирањето на сериите не успеа: ${msg}`,
  withErrors: (n: number) => `Сериите се групирани – не успеа за ${files(n)}`,
  done: (n: number) => `Сериите се групирани: ${files(n)}`,
};
