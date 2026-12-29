import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWordDat, form } from './words';

const entries = (n: number) => `${n} atriði`;

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Breyta eigindum – ${first}` : `Breyta eigindum – ${entries(n)}`,
  permissions: 'Heimildir',
  who: { owner: 'Eigandi', group: 'Hópur', others: 'Aðrir' } satisfies Record<Who, string>,
  what: { read: 'Lesa', write: 'Skrifa', exec: 'Keyra' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Setja notandaauðkenni (setuid)',
    setgid: 'Setja hópauðkenni (setgid)',
    sticky: 'Klístraður biti (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Með setuid/setgid keyrir forrit með réttindum eiganda síns eða hóps – stilltu þetta aðeins ef þú veist hvers vegna.',
  octal: 'Áttundakerfi',
  octalHint: '3 tölustafir (rwx) eða 4 (með setuid/setgid/sticky); autt á meðan gildin eru ólík',
  octalInvalid: 'Sláðu inn 3 eða 4 tölustafi frá 0 til 7',
  attributes: 'Eigindi',
  flags: {
    readonly: 'Skrifvarið',
    hidden: 'Falið',
    system: 'Kerfi',
    archive: 'Safnmerki',
  } satisfies Record<FlagName, string>,
  times: 'Tímar',
  time: {
    modified: 'Breytt',
    accessed: 'Opnað',
    created: 'Stofnað',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Breyta tímanum „${what}“`,
  now: 'Núna',
  at: 'Dagsetning og tími',
  timeInvalid: 'Sláðu inn gilda dagsetningu og tíma',
  recursive: 'Breyta líka innihaldi valinna mappa',
  applyTo: 'Gildir um',
  applyToOptions: {
    all: 'Skrár og möppur',
    files: 'Aðeins skrár',
    dirs: 'Aðeins möppur',
  },
  mixedHint: 'Strik þýðir: valin atriði eru ólík – þetta helst óbreytt.',
  loading: 'Les núverandi gildi…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' ásamt innihaldi mappa' : ''} · ${changes} ${form(changes, {
      one: 'breyting',
      other: 'breytingar',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, { one: 'tengill helst óbreyttur', other: 'tenglar haldast óbreyttir' })}`,
  nothing: 'Engu breytt enn',
  cancel: 'Hætta við',
  run: 'Breyta',
  failed: (msg: string) => `Ekki tókst að breyta eigindum: ${msg}`,
  withErrors: (n: number) =>
    `Eigindum breytt – ekki tókst að breyta ${n} ${entryWordDat(n)} (sjá Verk)`,
  done: (n: number, skipped: number) =>
    `Eigindum breytt á ${n} ${entryWordDat(n)}${
      skipped === 0
        ? ''
        : ` (${skipped} ${form(skipped, {
            one: 'tengli eða öðru drifi',
            other: 'tenglum eða öðrum drifum',
          })} sleppt)`
    }`,
};
