import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { changes as changeCount, counted, entries, entriesAcc, entriesGen } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) =>
    n === 1 ? `Spremeni atribute – ${first}` : `Spremeni atribute – ${entries(n)}`,
  permissions: 'Dovoljenja',
  who: { owner: 'Lastnik', group: 'Skupina', others: 'Drugi' },
  what: { read: 'Branje', write: 'Pisanje', exec: 'Izvajanje' },
  bitLabel: (who, what) => `${who}: ${what}`,
  special: {
    setuid: 'Nastavi ID uporabnika (setuid)',
    setgid: 'Nastavi ID skupine (setgid)',
    sticky: 'Lepljivi bit (sticky)',
  },
  specialWarning:
    'Setuid/setgid dovoli programu, da se izvaja s pravicami svojega lastnika ali skupine – nastavite ga le, če veste, zakaj.',
  octal: 'Osmiško',
  octalHint:
    '3 števke (rwx) ali 4 (s setuid/setgid/sticky); prazno, dokler se vrednosti razlikujejo',
  octalInvalid: 'Vnesite 3 ali 4 števke od 0 do 7',
  attributes: 'Atributi',
  flags: {
    readonly: 'Samo za branje',
    hidden: 'Skrito',
    system: 'Sistemsko',
    archive: 'Arhivsko',
  },
  times: 'Časi',
  time: {
    modified: 'Spremenjeno',
    accessed: 'Zadnji dostop',
    created: 'Ustvarjeno',
  },
  change: (what) => `Spremeni čas: ${what.toLowerCase()}`,
  now: 'Zdaj',
  at: 'Datum in ura',
  timeInvalid: 'Vnesite veljaven datum in uro',
  recursive: 'Spremeni tudi vsebino izbranih map',
  applyTo: 'Uporabi za',
  applyToOptions: {
    all: 'Datoteke in mape',
    files: 'Samo datoteke',
    dirs: 'Samo mape',
  },
  mixedHint: 'Črtica pomeni: izbrani elementi se razlikujejo – to ostane, kot je.',
  loading: 'Branje trenutnih vrednosti…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' z vsebino map' : ''} · ${changeCount(changes)}`,
  links: (n) =>
    counted({
      one: 'povezava ostane nespremenjena',
      two: 'povezavi ostaneta nespremenjeni',
      few: 'povezave ostanejo nespremenjene',
      other: 'povezav ostane nespremenjenih',
    })(n),
  nothing: 'Nič še ni spremenjeno',
  cancel: 'Prekliči',
  run: 'Spremeni',
  failed: (msg) => `Spreminjanje atributov ni uspelo: ${msg}`,
  withErrors: (n) =>
    `Atributi spremenjeni – ${entriesGen(n)} ni bilo mogoče spremeniti (glejte Opravila)`,
  done: (n, skipped) =>
    `Atributi spremenjeni za ${entriesAcc(n)}${
      skipped === 0 ? '' : ` (preskočene povezave ali drugi pogoni: ${skipped})`
    }`,
};
