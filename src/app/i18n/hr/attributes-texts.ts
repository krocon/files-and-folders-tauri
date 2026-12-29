import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changeCount, entries, form } from './words';

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) =>
    n === 1 ? `Promijeni atribute – ${first}` : `Promijeni atribute – ${entries(n)}`,
  permissions: 'Dopuštenja',
  who: { owner: 'Vlasnik', group: 'Grupa', others: 'Ostali' } satisfies Record<Who, string>,
  what: { read: 'Čitanje', write: 'Pisanje', exec: 'Izvršavanje' } satisfies Record<What, string>,
  bitLabel: (who, what) => `${who}: ${what}`,
  special: {
    setuid: 'Postavi ID korisnika (setuid)',
    setgid: 'Postavi ID grupe (setgid)',
    sticky: 'Ljepljivi bit (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Postavljanje ID-a korisnika/grupe omogućuje programu da radi s pravima svojeg vlasnika ili grupe – uključite ga samo ako znate zašto.',
  octal: 'Oktalno',
  octalHint: '3 znamenke (rwx) ili 4 (sa set-ID/sticky); prazno dok se vrijednosti razlikuju',
  octalInvalid: 'Unesite 3 ili 4 znamenke od 0 do 7',
  attributes: 'Atributi',
  flags: {
    readonly: 'Samo za čitanje',
    hidden: 'Skriveno',
    system: 'Sustav',
    archive: 'Arhiva',
  } satisfies Record<FlagName, string>,
  times: 'Vremena',
  time: {
    modified: 'Izmijenjeno',
    accessed: 'Pristupljeno',
    created: 'Stvoreno',
  } satisfies Record<TimeName, string>,
  change: (what) => `Promijeni vrijeme „${what.toLowerCase()}”`,
  now: 'Sada',
  at: 'Datum i vrijeme',
  timeInvalid: 'Unesite valjan datum i vrijeme',
  recursive: 'Promijeni i sadržaj odabranih mapa',
  applyTo: 'Primijeni na',
  applyToOptions: {
    all: 'Datoteke i mape',
    files: 'Samo datoteke',
    dirs: 'Samo mape',
  },
  mixedHint: 'Crtica znači: odabrane stavke se razlikuju – to ostaje kako jest.',
  loading: 'Čitanje trenutačnih vrijednosti…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' sa sadržajem mapa' : ''} · ${changeCount(changes)}`,
  links: (n) =>
    `${n} ${form(n, { one: 'poveznica ostaje nepromijenjena', few: 'poveznice ostaju nepromijenjene', other: 'poveznica ostaje nepromijenjeno' })}`,
  nothing: 'Još ništa nije promijenjeno',
  cancel: 'Odustani',
  run: 'Promijeni',
  failed: (msg) => `Promjena atributa nije uspjela: ${msg}`,
  withErrors: (n) =>
    `Atributi su promijenjeni – nije se moglo promijeniti: ${entries(n)} (pogledajte Zadatke)`,
  done: (n, skipped) =>
    `Atributi promijenjeni: ${entries(n)}${
      skipped === 0 ? '' : ` (preskočene poveznice ili drugi pogoni: ${skipped})`
    }`,
};
