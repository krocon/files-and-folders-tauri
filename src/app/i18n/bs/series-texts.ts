import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form } from './words';

const episodes = (n: number): string =>
  `${n} ${form(n, { one: 'epizoda', few: 'epizode', other: 'epizoda' })}`;

/** After "u" (locative after 1, otherwise as counted): "u 1 sezoni", "u 3 sezone". */
const inSeasons = (n: number): string =>
  `${n} ${form(n, { one: 'sezoni', few: 'sezone', other: 'sezona' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Grupiranje serija po sezonama – ${episodes(n)} u ${inSeasons(s)}`,
  titleScanning: 'Grupiranje serija po sezonama',
  template: 'Ime fascikle',
  custom: 'Vlastiti šablon…',
  customTemplate: 'Šablon ({n} = 1, {nn} = 01)',
  target: 'Odredište',
  targets: {
    other: 'Fascikla s druge strane',
    source: 'Sama fascikla serije',
    otherSeries: 'Druga strana + fascikla s imenom serije',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Više serija bi se pomiješalo u istim fasciklama sezona – izaberite „Druga strana + fascikla s imenom serije” ili „Sama fascikla serije”.',
  blockedSeriesName: (name: string, why: string) => `„${name}” ne može biti ime fascikle: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'fascikla serije', few: 'fascikle serija', other: 'fascikli serija' })}`,
  noOtherPanel: '(druga strana ne prikazuje fasciklu)',
  subtitles: 'Titlovi idu zajedno',
  showIgnored: 'Prikaži zanemarene datoteke',
  videos: 'Video',
  junk: 'Dodaci (zanemareni)',
  junkDirs: 'Fascikle',
  cleanup: 'Nakon premještanja očisti fascikle izdanja (u smeće, uz pregled)',
  preview: 'Pregled',
  scanning: 'Prikupljanje datoteka …',
  colNr: 'Br.',
  colSource: 'Izvor',
  colSeason: 'Sezona',
  colEpisode: 'Epizoda',
  colTarget: 'Odredište',
  colInfo: 'Info',
  infoOk: 'U redu',
  infoSubtitle: 'titl',
  infoInPlace: 'već u fascikli svoje sezone',
  infoCopied: (folder: string) => `već u ${folder}`,
  infoUnrecognized: 'sezona/epizoda nije pronađena',
  infoJunkDir: (name: string) => `u fascikli ${name}`,
  infoJunk: 'dodatak',
  infoNotVideo: 'nije video',
  infoDuplicate: 'epizoda dvaput',
  infoInvalid: (why: string) => `neispravno ime fascikle: ${why}`,
  templateInvalid: 'Šablon mora sadržavati {n} ili {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}za grupiranje: ${ok}, zanemareno: ${ignored}, ostalo: ${other}`,
  hintGaps: (list: string) => `Epizode koje nedostaju: ${list}`,
  hintSeries: (names: string) => `Više serija u ovoj fascikli: ${names}`,
  hintDuplicates: (n: number) => `Dvaput pronađeno: ${episodes(n)} (sve se uključuju)`,
  hintTruncated: 'Nije sve pročitano (previše datoteka ili fascikli).',
  hintUnreadable: (n: number) =>
    `${dirs(n)} ${form(n, {
      one: 'nije mogla biti pročitana',
      few: 'nisu mogle biti pročitane',
      other: 'nije moglo biti pročitano',
    })}.`,
  cancel: 'Otkaži',
  copy: 'Kopiraj',
  move: 'Premjesti',
  noFolder: 'Ova strana ne prikazuje lokalnu fasciklu',
  failed: (msg: string) => `Grupiranje serija nije uspjelo: ${msg}`,
  withErrors: (n: number) => `Serije grupirane – neuspjelo: ${files(n)}`,
  done: (n: number) => `Serije grupirane: ${files(n)}`,
};
