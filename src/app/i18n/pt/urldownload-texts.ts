import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, files } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Descarregar de URLs',
  searching: 'A procurar yt-dlp, ffmpeg e um ambiente JavaScript…',
  target: 'Destino',
  left: 'Esquerda',
  right: 'Direita',
  activePanel: 'painel ativo',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'sem pasta',
    result: 'um separador de resultados – não é uma pasta',
    archive: 'dentro de um arquivo compactado – não é possível',
    server: 'num servidor – não é possível',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nenhum dos lados mostra uma pasta local.',
  urls: 'URLs (um por linha)',
  paste: 'Colar da área de transferência',
  pasted: (n: number) =>
    n === 0
      ? 'A área de transferência não contém nenhum endereço http(s) novo.'
      : n === 1
        ? '1 endereço adicionado da área de transferência.'
        : `${n} endereços adicionados da área de transferência.`,
  pasteFailed:
    'Não foi possível ler a área de transferência – em alternativa, cole diretamente no campo.',
  startHint: (key: string) => `Enter começa aqui uma nova linha; ${key} inicia o download.`,
  count: (n: number) => count(n, 'URL', 'URLs'),
  invalid: (n: number) => count(n, 'inválido', 'inválidos'),
  duplicates: (n: number) => count(n, 'repetido', 'repetidos'),
  tooMany: (max: number) => `mais de ${max} – o resto é deixado de fora`,
  line: (n: number, reason: string) => `linha ${n}: ${reason}`,
  moreLines: (n: number) => `e mais ${n}`,
  urlReason: {
    invalid: 'não é um endereço',
    scheme: 'só http e https',
    noHost: 'sem nome de servidor',
    credentials: 'nome de utilizador ou palavra-passe no endereço',
    tooLong: 'demasiado longo',
  } satisfies Record<UrlReason, string>,
  preset: 'Modelo',
  presets: {
    best: 'Melhor vídeo',
    video1080mp4: 'Vídeo até 1080p (mp4)',
    audioMp3: 'Só áudio (mp3)',
    audioBest: 'Só áudio (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(escolha própria)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Este modelo define ele próprio o formato e a qualidade.',
  presetGone: 'O modelo já não está em url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `1 modelo em ${file} foi recusado:` : `${n} modelos em ${file} foram recusados:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ID inválido',
    label: 'sem designação',
    duplicate: 'ID usado duas vezes',
    tooManyArgs: 'demasiados argumentos',
    notAllowed: 'opção não permitida',
    missingValue: 'falta o valor',
    badValue: 'valor não permitido',
    unexpectedValue: 'não aceita valor',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Não foi possível ler url-download.json; o ficheiro foi posto de lado.',
  content: 'Conteúdo',
  video: 'Vídeo',
  audioOnly: 'só áudio',
  maxHeight: 'No máximo',
  anyHeight: 'qualquer',
  height: (h: number) => `${h}p`,
  container: 'Contentor',
  containerAuto: 'como fornecido',
  containerPrefer: (name: string) => `${name} (preferido)`,
  audio: 'Áudio',
  audioBest: 'original',
  template: 'Nome do ficheiro',
  templateFields: 'Campos para o nome',
  templateHelp:
    'Campos: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Corte um título longo com %(title).100B.',
  example: (name: string) => `p. ex. “${name}”`,
  templateReason: {
    empty: 'O modelo está vazio.',
    tooLong: 'O modelo é demasiado longo.',
    separator: 'Sem “/” nem “\\” – os ficheiros vão sempre para a pasta de destino.',
    escape:
      'Sem “..”, “~”, “$”, “:” nem “-” no início – o ficheiro tem de ficar na pasta de destino.',
    character: 'Um carácter que os nomes de ficheiro não podem ter.',
    field: 'Um “%” que não é um campo como %(title)s.',
    extension: 'O modelo tem de terminar com .%(ext)s (e ter um nome antes).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Lista de reprodução',
  playlistNo: 'só o vídeo do URL',
  playlistYes: 'a lista de reprodução completa',
  playlistSubfolder: 'uma pasta por lista de reprodução',
  extras: 'Extras',
  subtitles: 'Legendas',
  subLangs: 'Idiomas das legendas',
  subLangsBad: 'Idiomas como “en” ou “de,en”.',
  embedThumbnail: 'Incorporar miniatura',
  embedMetadata: 'Incorporar metadados',
  overwrite: 'Substituir ficheiros existentes',
  login: 'Início de sessão',
  cookies: 'Cookies do navegador',
  cookiesNone: 'nenhum',
  cookiesHint:
    'O yt-dlp lê os cookies deste navegador para carregar o que precisa da sua sessão iniciada. O sistema pode pedir acesso ao porta-chaves.',
  needsFfmpeg: 'precisa do ffmpeg',
  noFfmpeg: 'O ffmpeg não foi encontrado: só áudio, mp4/mkv e a incorporação estão desativados.',
  noJsRuntime:
    'Não foi encontrado nenhum ambiente JavaScript (deno ou node) – o YouTube precisa de um.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} é demasiado antigo para o yt-dlp – o YouTube precisa de um mais recente.`,
  outdated: (version: string) =>
    `O yt-dlp ${version} tem mais de 90 dias – os sites mudam; atualize-o com o seu gestor de pacotes.`,
  toolState: {
    ok: 'encontrado',
    missing: 'não encontrado',
    tooOld: 'demasiado antigo',
    failed: 'não arranca',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Ambiente JavaScript',
  rescan: 'Procurar novamente',
  copyCommand: 'Copiar comando',
  commandCopied: (shell: string) => `O comando para ${shell} está na área de transferência.`,
  commandNotForShell:
    'O cmd.exe não consegue receber este comando em segurança (expande “%…%” mesmo entre aspas). Escolha PowerShell em Definições → Shell e copie novamente – nada foi copiado.',
  yourShell: 'a sua shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `“${client}” abriu esta pasta por MCP – verifique o destino antes de descarregar.`,
  missingTitle: 'O yt-dlp não foi encontrado',
  missingIntro:
    'Esta caixa de diálogo usa o programa yt-dlp, que não faz parte do Files and Folders. Instale-o e escolha “Procurar novamente”:',
  missingFailed: (path: string) => `O yt-dlp foi encontrado, mas não arranca: ${path}`,
  missingConfigured:
    'O caminho indicado para o yt-dlp nas definições não corresponde a nenhum programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / qualquer sistema (pipx)',
  projectPage: 'Página do projeto',
  missingSetting:
    'Está instalado noutro local? Indique o caminho completo em Definições → Ferramentas → “yt-dlp (Descarregar de URLs)”.',
  rights: 'É da sua responsabilidade ter o direito de descarregar o conteúdo.',
  cancel: 'Cancelar',
  start: 'Descarregar',
  started: (n: number) => `Download de ${count(n, 'URL', 'URLs')} iniciado.`,
  done: (n: number, present: number) =>
    `Download concluído: ${files(n)}${
      present > 0 ? ` (${count(present, 'já existia', 'já existiam')})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Download concluído – ${count(failed, 'URL falhou', 'URLs falharam')} (consulte Tarefas).`,
  failed: (reason: string) => `O download falhou: ${reason}`,
  cancelled:
    'Download cancelado – os ficheiros começados ficam como .part e são retomados da próxima vez.',
};
