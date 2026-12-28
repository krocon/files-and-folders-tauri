import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Failai, aplankai, veiksmai… (> tik veiksmai, ~/ kelias, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Failai ir aplankai… (~/ kelias, ext:pdf, in:, size>, modified:)',
  groupActions: 'Veiksmai',
  groupFolders: 'Aplankai',
  groupFiles: 'Failai',
  groupEntries: 'Šiame aplanke',
  more: (n: number) => `dar ${n}…`,
  goTo: (path: string) => `Eiti į ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} iš ${total.toLocaleString()}` : `${shown}`,
  searching: 'Ieškoma…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nieko nerasta',
  marked: (n: number) => `pažymėta: ${n}`,
  hitActions: 'Veiksmai su rezultatu',
  hitActionsFor: (name: string) => `Veiksmai: ${name}`,
  hitActionsHint: 'Tab arba → parodo, ką galima daryti su rezultatu',
  previewTitle: 'Peržiūra',
  previewNone: 'Šio elemento peržiūros nėra',
  previewHint: 'F3: peržiūra',
  index: {
    off: 'Indeksas išjungtas',
    waiting: 'Indeksas netrukus bus pradėtas kurti',
    building: 'Indeksas kuriamas – ieškoma tiesiogiai aplankuose',
    ready: (n: number) => `Indeksas: ${entries(n, n.toLocaleString())}`,
    truncated: 'Indeksas pilnas (atminties riba) – kitur ieškoma tiesiogiai',
  },
  sources: {
    index: 'Indeksas',
    live: 'Aplankas',
    system: 'Sistemos paieška',
    path: 'Kelias',
  } as Readonly<Record<string, string>>,
  noFolder: 'Šis elementas yra ne aplanke, kurį būtų galima parodyti',
  oneOnly: 'Tik vienam rezultatui',
  resultLabel: (text: string) => `Paletė: ${text}`,
  similarLabel: (name: string) => `Panašūs į ${name}`,
};
