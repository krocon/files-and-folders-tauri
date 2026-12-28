import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => `${n} epizód`;

const seasons = (n: number) => `${n} évad`;

const files = (n: number) => `${n} fájl`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Sorozatok csoportosítása évadonként – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Sorozatok csoportosítása évadonként',
  template: 'Mappanév',
  custom: 'Saját sablon…',
  customTemplate: 'Sablon ({n} = 1, {nn} = 01)',
  target: 'Cél',
  targets: {
    other: 'A másik panel mappája',
    source: 'Maga a sorozat mappája',
    otherSeries: 'Másik panel + a sorozat nevét viselő mappa',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Több sorozat keveredne ugyanazokban az évadmappákban – válassza ezt: „Másik panel + a sorozat nevét viselő mappa” vagy „Maga a sorozat mappája”.',
  blockedSeriesName: (name: string, why: string) => `„${name}” nem lehet mappanév: ${why}`,
  seriesCount: (n: number) => `${n} sorozatmappa`,
  noOtherPanel: '(a másik panel nem mutat mappát)',
  subtitles: 'A feliratok is menjenek',
  showIgnored: 'Figyelmen kívül hagyott fájlok megjelenítése',
  videos: 'Videók',
  junk: 'Mellékfájlok (figyelmen kívül hagyva)',
  junkDirs: 'Mappák',
  cleanup: 'Áthelyezés után a release-mappák takarítása (Kukába, előnézettel)',
  preview: 'Előnézet',
  scanning: 'Fájlok összegyűjtése …',
  colNr: 'Ssz.',
  colSource: 'Forrás',
  colSeason: 'Évad',
  colEpisode: 'Epizód',
  colTarget: 'Cél',
  colInfo: 'Infó',
  infoOk: 'OK',
  infoSubtitle: 'felirat',
  infoInPlace: 'már az évad mappájában van',
  infoCopied: (folder: string) => `már itt van: ${folder}`,
  infoUnrecognized: 'nem található évad/epizód',
  infoJunkDir: (name: string) => `ebben a mappában: ${name}`,
  infoJunk: 'mellékfájl',
  infoNotVideo: 'nem videó',
  infoDuplicate: 'kétszer szereplő epizód',
  infoInvalid: (why: string) => `érvénytelen mappanév: ${why}`,
  templateInvalid: 'A sablonban szükség van erre: {n} vagy {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} csoportosítandó, ${ignored} figyelmen kívül hagyva, ${other} egyéb`,
  hintGaps: (list: string) => `Hiányzó epizódok: ${list}`,
  hintSeries: (names: string) => `Több sorozat van ebben a mappában: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} kétszer szerepel (mindegyik átkerül)`,
  hintTruncated: 'Nem sikerült mindent beolvasni (túl sok fájl vagy mappa).',
  hintUnreadable: (n: number) => `${n} mappa nem olvasható.`,
  cancel: 'Mégse',
  copy: 'Másolás',
  move: 'Áthelyezés',
  noFolder: 'Ez a panel nem mutat helyi mappát',
  failed: (msg: string) => `A sorozatok csoportosítása nem sikerült: ${msg}`,
  withErrors: (n: number) => `Sorozatok csoportosítva – ${files(n)} nem sikerült`,
  done: (n: number) => `Sorozatok csoportosítva: ${files(n)}`,
};
