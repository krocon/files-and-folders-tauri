import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => `${n} elem`;

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Attribútumok módosítása – ${first}` : `Attribútumok módosítása – ${entries(n)}`,
  permissions: 'Jogosultságok',
  who: { owner: 'Tulajdonos', group: 'Csoport', others: 'Mások' } satisfies Record<Who, string>,
  what: { read: 'Olvasás', write: 'Írás', exec: 'Végrehajtás' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Set user ID (setuid)',
    setgid: 'Set group ID (setgid)',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'A setuid/setgid bittel egy program a tulajdonosa vagy a csoportja jogaival fut – csak akkor kapcsolja be, ha tudja, miért.',
  octal: 'Oktális',
  octalHint:
    '3 számjegy (rwx) vagy 4 (setuid/setgid/sticky bittel); üres, amíg az értékek eltérnek',
  octalInvalid: 'Adjon meg 3 vagy 4 számjegyet 0 és 7 között',
  attributes: 'Attribútumok',
  flags: {
    readonly: 'Írásvédett',
    hidden: 'Rejtett',
    system: 'Rendszer',
    archive: 'Archiválandó',
  } satisfies Record<FlagName, string>,
  times: 'Időpontok',
  time: {
    modified: 'Módosítva',
    accessed: 'Utolsó hozzáférés',
    created: 'Létrehozva',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Időpont módosítása: ${what}`,
  now: 'Most',
  at: 'Dátum és idő',
  timeInvalid: 'Adjon meg érvényes dátumot és időt',
  recursive: 'A kijelölt mappák tartalmának módosítása is',
  applyTo: 'Alkalmazás erre',
  applyToOptions: {
    all: 'Fájlok és mappák',
    files: 'Csak fájlok',
    dirs: 'Csak mappák',
  },
  mixedHint: 'A kötőjel azt jelenti, hogy a kijelölt elemek eltérnek – ez így marad.',
  loading: 'Az aktuális értékek beolvasása…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' a mappák tartalmával' : ''} · ${changes} módosítás`,
  links: (n: number) => `${n} hivatkozás változatlan marad`,
  nothing: 'Még nincs módosítás',
  cancel: 'Mégse',
  run: 'Módosítás',
  failed: (msg: string) => `Az attribútumok módosítása nem sikerült: ${msg}`,
  withErrors: (n: number) =>
    `Attribútumok módosítva – ${entries(n)} nem volt módosítható (lásd: Feladatok)`,
  done: (n: number, skipped: number) =>
    `Attribútumok módosítva: ${entries(n)}${
      skipped === 0 ? '' : ` (${skipped} hivatkozás vagy másik meghajtó kihagyva)`
    }`,
};
