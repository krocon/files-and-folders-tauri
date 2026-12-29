import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, folders, form } from './words';

const episodes = (n: number) =>
  `${n} ${form(n, { one: 'epizóda', few: 'epizódy', other: 'epizód' })}`;

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Zoskupiť seriály podľa sérií – ${episodes(n)} v ${s} ${form(s, { one: 'sérii', other: 'sériách' })}`,
  titleScanning: 'Zoskupiť seriály podľa sérií',
  template: 'Názov priečinka',
  custom: 'Vlastná šablóna…',
  customTemplate: 'Šablóna ({n} = 1, {nn} = 01)',
  target: 'Cieľ',
  targets: {
    other: 'Priečinok druhej strany',
    source: 'Samotný priečinok seriálu',
    otherSeries: 'Druhá strana + priečinok s názvom seriálu',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Viaceré seriály by sa zmiešali v rovnakých priečinkoch sérií – vyberte „Druhá strana + priečinok s názvom seriálu“ alebo „Samotný priečinok seriálu“.',
  blockedSeriesName: (name: string, why: string) => `„${name}“ nemôže byť názov priečinka: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, {
      one: 'priečinok seriálu',
      few: 'priečinky seriálov',
      other: 'priečinkov seriálov',
    })}`,
  noOtherPanel: '(druhá strana nezobrazuje žiadny priečinok)',
  subtitles: 'Zahrnúť aj titulky',
  showIgnored: 'Zobraziť ignorované súbory',
  videos: 'Videá',
  junk: 'Sprievodné súbory (ignorované)',
  junkDirs: 'Priečinky',
  cleanup: 'Po presunutí upratať priečinky releasov (kôš, s náhľadom)',
  preview: 'Náhľad',
  scanning: 'Zhromažďujú sa súbory …',
  colNr: 'Č.',
  colSource: 'Zdroj',
  colSeason: 'Séria',
  colEpisode: 'Epizóda',
  colTarget: 'Cieľ',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'titulky',
  infoInPlace: 'už je v priečinku svojej série',
  infoCopied: (folder: string) => `už je v ${folder}`,
  infoUnrecognized: 'nenašla sa séria ani epizóda',
  infoJunkDir: (name: string) => `v priečinku ${name}`,
  infoJunk: 'sprievodný súbor',
  infoNotVideo: 'nie je video',
  infoDuplicate: 'epizóda dvakrát',
  infoInvalid: (why: string) => `neplatný názov priečinka: ${why}`,
  templateInvalid: 'Šablóna potrebuje {n} alebo {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}na zoskupenie: ${ok}, ignorované: ${ignored}, ostatné: ${other}`,
  hintGaps: (list: string) => `Chýbajúce epizódy: ${list}`,
  hintSeries: (names: string) => `Viaceré seriály v tomto priečinku: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${form(n, {
      one: 'nájdená',
      few: 'nájdené',
      other: 'nájdených',
    })} dvakrát (vezmú sa všetky)`,
  hintTruncated: 'Nenačítalo sa všetko (príliš veľa súborov alebo priečinkov).',
  hintUnreadable: (n: number) => `${folders(n)} sa nepodarilo prečítať.`,
  cancel: 'Zrušiť',
  copy: 'Kopírovať',
  move: 'Presunúť',
  noFolder: 'Táto strana nezobrazuje žiadny lokálny priečinok',
  failed: (msg: string) => `Zoskupenie seriálov zlyhalo: ${msg}`,
  withErrors: (n: number) =>
    `Seriály zoskupené – ${form(n, { one: 'zlyhal', few: 'zlyhali', other: 'zlyhalo' })} ${files(n)}`,
  done: (n: number) => `Seriály zoskupené: ${files(n)}`,
};
