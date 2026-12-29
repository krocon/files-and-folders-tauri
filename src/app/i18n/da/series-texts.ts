import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => `${n} afsnit`;

const seasons = (n: number) => (n === 1 ? '1 sæson' : `${n} sæsoner`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Gruppér serier efter sæson – ${episodes(n)} i ${seasons(s)}`,
  titleScanning: 'Gruppér serier efter sæson',
  template: 'Mappenavn',
  custom: 'Egen skabelon…',
  customTemplate: 'Skabelon ({n} = 1, {nn} = 01)',
  target: 'Mål',
  targets: {
    other: 'Den anden sides mappe',
    source: 'Selve seriemappen',
    otherSeries: 'Den anden side + en mappe med seriens navn',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Flere serier ville blive blandet i de samme sæsonmapper – vælg ”Den anden side + en mappe med seriens navn” eller ”Selve seriemappen”.',
  blockedSeriesName: (name: string, why: string) => `”${name}” kan ikke være et mappenavn: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 seriemappe' : `${n} seriemapper`),
  noOtherPanel: '(den anden side viser ingen mappe)',
  subtitles: 'Undertekster følger med',
  showIgnored: 'Vis ignorerede filer',
  videos: 'Videoer',
  junk: 'Ekstrafiler (ignoreres)',
  junkDirs: 'Mapper',
  cleanup: 'Ryd op i release-mapperne efter flytning (papirkurv, med forhåndsvisning)',
  preview: 'Forhåndsvisning',
  scanning: 'Samler filer …',
  colNr: 'Nr.',
  colSource: 'Kilde',
  colSeason: 'Sæson',
  colEpisode: 'Afsnit',
  colTarget: 'Mål',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'undertekst',
  infoInPlace: 'allerede i sin sæsonmappe',
  infoCopied: (folder: string) => `allerede i ${folder}`,
  infoUnrecognized: 'sæson/afsnit ikke fundet',
  infoJunkDir: (name: string) => `i mappen ${name}`,
  infoJunk: 'ekstrafil',
  infoNotVideo: 'ikke en video',
  infoDuplicate: 'afsnittet findes to gange',
  infoInvalid: (why: string) => `ugyldigt mappenavn: ${why}`,
  templateInvalid: 'Skabelonen kræver {n} eller {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} grupperes, ${ignored} ignoreres, ${other} andre`,
  hintGaps: (list: string) => `Manglende afsnit: ${list}`,
  hintSeries: (names: string) => `Flere serier i denne mappe: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} fundet to gange (alle tages med)`,
  hintTruncated: 'Ikke alt blev læst (for mange filer eller mapper).',
  hintUnreadable: (n: number) => `${n === 1 ? '1 mappe' : `${n} mapper`} kunne ikke læses.`,
  cancel: 'Annullér',
  copy: 'Kopiér',
  move: 'Flyt',
  noFolder: 'Denne side viser ingen lokal mappe',
  failed: (msg: string) => `Gruppering af serierne mislykkedes: ${msg}`,
  withErrors: (n: number) => `Serier grupperet – ${files(n)} mislykkedes`,
  done: (n: number) => `Serier grupperet: ${files(n)}`,
};
