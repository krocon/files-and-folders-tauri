import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, foldersAcc, form } from './words';

const episodes = (n: number) => counted('эпізод', 'эпізоды', 'эпізодаў')(n);

const seasonsLoc = (n: number) => counted('сезоне', 'сезонах', 'сезонах')(n);

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Згрупаваць серыялы па сезонах – ${episodes(n)} у ${seasonsLoc(s)}`,
  titleScanning: 'Згрупаваць серыялы па сезонах',
  template: 'Назва папкі',
  custom: 'Уласны шаблон…',
  customTemplate: 'Шаблон ({n} = 1, {nn} = 01)',
  target: 'Прызначэнне',
  targets: {
    other: 'Папка іншай панэлі',
    source: 'Сама папка серыяла',
    otherSeries: 'Іншая панэль + папка з назвай серыяла',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Некалькі серыялаў змяшаліся б у адных і тых жа папках сезонаў – выберыце «Іншая панэль + папка з назвай серыяла» або «Сама папка серыяла».',
  blockedSeriesName: (name: string, why: string) => `«${name}» не можа быць назвай папкі: ${why}`,
  seriesCount: (n: number) => counted('папка серыяла', 'папкі серыялаў', 'папак серыялаў')(n),
  noOtherPanel: '(на іншай панэлі няма адкрытай папкі)',
  subtitles: 'Субцітры разам з відэа',
  showIgnored: 'Паказваць праігнараваныя файлы',
  videos: 'Відэа',
  junk: 'Дадатковыя файлы (ігнаруюцца)',
  junkDirs: 'Папкі',
  cleanup: 'Пасля перамяшчэння прыбраць у папках рэлізаў (сметніца, з папярэднім праглядам)',
  preview: 'Папярэдні прагляд',
  scanning: 'Збор файлаў …',
  colNr: '№',
  colSource: 'Крыніца',
  colSeason: 'Сезон',
  colEpisode: 'Эпізод',
  colTarget: 'Прызначэнне',
  colInfo: 'Звесткі',
  infoOk: 'OK',
  infoSubtitle: 'субцітры',
  infoInPlace: 'ужо ў папцы свайго сезона',
  infoCopied: (folder: string) => `ужо ў ${folder}`,
  infoUnrecognized: 'сезон/эпізод не знойдзены',
  infoJunkDir: (name: string) => `у папцы ${name}`,
  infoJunk: 'дадатковы файл',
  infoNotVideo: 'не відэа',
  infoDuplicate: 'эпізод двойчы',
  infoInvalid: (why: string) => `недапушчальная назва папкі: ${why}`,
  templateInvalid: 'У шаблоне патрэбна {n} або {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}згрупаваць: ${ok}, праігнаравана: ${ignored}, іншых: ${other}`,
  hintGaps: (list: string) => `Няма эпізодаў: ${list}`,
  hintSeries: (names: string) => `Некалькі серыялаў у гэтай папцы: ${names}`,
  hintDuplicates: (n: number) =>
    `${form(n, { one: 'Двойчы знойдзены', few: 'Двойчы знойдзены', other: 'Двойчы знойдзена' })} ${episodes(n)} (бяруцца ўсе файлы)`,
  hintTruncated: 'Прачытана не ўсё (занадта шмат файлаў або папак).',
  hintUnreadable: (n: number) => `Не ўдалося прачытаць ${foldersAcc(n)}.`,
  cancel: 'Скасаваць',
  copy: 'Капіяваць',
  move: 'Перамясціць',
  noFolder: 'На гэтай панэлі няма лакальнай папкі',
  failed: (msg: string) => `Не ўдалося згрупаваць серыялы: ${msg}`,
  withErrors: (n: number) => `Серыялы згрупаваны – з памылкай: ${files(n)}`,
  done: (n: number) => `Серыялы згрупаваны: ${files(n)}`,
};
