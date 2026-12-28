import type { PALETTE_EN } from '../../features/palette/palette-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fitxers, carpetes, accions… (> només accions, ~/ camí, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fitxers i carpetes… (~/ camí, ext:pdf, in:, size>, modified:)',
  groupActions: 'Accions',
  groupFolders: 'Carpetes',
  groupFiles: 'Fitxers',
  groupEntries: 'En aquesta carpeta',
  more: (n: number) => `${n} més…`,
  goTo: (path: string) => `Ves a ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} de ${total.toLocaleString(localeFor('ca'))}` : `${shown}`,
  searching: 'S’està cercant…',
  results: (n: number) => (n === 1 ? '1 resultat' : `${n} resultats`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'No s’ha trobat res',
  marked: (n: number) => (n === 1 ? '1 marcat' : `${n} marcats`),
  hitActions: 'Accions per al resultat',
  hitActionsFor: (name: string) => `Accions per a ${name}`,
  hitActionsHint: 'Tab o → mostra què podeu fer amb el resultat',
  previewTitle: 'Previsualització',
  previewNone: 'No hi ha previsualització per a aquest element',
  previewHint: 'F3: previsualització',
  index: {
    off: 'Índex desactivat',
    waiting: 'L’índex comença d’aquí a poc',
    building: 'S’està construint l’índex; es cerca directament a les carpetes',
    ready: (entries: number) =>
      `Índex: ${entries === 1 ? '1 element' : `${entries.toLocaleString(localeFor('ca'))} elements`}`,
    truncated: 'L’índex és ple (límit de memòria); la resta es cerca directament',
  },
  sources: {
    index: 'Índex',
    live: 'Carpeta',
    system: 'Cerca del sistema',
    path: 'Camí',
  } as Readonly<Record<string, string>>,
  noFolder: 'Aquest element no és en cap carpeta que es pugui mostrar',
  oneOnly: 'Només per a un resultat',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Com ${name}`,
};
