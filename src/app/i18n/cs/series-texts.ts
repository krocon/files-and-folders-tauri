import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, foldersAcc, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'epizoda', few: 'epizody', other: 'epizod' })}`;

const seasons = (n: number) => `${n} ${form(n, { one: 'série', few: 'série', other: 'sérií' })}`;

/** Texty dialogu Seskupit seriály podle sérií. */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Seskupit seriály podle sérií – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Seskupit seriály podle sérií',
  template: 'Název složky',
  custom: 'Vlastní šablona…',
  customTemplate: 'Šablona ({n} = 1, {nn} = 01)',
  target: 'Cíl',
  targets: {
    other: 'Složka druhé strany',
    source: 'Samotná složka seriálu',
    otherSeries: 'Druhá strana + složka pojmenovaná podle seriálu',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Ve stejných složkách sérií by se smíchalo více seriálů – zvolte „Druhá strana + složka pojmenovaná podle seriálu“ nebo „Samotná složka seriálu“.',
  blockedSeriesName: (name: string, why: string) => `„${name}“ nemůže být názvem složky: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'složka seriálu', few: 'složky seriálů', other: 'složek seriálů' })}`,
  noOtherPanel: '(druhá strana nezobrazuje žádnou složku)',
  subtitles: 'Vzít s sebou titulky',
  showIgnored: 'Zobrazit ignorované soubory',
  videos: 'Videa',
  junk: 'Vedlejší soubory (ignorují se)',
  junkDirs: 'Složky',
  cleanup: 'Po přesunutí uklidit složky releasů (koš, s náhledem)',
  preview: 'Náhled',
  scanning: 'Shromažďování souborů …',
  colNr: 'Č.',
  colSource: 'Zdroj',
  colSeason: 'Série',
  colEpisode: 'Epizoda',
  colTarget: 'Cíl',
  colInfo: 'Informace',
  infoOk: 'OK',
  infoSubtitle: 'titulky',
  infoInPlace: 'už ve složce své série',
  infoCopied: (folder: string) => `už v ${folder}`,
  infoUnrecognized: 'série/epizoda nenalezena',
  infoJunkDir: (name: string) => `ve složce ${name}`,
  infoJunk: 'vedlejší soubor',
  infoNotVideo: 'není video',
  infoDuplicate: 'epizoda dvakrát',
  infoInvalid: (why: string) => `neplatný název složky: ${why}`,
  templateInvalid: 'Šablona potřebuje {n} nebo {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} k seskupení, ${ignored} ignorováno, ${other} ostatní`,
  hintGaps: (list: string) => `Chybějící epizody: ${list}`,
  hintSeries: (names: string) => `V této složce je více seriálů: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${form(n, { one: 'nalezena', few: 'nalezeny', other: 'nalezeno' })} dvakrát (vezmou se všechny)`,
  hintTruncated: 'Nebylo přečteno vše (příliš mnoho souborů nebo složek).',
  hintUnreadable: (n: number) => `${foldersAcc(n)} se nepodařilo přečíst.`,
  cancel: 'Zrušit',
  copy: 'Kopírovat',
  move: 'Přesunout',
  noFolder: 'Tato strana nezobrazuje žádnou místní složku',
  failed: (msg: string) => `Seskupení seriálů se nezdařilo: ${msg}`,
  withErrors: (n: number) =>
    `Seriály seskupeny – ${files(n)} ${form(n, { one: 'selhal', few: 'selhaly', other: 'selhalo' })}`,
  done: (n: number) => `Seriály seskupeny: ${files(n)}`,
};
