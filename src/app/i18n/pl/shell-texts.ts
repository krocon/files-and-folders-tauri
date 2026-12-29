import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SHELL_EN } from '../../features/shell/shell-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty paska powłoki (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Powłoka',
  input: 'Polecenie powłoki',
  placeholder: 'Wpisz polecenie powłoki',
  placeholderArchive: 'Niedostępne wewnątrz archiwum',
  placeholderNoFolder: 'Ten panel nie pokazuje żadnego folderu',
  placeholderDisabled: 'Pasek powłoki jest wyłączony w ustawieniach',
  suggestions: 'Polecenia z historii',
  output: 'Wyjście powłoki',
  stop: 'Zatrzymaj',
  stopTitle: 'Zatrzymaj polecenie (Esc)',
  copy: 'Kopiuj',
  copyTitle: 'Kopiuj wyjście',
  clear: 'Wyczyść',
  clearTitle: 'Wyczyść wyjście',
  collapse: 'Ukryj wyjście',
  expand: 'Pokaż wyjście',
  resize: 'Wysokość wyjścia powłoki',
  running: 'działa…',
  interactiveHint:
    'Programy interaktywne (vim, ssh, top) wymagają terminala: Otwórz terminal tutaj.',
  trimmed: '… starsze wiersze zostały usunięte',
  dropped: (kb) => `… pominięto ${kb} KB wyjścia`,
  exitCode: (code) => `Kod wyjścia ${code}`,
  signal: (sig) => `Zakończono sygnałem ${sig}`,
  cancelled: 'Anulowano',
  stillRunning: 'Polecenie nadal działa – Esc je anuluje.',
  finished: (code) =>
    code === 0 || code === null
      ? 'Polecenie zakończone.'
      : `Polecenie zakończone z kodem wyjścia ${code}.`,
  copied: 'Skopiowano wyjście.',
  loginEnvUnavailable: (reason) =>
    `Nie udało się odczytać PATH powłoki logowania (${reason}); używany jest PATH aplikacji oraz standardowe lokalizacje. Ustawienia → Powłoka.`,
  loginEnvReasons: {
    timeout: 'brak odpowiedzi w ciągu 10 s',
    noEof:
      'powłoka zakończyła działanie, ale uruchomiony przez nią program utrzymuje wyjście otwarte',
    exitStatus: 'powłoka zakończyła się błędem przed wypisaniem swojego środowiska',
    incomplete: 'powłoka zakończyła działanie przed wypisaniem swojego środowiska',
    noPath: 'jej środowisko nie zawiera zmiennej PATH',
    spawn: 'nie udało się uruchomić powłoki',
    tooLarge: 'zbyt dużo danych wyjściowych',
    notPosix: 'brak powłoki POSIX',
    unknown: 'nieznana przyczyna',
  },
  loginModes: {
    login: 'powłoka logowania',
    loginInteractive: 'powłoka logowania z .zshrc/.bashrc',
  },
  loginStatusOff: 'PATH logowania: wyłączony (Ustawienia → Powłoka).',
  loginStatusNotPosix: 'PATH logowania: nieużywany w tym systemie.',
  loginStatusRunning: (shell) => `PATH logowania: odpytywanie ${shell} …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `PATH logowania: odczytano z ${shell} (${mode}) w ${ms} ms, ${entries} ${pl(entries, 'wpis', 'wpisy', 'wpisów')}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `PATH logowania: nie odczytano z ${shell} (${mode}): ${reason}, po ${ms} ms. Polecenia używają PATH aplikacji oraz standardowych lokalizacji.`,
};
