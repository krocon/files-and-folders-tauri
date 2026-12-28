import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders as dirs, form, unreadableFolders } from './words';

/** What a release brings along besides its content (.nfo, .sfv …). */
const extras = counted('anexă', 'anexe');
const samples = counted('mostră', 'mostre');

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Curăță dosarele – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} în ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Doar dosare goale',
    release: 'Resturi de release',
    custom: 'Personalizat',
  },
  profileHelp: {
    empty: 'Dosare care nu conțin nimic – sau doar .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Un dosar care conține doar resturile unui release (.nfo, .sfv, mostre …) se șterge cu totul. Orice altceva este conținut și rămâne.',
    custom: 'Nume și modele proprii.',
  },
  rules: 'Reguli',
  extras: (names: string) => `Anexe: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Mostre: ${shapes} – doar videoclipuri (${endings})`,
  loosened: 'mai permisiv decât valorile implicite',
  junkMax: 'Anexe după model până la (MiB)',
  sampleMax: 'Mostre până la (MiB)',
  junkDirs: 'Și dosarele cu doar anexe aflate lângă conținut (Sample/ lângă film)',
  emptyDirs: 'Șterge dosarele goale',
  junk: 'Consideră goale dosarele care conțin doar',
  junkField: 'Nume sau modele de fișiere inutile, de ex. *.nfo (separate prin ;)',
  patterns: 'Șterge fișierele care se potrivesc cu',
  patternsField: 'Modele de nume de fișiere (* și ?, separate prin ;)',
  listLabel: 'Dosare',
  colFolder: 'Dosar',
  colVerdict: 'Verdict',
  colRemoves: 'Șterge',
  colKeeps: 'Rămâne',
  verdict: {
    residue: 'resturi',
    partial: 'parțial',
    keep: 'rămâne',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `mostră mai mare de ${limit}` : `${samples(n)} mai mari de ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${extras(n)} ${form(n, { one: 'mai mare', other: 'mai mari' })} de ${limit}`,
  hiddenFiles: (n: number) => counted('element ascuns', 'elemente ascunse')(n),
  links: (n: number) => counted('legătură', 'legături')(n),
  blocked: (n: number) =>
    counted('element care nu poate fi verificat', 'elemente care nu pot fi verificate')(n),
  junkKept: (n: number) => counted('anexă rămâne lângă conținut', 'anexe rămân lângă conținut')(n),
  onlyExtras: (n: number) => `doar ${extras(n)}`,
  danger: {
    root: 'rădăcina unei unități sau a unui volum nu se șterge niciodată',
    home: 'dosarul personal nu se șterge niciodată',
    system: 'un dosar de sistem nu se șterge niciodată',
  },
  linkedRoot: 'accesat printr-o legătură – nu se șterge niciodată cu totul',
  ownFolder: 'dosarul panoului rămâne',
  incomplete: 'nu a fost parcurs complet',
  empty: 'gol',
  details: (name: string) => `Detalii – ${name}`,
  detailsNone: 'Detalii',
  colWhat: 'Ce',
  colEntry: 'Element',
  colInfo: 'De ce',
  goes: 'se șterge',
  stays: 'rămâne',
  wholeFolder: '(dosarul însuși)',
  kindDir: 'dosar',
  kindFile: 'fișier',
  emptyDir: 'dosar gol',
  matchesPattern: 'se potrivește cu modelul de ștergere',
  junkInside: (n: number, size: string) => `cu ${extras(n)} (${size})`,
  keepReason: {
    content: 'conținut',
    tooLarge: (limit: string) => `anexă mai mare de ${limit}`,
    sampleTooLarge: (limit: string) => `mostră mai mare de ${limit}`,
    hidden: 'ascuns – nu este atins niciodată',
    link: 'legătură – nu este urmată niciodată',
    unreadable: 'necitibil',
    otherFs: 'alt sistem de fișiere',
    special: 'fișier special',
    package: 'pachet – nu este deschis niciodată',
  },
  moreKept: (n: number) => `… și încă ${entries(n)}`,
  keysHelp: 'Spațiu selectează sau deselectează dosarul · ↑ ↓ deplasare · Enter curăță',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', selectat' : ''}`,
  scanning: 'Se caută…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${counted('dosar va fi curățat', 'dosare vor fi curățate')(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    counted('fișier selectat în panou este ignorat', 'fișiere selectate în panou sunt ignorate')(n),
  unreadable: (n: number) => unreadableFolders(n),
  truncated: 'Căutarea s-a oprit la limită – alegeți un dosar mai mic pentru rest',
  nothing: 'Nimic de șters',
  noneSelected: 'Niciun dosar selectat',
  tryRelease:
    'Dosarele nu sunt goale. Dacă în ele au rămas doar resturi, cum ar fi fișiere .nfo sau mostre, încercați profilul „Resturi de release”.',
  tryReleaseButton: 'Resturi de release',
  mode: 'Ștergere',
  trash: 'în coșul de gunoi',
  permanent: 'definitiv',
  cancel: 'Anulează',
  delete: 'Curăță',
  deletePermanent: 'Șterge definitiv',
  noFolder: 'Acest panou nu afișează niciun dosar',
  failed: (msg: string) => `Curățarea a eșuat: ${msg}`,
  withErrors: (n: number) =>
    `Curățare încheiată – ${entries(n)} ${form(n, { one: 'a rămas pe loc', other: 'au rămas pe loc' })}`,
  doneTrash: (n: number, size: string) =>
    `Curățare încheiată: ${entries(n)} – ${size} în coșul de gunoi`,
  donePermanent: (n: number, size: string) =>
    `Curățare încheiată: ${entries(n)} – spațiu eliberat: ${size}`,
};
