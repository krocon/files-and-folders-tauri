import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Descargar desde URL',
  searching: 'Buscando yt-dlp, ffmpeg e un contorno de JavaScript…',
  target: 'Destino',
  left: 'Esquerda',
  right: 'Dereita',
  activePanel: 'panel activo',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'sen cartafol',
    result: 'unha lapela de resultados – non é un cartafol',
    archive: 'dentro dun arquivo comprimido – non é posible',
    server: 'nun servidor – non é posible',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ningún dos lados mostra un cartafol local.',
  urls: 'URL (un por liña)',
  paste: 'Pegar do portapapeis',
  pasted: (n: number) =>
    n === 0
      ? 'O portapapeis non contén ningún enderezo http(s) novo.'
      : n === 1
        ? 'Engadiuse 1 enderezo do portapapeis.'
        : `Engadíronse ${n} enderezos do portapapeis.`,
  pasteFailed: 'Non se puido ler o portapapeis: pegue directamente no campo.',
  startHint: (key: string) => `Enter comeza aquí unha liña nova; ${key} inicia a descarga.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL`),
  invalid: (n: number) => (n === 1 ? '1 non válido' : `${n} non válidos`),
  duplicates: (n: number) => (n === 1 ? '1 repetido' : `${n} repetidos`),
  tooMany: (max: number) => `máis de ${max}: o resto non se ten en conta`,
  line: (n: number, reason: string) => `liña ${n}: ${reason}`,
  moreLines: (n: number) => `e ${n} máis`,
  urlReason: {
    invalid: 'non é un enderezo',
    scheme: 'só http e https',
    noHost: 'falta o nome do servidor',
    credentials: 'nome de usuario ou contrasinal no enderezo',
    tooLong: 'longo de máis',
  } satisfies Record<UrlReason, string>,
  preset: 'Preaxuste',
  presets: {
    best: 'Mellor vídeo',
    video1080mp4: 'Vídeo ata 1080p (mp4)',
    audioMp3: 'Só audio (mp3)',
    audioBest: 'Só audio (orixinal, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(escolla propia)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Este preaxuste xa define o formato e a calidade.',
  presetGone: 'O preaxuste xa non está en url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `Rexeitouse 1 preaxuste de ${file}:` : `Rexeitáronse ${n} preaxustes de ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'identificador non válido',
    label: 'sen nome',
    duplicate: 'identificador usado dúas veces',
    tooManyArgs: 'argumentos de máis',
    notAllowed: 'opción non permitida',
    missingValue: 'falta o valor',
    badValue: 'valor non permitido',
    unexpectedValue: 'non admite valor',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Non se puido ler url-download.json; apartouse.',
  content: 'Contido',
  video: 'Vídeo',
  audioOnly: 'só audio',
  maxHeight: 'Como máximo',
  anyHeight: 'calquera',
  height: (h: number) => `${h}p`,
  container: 'Contedor',
  containerAuto: 'tal como chega',
  containerPrefer: (name: string) => `${name} (preferido)`,
  audio: 'Audio',
  audioBest: 'orixinal',
  template: 'Nome do ficheiro',
  templateFields: 'Campos para o nome',
  templateHelp:
    'Campos: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Un título longo córtase con %(title).100B.',
  example: (name: string) => `p. ex. «${name}»`,
  templateReason: {
    empty: 'O modelo está baleiro.',
    tooLong: 'O modelo é longo de máis.',
    separator: 'Sen «/» nin «\\»: os ficheiros van sempre ao cartafol de destino.',
    escape:
      'Sen «..», «~», «$», «:» nin un «-» ao comezo: o ficheiro ten que quedar no cartafol de destino.',
    character: 'Un carácter que non pode estar nun nome de ficheiro.',
    field: 'Un «%» que non é un campo como %(title)s.',
    extension: 'O modelo ten que rematar en .%(ext)s (e ter un nome diante).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Lista de reprodución',
  playlistNo: 'só o vídeo do URL',
  playlistYes: 'a lista de reprodución enteira',
  playlistSubfolder: 'un cartafol por lista de reprodución',
  extras: 'Extras',
  subtitles: 'Subtítulos',
  subLangs: 'Linguas dos subtítulos',
  subLangsBad: 'Linguas como «en» ou «de,en».',
  embedThumbnail: 'Incorporar a miniatura',
  embedMetadata: 'Incorporar os metadatos',
  overwrite: 'Sobrescribir os ficheiros existentes',
  login: 'Inicio de sesión',
  cookies: 'Cookies do navegador',
  cookiesNone: 'ningunha',
  cookiesHint:
    'yt-dlp le as cookies deste navegador para cargar o que precisa que vostede inicie sesión. Pode que o sistema pida acceso ao chaveiro.',
  needsFfmpeg: 'precisa ffmpeg',
  noFfmpeg: 'Non se atopou ffmpeg: só audio, mp4/mkv e a incorporación están desactivados.',
  noJsRuntime: 'Non se atopou ningún contorno de JavaScript (deno ou node): YouTube precisa un.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} é antigo de máis para yt-dlp: YouTube precisa un máis novo.`,
  outdated: (version: string) =>
    `yt-dlp ${version} ten máis de 90 días: os sitios cambian, actualíceo co seu xestor de paquetes.`,
  toolState: {
    ok: 'atopado',
    missing: 'non se atopou',
    tooOld: 'antigo de máis',
    failed: 'non se inicia',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Contorno de JavaScript',
  rescan: 'Buscar de novo',
  copyCommand: 'Copiar a orde',
  commandCopied: (shell: string) => `A orde para ${shell} está no portapapeis.`,
  commandNotForShell:
    'cmd.exe non pode recibir esta orde de forma segura (expande «%…%» mesmo entre comiñas). Escolla PowerShell en Axustes → Shell e copie de novo; non se copiou nada.',
  yourShell: 'o seu shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `«${client}» abriu este cartafol por MCP: comprobe o destino antes de descargar.`,
  missingTitle: 'Non se atopou yt-dlp',
  missingIntro:
    'Este diálogo usa o programa yt-dlp, que non forma parte de Files and Folders. Instáleo e escolla «Buscar de novo»:',
  missingFailed: (path: string) => `Atopouse yt-dlp pero non se inicia: ${path}`,
  missingConfigured: 'A ruta indicada para yt-dlp nos axustes non leva a ningún programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / calquera sistema (pipx)',
  projectPage: 'Páxina do proxecto',
  missingSetting:
    'Está instalado noutro sitio? Indique a ruta completa en Axustes → Ferramentas → «yt-dlp (Descargar desde URL)».',
  rights: 'Vostede é responsable de ter dereito a descargar o contido.',
  cancel: 'Cancelar',
  start: 'Descargar',
  started: (n: number) =>
    n === 1 ? 'Iniciouse a descarga de 1 URL.' : `Iniciouse a descarga de ${n} URL.`,
  done: (files: number, present: number) =>
    `Rematou a descarga: ${files === 1 ? '1 ficheiro' : `${files} ficheiros`}${
      present > 0 ? ` (${present === 1 ? '1 xa estaba' : `${present} xa estaban`})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Rematou a descarga – fallou 1 URL (vexa Tarefas).'
      : `Rematou a descarga – fallaron ${failed} URL (vexa Tarefas).`,
  failed: (reason: string) => `A descarga fallou: ${reason}`,
  cancelled:
    'Descarga cancelada: os ficheiros comezados quedan como .part e continúanse a próxima vez.',
};
