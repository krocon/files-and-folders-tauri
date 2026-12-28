import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Baixa des d’URL',
  searching: 'S’estan cercant yt-dlp, ffmpeg i un entorn d’execució de JavaScript…',
  target: 'Destinació',
  left: 'Esquerra',
  right: 'Dreta',
  activePanel: 'panell actiu',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'cap carpeta',
    result: 'una pestanya de resultats – no és una carpeta',
    archive: 'dins d’un arxiu – no és possible',
    server: 'en un servidor – no és possible',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Cap dels dos costats no mostra una carpeta local.',
  urls: 'URL (una per línia)',
  paste: 'Enganxa del porta-retalls',
  pasted: (n: number) =>
    n === 0
      ? 'El porta-retalls no conté cap adreça http(s) nova.'
      : n === 1
        ? 'S’ha afegit 1 adreça del porta-retalls.'
        : `S’han afegit ${n} adreces del porta-retalls.`,
  pasteFailed: 'No s’ha pogut llegir el porta-retalls: enganxeu el text directament al camp.',
  startHint: (key: string) => `Aquí Enter comença una línia nova; ${key} inicia la baixada.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL`),
  invalid: (n: number) => (n === 1 ? '1 no vàlida' : `${n} no vàlides`),
  duplicates: (n: number) => (n === 1 ? '1 repetida' : `${n} repetides`),
  tooMany: (max: number) => `més de ${max} – la resta s’omet`,
  line: (n: number, reason: string) => `línia ${n}: ${reason}`,
  moreLines: (n: number) => `i ${n} més`,
  urlReason: {
    invalid: 'no és una adreça',
    scheme: 'només http i https',
    noHost: 'sense nom de servidor',
    credentials: 'nom d’usuari o contrasenya a l’adreça',
    tooLong: 'massa llarga',
  } satisfies Record<UrlReason, string>,
  preset: 'Preajust',
  presets: {
    best: 'El millor vídeo',
    video1080mp4: 'Vídeo fins a 1080p (mp4)',
    audioMp3: 'Només àudio (mp3)',
    audioBest: 'Només àudio (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(tria pròpia)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Aquest preajust defineix ell mateix el format i la qualitat.',
  presetGone: 'El preajust ja no és a url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `S’ha rebutjat 1 preajust de ${file}:` : `S’han rebutjat ${n} preajustos de ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'identificador no vàlid',
    label: 'sense etiqueta',
    duplicate: 'identificador repetit',
    tooManyArgs: 'massa arguments',
    notAllowed: 'opció no permesa',
    missingValue: 'hi falta el valor',
    badValue: 'valor no permès',
    unexpectedValue: 'no admet cap valor',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'No s’ha pogut llegir url-download.json; s’ha deixat de banda.',
  content: 'Contingut',
  video: 'Vídeo',
  audioOnly: 'només àudio',
  maxHeight: 'Com a màxim',
  anyHeight: 'qualsevol',
  height: (h: number) => `${h}p`,
  container: 'Contenidor',
  containerAuto: 'tal com arriba',
  containerPrefer: (name: string) => `${name} (preferit)`,
  audio: 'Àudio',
  audioBest: 'original',
  template: 'Nom del fitxer',
  templateFields: 'Camps per al nom',
  templateHelp:
    'Camps: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Escurceu un títol llarg amb %(title).100B.',
  example: (name: string) => `p. ex. «${name}»`,
  templateReason: {
    empty: 'La plantilla és buida.',
    tooLong: 'La plantilla és massa llarga.',
    separator: 'Sense «/» ni «\\»: els fitxers sempre van a la carpeta de destinació.',
    escape:
      'Sense «..», «~», «$», «:» ni un «-» inicial: el fitxer s’ha de quedar a la carpeta de destinació.',
    character: 'Un caràcter que els noms de fitxer no poden tenir.',
    field: 'Un «%» que no és cap camp com %(title)s.',
    extension: 'La plantilla ha d’acabar amb .%(ext)s (i tenir un nom al davant).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Llista de reproducció',
  playlistNo: 'només el vídeo de l’URL',
  playlistYes: 'tota la llista de reproducció',
  playlistSubfolder: 'una carpeta per llista de reproducció',
  extras: 'Extres',
  subtitles: 'Subtítols',
  subLangs: 'Llengües dels subtítols',
  subLangsBad: 'Llengües com ara «en» o «de,en».',
  embedThumbnail: 'Incrusta la miniatura',
  embedMetadata: 'Incrusta les metadades',
  overwrite: 'Sobreescriu els fitxers existents',
  login: 'Inici de sessió',
  cookies: 'Galetes del navegador',
  cookiesNone: 'cap',
  cookiesHint:
    'yt-dlp llegeix les galetes d’aquest navegador per a carregar el que necessita la vostra sessió. El sistema pot demanar accés al clauer.',
  needsFfmpeg: 'necessita ffmpeg',
  noFfmpeg: 'No s’ha trobat ffmpeg: «només àudio», mp4/mkv i la incrustació estan desactivats.',
  noJsRuntime:
    'No s’ha trobat cap entorn d’execució de JavaScript (deno o node): YouTube en necessita un.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} és massa antic per a yt-dlp: YouTube en necessita un de més nou.`,
  outdated: (version: string) =>
    `yt-dlp ${version} té més de 90 dies: els llocs web canvien, actualitzeu-lo amb el vostre gestor de paquets.`,
  toolState: {
    ok: 'trobat',
    missing: 'no trobat',
    tooOld: 'massa antic',
    failed: 'no s’inicia',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Entorn d’execució de JavaScript',
  rescan: 'Torna a cercar',
  copyCommand: 'Copia l’ordre',
  commandCopied: (shell: string) => `L’ordre per a ${shell} és al porta-retalls.`,
  commandNotForShell:
    'cmd.exe no pot rebre aquesta ordre de manera segura (expandeix «%…%» fins i tot entre cometes). Trieu PowerShell a Preferències → Shell i torneu a copiar: no s’ha copiat res.',
  yourShell: 'el vostre shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `«${client}» ha obert aquesta carpeta per MCP: comproveu la destinació abans de baixar res.`,
  missingTitle: 'No s’ha trobat yt-dlp',
  missingIntro:
    'Aquest diàleg fa servir el programa yt-dlp, que no forma part de Files and Folders. Instal·leu-lo i trieu «Torna a cercar»:',
  missingFailed: (path: string) => `S’ha trobat yt-dlp, però no s’inicia: ${path}`,
  missingConfigured: 'El camí definit per a yt-dlp a les preferències no porta a cap programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / qualsevol sistema (pipx)',
  projectPage: 'Pàgina del projecte',
  missingSetting:
    'El teniu instal·lat en un altre lloc? Indiqueu-ne el camí complet a Preferències → Eines → «yt-dlp (Baixa des d’URL)».',
  rights: 'Sou responsable de tenir el dret de baixar el contingut.',
  cancel: 'Cancel·la',
  start: 'Baixa',
  started: (n: number) =>
    n === 1 ? 'S’ha iniciat la baixada d’1 URL.' : `S’ha iniciat la baixada de ${n} URL.`,
  done: (files: number, present: number) =>
    `Baixada acabada: ${files === 1 ? '1 fitxer' : `${files} fitxers`}${
      present > 0 ? ` (${present} ja hi ${present === 1 ? 'era' : 'eren'})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Baixada acabada – 1 URL ha fallat (vegeu Tasques).'
      : `Baixada acabada – ${failed} URL han fallat (vegeu Tasques).`,
  failed: (reason: string) => `La baixada ha fallat: ${reason}`,
  cancelled:
    'S’ha cancel·lat la baixada: els fitxers començats es queden com a .part i es reprenen la pròxima vegada.',
};
