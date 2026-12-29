import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries, form, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fișiere, dosare, acțiuni… (> doar acțiuni, ~/ cale, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fișiere și dosare… (~/ cale, ext:pdf, in:, size>, modified:)',
  groupActions: 'Acțiuni',
  groupFolders: 'Dosare',
  groupFiles: 'Fișiere',
  groupEntries: 'În acest dosar',
  more: (n: number) => `încă ${n}…`,
  goTo: (path: string) => `Mergi la ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} din ${total.toLocaleString()}` : `${shown}`,
  searching: 'Se caută…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nu s-a găsit nimic',
  marked: (n: number) => `${n} ${form(n, { one: 'selectat', other: 'selectate' })}`,
  hitActions: 'Acțiuni pentru rezultat',
  hitActionsFor: (name: string) => `Acțiuni pentru ${name}`,
  hitActionsHint: 'Tab sau → arată ce puteți face cu rezultatul',
  previewTitle: 'Previzualizare',
  previewNone: 'Nicio previzualizare pentru acest element',
  previewHint: 'F3: previzualizare',
  index: {
    off: 'Index dezactivat',
    waiting: 'Indexarea începe în curând',
    building: 'Indexul se construiește – se caută direct în dosare',
    ready: (entries: number) => `Index: ${countEntries(entries, entries.toLocaleString())}`,
    truncated: 'Indexul este plin (limită de memorie) – restul se caută direct',
  },
  sources: {
    index: 'Index',
    live: 'Dosar',
    system: 'Căutarea sistemului',
    path: 'Cale',
  } as Readonly<Record<string, string>>,
  noFolder: 'Acest element nu se află într-un dosar care poate fi afișat',
  oneOnly: 'Doar pentru un singur rezultat',
  resultLabel: (text: string) => `Paletă: ${text}`,
  similarLabel: (name: string) => `Similar cu ${name}`,
};
