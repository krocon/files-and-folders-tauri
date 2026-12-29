import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, files } from './words';

const episodes = (n: number) => count(n, 'episódio', 'episódios');
const seasons = (n: number) => count(n, 'temporada', 'temporadas');

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Agrupar séries por temporada – ${episodes(n)} em ${seasons(s)}`,
  titleScanning: 'Agrupar séries por temporada',
  template: 'Nome da pasta',
  custom: 'Modelo próprio…',
  customTemplate: 'Modelo ({n} = 1, {nn} = 01)',
  target: 'Destino',
  targets: {
    other: 'Pasta do outro lado',
    source: 'A própria pasta da série',
    otherSeries: 'Outro lado + uma pasta com o nome da série',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Várias séries ficariam misturadas nas mesmas pastas de temporada – escolha “Outro lado + uma pasta com o nome da série” ou “A própria pasta da série”.',
  blockedSeriesName: (name: string, why: string) =>
    `“${name}” não pode ser um nome de pasta: ${why}`,
  seriesCount: (n: number) => count(n, 'pasta de série', 'pastas de séries'),
  noOtherPanel: '(o outro lado não mostra nenhuma pasta)',
  subtitles: 'As legendas vão também',
  showIgnored: 'Mostrar ficheiros ignorados',
  videos: 'Vídeos',
  junk: 'Extras (ignorados)',
  junkDirs: 'Pastas',
  cleanup: 'Depois de mover, limpar as pastas de release (Lixo, com pré-visualização)',
  preview: 'Pré-visualização',
  scanning: 'A reunir ficheiros …',
  colNr: 'N.º',
  colSource: 'Origem',
  colSeason: 'Temporada',
  colEpisode: 'Episódio',
  colTarget: 'Destino',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'legendas',
  infoInPlace: 'já está na pasta da sua temporada',
  infoCopied: (folder: string) => `já está em ${folder}`,
  infoUnrecognized: 'temporada/episódio não encontrados',
  infoJunkDir: (name: string) => `na pasta ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'não é um vídeo',
  infoDuplicate: 'episódio repetido',
  infoInvalid: (why: string) => `nome de pasta inválido: ${why}`,
  templateInvalid: 'O modelo precisa de {n} ou {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} a agrupar, ${count(ignored, 'ignorado', 'ignorados')}, ${count(other, 'outro', 'outros')}`,
  hintGaps: (list: string) => `Episódios em falta: ${list}`,
  hintSeries: (names: string) => `Várias séries nesta pasta: ${names}`,
  hintDuplicates: (n: number) =>
    `${count(n, 'episódio encontrado', 'episódios encontrados')} duas vezes (todos são incluídos)`,
  hintTruncated: 'Nem tudo foi lido (demasiados ficheiros ou pastas).',
  hintUnreadable: (n: number) =>
    n === 1 ? 'Não foi possível ler 1 pasta.' : `Não foi possível ler ${n} pastas.`,
  cancel: 'Cancelar',
  copy: 'Copiar',
  move: 'Mover',
  noFolder: 'Este lado não mostra nenhuma pasta local',
  failed: (msg: string) => `Falha ao agrupar as séries: ${msg}`,
  withErrors: (n: number) =>
    `Séries agrupadas – ${count(n, 'ficheiro falhou', 'ficheiros falharam')}`,
  done: (n: number) => `Séries agrupadas: ${files(n)}`,
};
