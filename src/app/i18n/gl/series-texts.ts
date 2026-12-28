import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 episodio' : `${n} episodios`);

const seasons = (n: number) => (n === 1 ? '1 tempada' : `${n} tempadas`);

const files = (n: number) => (n === 1 ? '1 ficheiro' : `${n} ficheiros`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Agrupar series por tempada – ${episodes(n)} en ${seasons(s)}`,
  titleScanning: 'Agrupar series por tempada',
  template: 'Nome do cartafol',
  custom: 'Modelo propio…',
  customTemplate: 'Modelo ({n} = 1, {nn} = 01)',
  target: 'Destino',
  targets: {
    other: 'Cartafol do outro lado',
    source: 'O propio cartafol da serie',
    otherSeries: 'Outro lado + un cartafol co nome da serie',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Mesturaríanse varias series nos mesmos cartafoles de tempada: escolla «Outro lado + un cartafol co nome da serie» ou «O propio cartafol da serie».',
  blockedSeriesName: (name: string, why: string) =>
    `«${name}» non pode ser un nome de cartafol: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 cartafol de serie' : `${n} cartafoles de series`),
  noOtherPanel: '(o outro lado non mostra ningún cartafol)',
  subtitles: 'Levar tamén os subtítulos',
  showIgnored: 'Mostrar os ficheiros ignorados',
  videos: 'Vídeos',
  junk: 'Extras (ignorados)',
  junkDirs: 'Cartafoles',
  cleanup: 'Despois de mover, limpar os cartafoles das releases (papeleira, con vista previa)',
  preview: 'Vista previa',
  scanning: 'Reunindo os ficheiros …',
  colNr: 'Núm.',
  colSource: 'Orixe',
  colSeason: 'Tempada',
  colEpisode: 'Episodio',
  colTarget: 'Destino',
  colInfo: 'Info',
  infoOk: 'Correcto',
  infoSubtitle: 'subtítulo',
  infoInPlace: 'xa está no cartafol da súa tempada',
  infoCopied: (folder: string) => `xa está en ${folder}`,
  infoUnrecognized: 'non se atopou tempada/episodio',
  infoJunkDir: (name: string) => `no cartafol ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'non é un vídeo',
  infoDuplicate: 'episodio repetido',
  infoInvalid: (why: string) => `nome de cartafol non válido: ${why}`,
  templateInvalid: 'O modelo precisa {n} ou {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} para agrupar, ${ignored} ${ignored === 1 ? 'ignorado' : 'ignorados'}, ${other} ${other === 1 ? 'outro' : 'outros'}`,
  hintGaps: (list: string) => `Faltan episodios: ${list}`,
  hintSeries: (names: string) => `Hai varias series neste cartafol: ${names}`,
  hintDuplicates: (n: number) =>
    n === 1
      ? '1 episodio aparece dúas veces (lévanse todos os ficheiros)'
      : `${n} episodios aparecen dúas veces (lévanse todos os ficheiros)`,
  hintTruncated: 'Non se leu todo (ficheiros ou cartafoles de máis).',
  hintUnreadable: (n: number) =>
    n === 1 ? 'Non se puido ler 1 cartafol.' : `Non se puideron ler ${n} cartafoles.`,
  cancel: 'Cancelar',
  copy: 'Copiar',
  move: 'Mover',
  noFolder: 'Este lado non mostra ningún cartafol local',
  failed: (msg: string) => `Non se puideron agrupar as series: ${msg}`,
  withErrors: (n: number) => `Series agrupadas – ${n === 1 ? 'fallou' : 'fallaron'} ${files(n)}`,
  done: (n: number) => `Series agrupadas: ${files(n)}`,
};
