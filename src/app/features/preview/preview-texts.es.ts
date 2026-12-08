import type { Translation } from '../../core/i18n/i18n';
import { formatCount, formatSize } from '../../shared/format';
import type { PV_EN } from './preview-texts';

/** Textos en español del visor, la vista rápida y las propiedades (design 015). */
export const PV_ES: Translation<typeof PV_EN> = {
  viewTitle: (name) => `Ver – ${name}`,
  propertiesTitle: (name) => `Propiedades – ${name}`,
  position: (i, n) => `${i} / ${n}`,
  previous: 'Archivo anterior (←)',
  next: 'Archivo siguiente (→)',
  encoding: 'Codificación',
  auto: (detected) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Mostrar como',
  modes: { auto: 'Automático', text: 'Texto', hex: 'Hex' },
  wrap: 'Ajustar líneas',
  find: 'Buscar',
  findPlaceholder: 'Buscar en el texto',
  findPrev: 'Coincidencia anterior (Mayús+Intro)',
  findNext: 'Coincidencia siguiente (Intro)',
  matches: (current, count, capped) =>
    count === 0 ? 'Sin coincidencias' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Ajustar',
  actual: '100 %',
  zoomIn: 'Acercar (+)',
  zoomOut: 'Alejar (−)',
  close: 'Cerrar',
  copy: 'Copiar',
  copied: 'Copiado al portapapeles.',
  loading: 'Cargando…',
  noFile: 'Sitúa el cursor sobre un archivo para verlo.',
  noFolder: 'Las carpetas no se pueden ver – usa Propiedades (Alt+Intro).',
  folder: 'Carpeta',
  other: 'Archivo especial (dispositivo, tubería o socket) – no abierto.',
  quickViewLabel: 'Vista rápida',
  quickViewEmpty: 'No hay ningún archivo bajo el cursor.',
  quickViewClose: 'Cerrar vista rápida',
  mismatch: (label, ext) =>
    ext
      ? `El contenido es ${label}, aunque la extensión indica .${ext}`
      : `El contenido es ${label}`,
  truncated: (shown, total) =>
    `Mostrando los primeros ${formatSize(shown)} de ${formatSize(total)}`,
  lossy: 'Algunos bytes no son válidos en esta codificación (mostrados como \uFFFD).',
  imageSize: (w, h) => `${w} × ${h} px`,
  imageFailed: 'No se pudo mostrar la imagen.',
  name: 'Nombre',
  path: 'Ruta',
  type: 'Tipo',
  size: 'Tamaño',
  bytes: (n) => `${formatCount(n)} ${n === 1 ? 'byte' : 'bytes'}`,
  created: 'Creado',
  modified: 'Modificado',
  accessed: 'Último acceso',
  permissions: 'Permisos',
  owner: 'Propietario',
  attributes: 'Atributos',
  linkTarget: 'Destino del enlace',
  dangling: '(falta el destino)',
  readonly: 'Solo lectura',
  hidden: 'Oculto',
  system: 'Sistema',
  archive: 'Archivo',
  yes: 'sí',
  no: 'no',
  unknown: '–',
  calcSize: 'Calcular',
  calculating: 'Calculando…',
  cancel: 'Cancelar',
  dirSizeSoFar: (bytes, files, dirs) =>
    `${formatSize(bytes)}\nen ${formatCount(files)} ${files === 1 ? 'archivo' : 'archivos'}, ${formatCount(dirs)} ${dirs === 1 ? 'carpeta' : 'carpetas'} …`,
  dirSize: (bytes, files, dirs, unreadable) =>
    `${formatSize(bytes)} (${formatCount(bytes)} ${bytes === 1 ? 'byte' : 'bytes'})\n` +
    `en ${formatCount(files)} ${files === 1 ? 'archivo' : 'archivos'}, ${formatCount(dirs)} ${dirs === 1 ? 'carpeta' : 'carpetas'}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'ilegible' : 'ilegibles'}`
      : ''),
  kinds: {
    file: 'Archivo',
    directory: 'Carpeta',
    symlink: 'Enlace simbólico',
    unknown: 'Desconocido',
  },
  changeAttributes: 'Cambiar…',
  changeAttributesHint: 'Cambiar permisos, atributos y fechas',
};
