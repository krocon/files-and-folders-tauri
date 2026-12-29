import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, foldersGen } from './words';

const episodes = counted({
  one: 'epizoda',
  two: 'epizodi',
  few: 'epizode',
  other: 'epizod',
});

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) =>
    `Razporedi serijo po sezonah – ${episodes(n)} v ${counted({ one: 'sezoni', other: 'sezonah' })(s)}`,
  titleScanning: 'Razporedi serijo po sezonah',
  template: 'Ime mape',
  custom: 'Lasten vzorec…',
  customTemplate: 'Vzorec ({n} = 1, {nn} = 01)',
  target: 'Cilj',
  targets: {
    other: 'Mapa druge strani',
    source: 'Sama mapa serije',
    otherSeries: 'Druga stran + mapa z imenom serije',
  },
  blockedMixed:
    'V istih mapah sezon bi se pomešalo več serij – izberite »Druga stran + mapa z imenom serije« ali »Sama mapa serije«.',
  blockedSeriesName: (name, why) => `»${name}« ne more biti ime mape: ${why}`,
  seriesCount: (n) =>
    counted({
      one: 'mapa serije',
      two: 'mapi serij',
      few: 'mape serij',
      other: 'map serij',
    })(n),
  noOtherPanel: '(druga stran ne prikazuje mape)',
  subtitles: 'Podnapisi gredo zraven',
  showIgnored: 'Pokaži prezrte datoteke',
  videos: 'Videi',
  junk: 'Dodatki (prezrti)',
  junkDirs: 'Mape',
  cleanup: 'Po premikanju počisti mape izdaj (v koš, s predogledom)',
  preview: 'Predogled',
  scanning: 'Zbiranje datotek …',
  colNr: 'Št.',
  colSource: 'Vir',
  colSeason: 'Sezona',
  colEpisode: 'Epizoda',
  colTarget: 'Cilj',
  colInfo: 'Info',
  infoOk: 'V redu',
  infoSubtitle: 'podnapis',
  infoInPlace: 'že v svoji mapi sezone',
  infoCopied: (folder) => `že v ${folder}`,
  infoUnrecognized: 'sezona/epizoda ni najdena',
  infoJunkDir: (name) => `v mapi ${name}`,
  infoJunk: 'dodatek',
  infoNotVideo: 'ni video',
  infoDuplicate: 'epizoda je podvojena',
  infoInvalid: (why) => `neveljavno ime mape: ${why}`,
  templateInvalid: 'Vzorec potrebuje {n} ali {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}za razporeditev: ${ok}, prezrto: ${ignored}, drugo: ${other}`,
  hintGaps: (list) => `Manjkajoče epizode: ${list}`,
  hintSeries: (names) => `V tej mapi je več serij: ${names}`,
  hintDuplicates: (n) =>
    `${counted({
      one: 'epizoda je najdena dvakrat',
      two: 'epizodi sta najdeni dvakrat',
      few: 'epizode so najdene dvakrat',
      other: 'epizod je najdenih dvakrat',
    })(n)} (vključene so vse datoteke)`,
  hintTruncated: 'Ni bilo prebrano vse (preveč datotek ali map).',
  hintUnreadable: (n) => `${foldersGen(n)} ni bilo mogoče prebrati.`,
  cancel: 'Prekliči',
  copy: 'Kopiraj',
  move: 'Premakni',
  noFolder: 'Ta stran ne prikazuje lokalne mape',
  failed: (msg) => `Razporejanje serije ni uspelo: ${msg}`,
  withErrors: (n) => `Serija je razporejena – neuspešno: ${files(n)}`,
  done: (n) => `Serija je razporejena: ${files(n)}`,
};
