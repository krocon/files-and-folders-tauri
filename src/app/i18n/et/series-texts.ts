import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => `${n} osa`;

const seasons = (n: number) => (n === 1 ? '1 hooaeg' : `${n} hooaega`);

const files = (n: number) => (n === 1 ? '1 fail' : `${n} faili`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Sarjade rühmitamine hooaegade järgi – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Sarjade rühmitamine hooaegade järgi',
  template: 'Kausta nimi',
  custom: 'Oma mall…',
  customTemplate: 'Mall ({n} = 1, {nn} = 01)',
  target: 'Siht',
  targets: {
    other: 'Teise poole kaust',
    source: 'Sarja enda kaust',
    otherSeries: 'Teine pool + sarja nimega kaust',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Mitu sarja läheks samades hooajakaustades segamini – valige „Teine pool + sarja nimega kaust” või „Sarja enda kaust”.',
  blockedSeriesName: (name: string, why: string) => `„${name}” ei saa olla kausta nimi: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 sarjakaust' : `${n} sarjakausta`),
  noOtherPanel: '(teine pool ei näita ühtegi kausta)',
  subtitles: 'Subtiitrid lähevad kaasa',
  showIgnored: 'Näita eiratud faile',
  videos: 'Videod',
  junk: 'Lisafailid (eiratakse)',
  junkDirs: 'Kaustad',
  cleanup: 'Pärast teisaldamist korrasta reliisikaustad (prügikasti, eelvaatega)',
  preview: 'Eelvaade',
  scanning: 'Failide kogumine …',
  colNr: 'Nr',
  colSource: 'Allikas',
  colSeason: 'Hooaeg',
  colEpisode: 'Osa',
  colTarget: 'Siht',
  colInfo: 'Teave',
  infoOk: 'OK',
  infoSubtitle: 'subtiitrid',
  infoInPlace: 'on juba oma hooaja kaustas',
  infoCopied: (folder: string) => `on juba kaustas ${folder}`,
  infoUnrecognized: 'hooaega/osa ei leitud',
  infoJunkDir: (name: string) => `kaustas ${name}`,
  infoJunk: 'lisafail',
  infoNotVideo: 'pole video',
  infoDuplicate: 'osa on kaks korda',
  infoInvalid: (why: string) => `vigane kausta nimi: ${why}`,
  templateInvalid: 'Mallis peab olema {n} või {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}rühmitada: ${ok}, eiratud: ${ignored}, muud: ${other}`,
  hintGaps: (list: string) => `Puuduvad osad: ${list}`,
  hintSeries: (names: string) => `Selles kaustas on mitu sarja: ${names}`,
  hintDuplicates: (n: number) => `Kaks korda leitud: ${episodes(n)} (kõik võetakse kaasa)`,
  hintTruncated: 'Kõike ei loetud (liiga palju faile või kaustu).',
  hintUnreadable: (n: number) => `${n === 1 ? '1 kausta' : `${n} kausta`} ei saanud lugeda.`,
  cancel: 'Loobu',
  copy: 'Kopeeri',
  move: 'Teisalda',
  noFolder: 'See pool ei näita kohalikku kausta',
  failed: (msg: string) => `Sarjade rühmitamine nurjus: ${msg}`,
  withErrors: (n: number) => `Sarjad on rühmitatud – nurjus ${files(n)}`,
  done: (n: number) => `Sarjad on rühmitatud: ${files(n)}`,
};
