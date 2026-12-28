import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, noun } from './words';

const episodes = noun('eipeasóid', 'eipeasóid', 'n-eipeasóid', 'eipeasóid');
const seasons = noun('séasúr', 'shéasúr', 'séasúr', 'séasúr');
const seriesDirs = noun(
  'fhillteán sraithe',
  'fhillteán sraithe',
  'bhfillteán sraithe',
  'fillteán sraithe',
);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Grúpáil sraith de réir séasúir – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Grúpáil sraith de réir séasúir',
  template: 'Ainm an fhillteáin',
  custom: 'Do theimpléad féin…',
  customTemplate: 'Teimpléad ({n} = 1, {nn} = 01)',
  target: 'Sprioc',
  targets: {
    other: 'Fillteán an taoibh eile',
    source: 'Fillteán na sraithe féin',
    otherSeries: 'An taobh eile + fillteán a bhfuil ainm na sraithe air',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Mheascfaí roinnt sraitheanna sna fillteáin shéasúir chéanna – roghnaigh “An taobh eile + fillteán a bhfuil ainm na sraithe air” nó “Fillteán na sraithe féin”.',
  blockedSeriesName: (name: string, why: string) =>
    `Ní féidir “${name}” a bheith ina ainm fillteáin: ${why}`,
  seriesCount: (n: number) => seriesDirs(n),
  noOtherPanel: '(níl fillteán ar taispeáint ar an taobh eile)',
  subtitles: 'Téann fotheidil leo',
  showIgnored: 'Taispeáin comhaid a ndearnadh neamhaird díobh',
  videos: 'Físeáin',
  junk: 'Comhaid bhreise (neamhaird)',
  junkDirs: 'Fillteáin',
  cleanup: 'Tar éis an bhogtha, glan na fillteáin eisiúna (bruscar, le réamhamharc)',
  preview: 'Réamhamharc',
  scanning: 'Comhaid á mbailiú …',
  colNr: 'Uimh.',
  colSource: 'Foinse',
  colSeason: 'Séasúr',
  colEpisode: 'Eipeasóid',
  colTarget: 'Sprioc',
  colInfo: 'Eolas',
  infoOk: 'OK',
  infoSubtitle: 'fotheideal',
  infoInPlace: 'i bhfillteán a séasúir cheana',
  infoCopied: (folder: string) => `san fhillteán ${folder} cheana`,
  infoUnrecognized: 'níor aimsíodh séasúr/eipeasóid',
  infoJunkDir: (name: string) => `san fhillteán ${name}`,
  infoJunk: 'comhad breise',
  infoNotVideo: 'ní físeán é',
  infoDuplicate: 'eipeasóid faoi dhó',
  infoInvalid: (why: string) => `ainm fillteáin neamhbhailí: ${why}`,
  templateInvalid: 'Tá {n} nó {nn} de dhíth ar an teimpléad.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} le grúpáil, ${ignored} faoi neamhaird, ${other} eile`,
  hintGaps: (list: string) => `Eipeasóidí ar iarraidh: ${list}`,
  hintSeries: (names: string) => `Roinnt sraitheanna san fhillteán seo: ${names}`,
  hintDuplicates: (n: number) => `Aimsíodh ${episodes(n)} faoi dhó (tugtar gach ceann acu leis)`,
  hintTruncated: 'Níor léadh gach rud (an iomarca comhad nó fillteán).',
  hintUnreadable: (n: number) => `Níorbh fhéidir ${dirs(n)} a léamh.`,
  cancel: 'Cealaigh',
  copy: 'Cóipeáil',
  move: 'Bog',
  noFolder: 'Níl fillteán logánta ar taispeáint ar an taobh seo',
  failed: (msg: string) => `Theip ar ghrúpáil na sraithe: ${msg}`,
  withErrors: (n: number) => `Sraith grúpáilte – theip ar ${files(n)}`,
  done: (n: number) => `Sraith grúpáilte: ${files(n)}`,
};
