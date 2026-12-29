import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entryCount = (n: number) => `${n.toLocaleString()} ${n === 1 ? 'kirje' : 'kirjet'}`;

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Failid, kaustad, toimingud… (> ainult toimingud, ~/ tee, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Failid ja kaustad… (~/ tee, ext:pdf, in:, size>, modified:)',
  groupActions: 'Toimingud',
  groupFolders: 'Kaustad',
  groupFiles: 'Failid',
  groupEntries: 'Selles kaustas',
  more: (n: number) => `veel ${n}…`,
  goTo: (path: string) => `Mine asukohta ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} / ${total.toLocaleString()}` : `${shown}`,
  searching: 'Otsimine…',
  results: (n: number) => (n === 1 ? '1 vaste' : `${n} vastet`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Midagi ei leitud',
  marked: (n: number) => `märgitud: ${n}`,
  hitActions: 'Toimingud vastega',
  hitActionsFor: (name: string) => `Toimingud: ${name}`,
  hitActionsHint: 'Tab või → näitab, mida saab vastega teha',
  previewTitle: 'Eelvaade',
  previewNone: 'Sellel kirjel pole eelvaadet',
  previewHint: 'F3: eelvaade',
  index: {
    off: 'Indeks on väljas',
    waiting: 'Indeksi loomine algab peagi',
    building: 'Indeksit luuakse – otsitakse otse kaustadest',
    ready: (entries: number) => `Indeks: ${entryCount(entries)}`,
    truncated: 'Indeks on täis (mälupiirang) – ülejäänut otsitakse otse',
  },
  sources: {
    index: 'Indeks',
    live: 'Kaust',
    system: 'Süsteemi otsing',
    path: 'Tee',
  } as Readonly<Record<string, string>>,
  noFolder: 'See kirje pole kaustas, mida saaks näidata',
  oneOnly: 'Ainult ühe vaste korral',
  resultLabel: (text: string) => `Käsupalett: ${text}`,
  similarLabel: (name: string) => `Sarnased: ${name}`,
};
