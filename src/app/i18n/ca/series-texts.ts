import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 episodi' : `${n} episodis`);

const seasons = (n: number) => (n === 1 ? '1 temporada' : `${n} temporades`);

const files = (n: number) => (n === 1 ? '1 fitxer' : `${n} fitxers`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) =>
    `Agrupa les sèries per temporada – ${episodes(n)} en ${seasons(s)}`,
  titleScanning: 'Agrupa les sèries per temporada',
  template: 'Nom de la carpeta',
  custom: 'Plantilla pròpia…',
  customTemplate: 'Plantilla ({n} = 1, {nn} = 01)',
  target: 'Destinació',
  targets: {
    other: 'Carpeta de l’altre costat',
    source: 'La carpeta de la sèrie mateixa',
    otherSeries: 'Altre costat + una carpeta amb el nom de la sèrie',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Diverses sèries es barrejarien a les mateixes carpetes de temporada: trieu «Altre costat + una carpeta amb el nom de la sèrie» o «La carpeta de la sèrie mateixa».',
  blockedSeriesName: (name: string, why: string) =>
    `«${name}» no pot ser un nom de carpeta: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 carpeta de sèrie' : `${n} carpetes de sèries`),
  noOtherPanel: '(l’altre costat no mostra cap carpeta)',
  subtitles: 'Els subtítols també hi van',
  showIgnored: 'Mostra els fitxers ignorats',
  videos: 'Vídeos',
  junk: 'Extres (s’ignoren)',
  junkDirs: 'Carpetes',
  cleanup:
    'Després de moure, neteja les carpetes dels llançaments (paperera, amb previsualització)',
  preview: 'Previsualització',
  scanning: 'S’estan recollint els fitxers …',
  colNr: 'Núm.',
  colSource: 'Origen',
  colSeason: 'Temporada',
  colEpisode: 'Episodi',
  colTarget: 'Destinació',
  colInfo: 'Informació',
  infoOk: 'Correcte',
  infoSubtitle: 'subtítol',
  infoInPlace: 'ja és a la seva carpeta de temporada',
  infoCopied: (folder: string) => `ja és a ${folder}`,
  infoUnrecognized: 'no s’ha trobat cap temporada/episodi',
  infoJunkDir: (name: string) => `a la carpeta ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'no és un vídeo',
  infoDuplicate: 'episodi repetit',
  infoInvalid: (why: string) => `nom de carpeta no vàlid: ${why}`,
  templateInvalid: 'La plantilla necessita {n} o {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} per agrupar, ${ignored} ${ignored === 1 ? 'ignorat' : 'ignorats'}, ${other} ${other === 1 ? 'altre' : 'altres'}`,
  hintGaps: (list: string) => `Falten episodis: ${list}`,
  hintSeries: (names: string) => `Hi ha diverses sèries en aquesta carpeta: ${names}`,
  hintDuplicates: (n: number) =>
    n === 1
      ? '1 episodi trobat dues vegades (s’inclouen tots)'
      : `${n} episodis trobats dues vegades (s’inclouen tots)`,
  hintTruncated: 'No s’ha llegit tot (hi ha massa fitxers o carpetes).',
  hintUnreadable: (n: number) =>
    n === 1 ? 'No s’ha pogut llegir 1 carpeta.' : `No s’han pogut llegir ${n} carpetes.`,
  cancel: 'Cancel·la',
  copy: 'Copia',
  move: 'Mou',
  noFolder: 'Aquest costat no mostra cap carpeta local',
  failed: (msg: string) => `L’agrupació de les sèries ha fallat: ${msg}`,
  withErrors: (n: number) =>
    `Sèries agrupades – ${n === 1 ? '1 fitxer ha fallat' : `${n} fitxers han fallat`}`,
  done: (n: number) => `Sèries agrupades: ${files(n)}`,
};
