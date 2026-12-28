import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, filesGen, foldersGen, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'serija', few: 'serijos', other: 'serijų' })}`;

const seasons = (n: number) =>
  `${n} ${form(n, { one: 'sezonas', few: 'sezonai', other: 'sezonų' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Grupuoti serialą pagal sezonus – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Grupuoti serialą pagal sezonus',
  template: 'Aplanko pavadinimas',
  custom: 'Savas šablonas…',
  customTemplate: 'Šablonas ({n} = 1, {nn} = 01)',
  target: 'Paskirtis',
  targets: {
    other: 'Kitos pusės aplankas',
    source: 'Pats serialo aplankas',
    otherSeries: 'Kita pusė + aplankas serialo pavadinimu',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Keli serialai susimaišytų tuose pačiuose sezonų aplankuose – pasirinkite „Kita pusė + aplankas serialo pavadinimu“ arba „Pats serialo aplankas“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ negali būti aplanko pavadinimas: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, {
      one: 'serialo aplankas',
      few: 'serialų aplankai',
      other: 'serialų aplankų',
    })}`,
  noOtherPanel: '(kitoje pusėje nerodomas joks aplankas)',
  subtitles: 'Subtitrai keliauja kartu',
  showIgnored: 'Rodyti ignoruojamus failus',
  videos: 'Vaizdo įrašai',
  junk: 'Priedai (ignoruojami)',
  junkDirs: 'Aplankai',
  cleanup: 'Perkėlus sutvarkyti relizų aplankus (į šiukšlinę, su peržiūra)',
  preview: 'Peržiūra',
  scanning: 'Renkami failai …',
  colNr: 'Nr.',
  colSource: 'Šaltinis',
  colSeason: 'Sezonas',
  colEpisode: 'Serija',
  colTarget: 'Paskirtis',
  colInfo: 'Informacija',
  infoOk: 'Gerai',
  infoSubtitle: 'subtitrai',
  infoInPlace: 'jau savo sezono aplanke',
  infoCopied: (folder: string) => `jau yra aplanke ${folder}`,
  infoUnrecognized: 'sezonas / serija nerasti',
  infoJunkDir: (name: string) => `aplanke ${name}`,
  infoJunk: 'priedas',
  infoNotVideo: 'ne vaizdo įrašas',
  infoDuplicate: 'serija dukart',
  infoInvalid: (why: string) => `netinkamas aplanko pavadinimas: ${why}`,
  templateInvalid: 'Šablone turi būti {n} arba {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}grupuojama: ${ok}, ignoruojama: ${ignored}, kita: ${other}`,
  hintGaps: (list: string) => `Trūksta serijų: ${list}`,
  hintSeries: (names: string) => `Šiame aplanke keli serialai: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${form(n, { one: 'rasta', few: 'rastos', other: 'rasta' })} dukart (imamos visos)`,
  hintTruncated: 'Perskaityta ne viskas (per daug failų arba aplankų).',
  hintUnreadable: (n: number) => `${foldersGen(n)} perskaityti nepavyko.`,
  cancel: 'Atšaukti',
  copy: 'Kopijuoti',
  move: 'Perkelti',
  noFolder: 'Šioje pusėje nerodomas joks vietinis aplankas',
  failed: (msg: string) => `Serialo sugrupuoti nepavyko: ${msg}`,
  withErrors: (n: number) => `Serialas sugrupuotas – ${filesGen(n)} sugrupuoti nepavyko`,
  done: (n: number) => `Serialas sugrupuotas: ${files(n)}`,
};
