import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, folders } from './words';

const episodes = counted('episodju', 'episodji');
const seasons = counted('staġun', 'staġuni');
const seriesFolders = counted('folder ta’ serje', 'folders ta’ serje');

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Iggruppa s-serje skont l-istaġun – ${episodes(n)} fi ${seasons(s)}`,
  titleScanning: 'Iggruppa s-serje skont l-istaġun',
  template: 'Isem tal-folder',
  custom: 'Template tiegħek…',
  customTemplate: 'Template ({n} = 1, {nn} = 01)',
  target: 'Destinazzjoni',
  targets: {
    other: 'Folder tan-naħa l-oħra',
    source: 'Il-folder tas-serje nnifsu',
    otherSeries: 'Naħa l-oħra + folder bl-isem tas-serje',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Diversi serje jitħalltu fl-istess folders tal-istaġuni – agħżel “Naħa l-oħra + folder bl-isem tas-serje” jew “Il-folder tas-serje nnifsu”.',
  blockedSeriesName: (name: string, why: string) =>
    `“${name}” ma jistax ikun isem ta’ folder: ${why}`,
  seriesCount: (n: number) => seriesFolders(n),
  noOtherPanel: '(in-naħa l-oħra ma turi l-ebda folder)',
  subtitles: 'Is-sottotitoli jmorru magħhom',
  showIgnored: 'Uri l-fajls injorati',
  videos: 'Vidjows',
  junk: 'Fajls aċċessorji (injorati)',
  junkDirs: 'Folders',
  cleanup:
    'Wara li jitmexxew, naddaf il-folders tar-releases (landa taż-żibel, b’dehra proviżorja)',
  preview: 'Dehra proviżorja',
  scanning: 'Qed jinġabru l-fajls …',
  colNr: 'Nru',
  colSource: 'Sors',
  colSeason: 'Staġun',
  colEpisode: 'Episodju',
  colTarget: 'Destinazzjoni',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'sottotitolu',
  infoInPlace: 'diġà fil-folder tal-istaġun tiegħu',
  infoCopied: (folder: string) => `diġà fi ${folder}`,
  infoUnrecognized: 'ma nstab l-ebda staġun/episodju',
  infoJunkDir: (name: string) => `fil-folder ${name}`,
  infoJunk: 'aċċessorju',
  infoNotVideo: 'mhux vidjow',
  infoDuplicate: 'episodju darbtejn',
  infoInvalid: (why: string) => `isem ta’ folder mhux validu: ${why}`,
  templateInvalid: 'It-template jeħtieġ {n} jew {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} x’jiġu ggruppati, ${ignored} injorati, ${other} oħra`,
  hintGaps: (list: string) => `Episodji neqsin: ${list}`,
  hintSeries: (names: string) => `Diversi serje f’dan il-folder: ${names}`,
  hintDuplicates: (n: number) =>
    n === 1
      ? '1 episodju nstab darbtejn (jittieħdu kollha)'
      : `${episodes(n)} instabu darbtejn (jittieħdu kollha)`,
  hintTruncated: 'Ma nqarax kollox (wisq fajls jew folders).',
  hintUnreadable: (n: number) =>
    n === 1 ? '1 folder ma setax jinqara.' : `${folders(n)} ma setgħux jinqraw.`,
  cancel: 'Ikkanċella',
  copy: 'Ikkopja',
  move: 'Mexxi',
  noFolder: 'Din in-naħa ma turi l-ebda folder lokali',
  failed: (msg: string) => `L-iggruppar tas-serje falla: ${msg}`,
  withErrors: (n: number) =>
    `Is-serje ġiet iggruppata – ${n === 1 ? '1 fajl falla' : `${files(n)} fallew`}`,
  done: (n: number) => `Is-serje ġiet iggruppata: ${files(n)}`,
};
