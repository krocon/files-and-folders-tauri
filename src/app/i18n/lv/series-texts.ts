import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Grupēt seriālus pa sezonām – ${n} ${form(n, {
      zero: 'sēriju',
      one: 'sērija',
      other: 'sērijas',
    })} ${s} ${form(s, { one: 'sezonā', other: 'sezonās' })}`,
  titleScanning: 'Grupēt seriālus pa sezonām',
  template: 'Mapes nosaukums',
  custom: 'Sava veidne…',
  customTemplate: 'Veidne ({n} = 1, {nn} = 01)',
  target: 'Mērķis',
  targets: {
    other: 'Otras puses mape',
    source: 'Pati seriāla mape',
    otherSeries: 'Otra puse + mape ar seriāla nosaukumu',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Vairāki seriāli sajauktos vienās un tajās pašās sezonu mapēs – izvēlieties „Otra puse + mape ar seriāla nosaukumu” vai „Pati seriāla mape”.',
  blockedSeriesName: (name: string, why: string) => `„${name}” nevar būt mapes nosaukums: ${why}`,
  seriesCount: (n: number) =>
    `${n} ${form(n, { zero: 'seriālu mapju', one: 'seriāla mape', other: 'seriālu mapes' })}`,
  noOtherPanel: '(otrā pusē nav parādīta mape)',
  subtitles: 'Ņemt līdzi subtitrus',
  showIgnored: 'Rādīt ignorētos failus',
  videos: 'Video',
  junk: 'Papildfaili (ignorē)',
  junkDirs: 'Mapes',
  cleanup: 'Pēc pārvietošanas sakopt laidienu mapes (uz atkritni, ar priekšskatījumu)',
  preview: 'Priekšskatījums',
  scanning: 'Vāc failus …',
  colNr: 'Nr.',
  colSource: 'Avots',
  colSeason: 'Sezona',
  colEpisode: 'Sērija',
  colTarget: 'Mērķis',
  colInfo: 'Informācija',
  infoOk: 'OK',
  infoSubtitle: 'subtitri',
  infoInPlace: 'jau ir savas sezonas mapē',
  infoCopied: (folder: string) => `jau ir mapē ${folder}`,
  infoUnrecognized: 'sezona/sērija nav atrasta',
  infoJunkDir: (name: string) => `mapē ${name}`,
  infoJunk: 'papildfails',
  infoNotVideo: 'nav video',
  infoDuplicate: 'sērija ir divreiz',
  infoInvalid: (why: string) => `nederīgs mapes nosaukums: ${why}`,
  templateInvalid: 'Veidnē vajadzīgs {n} vai {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}grupēs: ${ok}, ignorēs: ${ignored}, citi: ${other}`,
  hintGaps: (list: string) => `Trūkst sēriju: ${list}`,
  hintSeries: (names: string) => `Šajā mapē ir vairāki seriāli: ${names}`,
  hintDuplicates: (n: number) =>
    form(n, {
      one: `${n} sērija atrasta divreiz (līdzi tiek ņemti visi faili)`,
      other: `${n} sērijas atrastas divreiz (līdzi tiek ņemti visi faili)`,
    }),
  hintTruncated: 'Nav nolasīts viss (pārāk daudz failu vai mapju).',
  hintUnreadable: (n: number) =>
    form(n, { one: `${n} mapi nevarēja nolasīt.`, other: `${n} mapes nevarēja nolasīt.` }),
  cancel: 'Atcelt',
  copy: 'Kopēt',
  move: 'Pārvietot',
  noFolder: 'Šajā pusē nav parādīta vietēja mape',
  failed: (msg: string) => `Seriālu grupēšana neizdevās: ${msg}`,
  withErrors: (n: number) => `Seriāli sagrupēti – neizdevās: ${files(n)}`,
  done: (n: number) => `Seriāli sagrupēti: ${files(n)}`,
};
