import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, hitWord } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Ffeiliau, ffolderi, gweithredoedd… (> gweithredoedd yn unig, ~/ llwybr, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Ffeiliau a ffolderi… (~/ llwybr, ext:pdf, in:, size>, modified:)',
  groupActions: 'Gweithredoedd',
  groupFolders: 'Ffolderi',
  groupFiles: 'Ffeiliau',
  groupEntries: 'Yn y ffolder hon',
  more: (n: number) => `${n} arall…`,
  goTo: (path: string) => `Mynd i ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} o ${total.toLocaleString('cy-GB')}` : `${shown}`,
  searching: 'Yn chwilio…',
  results: (n: number) => `${n} ${hitWord(n)}`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ni chanfuwyd dim',
  marked: (n: number) => `${n} wedi’${n === 1 ? 'i farcio' : 'u marcio'}`,
  hitActions: 'Gweithredoedd ar gyfer y canlyniad',
  hitActionsFor: (name: string) => `Gweithredoedd ar gyfer ${name}`,
  hitActionsHint: 'Mae Tab neu → yn dangos beth y gallwch ei wneud â’r canlyniad',
  previewTitle: 'Rhagolwg',
  previewNone: 'Dim rhagolwg ar gyfer y cofnod hwn',
  previewHint: 'F3: rhagolwg',
  index: {
    off: 'Mynegai i ffwrdd',
    waiting: 'Bydd y mynegai’n cychwyn cyn hir',
    building: 'Mae’r mynegai’n cael ei adeiladu – yn chwilio’r ffolderi’n uniongyrchol',
    ready: (entries: number) => `Mynegai: ${entries.toLocaleString('cy-GB')} ${entryWord(entries)}`,
    truncated: 'Mae’r mynegai’n llawn (terfyn cof) – chwilir y gweddill yn uniongyrchol',
  },
  sources: {
    index: 'Mynegai',
    live: 'Ffolder',
    system: 'Chwiliad y system',
    path: 'Llwybr',
  } as Readonly<Record<string, string>>,
  noFolder: 'Nid yw’r cofnod hwn mewn ffolder y gellir ei dangos',
  oneOnly: 'Ar gyfer un canlyniad yn unig',
  resultLabel: (text: string) => `Palet: ${text}`,
  similarLabel: (name: string) => `Tebyg i ${name}`,
};
