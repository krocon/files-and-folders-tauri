import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

/** Texty dialogu pro změnu atributů. */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Změnit atributy – ${first}` : `Změnit atributy – ${entries(n)}`,
  permissions: 'Oprávnění',
  who: { owner: 'Vlastník', group: 'Skupina', others: 'Ostatní' } satisfies Record<Who, string>,
  what: { read: 'Čtení', write: 'Zápis', exec: 'Spouštění' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Nastavit ID uživatele (setuid)',
    setgid: 'Nastavit ID skupiny (setgid)',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'S nastaveným ID uživatele/skupiny běží program s právy svého vlastníka nebo skupiny – nastavte ho, jen pokud víte proč.',
  octal: 'Osmičkově',
  octalHint: '3 číslice (rwx) nebo 4 (se set-ID/sticky); prázdné, dokud se hodnoty liší',
  octalInvalid: 'Zadejte 3 nebo 4 číslice od 0 do 7',
  attributes: 'Atributy',
  flags: {
    readonly: 'Jen pro čtení',
    hidden: 'Skrytý',
    system: 'Systémový',
    archive: 'Archivovat',
  } satisfies Record<FlagName, string>,
  times: 'Časy',
  time: {
    modified: 'Změněno',
    accessed: 'Poslední přístup',
    created: 'Vytvořeno',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Změnit čas „${what}“`,
  now: 'Nyní',
  at: 'Datum a čas',
  timeInvalid: 'Zadejte platné datum a čas',
  recursive: 'Změnit i obsah vybraných složek',
  applyTo: 'Použít na',
  applyToOptions: {
    all: 'Soubory a složky',
    files: 'Jen soubory',
    dirs: 'Jen složky',
  },
  mixedHint: 'Pomlčka znamená: vybrané položky se liší – tato hodnota zůstane beze změny.',
  loading: 'Načítání současných hodnot…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' včetně obsahu složek' : ''} · ${changes} ${form(changes, { one: 'změna', few: 'změny', other: 'změn' })}`,
  links: (n: number) =>
    `${n} ${form(n, { one: 'odkaz zůstane', few: 'odkazy zůstanou', other: 'odkazů zůstane' })} beze změny`,
  nothing: 'Zatím žádná změna',
  cancel: 'Zrušit',
  run: 'Změnit',
  failed: (msg: string) => `Změna atributů se nezdařila: ${msg}`,
  withErrors: (n: number) => `Atributy změněny – ${entriesAcc(n)} se změnit nepodařilo (viz Úlohy)`,
  done: (n: number, skipped: number) =>
    `Atributy změněny (${entries(n)})${
      skipped === 0
        ? ''
        : `, ${form(skipped, { one: 'přeskočen', few: 'přeskočeny', other: 'přeskočeno' })} ${skipped} ${form(skipped, { one: 'odkaz nebo jiný disk', few: 'odkazy nebo jiné disky', other: 'odkazů nebo jiných disků' })}`
    }`,
};
