import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 elemento' : `${n} elementi`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Cambia attributi – ${first}` : `Cambia attributi – ${entries(n)}`,
  permissions: 'Permessi',
  who: { owner: 'Proprietario', group: 'Gruppo', others: 'Altri' } satisfies Record<Who, string>,
  what: { read: 'Lettura', write: 'Scrittura', exec: 'Esecuzione' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Imposta ID utente (setuid)',
    setgid: 'Imposta ID gruppo (setgid)',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Con «Imposta ID utente/gruppo» un programma viene eseguito con i diritti del suo proprietario o gruppo – attivalo solo se sai perché.',
  octal: 'Ottale',
  octalHint: '3 cifre (rwx) o 4 (con setuid/setgid/sticky); vuoto se i valori sono diversi',
  octalInvalid: 'Inserisci 3 o 4 cifre da 0 a 7',
  attributes: 'Attributi',
  flags: {
    readonly: 'Sola lettura',
    hidden: 'Nascosto',
    system: 'Sistema',
    archive: 'Archivio',
  } satisfies Record<FlagName, string>,
  times: 'Date',
  time: {
    modified: 'Ultima modifica',
    accessed: 'Ultimo accesso',
    created: 'Creazione',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Cambia data di ${what.toLowerCase()}`,
  now: 'Adesso',
  at: 'Data e ora',
  timeInvalid: 'Inserisci una data e un’ora valide',
  recursive: 'Cambia anche il contenuto delle cartelle selezionate',
  applyTo: 'Applica a',
  applyToOptions: {
    all: 'File e cartelle',
    files: 'Solo file',
    dirs: 'Solo cartelle',
  },
  mixedHint:
    'Un trattino significa: gli elementi selezionati hanno valori diversi – restano invariati.',
  loading: 'Lettura dei valori attuali…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' con il contenuto delle cartelle' : ''} · ${
      changes === 1 ? '1 modifica' : `${changes} modifiche`
    }`,
  links: (n: number) =>
    n === 1 ? '1 collegamento resta invariato' : `${n} collegamenti restano invariati`,
  nothing: 'Ancora nessuna modifica',
  cancel: 'Annulla',
  run: 'Cambia',
  failed: (msg: string) => `Modifica degli attributi non riuscita: ${msg}`,
  withErrors: (n: number) =>
    `Attributi cambiati – ${n === 1 ? 'per 1 elemento' : `per ${n} elementi`} non è stato possibile (vedi Attività)`,
  done: (n: number, skipped: number) =>
    `Attributi di ${entries(n)} cambiati${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (saltato: 1 collegamento o altra unità)'
          : ` (saltati: ${skipped} collegamenti o altre unità)`
    }`,
};
