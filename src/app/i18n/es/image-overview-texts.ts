import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';

const images = (n: number) => (n === 1 ? '1 imagen' : `${formatCount(n)} imágenes`);

/** Textos en español de la vista general de imágenes (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Vista general de imágenes',
  gridLabel: (folder) => `Imágenes en ${folder}`,
  back: 'Cerrar',
  backTitle: 'Volver a los paneles (Mod+Mayús+I o Esc)',
  tree: 'Árbol de carpetas',
  treeTitle: 'Mostrar u ocultar el árbol de carpetas',
  treeLabel: 'Carpetas',
  treeResize: 'Ancho del árbol de carpetas',
  up: 'Carpeta superior',
  subfolders: 'Incluir subcarpetas',
  sortLabel: 'Orden',
  sorts: { name: 'Nombre', date: 'Fecha', size: 'Tamaño', type: 'Tipo' },
  filter: 'Filtro',
  filterPlaceholder: 'El nombre contiene…',
  clearFilter: 'Borrar filtro',
  sizeLabel: 'Tamaño de miniatura',
  smaller: 'Miniaturas más pequeñas (Mod+-)',
  larger: 'Miniaturas más grandes (Mod+=)',
  count: (shown, total, size) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} de ${images(total)}`,
  marked: (n, size) => `${formatCount(n)} ${n === 1 ? 'marcada' : 'marcadas'} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} de ${formatCount(n)}${marked ? ', marcada' : ''}`,
  loading: 'Buscando imágenes…',
  empty: 'No hay imágenes en esta carpeta.',
  emptyRecursive: 'No hay imágenes en esta carpeta ni en sus subcarpetas.',
  emptyFilter: 'Ninguna imagen coincide con el filtro.',
  truncated: (n) =>
    n === 1 ? 'solo la primera imagen – límite' : `solo las primeras ${images(n)} – límite`,
  unreadable: (n) =>
    n === 1 ? 'No se pudo leer 1 carpeta' : `No se pudieron leer ${formatCount(n)} carpetas`,
  failed: (why) => `No se puede mostrar la carpeta: ${why}`,
  notLocal: 'La vista general de imágenes solo funciona con carpetas locales.',
  notHere: 'No disponible en la vista general de imágenes',
  noPreview: 'sin vista previa',
  largeLabel: (name) => `Imagen ${name}`,
  close: 'Cerrar (Esc)',
  modeWindow: 'En la ventana',
  modeScreen: 'Pantalla completa',
  toggleMode: 'Ventana o pantalla completa (F)',
  fit: 'Ajustar (Z)',
  actual: '100 % (Z)',
  previous: 'Imagen anterior (←)',
  next: 'Imagen siguiente (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'No se puede mostrar esta imagen.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
