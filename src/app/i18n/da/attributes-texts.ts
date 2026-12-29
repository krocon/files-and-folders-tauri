import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elementer`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Ændr attributter – ${first}` : `Ændr attributter – ${entries(n)}`,
  permissions: 'Rettigheder',
  who: { owner: 'Ejer', group: 'Gruppe', others: 'Andre' } satisfies Record<Who, string>,
  what: { read: 'Læse', write: 'Skrive', exec: 'Udføre' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Sæt bruger-id',
    setgid: 'Sæt gruppe-id',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Sæt bruger-/gruppe-id lader et program køre med ejerens eller gruppens rettigheder – slå det kun til, hvis du ved hvorfor.',
  octal: 'Oktal',
  octalHint: '3 cifre (rwx) eller 4 (med sæt-id/sticky); tom, så længe værdierne er forskellige',
  octalInvalid: 'Angiv 3 eller 4 cifre fra 0 til 7',
  attributes: 'Attributter',
  flags: {
    readonly: 'Skrivebeskyttet',
    hidden: 'Skjult',
    system: 'System',
    archive: 'Arkiv',
  } satisfies Record<FlagName, string>,
  times: 'Tidspunkter',
  time: {
    modified: 'Ændret',
    accessed: 'Åbnet',
    created: 'Oprettet',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Ændr tidspunktet for ”${what.toLowerCase()}”`,
  now: 'Nu',
  at: 'Dato og klokkeslæt',
  timeInvalid: 'Angiv en gyldig dato og et gyldigt klokkeslæt',
  recursive: 'Ændr også indholdet af valgte mapper',
  applyTo: 'Anvend på',
  applyToOptions: {
    all: 'Filer og mapper',
    files: 'Kun filer',
    dirs: 'Kun mapper',
  },
  mixedHint: 'En streg betyder: De valgte elementer er forskellige – dette ændres ikke.',
  loading: 'Læser de nuværende værdier…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' med mappeindhold' : ''} · ${
      changes === 1 ? '1 ændring' : `${changes} ændringer`
    }`,
  links: (n: number) => (n === 1 ? '1 link forbliver uændret' : `${n} links forbliver uændrede`),
  nothing: 'Intet er ændret endnu',
  cancel: 'Annullér',
  run: 'Ændr',
  failed: (msg: string) => `Attributterne kunne ikke ændres: ${msg}`,
  withErrors: (n: number) =>
    `Attributterne er ændret – ${entries(n)} kunne ikke ændres (se Opgaver)`,
  done: (n: number, skipped: number) =>
    `Attributterne for ${entries(n)} er ændret${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 link eller andet drev sprunget over)'
          : ` (${skipped} links eller andre drev sprunget over)`
    }`,
};
