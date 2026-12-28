import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unidades',
  readingDrives: 'Lendo as unidades…',
  noDrives: '(non se atopou ningunha)',
  notReachable: 'non accesible',
  nothingSelected: 'Non hai nada seleccionado: marque entradas ou poña o cursor nunha.',
  noFolder: 'Este panel non mostra ningún cartafol.',
  noEditTool: 'Non hai ningunha ferramenta «edit» configurada (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? n === 1
          ? 'Copiouse 1 nome'
          : `Copiáronse ${n} nomes`
        : n === 1
          ? 'Copiouse 1 ruta'
          : `Copiáronse ${n} rutas`
    }${json ? ' como JSON' : ''}.`,
  pasteNoFiles: 'O portapapeis non contén ficheiros: cópieos primeiro no xestor de ficheiros.',
  pasteGone: 'Os ficheiros do portapapeis (xa) non existen.',
  pasteSameFolder: 'Os ficheiros do portapapeis xa están neste cartafol.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 elemento do portapapeis non existe e non se tivo en conta.'
      : `${n} elementos do portapapeis non existen e non se tiveron en conta.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Iniciouse ${label}.` : `Iniciouse ${label} ${n} veces.`,
  toolsHeading: 'Ferramentas',
  toolsPalette: 'Abrir cunha ferramenta',
  configTitle: 'Configuración das ferramentas',
  configIntro:
    'As ferramentas configúranse nun ficheiro JSON (programa + lista de argumentos, marcadores {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} por argumento; nada pasa por un shell). As entradas no formato antigo de files-and-folders (cmd, para, $file, $dir) convértense ao cargar.',
  configFile: 'Ficheiro',
  configNoFile: '(o cartafol de configuración da aplicación non está dispoñible)',
  openFile: 'Abrir tools.json',
  reload: 'Recargar',
  close: 'Pechar',
  warnings: 'Problemas',
  perFile: (limit: number) => `un inicio por entrada, máx. ${limit}`,
  allFiles: (limit: number) => `todas as entradas nun só inicio, máx. ${limit}`,
  noFiles: 'non precisa entradas',
  reloaded: (n: number) => (n === 1 ? 'Cargouse 1 ferramenta.' : `Cargáronse ${n} ferramentas.`),
  freeOf: (free: string, total: string) => `${free} libres de ${total}`,
};
