import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 episod' : `${n} episode`);

const seasons = (n: number) => (n === 1 ? '1 sezon' : `${n} sezone`);

const files = (n: number) => (n === 1 ? '1 skedar' : `${n} skedarë`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Grupo serialin sipas sezoneve – ${episodes(n)} në ${seasons(s)}`,
  titleScanning: 'Grupo serialin sipas sezoneve',
  template: 'Emri i dosjes',
  custom: 'Modeli im…',
  customTemplate: 'Modeli ({n} = 1, {nn} = 01)',
  target: 'Destinacioni',
  targets: {
    other: 'Dosja e anës tjetër',
    source: 'Vetë dosja e serialit',
    otherSeries: 'Ana tjetër + një dosje me emrin e serialit',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Disa seriale do të përziheshin në të njëjtat dosje sezonesh – zgjidhni „Ana tjetër + një dosje me emrin e serialit“ ose „Vetë dosja e serialit“.',
  blockedSeriesName: (name: string, why: string) =>
    `„${name}“ nuk mund të jetë emër dosjeje: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 dosje seriali' : `${n} dosje serialesh`),
  noOtherPanel: '(ana tjetër nuk shfaq asnjë dosje)',
  subtitles: 'Merr edhe titrat',
  showIgnored: 'Shfaq skedarët e shpërfillur',
  videos: 'Videot',
  junk: 'Shtesat (shpërfillen)',
  junkDirs: 'Dosjet',
  cleanup: 'Pas zhvendosjes pastro dosjet e release-it (në kosh, me pamje paraprake)',
  preview: 'Pamja paraprake',
  scanning: 'Po mblidhen skedarët …',
  colNr: 'Nr.',
  colSource: 'Burimi',
  colSeason: 'Sezoni',
  colEpisode: 'Episodi',
  colTarget: 'Destinacioni',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'titra',
  infoInPlace: 'tashmë në dosjen e sezonit të vet',
  infoCopied: (folder: string) => `tashmë në ${folder}`,
  infoUnrecognized: 'nuk u gjet sezon/episod',
  infoJunkDir: (name: string) => `në dosjen ${name}`,
  infoJunk: 'shtesë',
  infoNotVideo: 'jo video',
  infoDuplicate: 'episod i përsëritur',
  infoInvalid: (why: string) => `emër i pavlefshëm dosjeje: ${why}`,
  templateInvalid: 'Modeli duhet të ketë {n} ose {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}për grupim: ${ok}, të shpërfillur: ${ignored}, të tjerë: ${other}`,
  hintGaps: (list: string) => `Episode që mungojnë: ${list}`,
  hintSeries: (names: string) => `Disa seriale në këtë dosje: ${names}`,
  hintDuplicates: (n: number) =>
    n === 1
      ? '1 episod u gjet dy herë (merren të gjithë skedarët)'
      : `${n} episode u gjetën dy herë (merren të gjithë skedarët)`,
  hintTruncated: 'Nuk u lexua gjithçka (tepër shumë skedarë ose dosje).',
  hintUnreadable: (n: number) =>
    n === 1 ? '1 dosje nuk u lexua dot.' : `${n} dosje nuk u lexuan dot.`,
  cancel: 'Anulo',
  copy: 'Kopjo',
  move: 'Zhvendos',
  noFolder: 'Kjo anë nuk shfaq asnjë dosje lokale',
  failed: (msg: string) => `Grupimi i serialit dështoi: ${msg}`,
  withErrors: (n: number) =>
    `Seriali u grupua – ${n === 1 ? '1 skedar dështoi' : `${n} skedarë dështuan`}`,
  done: (n: number) => `Seriali u grupua: ${files(n)}`,
};
