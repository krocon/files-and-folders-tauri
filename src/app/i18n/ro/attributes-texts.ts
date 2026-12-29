import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changed, counted, entries, form } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Modifică atributele – ${first}` : `Modifică atributele – ${entries(n)}`,
  permissions: 'Permisiuni',
  who: { owner: 'Proprietar', group: 'Grup', others: 'Alții' } satisfies Record<Who, string>,
  what: { read: 'Citire', write: 'Scriere', exec: 'Execuție' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Setează ID-ul de utilizator (setuid)',
    setgid: 'Setează ID-ul de grup (setgid)',
    sticky: 'Bit sticky',
  } satisfies Record<Special, string>,
  specialWarning:
    'Cu setuid/setgid, un program rulează cu drepturile proprietarului sau ale grupului său – activați opțiunea doar dacă știți de ce.',
  octal: 'Octal',
  octalHint: '3 cifre (rwx) sau 4 (cu setuid/setgid/sticky); gol cât timp valorile diferă',
  octalInvalid: 'Introduceți 3 sau 4 cifre de la 0 la 7',
  attributes: 'Atribute',
  flags: {
    readonly: 'Doar citire',
    hidden: 'Ascuns',
    system: 'Sistem',
    archive: 'Arhivă',
  } satisfies Record<FlagName, string>,
  times: 'Date și ore',
  time: {
    modified: 'Modificare',
    accessed: 'Accesare',
    created: 'Creare',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Schimbă data de ${what.toLowerCase()}`,
  now: 'Acum',
  at: 'Data și ora',
  timeInvalid: 'Introduceți o dată și o oră valide',
  recursive: 'Modifică și conținutul dosarelor selectate',
  applyTo: 'Se aplică la',
  applyToOptions: {
    all: 'Fișiere și dosare',
    files: 'Doar fișiere',
    dirs: 'Doar dosare',
  },
  mixedHint: 'O liniuță înseamnă: elementele selectate diferă – valoarea rămâne așa cum este.',
  loading: 'Se citesc valorile actuale…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ', cu conținutul dosarelor' : ''} · ${changed(changes)}`,
  links: (n: number) => counted('legătură rămâne neschimbată', 'legături rămân neschimbate')(n),
  nothing: 'Încă nu s-a modificat nimic',
  cancel: 'Anulează',
  run: 'Modifică',
  failed: (msg: string) => `Modificarea atributelor a eșuat: ${msg}`,
  withErrors: (n: number) =>
    `Atribute modificate – ${entries(n)} nu ${form(n, { one: 'a putut fi modificat', other: 'au putut fi modificate' })} (vedeți Activități)`,
  done: (n: number, skipped: number) =>
    `Atribute modificate pentru ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 legătură sau altă unitate omisă)'
          : ` (${counted('legătură', 'legături')(skipped)} sau alte unități omise)`
    }`,
};
