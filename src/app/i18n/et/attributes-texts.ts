import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 kirje' : `${n} kirjet`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) => `Atribuutide muutmine – ${n === 1 ? first : entries(n)}`,
  permissions: 'Õigused',
  who: { owner: 'Omanik', group: 'Rühm', others: 'Teised' } satisfies Record<Who, string>,
  what: { read: 'Lugemine', write: 'Kirjutamine', exec: 'Käivitamine' } satisfies Record<
    What,
    string
  >,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Määra kasutaja ID',
    setgid: 'Määra rühma ID',
    sticky: 'Kleepbitt',
  } satisfies Record<Special, string>,
  specialWarning:
    'Kasutaja/rühma ID määramine laseb programmil töötada selle omaniku või rühma õigustes – määrake see ainult siis, kui teate, milleks.',
  octal: 'Kaheksandkujul',
  octalHint:
    '3 numbrit (rwx) või 4 (koos ID määramise/kleepbitiga); tühi, kui väärtused on erinevad',
  octalInvalid: 'Sisestage 3 või 4 numbrit vahemikus 0–7',
  attributes: 'Atribuudid',
  flags: {
    readonly: 'Kirjutuskaitstud',
    hidden: 'Peidetud',
    system: 'Süsteemne',
    archive: 'Arhiiv',
  } satisfies Record<FlagName, string>,
  times: 'Ajad',
  time: {
    modified: 'Muutmisaeg',
    accessed: 'Avamisaeg',
    created: 'Loomisaeg',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Muuda: ${what.toLowerCase()}`,
  now: 'Praegu',
  at: 'Kuupäev ja kellaaeg',
  timeInvalid: 'Sisestage kehtiv kuupäev ja kellaaeg',
  recursive: 'Muuda ka valitud kaustade sisu',
  applyTo: 'Rakenda',
  applyToOptions: {
    all: 'Failidele ja kaustadele',
    files: 'Ainult failidele',
    dirs: 'Ainult kaustadele',
  },
  mixedHint: 'Kriips tähendab: valitud kirjed erinevad – see jääb nii, nagu on.',
  loading: 'Praeguste väärtuste lugemine…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' koos kaustade sisuga' : ''} · ${
      changes === 1 ? '1 muudatus' : `${changes} muudatust`
    }`,
  links: (n: number) => (n === 1 ? '1 link jääb muutmata' : `${n} linki jääb muutmata`),
  nothing: 'Midagi pole veel muudetud',
  cancel: 'Loobu',
  run: 'Muuda',
  failed: (msg: string) => `Atribuutide muutmine nurjus: ${msg}`,
  withErrors: (n: number) =>
    `Atribuudid on muudetud – muuta ei saanud ${n === 1 ? '1 kirjet' : entries(n)} (vt tegumite loendit)`,
  done: (n: number, skipped: number) =>
    `Atribuudid on muudetud: ${entries(n)}${
      skipped === 0 ? '' : ` (vahele jäetud linke või teisi draive: ${skipped})`
    }`,
};
