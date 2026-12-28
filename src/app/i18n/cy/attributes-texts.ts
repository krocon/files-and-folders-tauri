import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, linkWord } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Newid priodoleddau – ${first}` : `Newid priodoleddau – ${entries(n)}`,
  permissions: 'Caniatadau',
  who: { owner: 'Perchennog', group: 'Grŵp', others: 'Eraill' } satisfies Record<Who, string>,
  what: { read: 'Darllen', write: 'Ysgrifennu', exec: 'Gweithredu' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Gosod ID defnyddiwr',
    setgid: 'Gosod ID grŵp',
    sticky: 'Did gludiog',
  } satisfies Record<Special, string>,
  specialWarning:
    'Mae gosod ID defnyddiwr/grŵp yn gadael i raglen redeg gyda hawliau ei pherchennog neu ei grŵp – peidiwch â’i osod oni bai eich bod yn gwybod pam.',
  octal: 'Wythol',
  octalHint: '3 digid (rwx) neu 4 (gyda gosod ID/did gludiog); gwag tra bo’r gwerthoedd yn wahanol',
  octalInvalid: 'Rhowch 3 neu 4 digid o 0 i 7',
  attributes: 'Priodoleddau',
  flags: {
    readonly: 'Darllen yn unig',
    hidden: 'Cudd',
    system: 'System',
    archive: 'Archif',
  } satisfies Record<FlagName, string>,
  times: 'Amserau',
  time: {
    modified: 'Newidiwyd',
    accessed: 'Cyrchwyd',
    created: 'Crëwyd',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Newid yr amser “${what}”`,
  now: 'Nawr',
  at: 'Dyddiad ac amser',
  timeInvalid: 'Rhowch ddyddiad ac amser dilys',
  recursive: 'Newid cynnwys y ffolderi a ddewiswyd hefyd',
  applyTo: 'Cymhwyso i',
  applyToOptions: {
    all: 'Ffeiliau a ffolderi',
    files: 'Ffeiliau yn unig',
    dirs: 'Ffolderi yn unig',
  },
  mixedHint:
    'Ystyr llinell doriad: mae’r cofnodion a ddewiswyd yn wahanol i’w gilydd – mae hyn yn aros fel y mae.',
  loading: 'Yn darllen y gwerthoedd presennol…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' gyda chynnwys y ffolderi' : ''} · ${changes} newid`,
  links: (n: number) => `${n} ${linkWord(n)} yn aros heb ${n === 1 ? 'ei' : 'eu'} newid`,
  nothing: 'Dim byd wedi’i newid eto',
  cancel: 'Canslo',
  run: 'Newid',
  failed: (msg: string) => `Methwyd newid y priodoleddau: ${msg}`,
  withErrors: (n: number) =>
    `Newidiwyd y priodoleddau – methwyd newid ${entries(n)} (gweler Tasgau)`,
  done: (n: number, skipped: number) =>
    `Newidiwyd priodoleddau ${entries(n)}${
      skipped === 0 ? '' : ` (hepgorwyd ${skipped} ${linkWord(skipped)} neu yriant arall)`
    }`,
};
