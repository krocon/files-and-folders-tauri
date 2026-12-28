import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesGen, form } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Mainīt atribūtus – ${first}` : `Mainīt atribūtus – ${entries(n)}`,
  permissions: 'Atļaujas',
  who: { owner: 'Īpašnieks', group: 'Grupa', others: 'Citi' } satisfies Record<Who, string>,
  what: { read: 'Lasīt', write: 'Rakstīt', exec: 'Izpildīt' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Iestatīt lietotāja ID (setuid)',
    setgid: 'Iestatīt grupas ID (setgid)',
    sticky: 'Sticky bits',
  } satisfies Record<Special, string>,
  specialWarning:
    'Ar iestatītu lietotāja/grupas ID programma darbojas ar sava īpašnieka vai grupas tiesībām – iestatiet to tikai tad, ja zināt, kāpēc.',
  octal: 'Oktālā vērtība',
  octalHint: '3 cipari (rwx) vai 4 (ar set-ID/sticky); tukšs, ja vērtības atšķiras',
  octalInvalid: 'Ievadiet 3 vai 4 ciparus no 0 līdz 7',
  attributes: 'Atribūti',
  flags: {
    readonly: 'Tikai lasāms',
    hidden: 'Slēpts',
    system: 'Sistēmas',
    archive: 'Arhivējams',
  } satisfies Record<FlagName, string>,
  times: 'Laiki',
  time: {
    modified: 'Modificēšana',
    accessed: 'Piekļuve',
    created: 'Izveide',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Mainīt laiku: ${what.toLowerCase()}`,
  now: 'Tagad',
  at: 'Datums un laiks',
  timeInvalid: 'Ievadiet derīgu datumu un laiku',
  recursive: 'Mainīt arī izvēlēto mapju saturu',
  applyTo: 'Attiecas uz',
  applyToOptions: {
    all: 'Failiem un mapēm',
    files: 'Tikai failiem',
    dirs: 'Tikai mapēm',
  },
  mixedHint: 'Domuzīme nozīmē: izvēlētie vienumi atšķiras – šī vērtība netiks mainīta.',
  loading: 'Lasa pašreizējās vērtības…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' ar mapju saturu' : ''} · ${changes} ${form(changes, {
      zero: 'izmaiņu',
      one: 'izmaiņa',
      other: 'izmaiņas',
    })}`,
  links: (n: number) =>
    form(n, { one: `${n} saite netiek mainīta`, other: `${n} saites netiek mainītas` }),
  nothing: 'Vēl nekas nav mainīts',
  cancel: 'Atcelt',
  run: 'Mainīt',
  failed: (msg: string) => `Atribūtus neizdevās mainīt: ${msg}`,
  withErrors: (n: number) =>
    `Atribūti mainīti – ${form(n, {
      one: `${n} vienumu nevarēja mainīt`,
      other: `${n} vienumus nevarēja mainīt`,
    })} (skatiet „Uzdevumi”)`,
  done: (n: number, skipped: number) =>
    `Mainīti ${entriesGen(n)} atribūti${
      skipped === 0
        ? ''
        : form(skipped, {
            one: ` (izlaista ${skipped} saite vai cits disks)`,
            other: ` (izlaistas ${skipped} saites vai citi diski)`,
          })
    }`,
};
