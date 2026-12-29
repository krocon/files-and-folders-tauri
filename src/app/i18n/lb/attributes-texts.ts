import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Attributer änneren – ${first}` : `Attributer änneren – ${entries(n)}`,
  permissions: 'Rechter',
  who: { owner: 'Besëtzer', group: 'Grupp', others: 'Anerer' } satisfies Record<Who, string>,
  what: { read: 'Liesen', write: 'Schreiwen', exec: 'Ausféieren' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'User-ID setzen',
    setgid: 'Gruppen-ID setzen',
    sticky: 'Sticky-Bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Mat „User-/Gruppen-ID setzen“ leeft e Programm mat de Rechter vu sengem Besëtzer oder senger Grupp – setzt dat nëmmen, wann Dir wësst firwat.',
  octal: 'Oktal',
  octalHint:
    '3 Zifferen (rwx) oder 4 (mat Set-ID/Sticky); eidel, soulaang d’Wäerter ënnerschiddlech sinn',
  octalInvalid: 'Gitt 3 oder 4 Ziffere vun 0 bis 7 an',
  attributes: 'Attributer',
  flags: {
    readonly: 'Schreifgeschützt',
    hidden: 'Verstoppt',
    system: 'System',
    archive: 'Archiv',
  } satisfies Record<FlagName, string>,
  times: 'Zäiten',
  time: {
    modified: 'Geännert',
    accessed: 'Leschten Zougrëff',
    created: 'Ugeluecht',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Zäit änneren: ${what}`,
  now: 'Elo',
  at: 'Datum an Auerzäit',
  timeInvalid: 'Gitt e valabelen Datum an eng valabel Auerzäit an',
  recursive: 'Och den Inhalt vun den ausgewielten Dossieren änneren',
  applyTo: 'Uwenden op',
  applyToOptions: {
    all: 'Fichieren an Dossieren',
    files: 'Nëmme Fichieren',
    dirs: 'Nëmmen Dossieren',
  },
  mixedHint:
    'E Stréch bedeit: déi ausgewielt Elementer sinn ënnerschiddlech – dat bleift, wéi et ass.',
  loading: 'Déi aktuell Wäerter gi gelies…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' mam Inhalt vun den Dossieren' : ''} · ${
      changes === 1 ? '1 Ännerung' : `${changes} Ännerungen`
    }`,
  links: (n: number) => (n === 1 ? '1 Link bleift onverännert' : `${n} Linke bleiwen onverännert`),
  nothing: 'Nach näischt geännert',
  cancel: 'Ofbriechen',
  run: 'Änneren',
  failed: (msg: string) => `D’Attributer konnten net geännert ginn: ${msg}`,
  withErrors: (n: number) =>
    `Attributer geännert – ${entries(n)} ${n === 1 ? 'konnt' : 'konnten'} net geännert ginn (kuckt bei „Aufgaben“)`,
  done: (n: number, skipped: number) =>
    `Attributer vun ${entries(n)} geännert${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 Link oder anert Lafwierk iwwersprongen)'
          : ` (${skipped} Linken oder aner Lafwierker iwwersprongen)`
    }`,
};
