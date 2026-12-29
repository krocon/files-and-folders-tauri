import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => (n === 1 ? '1 episodio' : `${n} episodi`);

const seasons = (n: number) => (n === 1 ? '1 stagione' : `${n} stagioni`);

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Raggruppa serie per stagione – ${episodes(n)} in ${seasons(s)}`,
  titleScanning: 'Raggruppa serie per stagione',
  template: 'Nome della cartella',
  custom: 'Modello proprio…',
  customTemplate: 'Modello ({n} = 1, {nn} = 01)',
  target: 'Destinazione',
  targets: {
    other: 'Cartella dell’altro pannello',
    source: 'La cartella della serie stessa',
    otherSeries: 'Altro pannello + una cartella con il nome della serie',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Più serie si mescolerebbero nelle stesse cartelle di stagione – scegli «Altro pannello + una cartella con il nome della serie» o «La cartella della serie stessa».',
  blockedSeriesName: (name: string, why: string) =>
    `«${name}» non può essere un nome di cartella: ${why}`,
  seriesCount: (n: number) => (n === 1 ? '1 cartella di serie' : `${n} cartelle di serie`),
  noOtherPanel: '(l’altro pannello non mostra una cartella)',
  subtitles: 'Includi i sottotitoli',
  showIgnored: 'Mostra i file ignorati',
  videos: 'Video',
  junk: 'Extra (ignorati)',
  junkDirs: 'Cartelle',
  cleanup: 'Dopo lo spostamento ripulisci le cartelle di release (Cestino, con anteprima)',
  preview: 'Anteprima',
  scanning: 'Raccolta dei file …',
  colNr: 'N.',
  colSource: 'Origine',
  colSeason: 'Stagione',
  colEpisode: 'Episodio',
  colTarget: 'Destinazione',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'sottotitolo',
  infoInPlace: 'già nella cartella della sua stagione',
  infoCopied: (folder: string) => `già in ${folder}`,
  infoUnrecognized: 'stagione/episodio non riconosciuti',
  infoJunkDir: (name: string) => `nella cartella ${name}`,
  infoJunk: 'extra',
  infoNotVideo: 'non è un video',
  infoDuplicate: 'episodio doppio',
  infoInvalid: (why: string) => `nome di cartella non valido: ${why}`,
  templateInvalid: 'Il modello richiede {n} o {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} da raggruppare, ${ignored} ${ignored === 1 ? 'ignorato' : 'ignorati'}, ${other} ${other === 1 ? 'altro' : 'altri'}`,
  hintGaps: (list: string) => `Episodi mancanti: ${list}`,
  hintSeries: (names: string) => `Più serie in questa cartella: ${names}`,
  hintDuplicates: (n: number) =>
    n === 1
      ? '1 episodio trovato due volte (vengono presi tutti i file)'
      : `${n} episodi trovati due volte (vengono presi tutti i file)`,
  hintTruncated: 'Non è stato letto tutto (troppi file o cartelle).',
  hintUnreadable: (n: number) =>
    `Non è stato possibile leggere ${n === 1 ? '1 cartella' : `${n} cartelle`}.`,
  cancel: 'Annulla',
  copy: 'Copia',
  move: 'Sposta',
  noFolder: 'Questo pannello non mostra una cartella locale',
  failed: (msg: string) => `Raggruppamento della serie non riuscito: ${msg}`,
  withErrors: (n: number) =>
    `Serie raggruppata – ${n === 1 ? '1 file non riuscito' : `${n} file non riusciti`}`,
  done: (n: number) => `Serie raggruppata: ${n} file`,
};
