import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changed, entries, links as linked, noun } from './words';

const skippedLinks = noun(
  'nasc nó tiomántán eile scipeáilte',
  'nasc nó tiomántán eile scipeáilte',
  'nasc nó tiomántán eile scipeáilte',
  'nasc nó tiomántán eile scipeáilte',
);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Athraigh tréithe – ${first}` : `Athraigh tréithe – ${entries(n)}`,
  permissions: 'Ceadanna',
  who: { owner: 'Úinéir', group: 'Grúpa', others: 'Daoine eile' } satisfies Record<Who, string>,
  what: { read: 'Léamh', write: 'Scríobh', exec: 'Rith' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Socraigh ID an úsáideora',
    setgid: 'Socraigh ID an ghrúpa',
    sticky: 'Giotán greamaitheach',
  } satisfies Record<Special, string>,
  specialWarning:
    'Le “Socraigh ID an úsáideora/an ghrúpa” ritheann clár le cearta a úinéara nó a ghrúpa – ná socraigh é ach amháin má tá a fhios agat cén fáth.',
  octal: 'Ochtnártha',
  octalHint:
    '3 dhigit (rwx) nó 4 (le ID socraithe/giotán greamaitheach); folamh fad is atá na luachanna éagsúil',
  octalInvalid: 'Cuir isteach 3 nó 4 dhigit ó 0 go 7',
  attributes: 'Tréithe',
  flags: {
    readonly: 'Inléite amháin',
    hidden: 'Folaithe',
    system: 'Córas',
    archive: 'Cartlann',
  } satisfies Record<FlagName, string>,
  times: 'Amanna',
  time: {
    modified: 'Athraithe',
    accessed: 'Rochtain',
    created: 'Cruthaithe',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Athraigh an t-am: ${what.toLowerCase()}`,
  now: 'Anois',
  at: 'Dáta agus am',
  timeInvalid: 'Cuir isteach dáta agus am bailí',
  recursive: 'Athraigh ábhar na bhfillteán roghnaithe freisin',
  applyTo: 'Cuir i bhfeidhm ar',
  applyToOptions: {
    all: 'Comhaid agus fillteáin',
    files: 'Comhaid amháin',
    dirs: 'Fillteáin amháin',
  },
  mixedHint:
    'Ciallaíonn daiseog go bhfuil difríocht idir na hiontrálacha roghnaithe – fanann sé seo mar atá.',
  loading: 'Na luachanna reatha á léamh…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' le hábhar na bhfillteán' : ''} · ${changed(changes)}`,
  links: (n: number) => `fanann ${linked(n)} gan athrú`,
  nothing: 'Níor athraíodh aon rud go fóill',
  cancel: 'Cealaigh',
  run: 'Athraigh',
  failed: (msg: string) => `Níorbh fhéidir na tréithe a athrú: ${msg}`,
  withErrors: (n: number) =>
    `Athraíodh na tréithe – níorbh fhéidir ${entries(n)} a athrú (féach Tascanna)`,
  done: (n: number, skipped: number) =>
    `Athraíodh tréithe: ${entries(n)}${skipped === 0 ? '' : ` (${skippedLinks(skipped)})`}`,
};
