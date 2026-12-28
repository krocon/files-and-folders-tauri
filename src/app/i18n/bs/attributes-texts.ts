import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changeWord, entries, form } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Promjena atributa – ${first}` : `Promjena atributa – ${entries(n)}`,
  permissions: 'Dozvole',
  who: { owner: 'Vlasnik', group: 'Grupa', others: 'Ostali' } satisfies Record<Who, string>,
  what: { read: 'Čitanje', write: 'Pisanje', exec: 'Izvršavanje' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Postavi ID korisnika (setuid)',
    setgid: 'Postavi ID grupe (setgid)',
    sticky: 'Ljepljivi bit (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Postavljeni ID korisnika/grupe omogućava programu da radi s pravima svog vlasnika ili grupe – uključite ga samo ako znate zašto.',
  octal: 'Oktalno',
  octalHint: '3 cifre (rwx) ili 4 (sa set-ID/sticky); prazno dok se vrijednosti razlikuju',
  octalInvalid: 'Unesite 3 ili 4 cifre od 0 do 7',
  attributes: 'Atributi',
  flags: {
    readonly: 'Samo za čitanje',
    hidden: 'Skriveno',
    system: 'Sistemsko',
    archive: 'Arhiva',
  } satisfies Record<FlagName, string>,
  times: 'Vremena',
  time: {
    modified: 'Izmijenjeno',
    accessed: 'Pristupljeno',
    created: 'Kreirano',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Promijeni vrijeme „${what.toLowerCase()}”`,
  now: 'Sada',
  at: 'Datum i vrijeme',
  timeInvalid: 'Unesite ispravan datum i vrijeme',
  recursive: 'Promijeni i sadržaj izabranih fascikli',
  applyTo: 'Primijeni na',
  applyToOptions: {
    all: 'Datoteke i fascikle',
    files: 'Samo datoteke',
    dirs: 'Samo fascikle',
  },
  mixedHint: 'Crtica znači: izabrane stavke se razlikuju – ovo ostaje kako jeste.',
  loading: 'Čitanje trenutnih vrijednosti…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' sa sadržajem fascikli' : ''} · ${changeWord(changes)}`,
  links: (n: number) =>
    `${n} ${form(n, {
      one: 'link ostaje nepromijenjen',
      few: 'linka ostaju nepromijenjena',
      other: 'linkova ostaje nepromijenjeno',
    })}`,
  nothing: 'Još ništa nije promijenjeno',
  cancel: 'Otkaži',
  run: 'Promijeni',
  failed: (msg: string) => `Promjena atributa nije uspjela: ${msg}`,
  withErrors: (n: number) =>
    `Atributi promijenjeni – ${entries(n)} ${form(n, {
      one: 'nije mogla biti promijenjena',
      few: 'nisu mogle biti promijenjene',
      other: 'nije moglo biti promijenjeno',
    })} (pogledajte Zadatke)`,
  done: (n: number, skipped: number) =>
    `Atributi promijenjeni: ${entries(n)}${
      skipped === 0 ? '' : ` (preskočeno linkova ili drugih diskova: ${skipped})`
    }`,
};
