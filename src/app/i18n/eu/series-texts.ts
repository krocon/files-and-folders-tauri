import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? 'atal 1' : `${n} atal`);

const seasons = (n: number) => (n === 1 ? 'denboraldi 1' : `${n} denboraldi`);

const files = (n: number) => (n === 1 ? 'fitxategi 1' : `${n} fitxategi`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Taldekatu telesailak denboraldika – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Taldekatu telesailak denboraldika',
  template: 'Karpeta-izena',
  custom: 'Txantiloi propioa…',
  customTemplate: 'Txantiloia ({n} = 1, {nn} = 01)',
  target: 'Helburua',
  targets: {
    other: 'Beste aldeko karpeta',
    source: 'Telesailaren karpeta bera',
    otherSeries: 'Beste aldea + telesailaren izeneko karpeta',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Hainbat telesail nahasiko lirateke denboraldi-karpeta beretan – aukeratu “Beste aldea + telesailaren izeneko karpeta” edo “Telesailaren karpeta bera”.',
  blockedSeriesName: (name: string, why: string) => `“${name}” ezin da karpeta-izena izan: ${why}`,
  seriesCount: (n: number) => `${n} telesail-karpeta`,
  noOtherPanel: '(beste aldeak ez du karpetarik erakusten)',
  subtitles: 'Azpitituluak ere eraman',
  showIgnored: 'Erakutsi baztertutako fitxategiak',
  videos: 'Bideoak',
  junk: 'Gehigarriak (baztertuta)',
  junkDirs: 'Karpetak',
  cleanup: 'Eraman ondoren, garbitu release-karpetak (zakarrontzira, aurrebistarekin)',
  preview: 'Aurrebista',
  scanning: 'Fitxategiak biltzen …',
  colNr: 'Zk.',
  colSource: 'Iturburua',
  colSeason: 'Denboraldia',
  colEpisode: 'Atala',
  colTarget: 'Helburua',
  colInfo: 'Informazioa',
  infoOk: 'Ondo',
  infoSubtitle: 'azpititulua',
  infoInPlace: 'bere denboraldi-karpetan dago dagoeneko',
  infoCopied: (folder: string) => `badago dagoeneko hemen: ${folder}`,
  infoUnrecognized: 'ez da denboraldirik/atalik aurkitu',
  infoJunkDir: (name: string) => `${name} karpetan`,
  infoJunk: 'gehigarria',
  infoNotVideo: 'ez da bideoa',
  infoDuplicate: 'atala bi aldiz',
  infoInvalid: (why: string) => `karpeta-izen baliogabea: ${why}`,
  templateInvalid: 'Txantiloiak {n} edo {nn} behar du.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}taldekatzeko: ${ok}, baztertuta: ${ignored}, bestelakoak: ${other}`,
  hintGaps: (list: string) => `Falta diren atalak: ${list}`,
  hintSeries: (names: string) => `Hainbat telesail karpeta honetan: ${names}`,
  hintDuplicates: (n: number) => `Bi aldiz aurkituta: ${episodes(n)} (guztiak hartzen dira)`,
  hintTruncated: 'Ez da dena irakurri (fitxategi edo karpeta gehiegi).',
  hintUnreadable: (n: number) =>
    n === 1 ? 'Karpeta 1 ezin izan da irakurri.' : `${n} karpeta ezin izan dira irakurri.`,
  cancel: 'Utzi',
  copy: 'Kopiatu',
  move: 'Eraman',
  noFolder: 'Panel honek ez du tokiko karpetarik erakusten',
  failed: (msg: string) => `Telesailak taldekatzeak huts egin du: ${msg}`,
  withErrors: (n: number) => `Telesailak taldekatu dira – huts egin duten fitxategiak: ${n}`,
  done: (n: number) => `Telesailak taldekatu dira: ${files(n)}`,
};
