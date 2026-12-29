import type { PartialTranslation } from '../../core/i18n/i18n';
import type { AT_EN } from '../../features/attributes/attributes-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const entries = (n: number) => pl(n, 'element', 'elementy', 'elementów');
const entriesGen = (n: number) => (n === 1 ? '1 elementu' : `${n} elementów`);

function plLinks(n: number): string {
  if (n === 1) return '1 dowiązanie pozostaje bez zmian';
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${n} dowiązania pozostają bez zmian`;
  }
  return `${n} dowiązań pozostaje bez zmian`;
}

function plSkipped(n: number): string {
  if (n === 0) return '';
  if (n === 1) return ' (pominięto 1 dowiązanie lub inny dysk)';
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return ` (pominięto ${n} dowiązania lub inne dyski)`;
  }
  return ` (pominięto ${n} dowiązań lub innych dysków)`;
}

/** Polskie teksty okna „Zmień atrybuty” (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) => (n === 1 ? `Zmień atrybuty – ${first}` : `Zmień atrybuty – ${entries(n)}`),
  permissions: 'Uprawnienia',
  who: { owner: 'Właściciel', group: 'Grupa', others: 'Inni' },
  what: { read: 'Odczyt', write: 'Zapis', exec: 'Wykonywanie' },
  bitLabel: (who, what) => `${who}: ${what}`,
  special: { setuid: 'Set user ID', setgid: 'Set group ID', sticky: 'Bit sticky' },
  specialWarning:
    'Set user/group ID pozwala uruchamiać program z uprawnieniami jego właściciela lub grupy – ustawiaj tylko wtedy, gdy wiesz dlaczego.',
  octal: 'Ósemkowo',
  octalHint: '3 cyfry (rwx) lub 4 (z set-ID/sticky); puste, gdy wartości się różnią',
  octalInvalid: 'Wpisz 3 lub 4 cyfry od 0 do 7',
  attributes: 'Atrybuty',
  flags: {
    readonly: 'Tylko do odczytu',
    hidden: 'Ukryty',
    system: 'Systemowy',
    archive: 'Archiwalny',
  },
  times: 'Czasy',
  time: { modified: 'Zmodyfikowano', accessed: 'Ostatni dostęp', created: 'Utworzono' },
  change: (what) => `Zmień czas „${what}”`,
  now: 'Teraz',
  at: 'Data i godzina',
  timeInvalid: 'Wpisz prawidłową datę i godzinę',
  recursive: 'Zmień również zawartość zaznaczonych folderów',
  applyTo: 'Zastosuj do',
  applyToOptions: {
    all: 'Pliki i foldery',
    files: 'Tylko pliki',
    dirs: 'Tylko foldery',
  },
  mixedHint: 'Kreska oznacza, że zaznaczone elementy się różnią – to pole pozostaje bez zmian.',
  loading: 'Odczytywanie bieżących wartości…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' wraz z zawartością folderów' : ''} · ${pl(
      changes,
      'zmiana',
      'zmiany',
      'zmian',
    )}`,
  links: (n) => plLinks(n),
  nothing: 'Jeszcze nic nie zmieniono',
  cancel: 'Anuluj',
  run: 'Zmień',
  failed: (msg) => `Zmiana atrybutów nie powiodła się: ${msg}`,
  withErrors: (n) => `Atrybuty zmienione – nie udało się zmienić ${entriesGen(n)} (zobacz Zadania)`,
  done: (n, skipped) => `Zmieniono atrybuty ${entriesGen(n)}${plSkipped(skipped)}`,
};
