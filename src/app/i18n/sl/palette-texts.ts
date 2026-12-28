import type { PALETTE_EN } from '../../features/palette/palette-texts';
import { formatCount } from '../../shared/format';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries as entryCount, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Datoteke, mape, dejanja… (> samo dejanja, ~/ pot, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Datoteke in mape… (~/ pot, ext:pdf, in:, size>, modified:)',
  groupActions: 'Dejanja',
  groupFolders: 'Mape',
  groupFiles: 'Datoteke',
  groupEntries: 'V tej mapi',
  more: (n) => `še ${n}…`,
  goTo: (path) => `Pojdi na ${path}`,
  counted: (shown, total) => (total > shown ? `${shown} od ${formatCount(total)}` : `${shown}`),
  searching: 'Iskanje…',
  results: (n) => hits(n),
  took: (ms) => `${ms} ms`,
  noHits: 'Nič ni bilo najdeno',
  marked: (n) =>
    counted({ one: 'označen', two: 'označena', few: 'označeni', other: 'označenih' })(n),
  hitActions: 'Dejanja za zadetek',
  hitActionsFor: (name) => `Dejanja za ${name}`,
  hitActionsHint: 'Tab ali → pokaže, kaj lahko naredite z zadetkom',
  previewTitle: 'Predogled',
  previewNone: 'Za ta element ni predogleda',
  previewHint: 'F3: predogled',
  index: {
    off: 'Indeks je izklopljen',
    waiting: 'Indeks se bo kmalu zagnal',
    building: 'Indeks se gradi – mape se preiskujejo neposredno',
    ready: (entries) => `Indeks: ${entryCount(entries, formatCount(entries))}`,
    truncated: 'Indeks je poln (omejitev pomnilnika) – preostanek se preiskuje neposredno',
  },
  sources: {
    index: 'Indeks',
    live: 'Mapa',
    system: 'Sistemsko iskanje',
    path: 'Pot',
  },
  noFolder: 'Ta element ni v mapi, ki bi jo bilo mogoče prikazati',
  oneOnly: 'Samo za en zadetek',
  resultLabel: (text) => `Paleta: ${text}`,
  similarLabel: (name) => `Podobno kot ${name}`,
};
