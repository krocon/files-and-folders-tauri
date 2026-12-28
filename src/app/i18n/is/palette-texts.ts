import type { PALETTE_EN } from '../../features/palette/palette-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Skrár, möppur, aðgerðir… (> aðeins aðgerðir, ~/ slóð, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Skrár og möppur… (~/ slóð, ext:pdf, in:, size>, modified:)',
  groupActions: 'Aðgerðir',
  groupFolders: 'Möppur',
  groupFiles: 'Skrár',
  groupEntries: 'Í þessari möppu',
  more: (n: number) => `${n} í viðbót…`,
  goTo: (path: string) => `Fara í ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} af ${total.toLocaleString(localeFor('is'))}` : `${shown}`,
  searching: 'Leita…',
  results: (n: number) => `${n} ${form(n, { one: 'niðurstaða', other: 'niðurstöður' })}`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ekkert fannst',
  marked: (n: number) => `${n} merkt`,
  hitActions: 'Aðgerðir fyrir niðurstöðuna',
  hitActionsFor: (name: string) => `Aðgerðir fyrir ${name}`,
  hitActionsHint: 'Tab eða → sýnir hvað þú getur gert við niðurstöðuna',
  previewTitle: 'Forskoðun',
  previewNone: 'Engin forskoðun fyrir þetta atriði',
  previewHint: 'F3: forskoðun',
  index: {
    off: 'Slökkt á vísi',
    waiting: 'Vísir ræsist fljótlega',
    building: 'Verið er að byggja vísinn – leitað er beint í möppunum',
    ready: (entries: number) => `Vísir: ${entries.toLocaleString(localeFor('is'))} atriði`,
    truncated: 'Vísirinn er fullur (minnishámark) – leitað er beint í afganginum',
  },
  sources: {
    index: 'Vísir',
    live: 'Mappa',
    system: 'Kerfisleit',
    path: 'Slóð',
  } as Readonly<Record<string, string>>,
  noFolder: 'Þetta atriði er ekki í möppu sem hægt er að sýna',
  oneOnly: 'Aðeins fyrir eina niðurstöðu',
  resultLabel: (text: string) => `Palletta: ${text}`,
  similarLabel: (name: string) => `Svipað og ${name}`,
};
