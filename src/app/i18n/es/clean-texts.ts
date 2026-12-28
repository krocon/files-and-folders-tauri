import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CL_EN } from '../../features/cleanfolders/clean-texts';

const dirs = (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetas`);
const files = (n: number) => (n === 1 ? '1 archivo' : `${n} archivos`);
const entries = (n: number) => (n === 1 ? '1 elemento' : `${n} elementos`);

/** Textos en español del diálogo «Limpiar carpetas» (design 015, 077). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Limpiar carpetas – ${where}`,
  folders: (n) => dirs(n),
  foldersIn: (n, where) => `${dirs(n)} en ${where}`,
  profile: 'Perfil',
  profiles: {
    empty: 'Solo carpetas vacías',
    release: 'Restos de release',
    custom: 'Personalizado',
  },
  profileHelp: {
    empty: 'Carpetas que no contienen nada – o solo .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Una carpeta que solo contiene restos de un release (.nfo, .sfv, muestras…) se elimina entera. Todo lo demás es contenido y se queda.',
    custom: 'Tus propios nombres y patrones.',
  },
  rules: 'Reglas',
  extras: (names) => `Auxiliares: ${names}`,
  samples: (shapes, endings) => `Muestras: ${shapes} – solo vídeos (${endings})`,
  loosened: 'más amplio que los valores predeterminados',
  junkMax: 'Auxiliares por patrón hasta (MiB)',
  sampleMax: 'Muestras hasta (MiB)',
  junkDirs:
    'También carpetas que solo contienen auxiliares junto al contenido (Sample/ junto a la película)',
  emptyDirs: 'Eliminar carpetas vacías',
  junk: 'Tratar como vacías las carpetas que solo contengan',
  junkField: 'Nombres o patrones de archivos basura como *.nfo (separados por ;)',
  patterns: 'Eliminar archivos que coincidan con',
  patternsField: 'Patrones de nombres de archivo (* y ?, separados por ;)',
  listLabel: 'Carpetas',
  colFolder: 'Carpeta',
  colVerdict: 'Resultado',
  colRemoves: 'Elimina',
  colKeeps: 'Conserva',
  verdict: {
    residue: 'resto',
    partial: 'parcial',
    keep: 'se queda',
  },
  counts: (d, f, size) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    n === 1 ? `muestra mayor que ${limit}` : `${n} muestras mayores que ${limit}`,
  tooLarge: (n, limit) =>
    n === 1
      ? `1 archivo auxiliar mayor que ${limit}`
      : `${n} archivos auxiliares mayores que ${limit}`,
  hiddenFiles: (n) => (n === 1 ? '1 elemento oculto' : `${n} elementos ocultos`),
  links: (n) => (n === 1 ? '1 enlace' : `${n} enlaces`),
  blocked: (n) =>
    n === 1 ? '1 elemento que no se puede comprobar' : `${n} elementos que no se pueden comprobar`,
  junkKept: (n) =>
    n === 1
      ? '1 archivo auxiliar se queda junto al contenido'
      : `${n} archivos auxiliares se quedan junto al contenido`,
  onlyExtras: (n) => (n === 1 ? 'solo 1 archivo auxiliar' : `solo ${n} archivos auxiliares`),
  danger: {
    root: 'la raíz de una unidad o volumen nunca se elimina',
    home: 'tu carpeta personal nunca se elimina',
    system: 'una carpeta del sistema nunca se elimina',
  },
  linkedRoot: 'alcanzada mediante un enlace – nunca se elimina entera',
  ownFolder: 'la carpeta del propio panel permanece',
  incomplete: 'no buscado por completo',
  empty: 'vacía',
  details: (name) => `Detalles – ${name}`,
  detailsNone: 'Detalles',
  colWhat: 'Qué',
  colEntry: 'Elemento',
  colInfo: 'Motivo',
  goes: 'se elimina',
  stays: 'se queda',
  wholeFolder: '(la carpeta misma)',
  kindDir: 'carpeta',
  kindFile: 'archivo',
  emptyDir: 'carpeta vacía',
  matchesPattern: 'coincide con el patrón de eliminación',
  junkInside: (n, size) =>
    n === 1 ? `con 1 archivo auxiliar (${size})` : `con ${n} archivos auxiliares (${size})`,
  keepReason: {
    content: 'contenido',
    tooLarge: (limit) => `auxiliar mayor que ${limit}`,
    sampleTooLarge: (limit) => `muestra mayor que ${limit}`,
    hidden: 'oculto – nunca se toca',
    link: 'enlace – nunca se sigue',
    unreadable: 'no legible',
    otherFs: 'otro sistema de archivos',
    special: 'archivo especial',
    package: 'paquete – nunca se abre',
  },
  moreKept: (n) => `… y ${entries(n)} más`,
  keysHelp: 'Espacio selecciona o deselecciona la carpeta · ↑ ↓ mover · Intro limpia',
  activeRow: (name, verdict, selected) => `${name}: ${verdict}${selected ? ', seleccionada' : ''}`,
  scanning: 'Buscando…',
  sum: (roots, d, f, size) =>
    `${roots === 1 ? 'Se limpia 1 carpeta' : `Se limpian ${roots} carpetas`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    n === 1 ? 'Se ignora 1 archivo marcado' : `Se ignoran ${n} archivos marcados`,
  unreadable: (n) => (n === 1 ? '1 carpeta ilegible' : `${n} carpetas ilegibles`),
  truncated: 'La búsqueda alcanzó su límite – elige una carpeta más pequeña para el resto',
  nothing: 'Nada que eliminar',
  noneSelected: 'Ninguna carpeta seleccionada',
  tryRelease:
    'Las carpetas no están vacías. Si solo contienen restos como archivos .nfo o muestras, prueba el perfil «Restos de release».',
  tryReleaseButton: 'Restos de release',
  mode: 'Eliminar',
  trash: 'a la papelera',
  permanent: 'permanentemente',
  cancel: 'Cancelar',
  delete: 'Limpiar',
  deletePermanent: 'Eliminar permanentemente',
  noFolder: 'Este panel no muestra ninguna carpeta',
  failed: (msg) => `Error al limpiar: ${msg}`,
  withErrors: (n) =>
    `Limpieza finalizada – ${n === 1 ? '1 elemento quedó en su sitio' : `${n} elementos quedaron en su sitio`}`,
  doneTrash: (n, size) =>
    `${n === 1 ? 'Limpiado' : 'Limpiados'} ${entries(n)} – ${size} movidos a la papelera`,
  donePermanent: (n, size) =>
    `${n === 1 ? 'Limpiado' : 'Limpiados'} ${entries(n)} – ${size} liberados`,
};
