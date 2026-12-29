import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, folders, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'bennod', two: 'bennod', many: 'phennod', other: 'pennod' })}`;

const seasons = (n: number) =>
  `${n} ${form(n, { two: 'dymor', few: 'thymor', many: 'thymor', other: 'tymor' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Grwpio cyfresi yn ôl tymor – ${episodes(n)} mewn ${seasons(s)}`,
  titleScanning: 'Grwpio cyfresi yn ôl tymor',
  template: 'Enw’r ffolder',
  custom: 'Eich templed eich hun…',
  customTemplate: 'Templed ({n} = 1, {nn} = 01)',
  target: 'Targed',
  targets: {
    other: 'Ffolder yr ochr arall',
    source: 'Ffolder y gyfres ei hun',
    otherSeries: 'Yr ochr arall + ffolder ag enw’r gyfres',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Byddai sawl cyfres yn cymysgu yn yr un ffolderi tymor – dewiswch “Yr ochr arall + ffolder ag enw’r gyfres” neu “Ffolder y gyfres ei hun”.',
  blockedSeriesName: (name: string, why: string) => `Ni all “${name}” fod yn enw ffolder: ${why}`,
  seriesCount: (n: number) => `${folders(n)} cyfres`,
  noOtherPanel: '(nid yw’r ochr arall yn dangos ffolder)',
  subtitles: 'Is-deitlau’n mynd gyda nhw',
  showIgnored: 'Dangos ffeiliau a anwybyddwyd',
  videos: 'Fideos',
  junk: 'Ffeiliau ychwanegol (anwybyddir)',
  junkDirs: 'Ffolderi',
  cleanup: 'Ar ôl symud, glanhau’r ffolderi rhyddhad (i’r sbwriel, gyda rhagolwg)',
  preview: 'Rhagolwg',
  scanning: 'Yn casglu ffeiliau …',
  colNr: 'Rhif',
  colSource: 'Ffynhonnell',
  colSeason: 'Tymor',
  colEpisode: 'Pennod',
  colTarget: 'Targed',
  colInfo: 'Gwybodaeth',
  infoOk: 'Iawn',
  infoSubtitle: 'is-deitl',
  infoInPlace: 'eisoes yn ei ffolder tymor',
  infoCopied: (folder: string) => `eisoes yn ${folder}`,
  infoUnrecognized: 'ni chanfuwyd tymor/pennod',
  infoJunkDir: (name: string) => `yn y ffolder ${name}`,
  infoJunk: 'ffeil ychwanegol',
  infoNotVideo: 'nid fideo',
  infoDuplicate: 'pennod ddwywaith',
  infoInvalid: (why: string) => `enw ffolder annilys: ${why}`,
  templateInvalid: 'Mae angen {n} neu {nn} ar y templed.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} i’w grwpio, ${ignored} wedi’u hanwybyddu, ${other} arall`,
  hintGaps: (list: string) => `Penodau ar goll: ${list}`,
  hintSeries: (names: string) => `Sawl cyfres yn y ffolder hon: ${names}`,
  hintDuplicates: (n: number) => `Canfuwyd ${episodes(n)} ddwywaith (cymerir pob un)`,
  hintTruncated: 'Ni ddarllenwyd popeth (gormod o ffeiliau neu ffolderi).',
  hintUnreadable: (n: number) => `Methwyd darllen ${folders(n)}.`,
  cancel: 'Canslo',
  copy: 'Copïo',
  move: 'Symud',
  noFolder: 'Nid yw’r ochr hon yn dangos ffolder leol',
  failed: (msg: string) => `Methodd grwpio’r gyfres: ${msg}`,
  withErrors: (n: number) => `Grwpiwyd y gyfres – methodd ${files(n)}`,
  done: (n: number) => `Grwpiwyd y gyfres: ${files(n)}`,
};
