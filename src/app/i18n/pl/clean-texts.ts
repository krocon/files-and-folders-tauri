import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CL_EN } from '../../features/cleanfolders/clean-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const dirs = (n: number) => pl(n, 'folder', 'foldery', 'folderów');
const files = (n: number) => pl(n, 'plik', 'pliki', 'plików');
const entries = (n: number) => pl(n, 'element', 'elementy', 'elementów');

function plPhrase(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/** Polskie teksty okna „Wyczyść foldery” (design 015, 077). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Wyczyść foldery – ${where}`,
  folders: (n) => dirs(n),
  foldersIn: (n, where) => `${dirs(n)} w ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Tylko puste foldery',
    release: 'Pozostałości po wydaniach',
    custom: 'Własny',
  },
  profileHelp: {
    empty: 'Foldery, w których nic nie ma – lub tylko .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Folder zawierający wyłącznie pozostałości po wydaniu (.nfo, .sfv, próbki…) zostanie usunięty w całości. Wszystko inne to zawartość i pozostaje.',
    custom: 'Własne nazwy i wzorce.',
  },
  rules: 'Reguły',
  extras: (names) => `Pliki dodatkowe: ${names}`,
  samples: (shapes, endings) => `Próbki: ${shapes} – tylko wideo (${endings})`,
  loosened: 'szersze niż domyślne',
  junkMax: 'Pliki dodatkowe wg wzorca do (MiB)',
  sampleMax: 'Próbki do (MiB)',
  junkDirs: 'Także foldery z samymi plikami dodatkowymi obok zawartości (Sample/ obok filmu)',
  emptyDirs: 'Usuń puste foldery',
  junk: 'Traktuj jako puste foldery zawierające wyłącznie',
  junkField: 'Nazwy lub wzorce zbędnych plików, np. *.nfo (oddzielone ;)',
  patterns: 'Usuń pliki pasujące do',
  patternsField: 'Wzorce nazw plików (* i ?, oddzielone ;)',
  listLabel: 'Foldery',
  colFolder: 'Folder',
  colVerdict: 'Ocena',
  colRemoves: 'Usuwa',
  colKeeps: 'Zostawia',
  verdict: {
    residue: 'pozostałość',
    partial: 'częściowo',
    keep: 'zostaje',
  },
  counts: (d, f, size) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    n === 1
      ? `próbka większa niż ${limit}`
      : `${pl(n, 'próbka większa', 'próbki większe', 'próbek większych')} niż ${limit}`,
  tooLarge: (n, limit) =>
    `${pl(
      n,
      'plik dodatkowy większy',
      'pliki dodatkowe większe',
      'plików dodatkowych większych',
    )} niż ${limit}`,
  hiddenFiles: (n) => pl(n, 'ukryty element', 'ukryte elementy', 'ukrytych elementów'),
  links: (n) => pl(n, 'dowiązanie', 'dowiązania', 'dowiązań'),
  blocked: (n) =>
    pl(
      n,
      'element, którego nie można sprawdzić',
      'elementy, których nie można sprawdzić',
      'elementów, których nie można sprawdzić',
    ),
  junkKept: (n) =>
    plPhrase(
      n,
      '1 plik dodatkowy zostaje obok zawartości',
      `${n} pliki dodatkowe zostają obok zawartości`,
      `${n} plików dodatkowych zostaje obok zawartości`,
    ),
  onlyExtras: (n) => `tylko ${pl(n, 'plik dodatkowy', 'pliki dodatkowe', 'plików dodatkowych')}`,
  danger: {
    root: 'katalog główny dysku lub woluminu nigdy nie jest usuwany',
    home: 'Twój folder domowy nigdy nie jest usuwany',
    system: 'folder systemowy nigdy nie jest usuwany',
  },
  linkedRoot: 'osiągnięty przez dowiązanie – nigdy nie jest usuwany w całości',
  ownFolder: 'sam folder otwarty w panelu pozostaje',
  incomplete: 'nie przeszukano w całości',
  empty: 'pusty',
  details: (name) => `Szczegóły – ${name}`,
  detailsNone: 'Szczegóły',
  colWhat: 'Co',
  colEntry: 'Element',
  colInfo: 'Dlaczego',
  goes: 'do usunięcia',
  stays: 'zostaje',
  wholeFolder: '(sam folder)',
  kindDir: 'folder',
  kindFile: 'plik',
  emptyDir: 'pusty folder',
  matchesPattern: 'pasuje do wzorca usuwania',
  junkInside: (n, size) =>
    `zawiera ${pl(n, 'plik dodatkowy', 'pliki dodatkowe', 'plików dodatkowych')} (${size})`,
  keepReason: {
    content: 'zawartość',
    tooLarge: (limit) => `plik dodatkowy większy niż ${limit}`,
    sampleTooLarge: (limit) => `próbka większa niż ${limit}`,
    hidden: 'ukryty – nigdy nie ruszany',
    link: 'dowiązanie – nigdy nie jest śledzone',
    unreadable: 'nieczytelny',
    otherFs: 'inny system plików',
    special: 'plik specjalny',
    package: 'pakiet – nigdy nie otwierany',
  },
  moreKept: (n) => `… i jeszcze ${entries(n)}`,
  keysHelp: 'Spacja zaznacza lub odznacza folder · ↑ ↓ nawigacja · Enter czyści',
  activeRow: (name, verdict, selected) => `${name}: ${verdict}${selected ? ', zaznaczony' : ''}`,
  scanning: 'Wyszukiwanie…',
  sum: (roots, d, f, size) =>
    `${plPhrase(
      roots,
      '1 folder zostanie wyczyszczony',
      `${roots} foldery zostaną wyczyszczone`,
      `${roots} folderów zostanie wyczyszczonych`,
    )} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    plPhrase(
      n,
      '1 zaznaczony plik zostanie pominięty',
      `${n} zaznaczone pliki zostaną pominięte`,
      `${n} zaznaczonych plików zostanie pominiętych`,
    ),
  unreadable: (n) => pl(n, 'folder nieczytelny', 'foldery nieczytelne', 'folderów nieczytelnych'),
  truncated: 'Wyszukiwanie osiągnęło limit – dla reszty wybierz mniejszy folder',
  nothing: 'Nic do usunięcia',
  noneSelected: 'Nie wybrano żadnego folderu',
  tryRelease:
    'Foldery nie są puste. Jeśli zawierają tylko pozostałości, takie jak pliki .nfo lub próbki, wypróbuj profil „Pozostałości po wydaniach”.',
  tryReleaseButton: 'Pozostałości po wydaniach',
  mode: 'Usuń',
  trash: 'do kosza',
  permanent: 'trwale',
  cancel: 'Anuluj',
  delete: 'Wyczyść',
  deletePermanent: 'Usuń trwale',
  noFolder: 'Ten panel nie pokazuje żadnego folderu',
  failed: (msg) => `Czyszczenie nie powiodło się: ${msg}`,
  withErrors: (n) =>
    `Czyszczenie zakończone – ${plPhrase(
      n,
      '1 element pozostał na miejscu',
      `${n} elementy pozostały na miejscu`,
      `${n} elementów pozostało na miejscu`,
    )}`,
  doneTrash: (n, size) => `Wyczyszczono ${entries(n)} – przeniesiono ${size} do kosza`,
  donePermanent: (n, size) => `Wyczyszczono ${entries(n)} – zwolniono ${size}`,
};
