import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SG_EN } from '../../features/seriesgroup/series-texts';

const files = (n: number) => (n === 1 ? '1 archivo' : `${n} archivos`);
const episodes = (n: number) => (n === 1 ? '1 episodio' : `${n} episodios`);
const seasons = (n: number) => (n === 1 ? '1 temporada' : `${n} temporadas`);

/** Textos en español del diálogo «Agrupar series por temporada» (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) => `Agrupar series por temporada – ${episodes(n)} en ${seasons(s)}`,
  titleScanning: 'Agrupar series por temporada',
  template: 'Nombre de carpeta',
  custom: 'Plantilla propia…',
  customTemplate: 'Plantilla ({n} = 1, {nn} = 01)',
  target: 'Destino',
  targets: {
    other: 'Carpeta del otro lado',
    source: 'La propia carpeta de la serie',
    otherSeries: 'Otro lado + una carpeta con el nombre de la serie',
  },
  blockedMixed:
    'Varias series se mezclarían en las mismas carpetas de temporada – elige «Otro lado + una carpeta con el nombre de la serie» o «La propia carpeta de la serie».',
  blockedSeriesName: (name, why) => `«${name}» no puede ser un nombre de carpeta: ${why}`,
  seriesCount: (n) => (n === 1 ? '1 carpeta de serie' : `${n} carpetas de serie`),
  noOtherPanel: '(el otro lado no muestra ninguna carpeta)',
  subtitles: 'Incluir subtítulos',
  showIgnored: 'Mostrar archivos ignorados',
  videos: 'Vídeos',
  junk: 'Extras (ignorados)',
  junkDirs: 'Carpetas',
  cleanup: 'Tras mover, limpiar las carpetas de publicación (papelera, con vista previa)',
  preview: 'Vista previa',
  scanning: 'Recopilando archivos …',
  colNr: 'N.º',
  colSource: 'Origen',
  colSeason: 'Temporada',
  colEpisode: 'Episodio',
  colTarget: 'Destino',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'subtítulo',
  infoInPlace: 'ya en su carpeta de temporada',
  infoCopied: (folder) => `ya en ${folder}`,
  infoUnrecognized: 'no se encontró temporada/episodio',
  infoJunkDir: (name) => `en la carpeta ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'no es un vídeo',
  infoDuplicate: 'episodio duplicado',
  infoInvalid: (why) => `nombre de carpeta no válido: ${why}`,
  templateInvalid: 'La plantilla necesita {n} o {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} para agrupar, ${ignored} ignorados, ${other} otros`,
  hintGaps: (list) => `Episodios faltantes: ${list}`,
  hintSeries: (names) => `Varias series en esta carpeta: ${names}`,
  hintDuplicates: (n) =>
    `${episodes(n)} ${n === 1 ? 'encontrado' : 'encontrados'} por duplicado (se incluyen todos)`,
  hintTruncated: 'No se leyó todo (demasiados archivos o carpetas).',
  hintUnreadable: (n) =>
    n === 1 ? '1 carpeta no se pudo leer.' : `${n} carpetas no se pudieron leer.`,
  cancel: 'Cancelar',
  copy: 'Copiar',
  move: 'Mover',
  noFolder: 'Este lado no muestra ninguna carpeta local',
  failed: (msg) => `Error al agrupar las series: ${msg}`,
  withErrors: (n) => `Series agrupadas – ${files(n)} con errores`,
  done: (n) => `Series agrupadas: ${files(n)}`,
};
