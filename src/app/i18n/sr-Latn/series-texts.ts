// Made from ../sr/series-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'epizoda', few: 'epizode', other: 'epizoda' })}`;

/** "in 2 seasons" */
const inSeasons = (n: number) =>
  `u ${n} ${form(n, { one: 'sezoni', few: 'sezone', other: 'sezona' })}`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Grupisanje serija po sezonama – ${episodes(n)} ${inSeasons(s)}`,
  titleScanning: 'Grupisanje serija po sezonama',
  template: 'Ime fascikle',
  custom: 'Sopstveni šablon…',
  customTemplate: 'Šablon ({n} = 1, {nn} = 01)',
  target: 'Odredište',
  targets: {
    other: 'Fascikla druge strane',
    source: 'Sama fascikla serije',
    otherSeries: 'Druga strana + fascikla sa imenom serije',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Više serija bi se pomešalo u istim fasciklama sezona – izaberite „Druga strana + fascikla sa imenom serije“ ili „Sama fascikla serije“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ ne može da bude ime fascikle: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'fascikla serije', few: 'fascikle serija', other: 'fascikli serija' })}`,
  noOtherPanel: '(druga strana ne prikazuje fasciklu)',
  subtitles: 'Titlovi idu zajedno',
  showIgnored: 'Prikaži zanemarene datoteke',
  videos: 'Video-snimci',
  junk: 'Dodaci (zanemaruju se)',
  junkDirs: 'Fascikle',
  cleanup: 'Posle premeštanja počisti fascikle izdanja (korpa za otpatke, uz pregled)',
  preview: 'Pregled',
  scanning: 'Prikupljanje datoteka …',
  colNr: 'Br.',
  colSource: 'Izvor',
  colSeason: 'Sezona',
  colEpisode: 'Epizoda',
  colTarget: 'Odredište',
  colInfo: 'Informacije',
  infoOk: 'U redu',
  infoSubtitle: 'titl',
  infoInPlace: 'već je u fascikli svoje sezone',
  infoCopied: (folder: string) => `već je u ${folder}`,
  infoUnrecognized: 'sezona/epizoda nije pronađena',
  infoJunkDir: (name: string) => `u fascikli ${name}`,
  infoJunk: 'dodatak',
  infoNotVideo: 'nije video',
  infoDuplicate: 'epizoda se ponavlja',
  infoInvalid: (why: string) => `neispravno ime fascikle: ${why}`,
  templateInvalid: 'Šablonu je potrebno {n} ili {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason ? `${perSeason} — ` : ''}za grupisanje: ${ok}, zanemareno: ${ignored}, ostalo: ${other}`,
  hintGaps: (list: string) => `Nedostaju epizode: ${list}`,
  hintSeries: (names: string) => `Više serija u ovoj fascikli: ${names}`,
  hintDuplicates: (n: number) =>
    `${form(n, {
      one: `${n} epizoda je pronađena`,
      few: `${n} epizode su pronađene`,
      other: `${n} epizoda je pronađeno`,
    })} dva puta (uzimaju se sve)`,
  hintTruncated: 'Nije sve pročitano (previše datoteka ili fascikli).',
  hintUnreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'fasciklu nije bilo moguće pročitati',
      few: 'fascikle nije bilo moguće pročitati',
      other: 'fascikli nije bilo moguće pročitati',
    })}.`,
  cancel: 'Otkaži',
  copy: 'Kopiraj',
  move: 'Premesti',
  noFolder: 'Ova strana ne prikazuje lokalnu fasciklu',
  failed: (msg: string) => `Grupisanje serija nije uspelo: ${msg}`,
  withErrors: (n: number) => `Serije su grupisane – neuspelo: ${files(n)}`,
  done: (n: number) => `Serije su grupisane: ${files(n)}`,
};
