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
    n === 1 ? `Keisti atributus – ${first}` : `Keisti atributus – ${entries(n)}`,
  permissions: 'Teisės',
  who: { owner: 'Savininkas', group: 'Grupė', others: 'Kiti' } satisfies Record<Who, string>,
  what: { read: 'Skaityti', write: 'Rašyti', exec: 'Vykdyti' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Nustatyti naudotojo ID (setuid)',
    setgid: 'Nustatyti grupės ID (setgid)',
    sticky: 'Lipnusis bitas (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Naudotojo / grupės ID nustatymas leidžia programai veikti su jos savininko arba grupės teisėmis – nustatykite tik žinodami, kam to reikia.',
  octal: 'Aštuntainis',
  octalHint: '3 skaitmenys (rwx) arba 4 (su set-ID/sticky); tuščia, kol reikšmės skiriasi',
  octalInvalid: 'Įveskite 3 arba 4 skaitmenis nuo 0 iki 7',
  attributes: 'Atributai',
  flags: {
    readonly: 'Tik skaityti',
    hidden: 'Paslėptas',
    system: 'Sisteminis',
    archive: 'Archyvinis',
  } satisfies Record<FlagName, string>,
  times: 'Laikas',
  time: {
    modified: 'Pakeista',
    accessed: 'Paskutinė prieiga',
    created: 'Sukurta',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Keisti laiką „${what.toLowerCase()}“`,
  now: 'Dabar',
  at: 'Data ir laikas',
  timeInvalid: 'Įveskite tinkamą datą ir laiką',
  recursive: 'Keisti ir pasirinktų aplankų turinį',
  applyTo: 'Taikyti',
  applyToOptions: {
    all: 'Failams ir aplankams',
    files: 'Tik failams',
    dirs: 'Tik aplankams',
  },
  mixedHint: 'Brūkšnys reiškia, kad pasirinktų elementų reikšmės skiriasi – jos nekeičiamos.',
  loading: 'Skaitomos dabartinės reikšmės…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' su aplankų turiniu' : ''} · ${changes} ${form(changes, {
      one: 'pakeitimas',
      few: 'pakeitimai',
      other: 'pakeitimų',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, {
      one: 'nuoroda lieka nepakeista',
      few: 'nuorodos lieka nepakeistos',
      other: 'nuorodų lieka nepakeista',
    })}`,
  nothing: 'Dar niekas nepakeista',
  cancel: 'Atšaukti',
  run: 'Pakeisti',
  failed: (msg: string) => `Atributų pakeisti nepavyko: ${msg}`,
  withErrors: (n: number) =>
    `Atributai pakeisti – ${entriesGen(n)} pakeisti nepavyko (žr. „Užduotys“)`,
  done: (n: number, skipped: number) =>
    `Pakeisti ${entriesGen(n)} atributai${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (praleista 1 nuoroda arba kitas diskas)'
          : ` (praleista nuorodų arba kitų diskų: ${skipped})`
    }`,
};
