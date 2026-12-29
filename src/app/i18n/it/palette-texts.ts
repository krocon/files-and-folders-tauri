import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

const count = (n: number) => n.toLocaleString(localeFor('it'));

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'File, cartelle, azioni… (> solo azioni, ~/ percorso, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'File e cartelle… (~/ percorso, ext:pdf, in:, size>, modified:)',
  groupActions: 'Azioni',
  groupFolders: 'Cartelle',
  groupFiles: 'File',
  groupEntries: 'In questa cartella',
  more: (n: number) => (n === 1 ? '1 altro…' : `altri ${n}…`),
  goTo: (path: string) => `Vai a ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} di ${count(total)}` : `${shown}`,
  searching: 'Ricerca…',
  results: (n: number) => (n === 1 ? '1 risultato' : `${n} risultati`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nessun risultato',
  marked: (n: number) => (n === 1 ? '1 selezionato' : `${n} selezionati`),
  hitActions: 'Azioni per il risultato',
  hitActionsFor: (name: string) => `Azioni per ${name}`,
  hitActionsHint: 'Tab o → mostra cosa puoi fare con il risultato',
  previewTitle: 'Anteprima',
  previewNone: 'Nessuna anteprima per questo elemento',
  previewHint: 'F3: anteprima',
  index: {
    off: 'Indice disattivato',
    waiting: 'L’indice si avvia tra poco',
    building: 'Creazione dell’indice in corso – ricerca diretta nelle cartelle',
    ready: (entries: number) => `Indice: ${count(entries)} elementi`,
    truncated: 'L’indice è pieno (limite di memoria) – il resto viene cercato direttamente',
  },
  sources: {
    index: 'Indice',
    live: 'Cartella',
    system: 'Ricerca di sistema',
    path: 'Percorso',
  } as Readonly<Record<string, string>>,
  noFolder: 'Questo elemento non si trova in una cartella visualizzabile',
  oneOnly: 'Solo per un risultato alla volta',
  resultLabel: (text: string) => `Riquadro comandi: ${text}`,
  similarLabel: (name: string) => `Simili a ${name}`,
};
