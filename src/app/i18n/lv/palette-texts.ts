import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Faili, mapes, darbības… (> tikai darbības, ~/ ceļš, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Faili un mapes… (~/ ceļš, ext:pdf, in:, size>, modified:)',
  groupActions: 'Darbības',
  groupFolders: 'Mapes',
  groupFiles: 'Faili',
  groupEntries: 'Šajā mapē',
  more: (n: number) => `vēl ${n}…`,
  goTo: (path: string) => `Pāriet uz ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} no ${total.toLocaleString()}` : `${shown}`,
  searching: 'Meklē…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nekas nav atrasts',
  marked: (n: number) =>
    `${n} ${form(n, { zero: 'atzīmētu', one: 'atzīmēts', other: 'atzīmēti' })}`,
  hitActions: 'Darbības ar rezultātu',
  hitActionsFor: (name: string) => `Darbības ar ${name}`,
  hitActionsHint: 'Tab vai → parāda, ko varat darīt ar rezultātu',
  previewTitle: 'Priekšskatījums',
  previewNone: 'Šim vienumam nav priekšskatījuma',
  previewHint: 'F3: priekšskatījums',
  index: {
    off: 'Indekss izslēgts',
    waiting: 'Indeksēšana drīz sāksies',
    building: 'Indekss tiek veidots – pagaidām meklē tieši mapēs',
    ready: (n: number) => `Indekss: ${entries(n, n.toLocaleString())}`,
    truncated: 'Indekss ir pilns (atmiņas ierobežojums) – pārējo meklē tieši',
  },
  sources: {
    index: 'Indekss',
    live: 'Mape',
    system: 'Sistēmas meklēšana',
    path: 'Ceļš',
  } as Readonly<Record<string, string>>,
  noFolder: 'Šis vienums nav mapē, ko var parādīt',
  oneOnly: 'Tikai vienam rezultātam',
  resultLabel: (text: string) => `Palete: ${text}`,
  similarLabel: (name: string) => `Līdzīgi kā ${name}`,
};
