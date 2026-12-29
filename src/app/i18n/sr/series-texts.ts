import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'епизода', few: 'епизоде', other: 'епизода' })}`;

/** "in 2 seasons" */
const inSeasons = (n: number) =>
  `у ${n} ${form(n, { one: 'сезони', few: 'сезоне', other: 'сезона' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Груписање серија по сезонама – ${episodes(n)} ${inSeasons(s)}`,
  titleScanning: 'Груписање серија по сезонама',
  template: 'Име фасцикле',
  custom: 'Сопствени шаблон…',
  customTemplate: 'Шаблон ({n} = 1, {nn} = 01)',
  target: 'Одредиште',
  targets: {
    other: 'Фасцикла друге стране',
    source: 'Сама фасцикла серије',
    otherSeries: 'Друга страна + фасцикла са именом серије',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Више серија би се помешало у истим фасциклама сезона – изаберите „Друга страна + фасцикла са именом серије“ или „Сама фасцикла серије“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ не може да буде име фасцикле: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'фасцикла серије', few: 'фасцикле серија', other: 'фасцикли серија' })}`,
  noOtherPanel: '(друга страна не приказује фасциклу)',
  subtitles: 'Титлови иду заједно',
  showIgnored: 'Прикажи занемарене датотеке',
  videos: 'Видео-снимци',
  junk: 'Додаци (занемарују се)',
  junkDirs: 'Фасцикле',
  cleanup: 'После премештања почисти фасцикле издања (корпа за отпатке, уз преглед)',
  preview: 'Преглед',
  scanning: 'Прикупљање датотека …',
  colNr: 'Бр.',
  colSource: 'Извор',
  colSeason: 'Сезона',
  colEpisode: 'Епизода',
  colTarget: 'Одредиште',
  colInfo: 'Информације',
  infoOk: 'У реду',
  infoSubtitle: 'титл',
  infoInPlace: 'већ је у фасцикли своје сезоне',
  infoCopied: (folder: string) => `већ је у ${folder}`,
  infoUnrecognized: 'сезона/епизода није пронађена',
  infoJunkDir: (name: string) => `у фасцикли ${name}`,
  infoJunk: 'додатак',
  infoNotVideo: 'није видео',
  infoDuplicate: 'епизода се понавља',
  infoInvalid: (why: string) => `неисправно име фасцикле: ${why}`,
  templateInvalid: 'Шаблону је потребно {n} или {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason ? `${perSeason} — ` : ''}за груписање: ${ok}, занемарено: ${ignored}, остало: ${other}`,
  hintGaps: (list: string) => `Недостају епизоде: ${list}`,
  hintSeries: (names: string) => `Више серија у овој фасцикли: ${names}`,
  hintDuplicates: (n: number) =>
    `${form(n, {
      one: `${n} епизода је пронађена`,
      few: `${n} епизоде су пронађене`,
      other: `${n} епизода је пронађено`,
    })} два пута (узимају се све)`,
  hintTruncated: 'Није све прочитано (превише датотека или фасцикли).',
  hintUnreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'фасциклу није било могуће прочитати',
      few: 'фасцикле није било могуће прочитати',
      other: 'фасцикли није било могуће прочитати',
    })}.`,
  cancel: 'Откажи',
  copy: 'Копирај',
  move: 'Премести',
  noFolder: 'Ова страна не приказује локалну фасциклу',
  failed: (msg: string) => `Груписање серија није успело: ${msg}`,
  withErrors: (n: number) => `Серије су груписане – неуспело: ${files(n)}`,
  done: (n: number) => `Серије су груписане: ${files(n)}`,
};
