import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entriesOf, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fajls, folders, azzjonijiet… (> azzjonijiet biss, ~/ mogħdija, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fajls u folders… (~/ mogħdija, ext:pdf, in:, size>, modified:)',
  groupActions: 'Azzjonijiet',
  groupFolders: 'Folders',
  groupFiles: 'Fajls',
  groupEntries: 'F’dan il-folder',
  more: (n: number) => `${n} oħra…`,
  goTo: (path: string) => `Mur fi ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} minn ${total.toLocaleString()}` : `${shown}`,
  searching: 'Qed ifittex…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ma nstab xejn',
  marked: (n: number) => (n === 1 ? '1 immarkat' : `${n} immarkati`),
  hitActions: 'Azzjonijiet għar-riżultat',
  hitActionsFor: (name: string) => `Azzjonijiet għal ${name}`,
  hitActionsHint: 'Tab jew → juri x’tista’ tagħmel bir-riżultat',
  previewTitle: 'Dehra proviżorja',
  previewNone: 'L-ebda dehra proviżorja għal dan l-element',
  previewHint: 'F3: dehra proviżorja',
  index: {
    off: 'Indiċi mitfi',
    waiting: 'L-indiċi jibda dalwaqt',
    building: 'L-indiċi qed jinbena – it-tiftix isir direttament fil-folders',
    ready: (entries: number) => `Indiċi: ${entriesOf(entries, entries.toLocaleString())}`,
    truncated: 'L-indiċi huwa mimli (limitu tal-memorja) – il-bqija tiġi mfittxija direttament',
  },
  sources: {
    index: 'Indiċi',
    live: 'Folder',
    system: 'Tiftix tas-sistema',
    path: 'Mogħdija',
  } as Readonly<Record<string, string>>,
  noFolder: 'Dan l-element mhuwiex f’folder li jista’ jintwera',
  oneOnly: 'Għal riżultat wieħed biss',
  resultLabel: (text: string) => `Paletta: ${text}`,
  similarLabel: (name: string) => `Bħal ${name}`,
};
