import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Ficheiros, cartafoles, accións… (> só accións, ~/ ruta, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Ficheiros e cartafoles… (~/ ruta, ext:pdf, in:, size>, modified:)',
  groupActions: 'Accións',
  groupFolders: 'Cartafoles',
  groupFiles: 'Ficheiros',
  groupEntries: 'Neste cartafol',
  more: (n: number) => `${n} máis…`,
  goTo: (path: string) => `Ir a ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} de ${total.toLocaleString()}` : `${shown}`,
  searching: 'Buscando…',
  results: (n: number) => (n === 1 ? '1 resultado' : `${n} resultados`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Non se atopou nada',
  marked: (n: number) => (n === 1 ? '1 marcado' : `${n} marcados`),
  hitActions: 'Accións para o resultado',
  hitActionsFor: (name: string) => `Accións para ${name}`,
  hitActionsHint: 'Tab ou → mostra o que pode facer co resultado',
  previewTitle: 'Vista previa',
  previewNone: 'Non hai vista previa para esta entrada',
  previewHint: 'F3: vista previa',
  index: {
    off: 'Índice desactivado',
    waiting: 'O índice comeza en breve',
    building: 'Estase a crear o índice: búscase directamente nos cartafoles',
    ready: (entries: number) => `Índice: ${entries.toLocaleString()} entradas`,
    truncated: 'O índice está cheo (límite de memoria): o resto búscase directamente',
  },
  sources: {
    index: 'Índice',
    live: 'Cartafol',
    system: 'Busca do sistema',
    path: 'Ruta',
  } as Readonly<Record<string, string>>,
  noFolder: 'Esta entrada non está nun cartafol que se poida mostrar',
  oneOnly: 'Só para un resultado',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Como ${name}`,
};
