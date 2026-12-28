import type { PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

/** Textos en español de la paleta universal (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Archivos, carpetas, acciones… (> solo acciones, ~/ ruta, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Archivos y carpetas… (~/ ruta, ext:pdf, in:, size>, modified:)',
  groupActions: 'Acciones',
  groupFolders: 'Carpetas',
  groupFiles: 'Archivos',
  groupEntries: 'En esta carpeta',
  more: (n) => `${n} más…`,
  goTo: (path) => `Ir a ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} de ${total.toLocaleString('es-ES')}` : `${shown}`,
  searching: 'Buscando…',
  results: (n) => (n === 1 ? '1 resultado' : `${n} resultados`),
  took: (ms) => `${ms} ms`,
  noHits: 'No se encontró nada',
  marked: (n) => `${n} ${n === 1 ? 'marcado' : 'marcados'}`,
  hitActions: 'Acciones para el resultado',
  hitActionsFor: (name) => `Acciones para ${name}`,
  hitActionsHint: 'Tab o → muestra qué puedes hacer con el resultado',
  previewTitle: 'Vista previa',
  previewNone: 'No hay vista previa para este elemento',
  previewHint: 'F3: vista previa',
  index: {
    off: 'Índice desactivado',
    waiting: 'El índice comenzará pronto',
    building: 'Se está creando el índice – buscando directamente en las carpetas',
    ready: (entries) =>
      `Índice: ${entries.toLocaleString('es-ES')} ${entries === 1 ? 'entrada' : 'entradas'}`,
    truncated: 'El índice está lleno (límite de memoria) – el resto se busca directamente',
  },
  sources: {
    index: 'Índice',
    live: 'Carpeta',
    system: 'Búsqueda del sistema',
    path: 'Ruta',
  },
  noFolder: 'Este elemento no está en una carpeta que se pueda mostrar',
  oneOnly: 'Solo para un resultado',
  resultLabel: (text) => `Paleta: ${text}`,
  similarLabel: (name) => `Como ${name}`,
};
