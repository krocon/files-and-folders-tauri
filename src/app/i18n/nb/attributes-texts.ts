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
    n === 1 ? `Endre attributter – ${first}` : `Endre attributter – ${entries(n)}`,
  permissions: 'Rettigheter',
  who: { owner: 'Eier', group: 'Gruppe', others: 'Andre' } satisfies Record<Who, string>,
  what: { read: 'Lese', write: 'Skrive', exec: 'Kjøre' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Sett bruker-ID',
    setgid: 'Sett gruppe-ID',
    sticky: 'Sticky-bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Sett bruker-/gruppe-ID lar et program kjøre med rettighetene til eieren eller gruppen – bruk det bare hvis du vet hvorfor.',
  octal: 'Oktal',
  octalHint: '3 sifre (rwx) eller 4 (med sett ID/sticky); tomt så lenge verdiene er ulike',
  octalInvalid: 'Skriv inn 3 eller 4 sifre fra 0 til 7',
  attributes: 'Attributter',
  flags: {
    readonly: 'Skrivebeskyttet',
    hidden: 'Skjult',
    system: 'System',
    archive: 'Arkiv',
  } satisfies Record<FlagName, string>,
  times: 'Tidspunkter',
  time: {
    modified: 'Endret',
    accessed: 'Åpnet',
    created: 'Opprettet',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Endre tidspunktet for «${what.toLowerCase()}»`,
  now: 'Nå',
  at: 'Dato og klokkeslett',
  timeInvalid: 'Skriv inn en gyldig dato og et gyldig klokkeslett',
  recursive: 'Endre også innholdet i de valgte mappene',
  applyTo: 'Bruk på',
  applyToOptions: {
    all: 'Filer og mapper',
    files: 'Bare filer',
    dirs: 'Bare mapper',
  },
  mixedHint: 'En strek betyr: de valgte elementene er ulike – dette forblir som det er.',
  loading: 'Leser de gjeldende verdiene…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' med mappeinnhold' : ''} · ${
      changes === 1 ? '1 endring' : `${changes} endringer`
    }`,
  links: (n: number) => (n === 1 ? '1 lenke forblir uendret' : `${n} lenker forblir uendret`),
  nothing: 'Ingenting er endret ennå',
  cancel: 'Avbryt',
  run: 'Endre',
  failed: (msg: string) => `Kunne ikke endre attributtene: ${msg}`,
  withErrors: (n: number) =>
    `Attributtene er endret – ${entries(n)} kunne ikke endres (se Oppgaver)`,
  done: (n: number, skipped: number) =>
    `Attributtene for ${entries(n)} er endret${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 lenke eller annen stasjon ble hoppet over)'
          : ` (${skipped} lenker eller andre stasjoner ble hoppet over)`
    }`,
};
