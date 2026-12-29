import type { PartialTranslation } from '../../core/i18n/i18n';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty okna „Pobierz z adresów URL” (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Pobierz z adresów URL',
  searching: 'Szukanie yt-dlp, ffmpeg i środowiska uruchomieniowego JavaScript…',
  target: 'Cel',
  left: 'Lewy',
  right: 'Prawy',
  activePanel: 'aktywny panel',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'brak folderu',
    result: 'karta wyników – nie jest folderem',
    archive: 'wewnątrz archiwum – niemożliwe',
    server: 'na serwerze – niemożliwe',
  },
  noTarget: 'Żadna ze stron nie pokazuje lokalnego folderu.',
  urls: 'Adresy URL (po jednym w wierszu)',
  paste: 'Wklej ze schowka',
  pasted: (n) =>
    n === 0
      ? 'Schowek nie zawiera żadnych nowych adresów http(s).'
      : `Dodano ${n} ${pl(n, 'adres', 'adresy', 'adresów')} ze schowka.`,
  pasteFailed: 'Nie udało się odczytać schowka – wklej bezpośrednio do pola.',
  startHint: (key) => `Enter zaczyna tu nowy wiersz; ${key} rozpoczyna pobieranie.`,
  count: (n) => `${n} ${pl(n, 'adres URL', 'adresy URL', 'adresów URL')}`,
  invalid: (n) => `${n} ${pl(n, 'nieprawidłowy', 'nieprawidłowe', 'nieprawidłowych')}`,
  duplicates: (n) => `${n} ${pl(n, 'powtórzony', 'powtórzone', 'powtórzonych')}`,
  tooMany: (max) => `więcej niż ${max} – reszta zostanie pominięta`,
  line: (n, reason) => `wiersz ${n}: ${reason}`,
  moreLines: (n) => `i jeszcze ${n}`,
  urlReason: {
    invalid: 'nie jest adresem',
    scheme: 'tylko http i https',
    noHost: 'brak nazwy hosta',
    credentials: 'nazwa użytkownika lub hasło w adresie',
    tooLong: 'zbyt długi',
  },
  preset: 'Szablon',
  presets: {
    best: 'Najlepsze wideo',
    video1080mp4: 'Wideo do 1080p (mp4)',
    audioMp3: 'Tylko dźwięk (mp3)',
    audioBest: 'Tylko dźwięk (oryginał, m4a/opus)',
  },
  presetCustom: '(własny wybór)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Ten szablon sam określa format i jakość.',
  presetGone: 'Tego szablonu nie ma już w url-download.json.',
  presetProblems: (n, file) =>
    `Odrzucono ${n} ${pl(n, 'szablon', 'szablony', 'szablonów')} w ${file}:`,
  presetReason: (id, reason, option) => `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'nieprawidłowe id',
    label: 'brak etykiety',
    duplicate: 'powtórzone id',
    tooManyArgs: 'zbyt wiele argumentów',
    notAllowed: 'niedozwolona opcja',
    missingValue: 'brak wartości',
    badValue: 'niedozwolona wartość',
    unexpectedValue: 'nie przyjmuje wartości',
  },
  presetFileBroken: 'Nie udało się odczytać url-download.json; plik odłożono na bok.',
  content: 'Zawartość',
  video: 'Wideo',
  audioOnly: 'tylko dźwięk',
  maxHeight: 'Maksymalnie',
  anyHeight: 'dowolna',
  height: (h) => `${h}p`,
  container: 'Kontener',
  containerAuto: 'jak dostarczono',
  containerPrefer: (name) => `${name} (preferowany)`,
  audio: 'Dźwięk',
  audioBest: 'oryginał',
  template: 'Nazwa pliku',
  templateFields: 'Pola dla nazwy',
  templateHelp:
    'Pola: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Długi tytuł skrócisz przez %(title).100B.',
  example: (name) => `np. „${name}”`,
  templateReason: {
    empty: 'Szablon jest pusty.',
    tooLong: 'Szablon jest zbyt długi.',
    separator: 'Bez „/” ani „\\” – pliki zawsze trafiają do folderu docelowego.',
    escape:
      'Bez „..”, „~”, „$”, „:” i bez początkowego „-” – plik musi pozostać w folderze docelowym.',
    character: 'Znak niedozwolony w nazwach plików.',
    field: 'Znak „%”, który nie jest polem takim jak %(title)s.',
    extension: 'Szablon musi kończyć się na .%(ext)s (z nazwą przed nim).',
  },
  playlist: 'Playlista',
  playlistNo: 'tylko wideo z adresu URL',
  playlistYes: 'cała playlista',
  playlistSubfolder: 'osobny folder na każdą playlistę',
  extras: 'Dodatki',
  subtitles: 'Napisy',
  subLangs: 'Języki napisów',
  subLangsBad: 'Języki takie jak „en” lub „pl,en”.',
  embedThumbnail: 'Osadź miniaturę',
  embedMetadata: 'Osadź metadane',
  overwrite: 'Nadpisz istniejące pliki',
  login: 'Logowanie',
  cookies: 'Ciasteczka z przeglądarki',
  cookiesNone: 'brak',
  cookiesHint:
    'yt-dlp odczytuje ciasteczka tej przeglądarki, aby pobrać treści wymagające logowania. System może poprosić o dostęp do pęku kluczy.',
  needsFfmpeg: 'wymaga ffmpeg',
  noFfmpeg: 'Nie znaleziono ffmpeg: „tylko dźwięk”, mp4/mkv oraz osadzanie są wyłączone.',
  noJsRuntime: 'Nie znaleziono środowiska JavaScript (deno ani node) – YouTube go wymaga.',
  jsTooOld: (name, version) =>
    `${name} ${version} jest zbyt stare dla yt-dlp – YouTube wymaga nowszej wersji.`,
  outdated: (version) =>
    `yt-dlp ${version} ma ponad 90 dni – serwisy się zmieniają, zaktualizuj go przez menedżer pakietów.`,
  toolState: {
    ok: 'znaleziono',
    missing: 'nie znaleziono',
    tooOld: 'zbyt stare',
    failed: 'nie uruchamia się',
  },
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Środowisko JavaScript',
  rescan: 'Szukaj ponownie',
  copyCommand: 'Kopiuj polecenie',
  commandCopied: (shell) => `Polecenie dla ${shell} zostało skopiowane do schowka.`,
  commandNotForShell:
    'cmd.exe nie może bezpiecznie przyjąć tego polecenia (rozwija „%…%” nawet w cudzysłowach). Wybierz PowerShell w Ustawienia → Powłoka i skopiuj ponownie – nic nie skopiowano.',
  yourShell: 'Twojej powłoki (sh, zsh, bash)',
  targetByMcp: (client) =>
    `„${client}” otworzył ten folder przez MCP – sprawdź cel przed pobraniem.`,
  missingTitle: 'Nie znaleziono yt-dlp',
  missingIntro:
    'To okno korzysta z programu yt-dlp, który nie jest częścią Files and Folders. Zainstaluj go i wybierz „Szukaj ponownie”:',
  missingFailed: (path) => `Znaleziono yt-dlp, ale nie daje się uruchomić: ${path}`,
  missingConfigured: 'Ścieżka ustawiona dla yt-dlp w ustawieniach nie prowadzi do programu.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / dowolny system (pipx)',
  projectPage: 'Strona projektu',
  missingSetting:
    'Zainstalowano gdzie indziej? Podaj pełną ścieżkę w Ustawienia → Narzędzia → „yt-dlp (Pobierz z adresów URL)”.',
  rights: 'Odpowiadasz za posiadanie prawa do pobierania tych treści.',
  cancel: 'Anuluj',
  start: 'Pobierz',
  started: (n) => `Rozpoczęto pobieranie ${n} ${Math.abs(n) === 1 ? 'adresu URL' : 'adresów URL'}.`,
  done: (files, present) =>
    `Pobieranie zakończone: ${files} ${pl(files, 'plik', 'pliki', 'plików')}${
      present > 0 ? ` (${present} już na dysku)` : ''
    }.`,
  doneWithErrors: (failed) =>
    `Pobieranie zakończone – niepowodzenie dla ${failed} ${Math.abs(failed) === 1 ? 'adresu URL' : 'adresów URL'} (zobacz Zadania).`,
  failed: (reason) => `Pobieranie nie powiodło się: ${reason}`,
  cancelled:
    'Pobieranie anulowane – rozpoczęte pliki pozostają jako .part i zostaną wznowione następnym razem.',
};
