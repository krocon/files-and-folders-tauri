import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => `${n} avsnitt`;

const seasons = (n: number) => (n === 1 ? '1 säsong' : `${n} säsonger`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Gruppera serier efter säsong – ${episodes(n)} i ${seasons(s)}`,
  titleScanning: 'Gruppera serier efter säsong',
  template: 'Mappnamn',
  custom: 'Egen mall…',
  customTemplate: 'Mall ({n} = 1, {nn} = 01)',
  target: 'Mål',
  targets: {
    other: 'Den andra sidans mapp',
    source: 'Själva seriemappen',
    otherSeries: 'Andra sidan + en mapp med seriens namn',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Flera serier skulle blandas i samma säsongsmappar – välj ”Andra sidan + en mapp med seriens namn” eller ”Själva seriemappen”.',
  blockedSeriesName: (name: string, why: string) => `”${name}” kan inte vara ett mappnamn: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 seriemapp' : `${n} seriemappar`),
  noOtherPanel: '(den andra sidan visar ingen mapp)',
  subtitles: 'Undertexter följer med',
  showIgnored: 'Visa ignorerade filer',
  videos: 'Videor',
  junk: 'Extrafiler (ignoreras)',
  junkDirs: 'Mappar',
  cleanup: 'Städa releasemapparna efter flytten (papperskorgen, med förhandsgranskning)',
  preview: 'Förhandsgranskning',
  scanning: 'Samlar in filer …',
  colNr: 'Nr',
  colSource: 'Källa',
  colSeason: 'Säsong',
  colEpisode: 'Avsnitt',
  colTarget: 'Mål',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'undertext',
  infoInPlace: 'ligger redan i sin säsongsmapp',
  infoCopied: (folder: string) => `finns redan i ${folder}`,
  infoUnrecognized: 'ingen säsong/inget avsnitt hittades',
  infoJunkDir: (name: string) => `i mappen ${name}`,
  infoJunk: 'extrafil',
  infoNotVideo: 'ingen video',
  infoDuplicate: 'avsnittet finns två gånger',
  infoInvalid: (why: string) => `ogiltigt mappnamn: ${why}`,
  templateInvalid: 'Mallen måste innehålla {n} eller {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} att gruppera, ${ignored} ignoreras, ${other} övriga`,
  hintGaps: (list: string) => `Avsnitt som saknas: ${list}`,
  hintSeries: (names: string) => `Flera serier i den här mappen: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} hittades två gånger (alla tas med)`,
  hintTruncated: 'Allt kunde inte läsas (för många filer eller mappar).',
  hintUnreadable: (n: number) => `${n === 1 ? '1 mapp' : `${n} mappar`} gick inte att läsa.`,
  cancel: 'Avbryt',
  copy: 'Kopiera',
  move: 'Flytta',
  noFolder: 'Den här sidan visar ingen lokal mapp',
  failed: (msg: string) => `Det gick inte att gruppera serierna: ${msg}`,
  withErrors: (n: number) => `Serierna har grupperats – ${files(n)} misslyckades`,
  done: (n: number) => `Serierna har grupperats: ${files(n)}`,
};
