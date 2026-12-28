import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'ficheiro' : 'ficheiros'}`;

const dirs = (n: number) => `${formatCount(n)} ${n === 1 ? 'cartafol' : 'cartafoles'}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Ver – ${name}`,
  propertiesTitle: (name: string) => `Propiedades – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Ficheiro anterior (←)',
  next: 'Ficheiro seguinte (→)',
  encoding: 'Codificación',
  auto: (detected: string | null) => (detected ? `Automática (${detected})` : 'Automática'),
  mode: 'Mostrar como',
  modes: { auto: 'Automático', text: 'Texto', hex: 'Hexadecimal' } as const,
  wrap: 'Axustar as liñas',
  find: 'Buscar',
  findPlaceholder: 'Buscar no texto',
  findPrev: 'Coincidencia anterior (Shift+Enter)',
  findNext: 'Coincidencia seguinte (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Sen coincidencias' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Axustar',
  actual: '100 %',
  zoomIn: 'Ampliar (+)',
  zoomOut: 'Reducir (−)',
  close: 'Pechar',
  copy: 'Copiar',
  copied: 'Copiouse no portapapeis.',
  loading: 'Cargando…',
  noFile: 'Poña o cursor nun ficheiro para velo.',
  noFolder: 'Os cartafoles non se poden ver: use Propiedades (Alt+Enter).',
  folder: 'Cartafol',
  other: 'Ficheiro especial (dispositivo, tubería ou socket): non se abre.',
  quickViewLabel: 'Vista rápida',
  quickViewEmpty: 'Non hai ningún ficheiro no cursor.',
  quickViewClose: 'Pechar a vista rápida',
  mismatch: (label: string, ext: string | null) =>
    ext ? `O contido é ${label}, aínda que a extensión di .${ext}` : `O contido é ${label}`,
  truncated: (shown: number, total: number) =>
    `Móstranse os primeiros ${formatSize(shown)} de ${formatSize(total)}`,
  lossy: 'Algúns bytes non son válidos nesta codificación (móstranse como �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Non se puido mostrar a imaxe.',
  metaPane: 'Metadatos',
  tabGeneral: 'Xeral',
  tabMetadata: 'Metadatos',
  metaTable: 'Metadatos',
  metaFilter: 'Filtrar os metadatos',
  metaOrderFile: 'Orde: como no ficheiro',
  metaOrderName: 'Orde: etiqueta A–Z',
  metaGroup: 'Grupo',
  metaTag: 'Etiqueta',
  metaValue: 'Valor',
  metaBinary: '(binario)',
  metaCut: (value: string) => `${value} … (acurtado)`,
  metaNone: 'Este ficheiro non ten metadatos.',
  metaUnreadable: 'Non se puideron ler os metadatos deste ficheiro.',
  metaUnavailable: 'Os metadatos non están dispoñibles aquí.',
  metaCopyValue: 'Copiar o valor',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Copiar como marcador: ${placeholder}` : 'Copiar como marcador',
  name: 'Nome',
  path: 'Ruta',
  type: 'Tipo',
  size: 'Tamaño',
  bytes: (n: number) => `${formatCount(n)} ${n === 1 ? 'byte' : 'bytes'}`,
  created: 'Creación',
  modified: 'Modificación',
  accessed: 'Último acceso',
  permissions: 'Permisos',
  owner: 'Propietario',
  attributes: 'Atributos',
  linkTarget: 'Destino da ligazón',
  dangling: '(falta o destino)',
  readonly: 'Só lectura',
  hidden: 'Oculto',
  system: 'Sistema',
  archive: 'Arquivar',
  yes: 'si',
  no: 'non',
  unknown: '–',
  calcSize: 'Calcular',
  calculating: 'Calculando…',
  cancel: 'Cancelar',
  dirSizeSoFar: (bytes: number, f: number, d: number) =>
    `${formatSize(bytes)}\nen ${files(f)}, ${dirs(d)} …`,
  dirSize: (bytes: number, f: number, d: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} bytes)\n` +
    `en ${files(f)}, ${dirs(d)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'non se pode ler' : 'non se poden ler'}`
      : ''),
  kinds: {
    file: 'Ficheiro',
    directory: 'Cartafol',
    symlink: 'Ligazón simbólica',
    unknown: 'Descoñecido',
  } as const,
  changeAttributes: 'Cambiar…',
  changeAttributesHint: 'Cambiar os permisos, os atributos e as datas (deseño 024)',
};
