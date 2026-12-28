import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'epizoda', few: 'epizode', other: 'epizoda' })}`;

const seasonsLoc = (n: number) =>
  `${n} ${form(n, { one: 'sezoni', few: 'sezone', other: 'sezona' })}`;

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) => `Grupiraj serije po sezonama – ${episodes(n)} u ${seasonsLoc(s)}`,
  titleScanning: 'Grupiraj serije po sezonama',
  template: 'Naziv mape',
  custom: 'Vlastiti predložak…',
  customTemplate: 'Predložak ({n} = 1, {nn} = 01)',
  target: 'Odredište',
  targets: {
    other: 'Mapa na drugoj strani',
    source: 'Sama mapa serije',
    otherSeries: 'Druga strana + mapa s nazivom serije',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Više bi se serija pomiješalo u istim mapama sezona – odaberite „Druga strana + mapa s nazivom serije” ili „Sama mapa serije”.',
  blockedSeriesName: (name, why) => `„${name}” ne može biti naziv mape: ${why}`,
  seriesCount: (n) =>
    `${n} ${form(n, { one: 'mapa serije', few: 'mape serija', other: 'mapa serija' })}`,
  noOtherPanel: '(druga strana ne prikazuje mapu)',
  subtitles: 'Podnaslovi idu zajedno s videozapisima',
  showIgnored: 'Prikaži zanemarene datoteke',
  videos: 'Videozapisi',
  junk: 'Popratne datoteke (zanemarene)',
  junkDirs: 'Mape',
  cleanup: 'Nakon premještanja očisti mape izdanja (smeće, uz pretpregled)',
  preview: 'Pretpregled',
  scanning: 'Prikupljanje datoteka …',
  colNr: 'Br.',
  colSource: 'Izvor',
  colSeason: 'Sezona',
  colEpisode: 'Epizoda',
  colTarget: 'Odredište',
  colInfo: 'Info',
  infoOk: 'U redu',
  infoSubtitle: 'podnaslov',
  infoInPlace: 'već u mapi svoje sezone',
  infoCopied: (folder) => `već u mapi ${folder}`,
  infoUnrecognized: 'sezona/epizoda nije pronađena',
  infoJunkDir: (name) => `u mapi ${name}`,
  infoJunk: 'popratna datoteka',
  infoNotVideo: 'nije videozapis',
  infoDuplicate: 'epizoda dvaput',
  infoInvalid: (why) => `nevaljan naziv mape: ${why}`,
  templateInvalid: 'Predložak mora sadržavati {n} ili {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}za grupiranje: ${ok}, zanemareno: ${ignored}, ostalo: ${other}`,
  hintGaps: (list) => `Epizode koje nedostaju: ${list}`,
  hintSeries: (names) => `Više serija u ovoj mapi: ${names}`,
  hintDuplicates: (n) => `Pronađeno dvaput: ${episodes(n)} (uzimaju se sve)`,
  hintTruncated: 'Nije sve pročitano (previše datoteka ili mapa).',
  hintUnreadable: (n) =>
    `${n} ${form(n, { one: 'mapa se nije mogla pročitati', few: 'mape se nisu mogle pročitati', other: 'mapa se nije moglo pročitati' })}.`,
  cancel: 'Odustani',
  copy: 'Kopiraj',
  move: 'Premjesti',
  noFolder: 'Ova strana ne prikazuje lokalnu mapu',
  failed: (msg) => `Grupiranje serija nije uspjelo: ${msg}`,
  withErrors: (n) => `Serije su grupirane – neuspjelo: ${files(n)}`,
  done: (n) => `Serije su grupirane: ${files(n)}`,
};
