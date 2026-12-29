import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from '../../features/settings/settings-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  if (abs === 1) {
    return one;
  }
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

/** Polskie teksty okna ustawień (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Ustawienia',
  search: 'Szukaj w ustawieniach',
  searchPlaceholder: 'Szukaj w ustawieniach…',
  categories: 'Kategorie',
  results: (n) => `Znaleziono ${n} ${pl(n, 'ustawienie', 'ustawienia', 'ustawień')}`,
  noResults: 'Żadne ustawienie nie pasuje.',
  resetSection: 'Resetuj sekcję',
  resetSectionOf: (name) => `Resetuj sekcję ${name}`,
  close: 'Zamknij',
  changed: 'zmieniono',
  restart: 'Zastosuje się przy następnym uruchomieniu.',
  newTabs: 'Dotyczy nowych kart.',
  cat: {
    general: 'Ogólne',
    view: 'Widok',
    behavior: 'Zachowanie',
    shell: 'Powłoka',
    palette: 'Paleta i indeks',
    mcp: 'MCP (agenci AI)',
    keyboard: 'Klawiatura',
    tools: 'Narzędzia',
    customize: 'Przyciski i typy plików',
    data: 'Dane',
  },
  items: {
    'general.language': {
      label: 'Język',
      help: 'Język interfejsu; daty i liczby dostosowują się do niego.',
      keywords: 'locale deutsch english français español polski русский język',
    },
    'general.startFolder': {
      label: 'Przy uruchomieniu',
      help: 'Co oba panele pokazują po uruchomieniu aplikacji.',
      keywords: 'start uruchomienie folder sesja karty domowy home',
    },
    'general.checkForUpdates': {
      label: 'Automatycznie sprawdzaj aktualizacje',
      help: 'Raz dziennie wysyła jedno zapytanie do GitHuba (bez danych osobowych) i wyświetla wskazówkę, gdy pojawi się nowsza wersja.',
      keywords: 'aktualizacja wersja wydanie nowa github internet siec',
    },
    'general.diskAccessHint': {
      label: 'Wskazówka o pełnym dostępie do dysku (macOS)',
      help: 'Wyświetla wskazówkę, dopóki macOS nadal pyta osobno o każdy chroniony folder. Wskazówka prowadzi do przełącznika w Ustawieniach systemowych.',
      keywords: 'pelny dostep dysk uprawnienia prywatnosc macos dokumenty zezwol',
    },
    'view.sizeFormat': {
      label: 'Rozmiary plików',
      help: 'Binarny (1 KB = 1024 bajty), dziesiętny (1 kB = 1000 bajtów) lub dokładna liczba bajtów.',
      keywords: 'rozmiar bajty bytes kb mb jednostki',
    },
    'view.dateFormat': {
      label: 'Format daty',
      help: 'Jak w Twoim języku albo rok-miesiąc-dzień z godziną (jak w starej wersji).',
      keywords: 'data czas godzina iso format',
    },
    'view.density': {
      label: 'Wysokość wiersza',
      help: 'Zwarta 24 px, normalna 30 px, luźna 34 px (jak w starej wersji).',
      keywords: 'gestosc zwarta kompaktowa wiersz wysokosc',
    },
    'view.sizeBars': {
      label: 'Paski rozmiaru na liście',
      help: 'Delikatny pasek za każdym rozmiarem, rosnący od prawej: największa widoczna pozycja wypełnia kolumnę, pozostałe proporcjonalnie. Foldery dołączają, gdy znany jest ich rozmiar.',
      keywords: 'rozmiar pasek paski wykres proporcja najwiekszy kolumna',
    },
    'view.downloadRows': {
      label: 'Pokazuj pobieranie jako docelowy plik',
      help: 'Gdy „Pobierz z adresów URL” zapisuje plik, lista pokazuje jeden wiersz z jego przyszłą nazwą i postępem – kursywą, bez możliwości zaznaczenia ani użycia. Wył.: lista pokazuje pliki .part i .ytdl z yt-dlp takimi, jakie są.',
      keywords: 'pobieranie download url yt-dlp part ytdl postep pasek',
    },
    'view.folderBrackets': {
      label: 'Foldery w nawiasach kwadratowych',
      help: 'Pokazuje foldery jako [Nazwa] (stara wersja).',
      keywords: 'folder nawiasy nazwa',
    },
    'view.hideExtension': {
      label: 'Nazwy bez rozszerzenia',
      help: 'Rozszerzenie pozostaje widoczne w kolumnie Rozsz.',
      keywords: 'rozszerzenie sufiks nazwa',
    },
    'view.showHidden': {
      label: 'Pokazuj ukryte pliki',
      help: 'Domyślnie dla nowych kart; przełącznik (Ctrl+H / ⌘⇧.) zmienia bieżącą kartę.',
      keywords: 'ukryte kropka pliki',
    },
    'view.menuBar': {
      label: 'Pasek menu',
      help: 'Windows i Linux; po wyłączeniu pasek menu pojawia się w trakcie używania (Alt+M).',
      keywords: 'pasek menu',
    },
    'view.dialogKeys': {
      label: 'Skróty na przyciskach okien dialogowych',
      help: 'Klawisz: skrót po etykiecie (⌘D, Enter, Esc). Podkreślona litera: Alt (⌥ na Macu) + podkreślona litera wybrana z etykiety w bieżącym języku; Enter i Esc działają nadal, a przyciski nieodwracalne zachowują swój klawisz.',
      keywords: 'dialog przycisk skrot klawisz mnemonik podkreslenie alt',
    },
    'view.columns': {
      label: 'Kolumny listy plików',
      help: 'Które kolumny lista pokazuje i w jakiej kolejności, dla obu paneli i wszystkich kart. Także: kliknięcie prawym przyciskiem nagłówka kolumny, menu Widok → Kolumny. Szerokości są zapamiętywane dla każdej karty.',
      keywords: 'kolumny utworzono dostep uprawnienia atrybuty typ kolejnosc ukryj pokaz',
    },
    'view.thumbnailSize': {
      label: 'Widok miniatur: rozmiar kafelka',
      help: 'Szerokość kafelka w pikselach (64–320) w widoku miniatur karty (Widok → Miniatury).',
      keywords: 'miniatury kafelki rozmiar obrazy zdjecia podglad widok',
    },
    'keyboard.layout': {
      label: 'Układ klawiatury',
      help: 'Oznaczenia klawiszy w oknie „Skróty klawiszowe”. Automatycznie: układ jest rozpoznawany po naciskanych klawiszach. Jeśli narysowana klawiatura ma niewłaściwe oznaczenia, wybierz tutaj swój układ.',
      keywords: 'klawiatura uklad qwerty qwertz klawisze oznaczenia',
    },
    'keyboard.showMap': {
      label: 'Pokazuj klawiaturę w oknie skrótów',
      help: 'Narysowana klawiatura nad listą pokazuje, co robi każdy klawisz. Wymaga okna o rozmiarze co najmniej 1000 × 700 pikseli.',
      keywords: 'klawiatura rysunek mapa klawisze skroty',
    },
    'folderMenu.recentOrder': {
      label: 'Ostatnie foldery w menu folderów ▾',
      help: 'Alfabetycznie (foldery z tego samego miejsca są obok siebie) lub ostatnio odwiedzone na początku.',
      keywords: 'menu folderow ostatnie historia kolejnosc sortowanie',
    },
    'behavior.deleteToTrash': {
      label: 'Usuwanie przenosi do kosza',
      help: 'Wył.: Usuń (F8) usuwa trwale – zawsze z pytaniem o potwierdzenie.',
      keywords: 'usun kosz trwale na stale',
    },
    'behavior.confirmTrash': {
      label: 'Pytaj przed przeniesieniem do kosza',
      help: 'Trwałe usuwanie zawsze wymaga potwierdzenia.',
      keywords: 'potwierdz pytanie usun kosz',
    },
    'behavior.doubleClick': {
      label: 'Podwójne kliknięcie na pliku',
      help: 'Foldery otwierają się zawsze.',
      keywords: 'podwojne klikniecie mysz otworz podglad',
    },
    'behavior.spaceCalcSize': {
      label: 'Spacja oblicza rozmiary folderów',
      help: 'Zaznaczenie folderu klawiszem Spacja oblicza także jego rozmiar.',
      keywords: 'spacja zaznacz folder rozmiar',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatycznie zliczaj we Właściwościach',
      help: 'Właściwości folderu od razu zliczają jego pliki, podfoldery i rozmiar. Wył.: dopiero po kliknięciu „Oblicz”.',
      keywords: 'wlasciwosci folder rozmiar licz pliki podfoldery oblicz automatycznie',
    },
    'behavior.rememberFolders': {
      label: 'Zapamiętuj kursor i zaznaczenia dla każdego folderu',
      help: 'Każda karta zapamiętuje kursor, zaznaczenia i przewinięcie swoich ostatnich 50 folderów, również po ponownym uruchomieniu (folder-memory.json). Wyłączenie usuwa zapamiętane dane.',
      keywords: 'zapamietaj kursor zaznaczenie folder restart pamiec historia',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Czyść zaznaczenia przy zmianie folderu',
      help: 'Wejście do folderu – poziom w górę lub w dół, wstecz/dalej albo nowa ścieżka – zaczyna się bez zaznaczeń, także po powrocie. Kursor i przewinięcie pozostają zapamiętane; zmiana karty i restart zachowują zaznaczenia.',
      keywords: 'wyczysc odznacz zaznaczenie wybor nawigacja folder gora dol wstecz',
    },
    'diskUsage.sizeMode': {
      label: 'Zajętość dysku: rozmiary',
      help: 'Na dysku liczy zajęte bloki (pliki rzadkie i w chmurze zajmują mało miejsca); rozmiar to wartość zgłaszana przez plik. Dotyczy nowych skanowań.',
      keywords: 'zajetosc dysku miejsce przydzielony logiczny rozmiar bloki',
    },
    'diskUsage.crossFilesystems': {
      label: 'Zajętość dysku: skanuj inne zamontowane dyski',
      help: 'Wył.: dyski zamontowane wewnątrz skanowanego folderu są widoczne, ale nie są skanowane.',
      keywords: 'zajetosc dysku montowanie dysk wolumin siec system plikow',
    },
    'diskUsage.chart': {
      label: 'Zajętość dysku: wykres',
      help: 'Pierścienie pokazują poziomy folderów, a kafelki najlepiej uwidaczniają duże pliki głęboko w drzewie.',
      keywords: 'zajetosc dysku wykres pierscienie kafelki sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Obserwuj dyski sieciowe przez odpytywanie',
      help: 'Dyski sieciowe nie wysyłają powiadomień o zmianach; odpytywanie odświeża je co kilka sekund (większe obciążenie).',
      keywords: 'obserwuj odswiezaj siec nfs smb odpytywanie polling',
    },
    'shell.enabled': {
      label: 'Pasek powłoki',
      help: 'Wiersz poleceń nad przyciskami (Shift+F11). Wykonuje wyłącznie to, co wpiszesz i zatwierdzisz klawiszem Enter.',
      keywords: 'shell powloka wiersz polecen terminal konsola cmd',
    },
    'shell.loginPath': {
      label: 'Programy z powłoki logowania',
      help: 'Odczytuje PATH i język z powłoki logowania, dzięki czemu znajdowane są programy z Homebrew, nvm, pnpm lub cargo. „Z .zshrc/.bashrc” odczytuje też plik interaktywny, w którym wiele narzędzi rozszerza PATH; „Powłoka logowania” czyta tylko .zprofile/.bash_profile – ustaw wtedy PATH tam.',
      keywords: 'path homebrew brew srodowisko logowanie profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Powłoka w Windows',
      help: 'cmd.exe jak w Total Commanderze lub PowerShell (pwsh, jeśli zainstalowany).',
      keywords: 'windows cmd powershell pwsh wiersz polecen powloka',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Panel terminala na dole okna (Mod+J): prawdziwe powłoki z kartami. Do powłoki trafia wyłącznie to, co tam wpiszesz. Import ustawień nigdy nie zmienia tego przełącznika.',
      keywords: 'terminal konsola pty powloka shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Rozmiar czcionki w terminalu',
      help: 'W pikselach.',
      keywords: 'terminal czcionka rozmiar',
    },
    'terminal.scrollback': {
      label: 'Liczba wierszy historii terminala',
      help: 'Ile wierszy wyjścia terminal zachowuje do przewijania wstecz i wyszukiwania.',
      keywords: 'terminal historia wiersze bufor scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Pobierz z adresów URL)',
      help: 'Pełna ścieżka do programu yt-dlp. Puste: wyszukiwany w PATH powłoki logowania i typowych miejscach (Homebrew…). Aplikacja nigdy nie pobiera ani nie aktualizuje yt-dlp.',
      keywords: 'pobieranie download url yt-dlp youtube wideo audio program sciezka',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Pobierz z adresów URL)',
      help: 'Pełna ścieżka do ffmpeg (obok oczekiwany jest ffprobe). Puste: wyszukiwany. Potrzebny do samego dźwięku, kontenerów mp4/mkv i osadzania.',
      keywords: 'pobieranie download ffmpeg ffprobe laczenie audio mp3 program sciezka',
    },
    'download.jsRuntimePath': {
      label: 'Środowisko JavaScript (Pobierz z adresów URL)',
      help: 'Pełna ścieżka do deno lub node. Puste: wyszukiwane (najpierw deno). YouTube wymaga jednego z nich.',
      keywords: 'pobieranie download deno node javascript runtime youtube program sciezka',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Pełna ścieżka do programu exiftool. Puste: wyszukiwany w PATH powłoki logowania i typowych miejscach (Homebrew…). Służy tylko do odczytu metadanych; aplikacja nigdy go nie aktualizuje.',
      keywords: 'metadane exif exiftool zdjecia muzyka program sciezka',
    },
    'search.recent': {
      label: 'Ostatnie wyszukiwania',
      help: 'Ostatnich 10 wyszukiwań jest zachowywanych między uruchomieniami.',
      keywords: 'szukaj wyszukiwanie znajdz historia ostatnie',
    },
    'search.templates': {
      label: 'Własne szablony wyszukiwania',
      help: 'Szablony zapisane w oknie wyszukiwania (do 50); pojedyncze usuwa się tam.',
      keywords: 'szukaj znajdz szablon wlasne',
    },
    'selectIf.templates': {
      label: 'Własne szablony „Zaznacz, jeśli”',
      help: 'Szablony zapisane w oknie „Zaznacz, jeśli…” (do 50); pojedyncze usuwa się tam.',
      keywords: 'zaznacz jesli select if plik towarzyszacy sidecar szablon wlasne',
    },
    'dialogs.recent': {
      label: 'Ostatnie wartości okien narzędziowych',
      help: 'Zaznacz, jeśli, Grupuj pliki, Porządkuj foldery, Utwórz wiele folderów oraz Utwórz sumy kontrolne otwierają się z wartościami z ostatniego uruchomienia.',
      keywords: 'zapamietaj ostatnie wartosci dialog zaznacz grupuj porzadkuj foldery mkdir',
    },
    'palette.index': {
      label: 'Indeks nazw dla palety',
      help: 'Nazwy, rozmiary i daty pozycji w folderach wyszukiwania, budowane w tle i na bieżąco aktualizowane – tylko w pamięci, nigdy na dysku, bez treści plików. Wył.: paleta przeszukuje foldery bezpośrednio (wolniej).',
      keywords: 'paleta indeks szukaj znajdz pliki szybkie otwieranie',
    },
    'palette.roots': {
      label: 'Foldery wyszukiwania',
      help: 'Jeden folder w wierszu; puste = folder domowy. Foldery serwerów i archiwów są przeszukiwane tylko wtedy, gdy tu widnieją (bezpośrednio, bez indeksowania).',
      keywords: 'paleta indeks katalogi glowne foldery szukanie gdzie',
    },
    'palette.excludes': {
      label: 'Pomijane nazwy',
      help: 'Nazwy lub wzorce rozdzielone znakiem „;” – takie pliki i foldery nie są indeksowane ani przeszukiwane (np. node_modules; .git; *.tmp).',
      keywords: 'paleta indeks wyklucz pomin ignoruj node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Pamięć indeksu (MB)',
      help: 'Górny limit pamięci dla indeksu (ok. 50 MB na milion wpisów). Po zapełnieniu reszta jest przeszukiwana bezpośrednio.',
      keywords: 'paleta indeks pamiec ram limit rozmiar megabajty',
    },
    'palette.includeHidden': {
      label: 'Ukryte pozycje w palecie',
      help: 'Pliki z kropką na początku i ukryte foldery również są indeksowane i znajdowane.',
      keywords: 'paleta ukryte kropka pliki indeks',
    },
    'palette.systemSearch': {
      label: 'Używaj wyszukiwania systemowego',
      help: 'Odpytuje dodatkowo Spotlight (macOS) lub plocate/locate (Linux); każdy wynik jest sprawdzany. Niedostępne w Windows.',
      keywords: 'paleta spotlight mdfind locate plocate wyszukiwanie systemowe',
    },
    'palette.maxHits': {
      label: 'Wyniki na zapytanie',
      help: 'Co najwyżej tyle plików i folderów na zapytanie (zużycie pamięci na zapytanie pozostaje małe).',
      keywords: 'paleta wyniki trafienia limit liczba',
    },
    'mcp.enabled': {
      label: 'Pozwól agentom AI pracować z tą aplikacją (MCP)',
      help: 'Wył.: nic nie nasłuchuje. Wł.: klient MCP na tym komputerze (Claude Desktop, Claude Code) może widzieć panele, szukać w dozwolonych folderach i proponować operacje na plikach – każdy nowy klient wymaga zgody, a bez Twojego potwierdzenia w tym oknie nic się nie zmienia.',
      keywords: 'mcp model context protocol ai agent claude asystent interfejs gniazdo socket',
    },
    'mcp.allowContent': {
      label: 'Zezwalaj na treść plików',
      help: 'Agenci mogą czytać pliki tekstowe (do 256 KiB każdy) i szukać wewnątrz plików. Wył.: tylko nazwy, rozmiary i daty. Pliki zwykle zawierające dane uwierzytelniające (.ssh, .env…) nigdy nie są czytane.',
      keywords: 'mcp tresc zawartosc odczyt tekst prywatnosc',
    },
    'mcp.roots': {
      label: 'Foldery widoczne dla agentów',
      help: 'Jeden folder w wierszu; puste = Twój folder domowy. Wszystko poza nimi jest odrzucane – także przez dowiązania. Foldery tej aplikacji (ustawienia, połączenia) nigdy nie są widoczne.',
      keywords: 'mcp katalogi foldery zakres dozwolone',
    },
    'mcp.clients': {
      label: 'Klienci zawsze dozwoleni',
      help: 'Nazwy, dla których wybrano „Zawsze zezwalaj”, jedna w wierszu. Usuń wiersz, aby cofnąć zgodę: klient zostanie rozłączony i przy kolejnym połączeniu pojawi się pytanie.',
      keywords: 'mcp klienci parowanie zawsze cofnij odwolaj',
    },
    'imageOverview.tileSize': {
      label: 'Przegląd obrazów: rozmiar kafelka',
      help: 'Szerokość kafelka w pikselach (96–640); także suwakiem, Mod+= / Mod+- oraz Mod+kółko myszy.',
      keywords: 'przeglad obrazow miniatury kafelki rozmiar zdjecia',
    },
    'imageOverview.sort': {
      label: 'Przegląd obrazów: kolejność',
      help: 'Kolejność obrazów w przeglądzie obrazów (Mod+Shift+I).',
      keywords: 'przeglad obrazow sortowanie kolejnosc zdjecia',
    },
    'imageOverview.tree': {
      label: 'Przegląd obrazów: drzewo folderów',
      help: 'Pokazuje folder i jego podfoldery po lewej stronie obrazów.',
      keywords: 'przeglad obrazow drzewo foldery',
    },
    'imageOverview.treeWidth': {
      label: 'Przegląd obrazów: szerokość drzewa',
      help: 'W pikselach; także przez przeciągnięcie krawędzi.',
      keywords: 'przeglad obrazow drzewo szerokosc',
    },
    'imageOverview.largeMode': {
      label: 'Przegląd obrazów: duży podgląd',
      help: 'Gdzie podwójne kliknięcie wyświetla obraz; F przełącza tryb podczas wyświetlania.',
      keywords: 'przeglad obrazow duzy podglad pelny ekran okno',
    },
  },
  values: {
    auto: 'Automatycznie',
    system: 'System',
    session: 'Przywróć karty',
    home: 'Folder domowy',
    binary: 'Binarny (KB)',
    decimal: 'Dziesiętny (kB)',
    bytes: 'Bajty',
    locale: 'Format języka',
    iso: 'rrrr-mm-dd gg:mm',
    condensed: 'Zwarta',
    normal: 'Normalna',
    spacious: 'Luźna',
    open: 'Otwórz domyślną aplikacją',
    download: 'Pobierz',
    view: 'Podgląd (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Wył.',
    login: 'Powłoka logowania (.zprofile)',
    loginInteractive: 'Powłoka logowania z .zshrc/.bashrc',
    allocated: 'Na dysku',
    logical: 'Rozmiar',
    sunburst: 'Pierścienie',
    treemap: 'Kafelki',
    alpha: 'Alfabetycznie',
    recent: 'Najnowsze najpierw',
    window: 'W oknie',
    screen: 'Pełny ekran',
    name: 'Nazwa',
    date: 'Data',
    size: 'Rozmiar',
    keycap: 'Klawisz',
    underline: 'Podkreślona litera',
    type: 'Typ',
  },
  on: 'Wł.',
  clearRecent: 'Wyczyść',
  shellIntro:
    'Historia powłoki jest przechowywana w pliku shell-history.json w folderze aplikacji (100 poleceń).',
  mcpIntro:
    'MCP pozwala agentowi AI współpracować z uruchomioną aplikacją: widzi to, co Ty, i proponuje; Ty potwierdzasz. Brak narzędzi dla powłoki, otwierania plików, haseł czy łączenia z serwerami.',
  mcpSetup:
    'Skonfiguruj klienta poleceniem tej aplikacji z argumentem --mcp (docs/mcp.md). Łączyć mogą się wyłącznie programy Twojego konta użytkownika na tym komputerze.',
  mcpShowLog: 'Połączenia i dziennik…',
  paletteIntro:
    'Paleta poleceń (Mod+Shift+P) wyszukuje akcje, foldery i pliki. Indeks istnieje wyłącznie w pamięci i znika po zamknięciu aplikacji.',
  indexState: {
    off: 'Indeks jest wyłączony.',
    waiting: 'Indeks za chwilę wystartuje.',
    building: 'Trwa budowanie indeksu…',
    ready: 'Indeks jest gotowy.',
  },
  indexInfo: (entries, mb, max, ms) =>
    `${entries.toLocaleString('pl-PL')} ${pl(entries, 'wpis', 'wpisy', 'wpisów')}, ${mb} z ${max} MB, zbudowano w ${(ms / 1000).toLocaleString('pl-PL', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Osiągnięto limit pamięci: nie wszystkie pozycje znajdują się w indeksie.',
  indexProblems: (list) => `Pominięto (nieprawidłowy folder lub wzorzec): ${list.join(', ')}`,
  indexWakesDisks:
    'Budowa indeksu czyta każdy folder i wybudza uśpione dyski. Bez niego paleta szuka na żywo i znajduje mniej.',
  indexNotWatching:
    'Zmiany nie są obserwowane (zbyt wiele folderów) – indeks odświeża się co godzinę.',
  rebuildIndex: 'Zbuduj ponownie',
  clearIndex: 'Usuń z pamięci',
  linesPlaceholder: 'Jeden w wierszu',
  clearShellHistory: 'Wyczyść historię powłoki',
  shellHistoryCleared: 'Historia powłoki została wyczyszczona.',
  recentCount: (n) => `Zapamiętano ${n} ${pl(n, 'wyszukiwanie', 'wyszukiwania', 'wyszukiwań')}`,
  templateCount: (n) => `${n} ${pl(n, 'własny szablon', 'własne szablony', 'własnych szablonów')}`,
  dialogCount: (n) =>
    `Zapamiętano ${n} ${pl(n, 'okno dialogowe', 'okna dialogowe', 'okien dialogowych')}`,
  keyboardIntro: 'Skróty dla akcji; Twoje zmiany są zapisywane w keymap.json.',
  editShortcuts: 'Edytuj skróty…',
  resetShortcuts: 'Resetuj wszystkie skróty',
  overridden: (n) => `Zmieniono ${n} ${pl(n, 'akcję', 'akcje', 'akcji')}`,
  conflicts: (n) =>
    n === 0 ? 'Brak konfliktów.' : `${n} ${pl(n, 'konflikt', 'konflikty', 'konfliktów')}:`,
  toolsIntro: 'Zewnętrzne narzędzia konfiguruje się w tools.json (bez powłoki, listy argumentów).',
  editTools: 'Konfiguracja narzędzi…',
  toolCount: (n) => `${n} ${pl(n, 'narzędzie', 'narzędzia', 'narzędzi')}`,
  customizeIntro:
    'Przyciski dolnego paska (buttons.json) oraz typy plików dla ikon i zaznaczania (filetypes.json).',
  editButtons: 'Konfiguracja przycisków…',
  editFileTypes: 'Typy plików…',
  editColumns: 'Kolumny…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Przyciski: wbudowane.'
      : `Przyciski: zmieniono ${n} ${pl(n, 'zestaw', 'zestawy', 'zestawów')}.`,
  fileTypesInfo: (n, own) =>
    `Typy plików: ${n} ${pl(n, 'kategoria', 'kategorie', 'kategorii')}${own ? ' (własne)' : ' (wbudowane)'}.`,
  dataIntro:
    'Wszystkie ustawienia w jednym pliku: ustawienia, skróty, schematy kolorów, szablony zmiany nazw, narzędzia, przyciski i typy plików.',
  exportTo: 'Eksportuj do folderu',
  export: 'Eksportuj',
  exported: (path) => `Wyeksportowano do ${path}`,
  importFrom: 'Importuj plik',
  import: 'Importuj',
  importParts: 'Importuj',
  parts: {
    settings: 'Ustawienia',
    keymap: 'Skróty',
    themes: 'Schematy kolorów',
    renamePresets: 'Szablony zmiany nazw',
    tools: 'Narzędzia',
    buttons: 'Przyciski',
    fileTypes: 'Typy plików',
    starter: 'Menu startowe',
    fileActions: 'Akcje podwójnego kliknięcia',
    urlDownload: 'Szablony pobierania',
    connections: 'Połączenia z serwerami (bez haseł)',
  },
  toolsWarning:
    'Narzędzia, wpisy menu startowego i akcje podwójnego kliknięcia uruchamiają programy – importuj je wyłącznie z zaufanego pliku.',
  imported: (parts) => `Zaimportowano: ${parts}.`,
  importedNothing: 'Nic nie zaimportowano.',
  skipped: (part) => `${part}: brak lub nieprawidłowe dane w pliku – pominięto.`,
  failed: (part, path) => `${part}: nie udało się zapisać (${path}).`,
  resetAll: 'Resetuj wszystkie ustawienia',
  resetAllConfirm:
    'Przywrócić domyślne wartości wszystkich ustawień? Skróty, schematy kolorów i narzędzia pozostaną.',
  resetAllTitle: 'Resetuj ustawienia',
  resetAllButton: 'Resetuj',
  fileHint: 'Proponowane są folder aktywnego panelu oraz plik pod kursorem.',
  warnings: {
    language_not_loaded: (name) =>
      `Nie udało się wczytać: ${name} – język pozostaje bez zmian. Wczytaj stronę ponownie lub uruchom aplikację jeszcze raz.`,
    broken: (path) =>
      path
        ? `Plik ustawień był uszkodzony; używane są ustawienia domyślne. Stary plik zachowano jako ${path}.`
        : 'Plik ustawień był uszkodzony; używane są ustawienia domyślne, a zmiany nie będą zapisywane w tej sesji.',
    unreadable: (path) =>
      `Nie udało się odczytać pliku ustawień (${path ?? 'settings.json'}); zmiany nie będą zapisywane w tej sesji.`,
    newer_version: () =>
      'Plik ustawień pochodzi z nowszej wersji; jest używany, ale nie zostanie nadpisany.',
    invalid_value: (key) =>
      `Ustawienie ${key ?? ''} miało nieprawidłową wartość – użyto wartości domyślnej.`,
    unknown_dropped: (key) => `Nieznane ustawienie ${key ?? ''} zostało odrzucone (zbyt duże).`,
    not_saved: () => 'Ustawienia nie są zapisywane w tej sesji.',
    other: (code) => `Ustawienia: ${code}`,
  },
  saveFailed: (msg) => `Nie udało się zapisać ustawień: ${msg}`,
};
