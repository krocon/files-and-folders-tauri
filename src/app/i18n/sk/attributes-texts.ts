import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entryWordAcc, entryWordGen, form } from './words';

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Zmena atribútov – ${first}` : `Zmena atribútov – ${entries(n)}`,
  permissions: 'Oprávnenia',
  who: { owner: 'Vlastník', group: 'Skupina', others: 'Ostatní' } satisfies Record<Who, string>,
  what: { read: 'Čítanie', write: 'Zápis', exec: 'Spúšťanie' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Nastaviť ID používateľa',
    setgid: 'Nastaviť ID skupiny',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Nastavenie ID používateľa/skupiny umožňuje programu bežať s právami jeho vlastníka alebo skupiny – zapnite ho, iba ak viete prečo.',
  octal: 'Osmičkovo',
  octalHint: '3 číslice (rwx) alebo 4 (so set-ID/sticky); prázdne, kým sa hodnoty líšia',
  octalInvalid: 'Zadajte 3 alebo 4 číslice od 0 do 7',
  attributes: 'Atribúty',
  flags: {
    readonly: 'Iba na čítanie',
    hidden: 'Skrytý',
    system: 'Systémový',
    archive: 'Archív',
  } satisfies Record<FlagName, string>,
  times: 'Časy',
  time: {
    modified: 'Čas úpravy',
    accessed: 'Čas prístupu',
    created: 'Čas vytvorenia',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Zmeniť ${what.toLowerCase()}`,
  now: 'Teraz',
  at: 'Dátum a čas',
  timeInvalid: 'Zadajte platný dátum a čas',
  recursive: 'Zmeniť aj obsah vybraných priečinkov',
  applyTo: 'Použiť na',
  applyToOptions: {
    all: 'Súbory a priečinky',
    files: 'Iba súbory',
    dirs: 'Iba priečinky',
  },
  mixedHint: 'Pomlčka znamená: vybrané položky sa líšia – táto hodnota zostane, ako je.',
  loading: 'Načítavajú sa aktuálne hodnoty…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' vrátane obsahu priečinkov' : ''} · ${changes} ${form(changes, {
      one: 'zmena',
      few: 'zmeny',
      other: 'zmien',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, {
      one: 'odkaz zostane nezmenený',
      few: 'odkazy zostanú nezmenené',
      other: 'odkazov zostane nezmenených',
    })}`,
  nothing: 'Zatiaľ sa nič nezmenilo',
  cancel: 'Zrušiť',
  run: 'Zmeniť',
  failed: (msg: string) => `Zmena atribútov zlyhala: ${msg}`,
  withErrors: (n: number) =>
    `Atribúty zmenené – ${n} ${entryWordAcc(n)} sa nepodarilo zmeniť (pozrite Úlohy)`,
  done: (n: number, skipped: number) =>
    `Atribúty ${n} ${entryWordGen(n)} zmenené${
      skipped === 0
        ? ''
        : ` (${form(skipped, {
            one: 'preskočený',
            few: 'preskočené',
            other: 'preskočených',
          })} ${skipped} ${form(skipped, {
            one: 'odkaz alebo iný disk',
            few: 'odkazy alebo iné disky',
            other: 'odkazov alebo iných diskov',
          })})`
    }`,
};
