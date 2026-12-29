import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Skedarë, dosje, veprime… (> vetëm veprime, ~/ shteg, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Skedarë dhe dosje… (~/ shteg, ext:pdf, in:, size>, modified:)',
  groupActions: 'Veprimet',
  groupFolders: 'Dosjet',
  groupFiles: 'Skedarët',
  groupEntries: 'Në këtë dosje',
  more: (n: number) => (n === 1 ? 'edhe 1 tjetër…' : `edhe ${n} të tjera…`),
  goTo: (path: string) => `Shko te ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} nga ${total.toLocaleString()}` : `${shown}`,
  searching: 'Po kërkohet…',
  results: (n: number) => (n === 1 ? '1 rezultat' : `${n} rezultate`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nuk u gjet asgjë',
  marked: (n: number) => (n === 1 ? '1 i shënuar' : `${n} të shënuara`),
  hitActions: 'Veprimet për rezultatin',
  hitActionsFor: (name: string) => `Veprimet për ${name}`,
  hitActionsHint: 'Tab ose → tregon çfarë mund të bëni me rezultatin',
  previewTitle: 'Pamja paraprake',
  previewNone: 'Nuk ka pamje paraprake për këtë element',
  previewHint: 'F3: pamja paraprake',
  index: {
    off: 'Indeksi joaktiv',
    waiting: 'Indeksi nis së shpejti',
    building: 'Indeksi po ndërtohet – dosjet kërkohen drejtpërdrejt',
    ready: (entries: number) => `Indeksi: ${entries.toLocaleString()} elemente`,
    truncated: 'Indeksi është plot (kufiri i memories) – pjesa tjetër kërkohet drejtpërdrejt',
  },
  sources: {
    index: 'Indeksi',
    live: 'Dosja',
    system: 'Kërkimi i sistemit',
    path: 'Shtegu',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ky element nuk ndodhet në një dosje që mund të shfaqet',
  oneOnly: 'Vetëm për një rezultat',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Si ${name}`,
};
