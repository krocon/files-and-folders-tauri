import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 episode' : `${n} episoder`);

const seasons = (n: number) => (n === 1 ? '1 sesong' : `${n} sesonger`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Grupper serier etter sesong – ${episodes(n)} i ${seasons(s)}`,
  titleScanning: 'Grupper serier etter sesong',
  template: 'Mappenavn',
  custom: 'Egen mal…',
  customTemplate: 'Mal ({n} = 1, {nn} = 01)',
  target: 'Mål',
  targets: {
    other: 'Mappen på den andre siden',
    source: 'Selve seriemappen',
    otherSeries: 'Den andre siden + en mappe med navnet på serien',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Flere serier ville blandes i de samme sesongmappene – velg «Den andre siden + en mappe med navnet på serien» eller «Selve seriemappen».',
  blockedSeriesName: (name: string, why: string) => `«${name}» kan ikke være et mappenavn: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 seriemappe' : `${n} seriemapper`),
  noOtherPanel: '(den andre siden viser ingen mappe)',
  subtitles: 'Ta med undertekster',
  showIgnored: 'Vis ignorerte filer',
  videos: 'Videoer',
  junk: 'Tilleggsfiler (ignoreres)',
  junkDirs: 'Mapper',
  cleanup: 'Etter flytting: rydd i utgivelsesmappene (til papirkurven, med forhåndsvisning)',
  preview: 'Forhåndsvisning',
  scanning: 'Samler inn filer …',
  colNr: 'Nr.',
  colSource: 'Kilde',
  colSeason: 'Sesong',
  colEpisode: 'Episode',
  colTarget: 'Mål',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'undertekst',
  infoInPlace: 'allerede i sesongmappen sin',
  infoCopied: (folder: string) => `allerede i ${folder}`,
  infoUnrecognized: 'ingen sesong/episode funnet',
  infoJunkDir: (name: string) => `i mappen ${name}`,
  infoJunk: 'tilleggsfil',
  infoNotVideo: 'ikke en video',
  infoDuplicate: 'samme episode to ganger',
  infoInvalid: (why: string) => `ugyldig mappenavn: ${why}`,
  templateInvalid: 'Malen trenger {n} eller {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' – ' : ''}${ok} grupperes, ${ignored} ignoreres, ${other} andre`,
  hintGaps: (list: string) => `Manglende episoder: ${list}`,
  hintSeries: (names: string) => `Flere serier i denne mappen: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} funnet to ganger (alle tas med)`,
  hintTruncated: 'Ikke alt ble lest (for mange filer eller mapper).',
  hintUnreadable: (n: number) => `${n === 1 ? '1 mappe' : `${n} mapper`} kunne ikke leses.`,
  cancel: 'Avbryt',
  copy: 'Kopier',
  move: 'Flytt',
  noFolder: 'Denne siden viser ingen lokal mappe',
  failed: (msg: string) => `Grupperingen av seriene mislyktes: ${msg}`,
  withErrors: (n: number) => `Seriene er gruppert – ${files(n)} mislyktes`,
  done: (n: number) => `Seriene er gruppert: ${files(n)}`,
};
