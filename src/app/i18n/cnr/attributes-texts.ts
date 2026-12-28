import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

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
    'Postavljanje ID-a korisnika ili grupe dopušta programu da radi sa pravima svog vlasnika ili grupe – uključite to samo ako znate zašto.',
  octal: 'Oktalno',
  octalHint: '3 cifre (rwx) ili 4 (sa setuid/setgid/sticky); prazno dok se vrijednosti razlikuju',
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
    created: 'Napravljeno',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Promijeni vrijeme: ${what.toLowerCase()}`,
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
  mixedHint: 'Crtica znači: izabrane stavke se razlikuju – to ostaje kako jeste.',
  loading: 'Čitanje trenutnih vrijednosti…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' sa sadržajem fascikli' : ''} · ${changes} ${form(changes, {
      one: 'izmjena',
      few: 'izmjene',
      other: 'izmjena',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, {
      one: 'veza ostaje nepromijenjena',
      few: 'veze ostaju nepromijenjene',
      other: 'veza ostaje nepromijenjeno',
    })}`,
  nothing: 'Još ništa nije izmijenjeno',
  cancel: 'Otkaži',
  run: 'Promijeni',
  failed: (msg: string) => `Promjena atributa nije uspjela: ${msg}`,
  withErrors: (n: number) =>
    `Atributi su promijenjeni – ${n} ${form(n, {
      one: 'stavku nije bilo moguće promijeniti',
      few: 'stavke nije bilo moguće promijeniti',
      other: 'stavki nije bilo moguće promijeniti',
    })} (pogledajte „Zadaci“)`,
  done: (n: number, skipped: number) =>
    `Promijenjeni su atributi za ${n} ${form(n, { one: 'stavku', few: 'stavke', other: 'stavki' })}${
      skipped === 0
        ? ''
        : ` (${form(skipped, {
            one: `preskočena je ${skipped} veza ili drugi disk`,
            few: `preskočene su ${skipped} veze ili drugi diskovi`,
            other: `preskočeno je ${skipped} veza ili drugih diskova`,
          })})`
    }`,
};
