import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Comhaid, fillteáin, gníomhartha… (> gníomhartha amháin, ~/ conair, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Comhaid agus fillteáin… (~/ conair, ext:pdf, in:, size>, modified:)',
  groupActions: 'Gníomhartha',
  groupFolders: 'Fillteáin',
  groupFiles: 'Comhaid',
  groupEntries: 'San fhillteán seo',
  more: (n: number) => `${n} eile…`,
  goTo: (path: string) => `Téigh go ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} as ${total.toLocaleString()}` : `${shown}`,
  searching: 'Ag cuardach…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Níor aimsíodh aon rud',
  marked: (n: number) => `${n} marcáilte`,
  hitActions: 'Gníomhartha don toradh',
  hitActionsFor: (name: string) => `Gníomhartha le haghaidh ${name}`,
  hitActionsHint: 'Taispeánann Tab nó → cad is féidir a dhéanamh leis an toradh',
  previewTitle: 'Réamhamharc',
  previewNone: 'Níl réamhamharc ann don iontráil seo',
  previewHint: 'F3: réamhamharc',
  index: {
    off: 'Innéacs casta as',
    waiting: 'Tosóidh an t-innéacs go luath',
    building: 'Tá an t-innéacs á thógáil – na fillteáin á gcuardach go díreach',
    ready: (entries: number) => `Innéacs: ${countEntries(entries, entries.toLocaleString())}`,
    truncated: 'Tá an t-innéacs lán (teorainn chuimhne) – cuardaítear an chuid eile go díreach',
  },
  sources: {
    index: 'Innéacs',
    live: 'Fillteán',
    system: 'Cuardach an chórais',
    path: 'Conair',
  } as Readonly<Record<string, string>>,
  noFolder: 'Níl an iontráil seo i bhfillteán is féidir a thaispeáint',
  oneOnly: 'Do thoradh amháin',
  resultLabel: (text: string) => `Pailéad: ${text}`,
  similarLabel: (name: string) => `Cosúil le ${name}`,
};
