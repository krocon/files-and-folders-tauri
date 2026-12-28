import type { PartialTranslation } from '../../core/i18n/i18n';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';

/** Textos en español de «Descargar desde URLs» (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Descargar desde URLs',
  searching: 'Buscando yt-dlp, ffmpeg y un entorno de ejecución de JavaScript…',
  target: 'Destino',
  left: 'Izquierda',
  right: 'Derecha',
  activePanel: 'panel activo',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ninguna carpeta',
    result: 'una pestaña de resultados – no es una carpeta',
    archive: 'dentro de un archivo comprimido – no es posible',
    server: 'en un servidor – no es posible',
  },
  noTarget: 'Ninguno de los dos lados muestra una carpeta local.',
  urls: 'URLs (una por línea)',
  paste: 'Pegar desde el portapapeles',
  pasted: (n) =>
    n === 0
      ? 'El portapapeles no contiene ninguna dirección http(s) nueva.'
      : n === 1
        ? '1 dirección añadida desde el portapapeles.'
        : `${n} direcciones añadidas desde el portapapeles.`,
  pasteFailed: 'No se pudo leer el portapapeles – pega directamente en el campo.',
  startHint: (key) => `Intro inicia una nueva línea aquí; ${key} inicia la descarga.`,
  count: (n) => (n === 1 ? '1 URL' : `${n} URLs`),
  invalid: (n) => `${n} ${n === 1 ? 'no válida' : 'no válidas'}`,
  duplicates: (n) => `${n} ${n === 1 ? 'repetida' : 'repetidas'}`,
  tooMany: (max) => `más de ${max} – el resto se omite`,
  line: (n, reason) => `línea ${n}: ${reason}`,
  moreLines: (n) => `y ${n} más`,
  urlReason: {
    invalid: 'no es una dirección',
    scheme: 'solo http y https',
    noHost: 'sin nombre de host',
    credentials: 'nombre de usuario o contraseña en la dirección',
    tooLong: 'demasiado larga',
  },
  preset: 'Preajuste',
  presets: {
    best: 'Mejor vídeo',
    video1080mp4: 'Vídeo hasta 1080p (mp4)',
    audioMp3: 'Solo audio (mp3)',
    audioBest: 'Solo audio (original, m4a/opus)',
  },
  presetCustom: '(elección propia)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Este preajuste establece el formato y la calidad por sí mismo.',
  presetGone: 'El preajuste ya no está en url-download.json.',
  presetProblems: (n, file) =>
    n === 1 ? `Se rechazó 1 preajuste en ${file}:` : `Se rechazaron ${n} preajustes en ${file}:`,
  presetReason: (id, reason, option) => `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id no válido',
    label: 'sin etiqueta',
    duplicate: 'id duplicado',
    tooManyArgs: 'demasiados argumentos',
    notAllowed: 'opción no permitida',
    missingValue: 'falta el valor',
    badValue: 'valor no permitido',
    unexpectedValue: 'no admite valor',
  },
  presetFileBroken: 'No se pudo leer url-download.json; se apartó el archivo.',
  content: 'Contenido',
  video: 'Vídeo',
  audioOnly: 'solo audio',
  maxHeight: 'Como máximo',
  anyHeight: 'cualquiera',
  height: (h) => `${h}p`,
  container: 'Contenedor',
  containerAuto: 'tal como llega',
  containerPrefer: (name) => `${name} (preferido)`,
  audio: 'Audio',
  audioBest: 'original',
  template: 'Nombre de archivo',
  templateFields: 'Campos para el nombre',
  templateHelp:
    'Campos: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Acorta un título largo con %(title).100B.',
  example: (name) => `p. ej. «${name}»`,
  templateReason: {
    empty: 'La plantilla está vacía.',
    tooLong: 'La plantilla es demasiado larga.',
    separator: 'Sin «/» ni «\\» – los archivos siempre van a la carpeta de destino.',
    escape:
      'Sin «..», «~», «$», «:» ni «-» al principio – el archivo debe quedarse en la carpeta de destino.',
    character: 'Un carácter no permitido en nombres de archivo.',
    field: 'Un «%» que no es un campo como %(title)s.',
    extension: 'La plantilla debe terminar en .%(ext)s (y tener un nombre delante).',
  },
  playlist: 'Lista de reproducción',
  playlistNo: 'solo el vídeo de la URL',
  playlistYes: 'toda la lista de reproducción',
  playlistSubfolder: 'una carpeta por lista de reproducción',
  extras: 'Extras',
  subtitles: 'Subtítulos',
  subLangs: 'Idiomas de subtítulos',
  subLangsBad: 'Idiomas como «en» o «es,en».',
  embedThumbnail: 'Incrustar miniatura',
  embedMetadata: 'Incrustar metadatos',
  overwrite: 'Sobrescribir archivos existentes',
  login: 'Inicio de sesión',
  cookies: 'Cookies del navegador',
  cookiesNone: 'ninguna',
  cookiesHint:
    'yt-dlp lee las cookies de este navegador para descargar lo que requiere tu inicio de sesión. El sistema puede pedir acceso al llavero.',
  needsFfmpeg: 'requiere ffmpeg',
  noFfmpeg: 'No se encontró ffmpeg: «solo audio», mp4/mkv y la incrustación están desactivados.',
  noJsRuntime: 'No se encontró ningún entorno JavaScript (deno o node) – YouTube necesita uno.',
  jsTooOld: (name, version) =>
    `${name} ${version} es demasiado antiguo para yt-dlp – YouTube necesita una versión más reciente.`,
  outdated: (version) =>
    `yt-dlp ${version} tiene más de 90 días – los sitios cambian, actualízalo con tu gestor de paquetes.`,
  toolState: {
    ok: 'encontrado',
    missing: 'no encontrado',
    tooOld: 'demasiado antiguo',
    failed: 'no se inicia',
  },
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Entorno JavaScript',
  rescan: 'Buscar de nuevo',
  copyCommand: 'Copiar comando',
  commandCopied: (shell) => `El comando para ${shell} está en el portapapeles.`,
  commandNotForShell:
    'cmd.exe no puede ejecutar este comando de forma segura (expande «%…%» incluso entre comillas). Elige PowerShell en Ajustes → Shell y vuelve a copiar – no se copió nada.',
  yourShell: 'tu shell (sh, zsh, bash)',
  targetByMcp: (client) =>
    `«${client}» abrió esta carpeta por MCP – comprueba el destino antes de descargar.`,
  missingTitle: 'No se encontró yt-dlp',
  missingIntro:
    'Este diálogo utiliza el programa yt-dlp, que no forma parte de Files and Folders. Instálalo y elige «Buscar de nuevo»:',
  missingFailed: (path) => `Se encontró yt-dlp pero no arranca: ${path}`,
  missingConfigured: 'La ruta configurada para yt-dlp en los ajustes no apunta a ningún programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / cualquier sistema (pipx)',
  projectPage: 'Página del proyecto',
  missingSetting:
    '¿Instalado en otro lugar? Indica la ruta completa en Ajustes → Herramientas → «yt-dlp (Descargar desde URLs)».',
  rights: 'Eres responsable de tener derecho a descargar el contenido.',
  cancel: 'Cancelar',
  start: 'Descargar',
  started: (n) => (n === 1 ? 'Descarga de 1 URL iniciada.' : `Descarga de ${n} URLs iniciada.`),
  done: (files, present) =>
    `Descarga finalizada: ${files === 1 ? '1 archivo' : `${files} archivos`}${
      present > 0 ? ` (${present} ya ${present === 1 ? 'existía' : 'existían'})` : ''
    }.`,
  doneWithErrors: (failed) =>
    failed === 1
      ? 'Descarga finalizada – falló 1 URL (ver Tareas).'
      : `Descarga finalizada – fallaron ${failed} URLs (ver Tareas).`,
  failed: (reason) => `Error en la descarga: ${reason}`,
  cancelled:
    'Descarga cancelada – los archivos iniciados quedan como .part y se reanudarán la próxima vez.',
};
