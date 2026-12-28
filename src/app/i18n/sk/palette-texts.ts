import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, form } from './words';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Súbory, priečinky, akcie… (> iba akcie, ~/ cesta, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Súbory a priečinky… (~/ cesta, ext:pdf, in:, size>, modified:)',
  groupActions: 'Akcie',
  groupFolders: 'Priečinky',
  groupFiles: 'Súbory',
  groupEntries: 'V tomto priečinku',
  more: (n: number) => `${n} ${form(n, { one: 'ďalší', few: 'ďalšie', other: 'ďalších' })}…`,
  goTo: (path: string) => `Prejsť na ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} z ${total.toLocaleString()}` : `${shown}`,
  searching: 'Hľadá sa…',
  results: (n: number) =>
    `${n} ${form(n, { one: 'výsledok', few: 'výsledky', other: 'výsledkov' })}`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nič sa nenašlo',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'označený', few: 'označené', other: 'označených' })}`,
  hitActions: 'Akcie pre výsledok',
  hitActionsFor: (name: string) => `Akcie pre ${name}`,
  hitActionsHint: 'Tab alebo → ukáže, čo môžete s výsledkom urobiť',
  previewTitle: 'Náhľad',
  previewNone: 'Pre túto položku nie je náhľad',
  previewHint: 'F3: náhľad',
  index: {
    off: 'Index vypnutý',
    waiting: 'Index sa čoskoro spustí',
    building: 'Index sa vytvára – hľadá sa priamo v priečinkoch',
    ready: (entries: number) => `Index: ${entries.toLocaleString()} ${entryWord(entries)}`,
    truncated: 'Index je plný (limit pamäte) – vo zvyšku sa hľadá priamo',
  },
  sources: {
    index: 'Index',
    live: 'Priečinok',
    system: 'Hľadanie systému',
    path: 'Cesta',
  } as Readonly<Record<string, string>>,
  noFolder: 'Táto položka nie je v priečinku, ktorý sa dá zobraziť',
  oneOnly: 'Iba pre jeden výsledok',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Podobné ako ${name}`,
};
