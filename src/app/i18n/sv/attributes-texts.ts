import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => `${n} objekt`;

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Ändra attribut – ${first}` : `Ändra attribut – ${entries(n)}`,
  permissions: 'Behörigheter',
  who: { owner: 'Ägare', group: 'Grupp', others: 'Övriga' } satisfies Record<Who, string>,
  what: { read: 'Läsa', write: 'Skriva', exec: 'Köra' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Ange användar-ID',
    setgid: 'Ange grupp-ID',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Med Ange användar-/grupp-ID körs ett program med ägarens eller gruppens rättigheter – aktivera det bara om du vet varför.',
  octal: 'Oktalt',
  octalHint:
    '3 siffror (rwx) eller 4 (med användar-/grupp-ID eller sticky); tomt när värdena skiljer sig åt',
  octalInvalid: 'Ange 3 eller 4 siffror från 0 till 7',
  attributes: 'Attribut',
  flags: {
    readonly: 'Skrivskyddad',
    hidden: 'Dold',
    system: 'System',
    archive: 'Arkiv',
  } satisfies Record<FlagName, string>,
  times: 'Tider',
  time: {
    modified: 'Ändrad',
    accessed: 'Senaste åtkomst',
    created: 'Skapad',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Ändra tiden för ”${what}”`,
  now: 'Nu',
  at: 'Datum och tid',
  timeInvalid: 'Ange ett giltigt datum och en giltig tid',
  recursive: 'Ändra även innehållet i valda mappar',
  applyTo: 'Gäller för',
  applyToOptions: {
    all: 'Filer och mappar',
    files: 'Endast filer',
    dirs: 'Endast mappar',
  },
  mixedHint: 'Ett streck betyder att de valda objekten skiljer sig åt – värdet lämnas som det är.',
  loading: 'Läser de nuvarande värdena…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' med mappinnehåll' : ''} · ${
      changes === 1 ? '1 ändring' : `${changes} ändringar`
    }`,
  links: (n: number) => (n === 1 ? '1 länk ändras inte' : `${n} länkar ändras inte`),
  nothing: 'Inget ändrat än',
  cancel: 'Avbryt',
  run: 'Ändra',
  failed: (msg: string) => `Det gick inte att ändra attributen: ${msg}`,
  withErrors: (n: number) =>
    `Attributen har ändrats – ${entries(n)} kunde inte ändras (se Uppgifter)`,
  done: (n: number, skipped: number) =>
    `Attributen för ${entries(n)} har ändrats${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 länk eller annan enhet hoppades över)'
          : ` (${skipped} länkar eller andra enheter hoppades över)`
    }`,
};
