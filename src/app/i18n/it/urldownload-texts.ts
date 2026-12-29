import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Scarica da URL',
  searching: 'Ricerca di yt-dlp, ffmpeg e un runtime JavaScript…',
  target: 'Destinazione',
  left: 'Sinistra',
  right: 'Destra',
  activePanel: 'pannello attivo',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'nessuna cartella',
    result: 'una scheda di risultati – non è una cartella',
    archive: 'all’interno di un archivio – non possibile',
    server: 'su un server – non possibile',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nessuno dei due pannelli mostra una cartella locale.',
  urls: 'URL (uno per riga)',
  paste: 'Incolla dagli appunti',
  pasted: (n: number) =>
    n === 0
      ? 'Gli appunti non contengono nuovi indirizzi http(s).'
      : n === 1
        ? '1 indirizzo aggiunto dagli appunti.'
        : `${n} indirizzi aggiunti dagli appunti.`,
  pasteFailed: 'Non è stato possibile leggere gli appunti – incolla invece nel campo.',
  startHint: (key: string) => `Invio inizia qui una nuova riga; ${key} avvia il download.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL`),
  invalid: (n: number) => (n === 1 ? '1 non valido' : `${n} non validi`),
  duplicates: (n: number) => (n === 1 ? '1 ripetuto' : `${n} ripetuti`),
  tooMany: (max: number) => `più di ${max} – il resto viene tralasciato`,
  line: (n: number, reason: string) => `riga ${n}: ${reason}`,
  moreLines: (n: number) => (n === 1 ? 'e 1 altra' : `e altre ${n}`),
  urlReason: {
    invalid: 'non è un indirizzo',
    scheme: 'solo http e https',
    noHost: 'nessun nome host',
    credentials: 'nome utente o password nell’indirizzo',
    tooLong: 'troppo lungo',
  } satisfies Record<UrlReason, string>,
  preset: 'Preimpostazione',
  presets: {
    best: 'Video migliore',
    video1080mp4: 'Video fino a 1080p (mp4)',
    audioMp3: 'Solo audio (mp3)',
    audioBest: 'Solo audio (originale, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(scelta personale)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Questa preimpostazione stabilisce da sé formato e qualità.',
  presetGone: 'La preimpostazione non è più in url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `1 preimpostazione in ${file} è stata rifiutata:`
      : `${n} preimpostazioni in ${file} sono state rifiutate:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id non valido',
    label: 'nessuna etichetta',
    duplicate: 'id usato due volte',
    tooManyArgs: 'troppi argomenti',
    notAllowed: 'opzione non consentita',
    missingValue: 'valore mancante',
    badValue: 'valore non consentito',
    unexpectedValue: 'non accetta un valore',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Non è stato possibile leggere url-download.json; è stato messo da parte.',
  content: 'Contenuto',
  video: 'Video',
  audioOnly: 'solo audio',
  maxHeight: 'Al massimo',
  anyHeight: 'qualsiasi',
  height: (h: number) => `${h}p`,
  container: 'Contenitore',
  containerAuto: 'come fornito',
  containerPrefer: (name: string) => `${name} (preferito)`,
  audio: 'Audio',
  audioBest: 'originale',
  template: 'Nome del file',
  templateFields: 'Campi per il nome',
  templateHelp:
    'Campi: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Per accorciare un titolo lungo usa %(title).100B.',
  example: (name: string) => `ad es. «${name}»`,
  templateReason: {
    empty: 'Il modello è vuoto.',
    tooLong: 'Il modello è troppo lungo.',
    separator: 'Niente «/» o «\\» – i file finiscono sempre nella cartella di destinazione.',
    escape:
      'Niente «..», «~», «$», «:» né «-» iniziale – il file deve restare nella cartella di destinazione.',
    character: 'Un carattere non ammesso nei nomi dei file.',
    field: 'Un «%» che non è un campo come %(title)s.',
    extension: 'Il modello deve terminare con .%(ext)s (preceduto da un nome).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playlist',
  playlistNo: 'solo il video dell’URL',
  playlistYes: 'l’intera playlist',
  playlistSubfolder: 'una cartella per playlist',
  extras: 'Extra',
  subtitles: 'Sottotitoli',
  subLangs: 'Lingue dei sottotitoli',
  subLangsBad: 'Lingue come «en» o «de,en».',
  embedThumbnail: 'Incorpora miniatura',
  embedMetadata: 'Incorpora metadati',
  overwrite: 'Sovrascrivi i file esistenti',
  login: 'Accesso',
  cookies: 'Cookie dal browser',
  cookiesNone: 'nessuno',
  cookiesHint:
    'yt-dlp legge i cookie di questo browser per scaricare ciò che richiede il tuo accesso. Il sistema potrebbe chiedere l’accesso al portachiavi.',
  needsFfmpeg: 'richiede ffmpeg',
  noFfmpeg: 'ffmpeg non è stato trovato: solo audio, mp4/mkv e incorporamento sono disattivati.',
  noJsRuntime: 'Nessun runtime JavaScript (deno o node) trovato – YouTube ne richiede uno.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} è troppo vecchio per yt-dlp – YouTube ne richiede uno più recente.`,
  outdated: (version: string) =>
    `yt-dlp ${version} ha più di 90 giorni – i siti cambiano, aggiornalo con il tuo gestore di pacchetti.`,
  toolState: {
    ok: 'trovato',
    missing: 'non trovato',
    tooOld: 'troppo vecchio',
    failed: 'non si avvia',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Runtime JavaScript',
  rescan: 'Cerca di nuovo',
  copyCommand: 'Copia comando',
  commandCopied: (shell: string) => `Il comando per ${shell} è negli appunti.`,
  commandNotForShell:
    'cmd.exe non può ricevere questo comando in modo sicuro (espande «%…%» anche tra virgolette). Scegli PowerShell in Impostazioni → Shell e copia di nuovo – non è stato copiato nulla.',
  yourShell: 'la tua shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `«${client}» ha aperto questa cartella tramite MCP – controlla la destinazione prima di scaricare.`,
  missingTitle: 'yt-dlp non è stato trovato',
  missingIntro:
    'Questa finestra usa il programma yt-dlp, che non fa parte di Files and Folders. Installalo e scegli «Cerca di nuovo»:',
  missingFailed: (path: string) => `yt-dlp è stato trovato ma non si avvia: ${path}`,
  missingConfigured: 'Il percorso indicato per yt-dlp nelle impostazioni non porta a un programma.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / qualsiasi sistema (pipx)',
  projectPage: 'Pagina del progetto',
  missingSetting:
    'Installato altrove? Indica il percorso completo in Impostazioni → Strumenti → «yt-dlp (Scarica da URL)».',
  rights: 'È tua responsabilità avere il diritto di scaricare i contenuti.',
  cancel: 'Annulla',
  start: 'Scarica',
  started: (n: number) =>
    n === 1 ? 'Download di 1 URL avviato.' : `Download di ${n} URL avviato.`,
  done: (files: number, present: number) =>
    `Download terminato: ${files} file${
      present > 0 ? ` (${present} già ${present === 1 ? 'presente' : 'presenti'})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Download terminato – 1 URL non riuscito (vedi Attività).'
      : `Download terminato – ${failed} URL non riusciti (vedi Attività).`,
  failed: (reason: string) => `Download non riuscito: ${reason}`,
  cancelled:
    'Download annullato – i file iniziati restano come .part e verranno ripresi la prossima volta.',
};
