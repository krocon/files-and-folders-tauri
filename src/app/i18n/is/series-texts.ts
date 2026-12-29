import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, form } from './words';

const files = (n: number) => `${n} ${fileWord(n)}`;

/** Texts of the dialog "Group series by season" (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Hópa þáttaraðir eftir seríum – ${n} ${form(n, { one: 'þáttur', other: 'þættir' })} í ${s} ${form(s, { one: 'seríu', other: 'seríum' })}`,
  titleScanning: 'Hópa þáttaraðir eftir seríum',
  template: 'Heiti möppu',
  custom: 'Eigið sniðmát…',
  customTemplate: 'Sniðmát ({n} = 1, {nn} = 01)',
  target: 'Áfangastaður',
  targets: {
    other: 'Mappa hinnar hliðarinnar',
    source: 'Sjálf mappa þáttaraðarinnar',
    otherSeries: 'Hin hliðin + mappa með heiti þáttaraðarinnar',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Nokkrar þáttaraðir myndu blandast saman í sömu seríumöppum – veldu „Hin hliðin + mappa með heiti þáttaraðarinnar“ eða „Sjálf mappa þáttaraðarinnar“.',
  blockedSeriesName: (name: string, why: string) => `„${name}“ getur ekki verið möppuheiti: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { one: 'þáttaraðarmappa', other: 'þáttaraðarmöppur' })}`,
  noOtherPanel: '(hin hliðin sýnir enga möppu)',
  subtitles: 'Textaskrár fylgja með',
  showIgnored: 'Sýna hunsaðar skrár',
  videos: 'Myndskeið',
  junk: 'Aukaskrár (hunsaðar)',
  junkDirs: 'Möppur',
  cleanup: 'Taka til í útgáfumöppunum eftir færslu (ruslakarfa, með forskoðun)',
  preview: 'Forskoðun',
  scanning: 'Safna skrám …',
  colNr: 'Nr.',
  colSource: 'Uppruni',
  colSeason: 'Sería',
  colEpisode: 'Þáttur',
  colTarget: 'Áfangastaður',
  colInfo: 'Upplýsingar',
  infoOk: 'Í lagi',
  infoSubtitle: 'textaskrá',
  infoInPlace: 'þegar í seríumöppunni sinni',
  infoCopied: (folder: string) => `þegar í ${folder}`,
  infoUnrecognized: 'engin sería/þáttur fannst',
  infoJunkDir: (name: string) => `í möppunni ${name}`,
  infoJunk: 'aukaskrá',
  infoNotVideo: 'ekki myndskeið',
  infoDuplicate: 'þáttur tvisvar',
  infoInvalid: (why: string) => `ógilt möppuheiti: ${why}`,
  templateInvalid: 'Sniðmátið þarf {n} eða {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} í hóp, ${ignored} ${form(ignored, { one: 'hunsuð', other: 'hunsaðar' })}, ${other} ${form(other, { one: 'önnur', other: 'aðrar' })}`,
  hintGaps: (list: string) => `Þætti vantar: ${list}`,
  hintSeries: (names: string) => `Nokkrar þáttaraðir í þessari möppu: ${names}`,
  hintDuplicates: (n: number) =>
    `${n} ${form(n, { one: 'þáttur fannst', other: 'þættir fundust' })} tvisvar (allt er tekið með)`,
  hintTruncated: 'Ekki var allt lesið (of margar skrár eða möppur).',
  hintUnreadable: (n: number) =>
    `Ekki var hægt að lesa ${n} ${form(n, { one: 'möppu', other: 'möppur' })}.`,
  cancel: 'Hætta við',
  copy: 'Afrita',
  move: 'Færa',
  noFolder: 'Þessi hlið sýnir enga staðbundna möppu',
  failed: (msg: string) => `Ekki tókst að hópa þáttaraðirnar: ${msg}`,
  withErrors: (n: number) =>
    `Þáttaraðir hópaðar – ${files(n)} ${form(n, { one: 'mistókst', other: 'mistókust' })}`,
  done: (n: number) => `Þáttaraðir hópaðar: ${files(n)}`,
};
