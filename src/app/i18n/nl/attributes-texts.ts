import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 item' : `${n} items`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Kenmerken wijzigen – ${first}` : `Kenmerken wijzigen – ${entries(n)}`,
  permissions: 'Rechten',
  who: { owner: 'Eigenaar', group: 'Groep', others: 'Overigen' } satisfies Record<Who, string>,
  what: { read: 'Lezen', write: 'Schrijven', exec: 'Uitvoeren' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Gebruikers-ID instellen',
    setgid: 'Groeps-ID instellen',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Met gebruikers-/groeps-ID instellen draait een programma met de rechten van zijn eigenaar of groep – stel dit alleen in als je weet waarom.',
  octal: 'Octaal',
  octalHint: '3 cijfers (rwx) of 4 (met set-ID/sticky); leeg zolang de waarden verschillen',
  octalInvalid: 'Voer 3 of 4 cijfers van 0 tot 7 in',
  attributes: 'Kenmerken',
  flags: {
    readonly: 'Alleen-lezen',
    hidden: 'Verborgen',
    system: 'Systeem',
    archive: 'Archief',
  } satisfies Record<FlagName, string>,
  times: 'Tijden',
  time: {
    modified: 'Gewijzigd',
    accessed: 'Geopend',
    created: 'Aangemaakt',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Tijdstip “${what.toLowerCase()}” wijzigen`,
  now: 'Nu',
  at: 'Datum en tijd',
  timeInvalid: 'Voer een geldige datum en tijd in',
  recursive: 'Ook de inhoud van geselecteerde mappen wijzigen',
  applyTo: 'Toepassen op',
  applyToOptions: {
    all: 'Bestanden en mappen',
    files: 'Alleen bestanden',
    dirs: 'Alleen mappen',
  },
  mixedHint: 'Een streepje betekent: de geselecteerde items verschillen – dit blijft zoals het is.',
  loading: 'Huidige waarden lezen…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' met mapinhoud' : ''} · ${
      changes === 1 ? '1 wijziging' : `${changes} wijzigingen`
    }`,
  links: (n: number) =>
    n === 1 ? '1 koppeling blijft ongewijzigd' : `${n} koppelingen blijven ongewijzigd`,
  nothing: 'Nog niets gewijzigd',
  cancel: 'Annuleren',
  run: 'Wijzigen',
  failed: (msg: string) => `Kenmerken wijzigen mislukt: ${msg}`,
  withErrors: (n: number) =>
    `Kenmerken gewijzigd – ${entries(n)} ${n === 1 ? 'kon' : 'konden'} niet worden gewijzigd (zie Taken)`,
  done: (n: number, skipped: number) =>
    `Kenmerken van ${entries(n)} gewijzigd${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 koppeling of andere schijf overgeslagen)'
          : ` (${skipped} koppelingen of andere schijven overgeslagen)`
    }`,
};
