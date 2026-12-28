import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files } from './words';

const episodes = (n: number) => (n === 1 ? '1 Episod' : `${n} Episoden`);

const seasons = (n: number) => (n === 1 ? '1 Staffel' : `${n} Staffelen`);

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Serien no Staffele gruppéieren – ${episodes(n)} an ${seasons(s)}`,
  titleScanning: 'Serien no Staffele gruppéieren',
  template: 'Dossiersnumm',
  custom: 'Eege Virlag…',
  customTemplate: 'Virlag ({n} = 1, {nn} = 01)',
  target: 'Zil',
  targets: {
    other: 'Dossier vun der anerer Säit',
    source: 'De Seriendossier selwer',
    otherSeries: 'Aner Säit + en Dossier mam Numm vun der Serie',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Méi Serië géifen an deene selwechte Staffel-Dossieren duerchernee kommen – wielt „Aner Säit + en Dossier mam Numm vun der Serie“ oder „De Seriendossier selwer“.',
  blockedSeriesName: (name: string, why: string) => `„${name}“ ka keen Dossiersnumm sinn: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 Seriendossier' : `${n} Seriendossieren`),
  noOtherPanel: '(déi aner Säit weist keen Dossier)',
  subtitles: 'Ënnertitele mathuelen',
  showIgnored: 'Ignoréiert Fichiere weisen',
  videos: 'Videoen',
  junk: 'Extraen (ignoréiert)',
  junkDirs: 'Dossieren',
  cleanup: 'Nom Réckelen d’Release-Dossieren opraumen (Pabeierkuerf, mat Virschau)',
  preview: 'Virschau',
  scanning: 'Fichiere gi gesammelt …',
  colNr: 'Nr.',
  colSource: 'Quell',
  colSeason: 'Staffel',
  colEpisode: 'Episod',
  colTarget: 'Zil',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'Ënnertitel',
  infoInPlace: 'scho a sengem Staffel-Dossier',
  infoCopied: (folder: string) => `schonn an ${folder}`,
  infoUnrecognized: 'keng Staffel/Episod fonnt',
  infoJunkDir: (name: string) => `am Dossier ${name}`,
  infoJunk: 'Extra',
  infoNotVideo: 'kee Video',
  infoDuplicate: 'Episod duebel',
  infoInvalid: (why: string) => `net valabelen Dossiersnumm: ${why}`,
  templateInvalid: 'D’Virlag brauch {n} oder {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} fir ze gruppéieren, ${ignored} ignoréiert, ${other} anerer`,
  hintGaps: (list: string) => `Episoden, déi feelen: ${list}`,
  hintSeries: (names: string) => `Méi Serien an dësem Dossier: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} duebel fonnt (all gi matgeholl)`,
  hintTruncated: 'Et gouf net alles gelies (ze vill Fichieren oder Dossieren).',
  hintUnreadable: (n: number) =>
    n === 1 ? '1 Dossier konnt net gelies ginn.' : `${n} Dossiere konnten net gelies ginn.`,
  cancel: 'Ofbriechen',
  copy: 'Kopéieren',
  move: 'Réckelen',
  noFolder: 'Dës Säit weist kee lokalen Dossier',
  failed: (msg: string) => `D’Gruppéiere vun de Serien ass feelgeschloen: ${msg}`,
  withErrors: (n: number) =>
    `Serië gruppéiert – ${n === 1 ? '1 Fichier' : `${n} Fichiere`} feelgeschloen`,
  done: (n: number) => `Serië gruppéiert: ${files(n)}`,
};
