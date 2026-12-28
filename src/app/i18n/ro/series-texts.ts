import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, form } from './words';

const episodes = counted('episod', 'episoade');
const seasons = counted('sezon', 'sezoane');

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Grupează serialele pe sezoane – ${episodes(n)} în ${seasons(s)}`,
  titleScanning: 'Grupează serialele pe sezoane',
  template: 'Numele dosarului',
  custom: 'Șablon propriu…',
  customTemplate: 'Șablon ({n} = 1, {nn} = 01)',
  target: 'Destinație',
  targets: {
    other: 'Dosarul din celălalt panou',
    source: 'Chiar dosarul serialului',
    otherSeries: 'Celălalt panou + un dosar cu numele serialului',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Mai multe seriale s-ar amesteca în aceleași dosare de sezon – alegeți „Celălalt panou + un dosar cu numele serialului” sau „Chiar dosarul serialului”.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}” nu poate fi un nume de dosar: ${why}`,
  seriesCount: (n: number) => counted('dosar de serial', 'dosare de seriale')(n),
  noOtherPanel: '(celălalt panou nu afișează niciun dosar)',
  subtitles: 'Ia și subtitrările',
  showIgnored: 'Afișează fișierele ignorate',
  videos: 'Videoclipuri',
  junk: 'Anexe (ignorate)',
  junkDirs: 'Dosare',
  cleanup: 'După mutare, curăță dosarele release-urilor (în coșul de gunoi, cu previzualizare)',
  preview: 'Previzualizare',
  scanning: 'Se adună fișierele …',
  colNr: 'Nr.',
  colSource: 'Sursă',
  colSeason: 'Sezon',
  colEpisode: 'Episod',
  colTarget: 'Destinație',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'subtitrare',
  infoInPlace: 'deja în dosarul sezonului',
  infoCopied: (folder: string) => `deja în ${folder}`,
  infoUnrecognized: 'niciun sezon/episod recunoscut',
  infoJunkDir: (name: string) => `în dosarul ${name}`,
  infoJunk: 'anexă',
  infoNotVideo: 'nu este video',
  infoDuplicate: 'episod dublu',
  infoInvalid: (why: string) => `nume de dosar nevalid: ${why}`,
  templateInvalid: 'Șablonul are nevoie de {n} sau {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} de grupat, ${ignored} ${form(ignored, { one: 'ignorat', other: 'ignorate' })}, ${other} ${form(other, { one: 'altul', other: 'altele' })}`,
  hintGaps: (list: string) => `Episoade lipsă: ${list}`,
  hintSeries: (names: string) => `Mai multe seriale în acest dosar: ${names}`,
  hintDuplicates: (n: number) =>
    `${counted('episod găsit', 'episoade găsite')(n)} de două ori (se iau toate)`,
  hintTruncated: 'Nu s-a citit totul (prea multe fișiere sau dosare).',
  hintUnreadable: (n: number) =>
    `${counted('dosar nu a putut fi citit', 'dosare nu au putut fi citite')(n)}.`,
  cancel: 'Anulează',
  copy: 'Copiază',
  move: 'Mută',
  noFolder: 'Acest panou nu afișează niciun dosar local',
  failed: (msg: string) => `Gruparea serialelor a eșuat: ${msg}`,
  withErrors: (n: number) =>
    `Seriale grupate – ${files(n)} ${form(n, { one: 'a eșuat', other: 'au eșuat' })}`,
  done: (n: number) => `Seriale grupate: ${files(n)}`,
};
