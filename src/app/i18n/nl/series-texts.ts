import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 aflevering' : `${n} afleveringen`);

const seasons = (n: number) => (n === 1 ? '1 seizoen' : `${n} seizoenen`);

const files = (n: number) => (n === 1 ? '1 bestand' : `${n} bestanden`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Series per seizoen groeperen – ${episodes(n)} in ${seasons(s)}`,
  titleScanning: 'Series per seizoen groeperen',
  template: 'Mapnaam',
  custom: 'Eigen sjabloon…',
  customTemplate: 'Sjabloon ({n} = 1, {nn} = 01)',
  target: 'Doel',
  targets: {
    other: 'Map van het andere paneel',
    source: 'De seriemap zelf',
    otherSeries: 'Andere paneel + een map met de naam van de serie',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Meerdere series zouden in dezelfde seizoensmappen door elkaar raken – kies “Andere paneel + een map met de naam van de serie” of “De seriemap zelf”.',
  blockedSeriesName: (name: string, why: string) => `“${name}” kan geen mapnaam zijn: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 seriemap' : `${n} seriemappen`),
  noOtherPanel: '(het andere paneel toont geen map)',
  subtitles: 'Ondertitels gaan mee',
  showIgnored: 'Genegeerde bestanden tonen',
  videos: 'Video’s',
  junk: 'Extra’s (genegeerd)',
  junkDirs: 'Mappen',
  cleanup: 'Na het verplaatsen de releasemappen opschonen (prullenbak, met voorvertoning)',
  preview: 'Voorvertoning',
  scanning: 'Bestanden verzamelen …',
  colNr: 'Nr.',
  colSource: 'Bron',
  colSeason: 'Seizoen',
  colEpisode: 'Aflevering',
  colTarget: 'Doel',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'ondertitel',
  infoInPlace: 'staat al in de juiste seizoensmap',
  infoCopied: (folder: string) => `staat al in ${folder}`,
  infoUnrecognized: 'geen seizoen/aflevering gevonden',
  infoJunkDir: (name: string) => `in map ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'geen video',
  infoDuplicate: 'aflevering dubbel',
  infoInvalid: (why: string) => `ongeldige mapnaam: ${why}`,
  templateInvalid: 'Het sjabloon moet {n} of {nn} bevatten.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} te groeperen, ${ignored} genegeerd, ${other} overig`,
  hintGaps: (list: string) => `Ontbrekende afleveringen: ${list}`,
  hintSeries: (names: string) => `Meerdere series in deze map: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} dubbel gevonden (alle worden meegenomen)`,
  hintTruncated: 'Niet alles is gelezen (te veel bestanden of mappen).',
  hintUnreadable: (n: number) =>
    n === 1 ? '1 map kan niet worden gelezen.' : `${n} mappen kunnen niet worden gelezen.`,
  cancel: 'Annuleren',
  copy: 'Kopiëren',
  move: 'Verplaatsen',
  noFolder: 'Dit paneel toont geen lokale map',
  failed: (msg: string) => `Series groeperen mislukt: ${msg}`,
  withErrors: (n: number) => `Series gegroepeerd – ${files(n)} mislukt`,
  done: (n: number) => `Series gegroepeerd: ${files(n)}`,
};
