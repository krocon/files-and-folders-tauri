import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import { entryWord, form } from './words';

/** Texty univerzální palety. */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Soubory, složky, akce… (> jen akce, ~/ cesta, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Soubory a složky… (~/ cesta, ext:pdf, in:, size>, modified:)',
  groupActions: 'Akce',
  groupFolders: 'Složky',
  groupFiles: 'Soubory',
  groupEntries: 'V této složce',
  more: (n: number) => `ještě ${n}…`,
  goTo: (path: string) => `Přejít na ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} z ${formatCount(total)}` : `${shown}`,
  searching: 'Hledání…',
  results: (n: number) =>
    `${n} ${form(n, { one: 'výsledek', few: 'výsledky', other: 'výsledků' })}`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nic nenalezeno',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'označený', few: 'označené', other: 'označených' })}`,
  hitActions: 'Akce pro výsledek',
  hitActionsFor: (name: string) => `Akce pro ${name}`,
  hitActionsHint: 'Tab nebo → ukáže, co lze s výsledkem udělat',
  previewTitle: 'Náhled',
  previewNone: 'Pro tuto položku není náhled',
  previewHint: 'F3: náhled',
  index: {
    off: 'Index vypnutý',
    waiting: 'Index se brzy spustí',
    building: 'Index se vytváří – složky se prohledávají přímo',
    ready: (entries: number) => `Index: ${formatCount(entries)} ${entryWord(entries)}`,
    truncated: 'Index je plný (limit paměti) – zbytek se prohledává přímo',
  },
  sources: {
    index: 'Index',
    live: 'Složka',
    system: 'Systémové hledání',
    path: 'Cesta',
  } as Readonly<Record<string, string>>,
  noFolder: 'Tato položka není ve složce, kterou lze zobrazit',
  oneOnly: 'Jen pro jeden výsledek',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Podobné ${name}`,
};
