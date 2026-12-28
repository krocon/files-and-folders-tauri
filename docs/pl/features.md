[English](../features.md) · [Deutsch](../de/features.md) · [Français](../fr/features.md) · [Español](../es/features.md) · **Polski** · [Русский](../ru/features.md)

# Files and Folders – szczegółowy opis funkcji

> Szczegółowa dokumentacja (po polsku) wszystkich funkcji, skrótów klawiszowych i prac programistycznych. Przegląd: [README](../../README-pl.md).

Wieloplatformowy menedżer plików dla macOS, Windows i Linux w duchu Total Commandera –
zbudowany w oparciu o **Tauri 2**, **Angular 22** (Signals, zoneless), **TypeScript**, **CSS** oraz
backend w **Ruście**.

> **Status:** w trakcie rozwoju, brak jeszcze wydania. Postępy: [roadmap.md](../roadmap.md), [prompts/README.md](../../prompts/README.md),
> porównanie z poprzednią wersją: [feature-parity.md](../feature-parity.md).

## Co działa

- **Układ okna** zgodnie z [docs/ui-layout.md](../ui-layout.md): po lewej i prawej stronie nagłówek ścieżki (okruszki,
  klikalne, przy długich ścieżkach wyrównane do prawej; gwiazdka ulubionych), pasek kart, lista plików oraz pasek stanu
  (`zaznaczone / razem w plikach / folderach`); jeden splitter dla wszystkich wierszy; poniżej pasek przycisków (funkcje
  jeszcze niezaimplementowane są wyszarzone z opisem „pojawi się w Prompt …”).
- **Aktywna strona** = źródło, druga = cel; kliknięcie wybranej strony lub `Tab` przełącza panel z komunikatem dla czytników ekranu.
- **Akcje paneli** (Prompt 040, jak w Total Commanderze): _Zamień panele_ (`Ctrl+U` / `⌘U`; wybrana karta przenosi się
  wraz z historią, kursorem i filtrem), _ze wszystkimi kartami_ (`Ctrl+Shift+U` / `⌘⇧U`), _Cel = Źródło_ (`Ctrl+Alt+O` / `⌘⌥O`)
  oraz _otwórz w lewym/prawym panelu_ (`Ctrl+←/→` / `⌘⌥←/→`): folder, „..” lub archiwum pod kursorem otwiera
  się po wskazanej stronie, a w przypadku pliku otwierany jest bieżący folder; fokus pozostaje w aktywnym panelu.
- **Karty na każdą stronę**: klonowanie (`+`), zamykanie (`−`, ostatnia zawsze zostaje), menu kontekstowe (Odśwież, Zamknij, przenieś/klonuj
  do drugiego panelu, w lewo/w prawo), dwuklik odświeża, środkowy przycisk myszy zamyka; każda karta zachowuje ścieżkę,
  sortowanie, szerokości kolumn, kursor i pozycję przewijania.
- **Sesja**: karty obu stron, aktywna strona, pozycja splittera, ulubione oraz rozmiar i położenie okna są zapisywane w
  `session.json` w katalogu konfiguracji aplikacji i przywracane przy uruchomieniu; usunięte foldery →
  najbliższy istniejący folder nadrzędny z komunikatem; uszkodzony plik → wartości domyślne + ostrzeżenie (stary plik jako `.bad`).
- **Pamięć folderów** (Prompt 027): każda karta zapamiętuje kursor, zaznaczenie i pozycję przewijania swoich ostatnich 50
  folderów także po ponownym uruchomieniu (`folder-memory.json`; ponownie zaznaczane są wyłącznie wciąż istniejące wpisy; archiwa,
  serwery i karty wyników nigdy). Ustawienie _Zapamiętuj kursor i zaznaczenie dla każdego folderu_ (wyłączone = zapomina).
  _Grupuj pliki_, _Wyczyść foldery_, _Utwórz wiele folderów_ i _Zaznacz, jeśli…_ otwierają się z wartościami z ostatniego uruchomienia
  (czyszczenie folderów mimo to zawsze startuje z Koszem).
- **Zaznaczanie warunkowe („Zaznacz, jeśli…”)** (`Ctrl+Alt+S`, macOS `⌘⌥S`, Prompt 046): zaznacza wpisy na podstawie relacji i
  właściwości – np. wszystkie filmy wraz z okładką, gdy w tym samym folderze istnieje obraz o tej samej nazwie, filmy bez
  okładki, osierocone obrazy bez filmu, zdjęcia RAW bez JPEG, wpisy bez odpowiednika w drugim panelu albo według rozmiaru,
  wieku/daty i wzorca nazwy (1–8 warunków z I/LUB, Zastąp/Dodaj/Usuń/Zawęź, podgląd na żywo,
  7 szybkich szablonów oraz własne zapisywalne szablony w `settings.json`). Działa w lokalnych folderach, archiwach,
  na serwerach, w widoku płaskim (dla każdego podfolderu) oraz w kartach wyników. Elementy aktualnie usuwane przez działające zadanie
  (przekreślone) są traktowane jako nieistniejące: nie są zaznaczane ani nie liczą się jako odpowiedniki.
- Bez zapisanej sesji: obie strony otwierają się w katalogu domowym (Home) bieżącego użytkownika.
- **Nawigacja** (Prompt 003): wiersz „..”, Wstecz/Dalej dla każdej karty (także przyciski myszy 4/5) z kursorem i pozycją przewijania,
  zapamiętywanie kursora i zaznaczenia dla folderów, menu ▾ z katalogiem Home, ulubionymi i ostatnio odwiedzonymi folderami (`Alt+F1`/`Alt+F2`),
  wpisywanie ścieżki (`Ctrl/⌘+L`, obsługuje `~`, ścieżka pliku → folder z kursorem na pliku).
- **Ukryte pliki** (👁, `Ctrl+H` / `⌘⇧.`) oraz **szybki filtr** (⏷, `Ctrl/⌘+Alt+F`, np. `*.jpg -thumb`) dla każdej karty;
  **Type-ahead**: wpisywanie liter przeskakuje do pasującej nazwy.
- **Rozmiar folderu**: Spacja na folderze zaznacza go i oblicza jego rozmiar (z możliwością przerwania, bez podążania za dowiązaniami symbolicznymi);
  `Alt+Shift+Enter` dla wszystkich zaznaczonych folderów.
- **Otwieranie plików** w domyślnej aplikacji (Enter/dwuklik); programy wykonywalne dopiero po potwierdzeniu.
- **Kopiowanie i przenoszenie** (`F5`/`F6`, Prompt 005/006): okno dialogowe ze zliczaniem na żywo (pliki, foldery, rozmiar), folderem docelowym
  (pole tekstowe + podpowiedzi: druga strona, karty, ulubione, ostatnio odwiedzone), nową nazwą dla pojedynczego źródła
  (kopia w tym samym folderze), domyślną strategią dla istniejących plików oraz opcją „w tle”. Działa jako zadanie z postępem, prędkością
  i szacowanym czasem (przycisk Zadania, lista zadań `Ctrl+F11` / `⌃K F6`), pauzą, wznawianiem i anulowaniem; nigdy nie powstaje połowiczny plik pod
  właściwą nazwą. Gdy plik już istnieje: Nadpisz, Pomiń (domyślnie), Zmień nazwę, Jeśli nowszy, Anuluj –
  również „dla wszystkich”. Przenoszenie w obrębie tego samego dysku wykonuje tylko zmianę nazwy; między dyskami każdy plik jest najpierw kopiowany, a
  dopiero potem usuwany.
- **Ponawianie nieudanych zadań** (Prompt 048): na liście zadań zadania zakończone niepowodzeniem i zadania z błędami mają
  przycisk _Ponów_ (także obok listy błędów). Zadanie całkowicie nieudane uruchamia się ponownie w całości; przy _Zakończono z
  błędami_ wyłącznie nieudane pozycje – przy kopiowaniu/przenoszeniu każdy plik do jego dokładnego docelowego podfolderu, a następnie
  opróżnione foldery źródłowe znikają; wpisy świadomie pominięte lub zastąpione w międzyczasie pozostają nietknięte.
  Przekroczenia czasu (SMB, `os error 60`) są teraz również wyraźnie tak nazywane.
- **Usuwanie**: `F8`/`Del` (macOS `⌘⌫`) do Kosza, `Shift+F8`/`Shift+Del` (macOS `⌘⌥⌫`) trwale z czerwonym oknem
  dialogowym (Enter = Anuluj); wpisy tylko do odczytu wymagają potwierdzenia. Katalog główny, dyski, katalog domowy i foldery systemowe
  wymagają drugiego potwierdzenia.
- **Tworzenie folderu** (`F7`, także `a/b/c`; podpowiedź `S03` po `S01`, `S02`), **tworzenie pliku** (`Shift+F4`),
  **zmiana nazwy** (`Shift+F6` jako okno dialogowe, `F2` bezpośrednio na liście; rozszerzenie nie jest zaznaczone). Kursor ustawia się
  potem na wyniku. Wszystkie operacje biorą zaznaczone wpisy, a w przeciwnym razie wpis pod kursorem.
- **Wielokrotna zmiana nazw (Multi-Rename)** (`Ctrl+M`/`Ctrl+F6`, macOS `⌘F6`): wzorce z `[N]` `[E]` `[C]` `[P]` `[Q]` `[R]` `[D]` `[T]`,
  zakresy (`[N2-5]`), liczniki, wielkość liter (aż po Chicago Manual of Style), znaki diakrytyczne/ryzykowne znaki/spacje,
  cztery wiersze zamiany z wyrażeniami regularnymi i „tylko gdy”, makra, szablony; podgląd na żywo (GuiExpert Table, 10 000 wpisów)
  z weryfikacją na dysku. `README`, foldery i `.gitignore` pozostają w całości, `a.tar.gz` zachowuje `tar.gz`; zamiana
  `a↔b` i łańcuchy działają bezpiecznie, nic nigdy nie zostaje nadpisane. **Cofnij** na liście zadań albo przez paletę poleceń
  („Undo last multi rename”).
- **Grupowanie plików** (`Alt+G`, `Ctrl+Alt+G`): zaznaczone (inaczej wszystkie wyświetlane) wpisy według numeru kolejnego,
  separatora myślnika, pierwszego słowa, pierwszych liter albo do nowego folderu – tabela podglądu, minimalny rozmiar, ignorowanie
  nawiasów; cel `<drugi panel lub folder źródłowy>/<Grupa>/<Nazwa>` przez kopiowanie lub przenoszenie, konflikty obsługiwane przez
  okno silnika zadań.
- **Grupowanie seriali według sezonów** (`Alt+Shift+G`, macOS `⌥⇧G`, Prompt 045): zbiera pliki wideo z bieżącego
  folderu **i jego podfolderów** (bez dowiązań, bez obcego dysku, bez plików ukrytych) i rozpoznaje
  sezon/odcinek w nazwie (`S01E01`, `s1e1`, `S01.E01`, odcinki podwójne, `1x01`, „Staffel 1 Folge 2”, inaczej z
  folderu wydania) – `x264`, `1080p`, `1920x1080` nigdy nie są liczone. Folder serialu = zaznaczone foldery, w przeciwnym razie
  wyświetlany. Cel `S01`, `S02` … (szablon `S{nn}`, `Staffel {n}` …) do wyboru w folderze drugiego panelu (domyślnie),
  w samym folderze serialu albo w _druga strona + folder o nazwie serialu_; wiele seriali kierowanych do jednego wspólnego
  folderu docelowego jest blokowanych. **Kopiowanie** jako domyślne (`Ctrl/⌘+Enter`), Przenoszenie jako przycisk;
  pliki towarzyszące (`Sample/`, `*-sample.*`, `*.nfo` …) są pomijane, napisy można zabrać opcjonalnie. Podgląd ze statusem
  każdego pliku, wskazówkami o zdublowanych/brakujących odcinkach oraz wielu serialach. Po przeniesieniu można na życzenie otworzyć
  _Wyczyść foldery_ z folderami wydań, które zawierają już tylko pliki towarzyszące (Kosz, z podglądem).
- **Czyszczenie folderów** (`Ctrl+Alt+R`, macOS `⌘⌥R`, menu kontekstowe na folderach i zaznaczeniu; 008, 077): bierze
  zaznaczone foldery (inaczej folder pod kursorem, inaczej **każdy podfolder** folderu w panelu – sam folder panelu
  nigdy nie zostaje usunięty) i wydaje **werdykt dla każdego folderu**: _Pozostałość_ (tylko puste foldery i pliki towarzyszące – usuwany w całości, jako **jeden** wpis w Koszu),
  _częściowo_ (zawiera treść, ale pod spodem usuwane są faktycznie puste podfoldery) albo _pozostaje_ – wraz z powodem („3 pliki · 1,8 GB
  (.cbr)”, „Sample większy niż 300 MiB”). Profile: _Tylko puste foldery_ (domyślnie za pierwszym razem, plus `.DS_Store`,
  `Thumbs.db`, `desktop.ini`), _Pozostałości wydań_ (dodatkowo `*.nfo`, `*.sfv`, `*.srr`, `*.md5`, `*-proof.jpg/jpeg/png`
  do 1 MiB oraz sample **wyłącznie dla wideo** – `*-sample.mkv`, `sample.mp4` … – do 300 MiB; limity można zmieniać, poluzowane
  wartości rozwijają sekcję reguł i są wyraźnie wskazywane), _Własne_ (nazwy/wzorce, „Usuń pliki według wzorca”, np.
  `*.bak`). Wszystko, co nie jest jawnie plikiem towarzyszącym, jest treścią; ukryte pliki i foldery (`.git` nigdy nie jest otwierany), pakiety (`.app`,
  `.photoslibrary` …), dowiązania, obce systemy plików i nieczytelne foldery zatrzymują swój folder; folder z treścią nie jest wybiórczo opróżniany (opcja). Foldery można
  odznaczać Spacją, a szczegóły pokazują, co zniknie, a co zostanie. Domyślnie Kosz, nigdy powyżej
  folderu startowego, katalog domowy ani dysk nigdy jako całość; zadanie ocenia każdy folder ponownie bezpośrednio
  przed usunięciem (pojawił się plik → folder pozostaje w całości nietknięty).
- **Tworzenie wielu folderów** (`Ctrl+F7`, macOS `⌘F7`): szablon z licznikiem (`S[C]` → `S01` … `S05`), literą `[L]`,
  folderem nadrzędnym `[P]` oraz wielkością liter.
- **Wyszukiwanie** (`Alt+F7`, Prompt 009): nazwa jako glob (`*.mp3;*.flac`), wyrażenie regularne lub tekst, wielkość liter, cała nazwa/fragment;
  pliki/foldery/dowiązania, rozmiar, data modyfikacji (ostatnie N dni, od–do), tekst w treści (z limitem rozmiaru), ukryte
  wpisy, podążanie za dowiązaniami (odporne na cykle), maks. głębokość, wykluczenia (`.git; node_modules`), maks. trafień; szablony
  (filmy, obrazy, audio, komiksy …), własne szablony i ostatnie wyszukiwania (w ramach sesji). Wyniki strumieniują do
  **karty wyników** (lupa, spinner, kolumna „Folder”): zaznaczanie, kopiowanie, przenoszenie i usuwanie jak w folderze,
  „Przejdź do pliku” (`Ctrl+Shift+G` / `⌘⇧G`) otwiera folder w nowej karcie z kursorem na pliku, Enter na folderze
  tak samo; `Stop`, `Szukaj ponownie` (`Ctrl+Shift+F7`), dwuklik na nagłówku modyfikuje wyszukiwanie. Nieczytelne foldery
  są zgłaszane; karty wyników nie są zapisywane w sesji.
- **Wyszukiwarka folderów** (`Alt+F10`, dawniej „Change Dir”): wszystkie podfoldery do głębokości 5 (suwak 1–10/∞), filtrowanie rozmyte na
  żywo, `↑ ↓ PgUp PgDn`, Enter przechodzi do folderu, Esc anuluje.
- **Archiwa** (Prompt 016): Enter na `.zip`, `.tar`, `.tar.gz`/`.tgz` otwiera archiwum jak folder (tylko
  do odczytu, informacja w nagłówku, wpisy o niebezpiecznych nazwach są ukrywane i zliczane). `F5` w archiwum rozpakowuje
  zaznaczenie, `Alt+F9` rozpakowuje zaznaczone archiwa (opcjonalnie do podfolderu o ich nazwie), `Alt+F5` pakuje
  zaznaczenie jako ZIP, TAR lub TAR.GZ. Zip-Slip (`../`, ścieżki bezwzględne, dyski), dowiązania w archiwum i bomby ZIP
  są odrzucane; istniejące pliki wywołują okno konfliktu.
- **Porównywanie plików** (Prompt 037, menu _Plik_, menu kontekstowe przy zaznaczeniu): dokładnie dwa zaznaczone pliki albo
  pliki pod kursorem w obu panelach; obok siebie z numerami linii, dodane/usunięte/zmienione kolorowo, identyczne
  wiersze zwinięte do 3 linii kontekstu (_Cały plik_ pokazuje wszystko), _Ignoruj białe znaki_, _Ignoruj wielkość
  liter_, `F7`/`Shift+F7` przeskakują do następnej/poprzedniej różnicy; kodowanie i końce linii dla każdej strony (UTF-8 i
  Latin-1 o tej samej treści są równe). Pliki binarne: liczba różniących się bajtów, zakresy, podgląd hex wokół pierwszej
  różnicy. _Otwórz w …_ przekazuje oba pliki do narzędzia `diff` (FileMerge, WinMerge, Meld).
- **Sumy kontrolne** (Prompt 039, menu _Plik_): _Utwórz sumy kontrolne…_ dla zaznaczenia lub kursora (foldery rekursywnie,
  dowiązania nigdy) – SHA-256/SHA-512/SHA-1/MD5 jako jedna lista (`CHECKSUMS.sha256`, format jak `sha256sum`, nazwy
  względne) albo osobno na plik (`x.iso.sha256`); _Sprawdź sumy kontrolne_ na pliku `.md5/.sha1/.sha256/.sha512` lub
  `*SUMS` (także format BSD) pokazuje OK/zmieniony/brakuje/nieczytelny, nazwy spoza folderu nie są
  odczytywane, opcja „Zaznacz zmienione pliki”; _SHA-256 do schowka_ dla pliku pod kursorem.
- **Widok płaski** (Prompt 038, `Ctrl+B` / `⌘B`, menu _Widok_): pokazuje w tej samej karcie wszystkie pliki poniżej
  folderu z kolumną „Ścieżka” (względna, „.” = sam folder, sortowanie folder po folderze), _Pokaż foldery_ dodaje
  również foldery, _Ukryte_ wchodzi także do ukrytych folderów. Dowiązania są wyświetlane, nigdy otwierane (brak cykli);
  górny limit 100 000 wpisów z komunikatem, `Esc` zatrzymuje listowanie. Zaznaczanie, kopiowanie/przenoszenie (takie same
  nazwy z różnych podfolderów wywołują pytanie o konflikt), usuwanie, zmiana nazwy, Multi-Rename (w odpowiednim
  podfolderze), F3, pakowanie, sumy kontrolne itd. działają jak w zwykłym folderze; tworzenie folderu jest wyłączone. Po własnych operacjach, przy
  zmianach w folderze głównym oraz po `Ctrl+R` lista odświeża się w tle (kursor i zaznaczenia pozostają);
  zmiany dokonane przez inne programy w podfolderach dopiero po `Ctrl+R`. Ponowne `Ctrl+B`, _Widok normalny_ albo
  `Alt+←` wraca (kursor jak poprzednio); `Enter` na folderze wchodzi do niego, `Backspace` cofa do folderu nadrzędnego.
- **Duplikaty** (`Alt+Shift+F7`): identyczna treść (rozmiar → SHA-256 początku/końca → pełny SHA-256) lub tylko ten sam
  rozmiar, opcjonalnie taka sama nazwa; karta wyników z kolumną „Group”, „Zachowaj: najnowszy / najstarszy / pierwszy” zaznacza wszystkie oprócz
  jednego pliku w każdej grupie, `F8` usuwa do Kosza (ostrzeżenie, jeśli z grupy nic by nie zostało).
- **Użycie dysku** (Prompt 033, `Ctrl+Shift+D` / `⌘⇧D`; „Użycie dysku wolumenu…” z palety i
  menu): skanuje zaznaczone foldery, inaczej folder pod kursorem lub cały dysk, jako zadanie w
  tle (wynik rośnie na bieżąco, Stop zachowuje zebraną część). Karta „Użycie dysku” ze zwykłą listą – według rozmiaru,
  kolumny _Udział_ (pasek) i _Obiekty_ –, obok w drugim panelu pierścienie lub kafelki oraz koszyk.
  Enter/kliknięcie wchodzi do folderu, Backspace/środek/okruszki cofają wyżej, _Największe pliki_ pokazuje największe pliki
  poddrzewa. Zaznaczenia działają na wszystkich poziomach; `F8` lub _Usuń…_ usuwa je (Kosz, sprawdzanie bezpieczeństwa
  jak zawsze, elementy zmienione od czasu skanu pozostają nietknięte), po czym sumy zgadzają się bez ponownego skanowania. Zajęty
  rozmiar (bloki) domyślnie, dowiązania twarde liczone raz, za dowiązaniami symbolicznymi nie podąża, inne dyski są tylko pokazywane.
- **Połączenia z serwerami** (Prompt 034, `Ctrl+K`/`Ctrl+N` / `⌘K`/`⌘N`, menu „Przejdź”, menu folderów ▾ sekcja
  „Serwery”, `sftp://…`/`ftp://…` w polu ścieżki): FTP, FTPS (jawny/niejawny) i SFTP jako folder w panelu – karty,
  historia, ulubione, pamięć podręczna jak przy dyskach sieciowych. Okno „Połącz z serwerem” z listą profili i formularzem
  (typ, serwer, port, użytkownik, anonimowo, plik klucza/agent SSH, folder startowy, limit czasu, połączenia, keepalive),
  _Testuj_, _Jako ulubiony_. Hasła/frazy haseł są pytane przy łączeniu i zapisywane **wyłącznie w systemowym pęku kluczy**
  (bez pęku kluczy tylko na czas sesji); `connections.json` nigdy nie zawiera żadnego sekretu.
  Nieznane klucze hosta SSH i niezaufane certyfikaty FTPS wyświetlają odcisk palca do potwierdzenia;
  zmieniony klucz hosta jest odrzucany; niezaszyfrowany FTP jest oznaczony na czerwono. `F5`/`F6` w obu kierunkach i między
  serwerami (jako zadanie, plik `.part`, konflikty), `F7`, `F2`, `F8` (trwale – serwery nie mają Kosza), `F3`
  oraz Enter poprzez kopię w pamięci podręcznej aplikacji, rozmiar folderu. Po restarcie nic nie łączy się samo: karty serwerów
  wyświetlają „Połącz”. Zablokowane na serwerach: atrybuty, powłoka, terminal/Finder, pakowanie/rozpakowywanie, wyszukiwanie,
  użycie dysku, Multi-Rename, przeciąganie do systemu.
- **W trakcie usuwania**: dopóki działa zadanie usuwania, przenoszenia lub czyszczenia, jego wpisy na liście są
  przekreślone, kursywą, przygaszone i zakreskowane; w kolumnie _Rozmiar_ kręci się mały wskaźnik z
  postępem zadania (`…` podczas planowania lub przenoszenia pojedynczego wpisu do Kosza). Na wykresie
  użycia dysku dotknięte segmenty wraz z zawartością pulsują, a w koszyku są przekreślone.
- **Zaznaczenie po starcie**: gdy tylko kopiowanie, przenoszenie lub usuwanie wystartuje jako zadanie, wpisy
  przestają być zaznaczone – kolejne zaznaczenie nie zabierze niczego, nad czym kolejka już pracuje. Nieudane
  wpisy są zgłaszane i można je ponowić na liście zadań; nie są ponownie zaznaczane.
- Błędy pojedynczych plików są zbierane i wyświetlane na liście zadań; zamykanie aplikacji przy działających zadaniach prosi o potwierdzenie.
- Powiadomienia w prawym dolnym rogu znikają same po kilku sekundach – od 6 do 20, w zależności od długości tekstu (lub
  wcześniej po kliknięciu _Zamknij_).
- **Dyski i wolumeny** (Prompt 011): menu folderów ▾ (`Alt+F1`/`Alt+F2`) pokazuje wolumeny wraz z systemem plików i wolnym
  miejscem – punkty montowania w Linuksie (bez `proc`, `tmpfs`, Snapów …), `/Volumes` w macOS, litery dysków w Windows. Martwy
  dysk sieciowy po 1,5 s pojawia się jako „nieosiągalny”, interfejs się nie blokuje.
- **Dwukolumnowe menu folderów ▾ z filtrem**: na szerokość okna – po lewej Home, dyski, serwery, karty drugiego
  panelu i ulubione, po prawej ostatnio odwiedzone foldery (poniżej 720 px szerokości okna jedna kolumna). Fokus znajduje się w
  polu filtra: wpisywanie filtruje wszystkie sekcje (każde słowo, bez wielkości liter), `↑`/`↓` przechodzą przez obie
  kolumny, `→`/`←` przełączają kolumnę, `Enter` otwiera, `Esc` zamyka. Długie ścieżki są skracane w środku (końcówka
  pozostaje czytelna), podpowiedź (tooltip) pokazuje całość. Kod: `features/workspace/folder-menu.ts`, `folder-menu-logic.ts`.
- **Pokaż w menedżerze plików** (`Ctrl/⌘+Shift+F`: Finder `open -R`, Eksplorator `/select`, Linux przez D-Bus
  `FileManager1`, inaczej folder) oraz **Otwórz terminal tutaj** (`Ctrl/⌘+Shift+C`: macOS Terminal, Windows Terminal albo
  `cmd`, Linux `$TERMINAL` → `x-terminal-emulator` → konsole/gnome-terminal/… wg środowiska graficznego; własny terminal w
  `tools.json`, np. `"terminal": {"program": "open", "args": ["-a", "iTerm", "{dir}"]}`).
- **Zewnętrzne narzędzia**: `tools.json` w katalogu konfiguracji aplikacji (Konfiguracja narzędzi… → „Otwórz tools.json” tworzy go z
  wartościami domyślnymi). Dla każdego narzędzia `program` + `args` (tablica, **bez powłoki**), symbole zastępcze w argumentach `{file}`, `{files}`,
  `{name}`, `{dir}`, `{targetDir}`, `perFile` (maks. 50 uruchomień na wywołanie), `fileLimit`, `shortcut`
  (notacja keymap), `workingDir` (bezwzględna po podstawieniu). `program` to sama nazwa (szukana w `PATH`) albo
  ścieżka bezwzględna. **Zalecane: `{file}`/`{files}`** (pełne ścieżki) zamiast `{name}` – `{name}` na początku argumentu z
  wiodącym `-` jest zamieniane na `./-name`. Narzędzia przekazujące plik do domyślnej aplikacji (`xdg-open`, `open` bez `-t`/`-a`, `explorer`, … lub
  `"defaultApp": true`) pytają o potwierdzenie przy programach/skryptach tak jak `Enter`. Wpisy w starym formacie
  (`cmd`, `para`, `$file`, `$dir`) są konwertowane przy wczytywaniu. Narzędzia są dostępne w palecie poleceń, w menu Akcje,
  pod **Otwórz narzędziem…** (`Ctrl/⌘+Shift+X`) oraz pod własnym skrótem; `F4` uruchamia narzędzie `edit` (macOS
  TextEdit, Windows Notatnik, Linux domyślna aplikacja – aby ustawić własny edytor, wpisz np.
  `{"id": "edit", "label": "Edit", "program": "gnome-text-editor", "args": ["{files}"]}`).
- **Schowek**: nazwy (`Ctrl/⌘+Alt+N`) lub pełne ścieżki (`Ctrl/⌘+Alt+C`) zaznaczonych wpisów (inaczej
  kursora, włącznie z folderami) jako wiersze; jako JSON przez paletę poleceń / menu Akcje.
- **Wklejanie plików** (`Ctrl/⌘+V`): kopiowanie plików i folderów skopiowanych w Finderze, Eksploratorze lub innym menedżerze plików do folderu
  aktywnego panelu – otwiera się standardowe okno kopiowania (ze wstępnie wypełnionym celem), Enter uruchamia. Również w
  menu „Edycja” i w menu kontekstowym wolnego obszaru. Zawsze kopiowanie, nigdy przenoszenie; w polach tekstowych
  `Ctrl/⌘+V` nadal wkleja tekst.
- **Wiersz powłoki** (Prompt 021, `Shift+F11`): wiersz poleceń nad paskiem przycisków działający w folderze aktywnego panelu (w
  karcie wyników w folderze wyszukiwania, w archiwum zablokowany). Wyjście jest strumieniowane (stderr kolorowane, kod zakończenia), Esc lub `Ctrl+C`
  przerywa wraz z procesami potomnymi; `cd`, `cd ..`, `cd ~`, `cd -` nawigują panelem, `clear`/`cls` czyści. ↑/↓ przewijają
  historię (100 poleceń, `shell-history.json`), podpowiedzi z historii, `Ctrl/⌘+Shift+Enter` oraz
  `Ctrl/⌘+Alt+Enter` wstawiają zaznaczone nazwy/ścieżki ujęte w cudzysłowy. Potoki zamiast terminala: programy interaktywne (vim, ssh,
  top) uruchamia się przez **Otwórz terminal tutaj**. macOS/Linux odczytują jednorazowo `PATH` powłoki logowania (Homebrew, cargo; zsh czyta przy tym `.zprofile`, nie `.zshrc`), w Windows
  do wyboru `cmd.exe` lub PowerShell; można wyłączyć w Ustawienia › Powłoka.
- **Podgląd** (`F3`): tekst z numerami linii, wyszukiwanie (`Ctrl/⌘+F`, Enter/`F3` = kolejne trafienie), zawijanie wierszy, kodowanie
  (Auto, UTF-8, UTF-16 LE/BE, Windows-1252, Latin-1), widok hex dla plików binarnych, obrazy z dopasowaniem/powiększeniem;
  `←`/`→` przegląda pliki panelu (kursor podąża za nimi), `Esc` zamyka. Typ jest rozpoznawany na podstawie **zawartości**
  (`obraz.txt`, który jest plikiem PNG, zostanie wyświetlony jako obraz wraz z uwagą); duże pliki pokazują tylko początek (1 MiB tekstu,
  4 KiB hex) – nawet plik 2 GB otwiera się natychmiast.
- **Szybki podgląd** (`Ctrl+Q`, macOS `⌃Q`): drugi panel wyświetla plik pod kursorem.
- **Właściwości** (`Alt+Enter`, macOS także `⌘I`): typ, rozmiar (dla folderów przyciskiem jako zadanie), daty, uprawnienia `rwxr-xr-x`
  i właściciel lub atrybuty Windows, cel dowiązania; przycisk **Zmień…**. **Zmień atrybuty** (024, `Ctrl+Shift+F2`,
  macOS `⌘⇧F2`): uprawnienia rwx dla właściciela/grupy/innych, Set-ID/Sticky (z ostrzeżeniem), zapis ósemkowy; w Windows
  Tylko do odczytu/Ukryty/Systemowy/Archiwalny, w macOS „ukryty”; czas modyfikacji/dostępu (czas utworzenia w
  Windows/macOS) na wybraną datę lub „teraz” – dla wielu wpisów ze stanem trójwartościowym (zmienia się tylko to, co zostało zmienione),
  opcjonalnie wraz z zawartością folderu (tylko pliki / tylko foldery / oba). Za dowiązaniami nigdy się nie podąża. Działa jako zadanie.
  **Edytuj** (`F4`) uruchamia narzędzie `edit` (domyślnie: domyślna aplikacja, zob. Zewnętrzne narzędzia).
- **Wbudowany edytor** (090, `Ctrl+F4`, macOS `⌘F4`): plik tekstowy pod kursorem we własnym oknie (do 8; ten sam plik
  przywołuje swoje okno na wierzch) – kolory składni, szukanie i zamiana, wiele kursorów, cofanie, w kolorach schematu.
  Czyta i zapisuje UTF-8, UTF-16 LE/BE, Windows-1252 i Latin-1; znacznik kolejności bajtów, końce wierszy, uprawnienia,
  atrybuty i dowiązania pozostają, a zapis zastępuje plik w jednym kroku (`Ctrl/⌘+S`). Na dole: ponowny odczyt lub zapis
  w innym kodowaniu, zmiana końców wierszy, zawijanie wierszy. Jeśli plik w tym czasie się zmienił, edytor pyta przed
  nadpisaniem; pyta też przy zamykaniu lub kończeniu z niezapisanym tekstem. Do 32 MB, bez plików w archiwach i na
  serwerach. W wersji przeglądarkowej (`F4`) każdy plik ma swoją kartę. Pasek szukania jest tylko po angielsku i
  niemiecku.
- **Automatyczne odświeżanie** (012): widoczne foldery obu paneli są obserwowane (`notify`,
  nierekursywnie); pliki tworzone, zmieniane, przemianowywane lub usuwane przez inne programy pojawiają się po < 1 s – kursor,
  zaznaczenie i pozycja przewijania pozostają zachowane, a usunięty wpis pod kursorem przekazuje kursor następnemu.
  Zmiany masowe (np. 50 000 rozpakowanych plików) przeładowują listę najwyżej co 1,5 s; usunięty folder przenosi do
  najbliższego istniejącego folderu nadrzędnego. Dyski sieciowe nie są obserwowane (wskazówka na pasku stanu, `Ctrl/⌘+R`).
- **Przeciągnij i upuść** (012): przeciągnięcie zaznaczenia (lub wiersza) do drugiego panelu albo na wiersz folderu otwiera
  okno kopiowania (z `Shift`, w macOS `⌘`: przenoszenie); `Esc` anuluje. Przeciągnięcie plików z Findera/Eksploratora/menedżera plików na
  panel lub wiersz folderu otwiera okno kopiowania. Przeciąganie z aplikacji do systemu: jeszcze nie.
- **Menu kontekstowe** (prawy klik, `Shift+F10`, klawisz menu kontekstowego): dopasowane do pliku, folderu, zaznaczenia, wolnego
  obszaru lub karty wyników, ze skrótami i podmenu (**Otwórz narzędziem** z narzędziami, **Kopiuj do schowka**);
  niedostępne pozycje są wyszarzone. Prawy klik ustawia kursor, zaznaczenie pozostaje – gdy coś jest zaznaczone,
  menu działa na zaznaczonych wpisach (nagłówek „N zaznaczonych wpisów”).
- **Pasek menu** Plik · Edycja · Widok · Przejdź · Narzędzia · Okno · Pomoc ze wszystkimi akcjami i ich skrótami: w macOS
  natywny (menu aplikacji z O programie, Ustawienia `⌘,`, Usługi, Ukryj, Zakończ; Edycja z Kopiuj/Wklej dla pól tekstowych), w
  Windows/Linux wewnątrz aplikacji (`Alt+M` przenosi na niego fokus). Skróty pochodzą z mapy klawiszy wraz z nadpisaniami.
- Komenda Rusta `list_directory(path: Option<String>)` zwraca nazwę, ścieżkę, typ (plik/folder/dowiązanie symboliczne
  wraz z typem celu), rozmiar, czas modyfikacji oraz flagę ukrycia (pliki z kropką oraz natywną
  flagę ukrycia w Windows/macOS).
- Lista plików w oparciu o [GuiExpert Table](https://gui.expert) (wirtualne przewijanie, płynna praca dla 100 000 wpisów):
  kolumny Nazwa, Rozszerzenie, Rozmiar (`<DIR>` dla folderów), Zmodyfikowano; szerokości kolumn można zmieniać i są one
  zachowywane przy zmianie folderu.
- Sortowanie **dwuklikiem** na nagłówku kolumny; foldery pozostają na górze w obu kierunkach, nazwy sortowane
  naturalnie (`file2` przed `file10`), puste wartości na dole.
- Kursor wiersza (aktywny/nieaktywny), zaznaczone wpisy na czerwono ze znacznikiem wyboru, ukryte wpisy przygaszone.
- Stany ładowania, pustego folderu i błędu (np. „Brak dostępu”) bez zawieszania; w razie błędu poprzedni widok zostaje zachowany.
- Unicode, znaki diakrytyczne, spacje; logika ścieżek wyłącznie przez `std::path`.
- **Schematy kolorów** (Prompt 013, 019): osiem motywów z poprzedniej wersji (**Light** – domyślny przy pierwszym uruchomieniu –,
  Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat, Norton) oraz „Modern light/dark”, Crimson i schematy inspirowane
  motywami edytorów (One Dark, One Dark Vivid, True Dark/Black/Light, Matrix, Amber, Solarized Light, Mystico – C64, Rainglow Bold/Earthsong/Legacy/Heroku/Piggy; pochodzenie: [themes.md](themes.md)); „Podążaj za systemem” (śledzi
  `prefers-color-scheme` na żywo, para Light/Coffee) lub stały schemat – przez 🎨 na pasku przycisków, paletę poleceń
  („Schemat kolorów: …”) albo `Ctrl+Alt+Shift+T` / `⌘⌃⌥T` (następny schemat). Okno **Schematy kolorów…** to
  edytor na żywo: każdy kolor (lista, kursor aktywny/nieaktywny, zaznaczony, ukryty, dowiązanie, nagłówek, karty, pasek stanu,
  przyciski, okna dialogowe, pasek przewijania, podpowiedź) z próbnikiem kolorów i polem tekstowym, podgląd natychmiastowy, kontrola kontrastu (WCAG AA) z
  listą niespełniających par; „Zapisz jako nowy”/„Zapisz”/„Usuń”/„Przywróć”. **Import** wczytuje plik pod kursorem
  (także stare pliki `{name, colors}` – daje identyczny motyw jak wbudowany), **Eksport** zapisuje
  `<Nazwa>.theme.json` w folderze aktywnego panelu, **Eksport (stary format)** w dawnym formacie `--fnf-*`. Wszystkie
  motywy spełniają WCAG AA; tam, gdzie stare kolory nie wystarczały, zostały minimalnie skorygowane
  ([raport kontrastu](../legacy-themes-contrast.md)).
  Zapisywane w `themes.json` w katalogu konfiguracji aplikacji.
- **Edytor kolorów na żywo** (Prompty 084–087, _Widok ▸ Schemat kolorów ▸ Edytuj kolory na żywo…_): drugie okno edytuje
  kopię aktywnego schematu, a aplikacja obok od razu pokazuje każdą zmianę. **Wskaźnik kolorów** (`Ctrl+Shift+E` / `⌘⇧E`
  albo za 3 sekundy – czas na otwarcie menu): kliknięcie obszaru pokazuje kartę z jego kolorami (tekst, warstwy tła, linia)
  jako klikalnymi wierszami; `Alt`/`⌥` zachowuje stan pod myszą. Edytor z polem nasycenia/jasności, odcieniem i kryciem,
  HEX/RGB/HSL, przed/teraz, użytymi kolorami, powiązaniami kolorów i kontrastem (WCAG). **Znajdź inne elementy w tym kolorze** pokazuje wszystko, co wygląda tak samo; zaznaczone zmieniają się razem w jednym kroku, powiązania zostają. **Pipeta** z głównego okna (kółko lub `↑` `↓` wybierają warstwę), a w
  macOS i Windows także z całego ekranu. Wszystkie 136 kolorów z wyszukiwaniem i filtrami, cofanie całych przeciągnięć,
  _Zapisz jako kopię_ – wbudowane schematy nigdy się nie zmieniają; zamknięcie z niezapisanymi zmianami wymaga decyzji.
- **Ustawienia** (`Ctrl+,` / `⌘,`, Prompt 015): okno dialogowe z wyszukiwaniem po wszystkich sekcjach; każda zmiana działa natychmiast
  (lub informuje „zadziała przy następnym uruchomieniu”). Widok (rozmiary binarne/dziesiętne/bajty, data wg języka lub ISO,
  wysokość wiersza, `[Folder]`, nazwy bez rozszerzenia, pasek menu), Zachowanie (Kosz, potwierdzenia, dwuklik,
  Spacja, foldery startowe), Klawiatura (konflikty, edycja/resetowanie skrótów), Narzędzia, Kolory, Dane (eksport/import wszystkiego jako
  jeden plik). Zapisywane w `settings.json`; uszkodzony plik → wartości domyślne + ostrzeżenie (`.bad`).
- **Menu Akcje ▴** na pasku przycisków (Prompt 020): cztery kolumny jak w poprzedniej wersji (Nawigacja/Widok,
  Zaznaczenie/Panele/Karty, Operacje na plikach, Konfiguracja + Narzędzia) z liniami podziału, krótkimi nazwami i skrótami jako ciemnymi
  plakietkami (`^` `⌘` `alt` `⇧`, akordy jako dwie plakietki); strzałki, `Home`/`End`, `Enter`, `Esc`.
- **Sześć języków (niemiecki, angielski, francuski, hiszpański, polski, rosyjski)**: interfejs, menu, komunikaty błędów,
  formatowanie dat, liczby mnogiej i liczb (`de`, `en`, `fr`, `es`, `pl`, `ru` oraz `system` jako ustawienie domyślne wg języka systemu);
  przełączanie bez ponownego uruchomienia.

### Skróty klawiszowe (stan Prompt 002)

Każda funkcja jest akcją ze stabilnym identyfikatorem; skróty pochodzą z mapy klawiszy osobnej dla każdego systemu operacyjnego
(`src/app/core/actions/keymaps/`) i można je zmieniać w oknie **Skróty klawiszowe** (⌨ na pasku przycisków,
`Ctrl+Shift+K` / `⌘⇧K`) – zapisywane w `keymap.json` w katalogu konfiguracji aplikacji. Wszystkie akcje wyszukuje
paleta poleceń (`Ctrl+Shift+P` / `⌘⇧P`). Akcje z późniejszych promptów są już widoczne na liście jako wyszarzone.
Pojedyncze klawisze (Spacja, Enter, Tab, litery) działają wyłącznie wtedy, gdy fokus znajduje się na liście plików;
nawigacja (`↑ ↓ PgUp PgDn Home End`) pozostaje obsługiwana przez tabelę.

| Akcja                                                      | Windows / Linux                                                    | macOS                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------ |
| Otwórz                                                     | `Enter`                                                            | `Enter`                  |
| Folder nadrzędny                                           | `Backspace`                                                        | `Backspace`              |
| Otwórz folder w nowej karcie                               | `Ctrl+Enter`                                                       | `⌘Enter`                 |
| Odśwież                                                    | `Ctrl+R`                                                           | `⌘R`                     |
| Wstecz w historii                                          | `Alt+ArrowLeft`                                                    | `⌘[`                     |
| Dalej w historii                                           | `Alt+ArrowRight`                                                   | `⌘]`                     |
| Przejdź do ścieżki…                                        | `Ctrl+L`, `Ctrl+Alt+D`                                             | `⌘L`, `⌃⌥D`              |
| Znajdź folder (zmień katalog)…                             | `Alt+F10`                                                          | `⌥F10`                   |
| Przejdź do pliku (wynik wyszukiwania)                      | `Ctrl+Shift+G`                                                     | `⌘⇧G`                    |
| Widok płaski (wszystkie pliki poniżej)                     | `Ctrl+B`                                                           | `⌘B`                     |
| Menu folderów, lewy panel                                  | `Alt+F1`                                                           | `⌥F1`                    |
| Menu folderów, prawy panel                                 | `Alt+F2`                                                           | `⌥F2`                    |
| Oblicz rozmiary folderów                                   | `Alt+Shift+Enter`                                                  | `⌥⇧Enter`                |
| Menu kontekstowe                                           | `Shift+F10`, klawisz menu kontekstowego                            | `⇧F10`                   |
| Pasek menu                                                 | `Alt+M`                                                            | – (natywny)              |
| Ustawienia…                                                | `Ctrl+,`                                                           | `⌘,`                     |
| Przełącz filtr                                             | `Ctrl+Alt+F`                                                       | `⌘⌥F`                    |
| Przełącz ukryte pliki                                      | `Ctrl+H`                                                           | `⌘⇧.`                    |
| Przełącz powłokę                                           | `Shift+F11`                                                        | `⇧F11`                   |
| Wstaw nazwy do powłoki                                     | `Ctrl+Shift+Enter`                                                 | `⌘⇧Enter`                |
| Wstaw pełne ścieżki do powłoki                             | `Ctrl+Alt+Enter`                                                   | `⌘⌥Enter`                |
| Kopiuj nazwy do schowka                                    | `Ctrl+Alt+N`                                                       | `⌘⌥N`                    |
| Kopiuj pełne ścieżki do schowka                            | `Ctrl+Alt+C`                                                       | `⌘⌥C`                    |
| Wklej pliki ze schowka                                     | `Ctrl+V`                                                           | `⌘V`                     |
| Pokaż w menedżerze plików                                  | `Ctrl+Shift+F`                                                     | `⌘⇧F`                    |
| Otwórz terminal tutaj                                      | `Ctrl+Shift+C`                                                     | `⌘⇧C`                    |
| Paleta poleceń…                                            | `Ctrl+Shift+P`                                                     | `⌘⇧P`, `⌘⌃G`             |
| Przejdź do czegokolwiek… / Wykonaj dowolną akcję…          | – (paleta wyłącznie z plikami/folderami albo z `>` tylko akcje)    | –                        |
| Menu Akcje ▴                                               | `Ctrl+F12`                                                         | `⌃K ⌃M`                  |
| Przełącz zaznaczenie i w górę / w miejscu                  | `Shift+Space` / `Ctrl+Shift+Space`                                 | `⇧Space` / `⌘⇧Space`     |
| Wywołaj akcję…                                             | `F10`                                                              | `F10`                    |
| Przełącz zaznaczenie i w dół                               | `Space`, `Insert`                                                  | `Space`, `⌃0`            |
| Zaznacz i przejdź w dół                                    | `Shift+ArrowDown`                                                  | `⇧ArrowDown`             |
| Zaznacz i przejdź w górę                                   | `Shift+ArrowUp`                                                    | `⇧ArrowUp`               |
| Zaznacz do pierwszego wpisu                                | `Shift+Home`                                                       | `⇧Home`                  |
| Zaznacz do ostatniego wpisu                                | `Shift+End`                                                        | `⇧End`                   |
| Zaznacz wszystko                                           | `Ctrl+A`, `Ctrl+NumpadAdd`                                         | `⌘A`, `⌘NumpadAdd`       |
| Odznacz wszystko                                           | `Ctrl+Shift+A`, `Ctrl+NumpadSubtract`                              | `⌘⇧A`, `⌘NumpadSubtract` |
| Odwróć zaznaczenie                                         | `NumpadMultiply`                                                   | `NumpadMultiply`         |
| Zaznacz według wzorca…                                     | `NumpadAdd`                                                        | `NumpadAdd`              |
| Odznacz według wzorca…                                     | `NumpadSubtract`                                                   | `NumpadSubtract`         |
| Przełącz panel                                             | `Tab`                                                              | `Tab`                    |
| Lewy panel                                                 | `Alt+1`                                                            | `⌥1`                     |
| Prawy panel                                                | `Alt+2`                                                            | `⌥2`                     |
| Zamień panele / ze wszystkimi kartami (040)                | `Ctrl+U` / `Ctrl+Shift+U`                                          | `⌘U` / `⌘⇧U`             |
| Cel = Źródło (040)                                         | `Ctrl+Alt+O`                                                       | `⌘⌥O`                    |
| Otwórz w lewym / prawym panelu (040)                       | `Ctrl+←` / `Ctrl+→`                                                | `⌘⌥←` / `⌘⌥→`            |
| Następna karta                                             | `Ctrl+Tab`                                                         | `⌃Tab`                   |
| Poprzednia karta                                           | `Ctrl+Shift+Tab`                                                   | `⌃⇧Tab`                  |
| Klonuj kartę                                               | `Ctrl+T`                                                           | `⌘⌥T`                    |
| Zamknij kartę                                              | `Ctrl+W`                                                           | `⌘⌥W`                    |
| Przełącz ulubiony                                          | `Ctrl+D`                                                           | `⌘D`                     |
| Szukaj…                                                    | `Alt+F7`, `Ctrl+F`                                                 | `⌥F7`, `⌘F`              |
| Szukaj ponownie                                            | `Ctrl+Shift+F7`                                                    | `⌘⇧F7`                   |
| Podgląd                                                    | `F3`                                                               | `F3`                     |
| Szybki podgląd w drugim panelu                             | `Ctrl+Q`                                                           | `⌃Q`                     |
| Edytuj (domyślna aplikacja do 011)                         | `F4`                                                               | `F4`                     |
| Edytuj we wbudowanym edytorze (090)                        | `Ctrl+F4`                                                          | `⌘F4`, `⌃F4`             |
| Utwórz plik…                                               | `Shift+F4`                                                         | `⇧F4`                    |
| Kopiuj…                                                    | `F5`                                                               | `F5`                     |
| Przenieś…                                                  | `F6`                                                               | `F6`                     |
| Zmień nazwę…                                               | `Shift+F6`                                                         | `⇧F6`                    |
| Utwórz folder…                                             | `F7`, `Shift+F7`                                                   | `F7`, `⇧F7`              |
| Usuń…                                                      | `F8`, `Delete`                                                     | `F8`, `⌘Backspace`       |
| Wielokrotna zmiana nazw…                                   | `Ctrl+F6`, `Ctrl+Alt+M`, `Ctrl+M`                                  | `⌘F6`                    |
| Utwórz wiele folderów…                                     | `Ctrl+F7`                                                          | `⌘F7`                    |
| Grupuj pliki…                                              | `Alt+G`, `Ctrl+Alt+G`                                              | `⌥G`, `⌘⌥G`              |
| Wyczyść foldery…                                           | `Ctrl+Alt+R`, `Ctrl+Alt+Shift+D`                                   | `⌘⌥R`, `⌘⌥⇧D`            |
| Właściwości…                                               | `Alt+Enter`                                                        | `⌥Enter`, `⌘I`           |
| Zmień atrybuty…                                            | `Ctrl+Shift+F2`                                                    | `⌘⇧F2`                   |
| Spakuj…                                                    | `Alt+F5`                                                           | `⌥F5`                    |
| Rozpakuj…                                                  | `Alt+F9`                                                           | `⌥F9`                    |
| Znajdź duplikaty…                                          | `Alt+Shift+F7`                                                     | `⌥⇧F7`                   |
| Użycie dysku…                                              | `Ctrl+Shift+D`                                                     | `⌘⇧D`                    |
| Skróty klawiszowe…                                         | `Ctrl+Shift+K`                                                     | `⌘⇧K`                    |
| Otwórz narzędziem…                                         | `Ctrl+Shift+X`                                                     | `⌘⇧X`                    |
| Zadania…                                                   | `Ctrl+F11`                                                         | `⌃K F6`                  |
| Następny schemat kolorów                                   | `Ctrl+Alt+Shift+T`                                                 | `⌘⌃⌥T`                   |
| Wskaźnik kolorów (edytor na żywo)                          | `Ctrl+Shift+E`                                                     | `⌘⇧E`                    |

Mysz: dwuklik otwiera, `Ctrl/⌘+klik` przełącza zaznaczenie, `Shift+klik` zaznacza zakres,
dwuklik na nagłówku kolumny sortuje. Pasek kart: `←` `→` `Home` `End`, `Del`, `Shift+F10`; splitter: przeciąganie,
`←` `→` `Home` `End`, dwuklik/`Enter` = 50 / 50. Po przytrzymaniu klawisza Shift/Alt/⌘ lub Ctrl
pasek przycisków pokazuje odpowiedni zestaw akcji (zasada z Total Commandera).

## Instalacja dla użytkowników

Nie ma jeszcze **opublikowanego wydania**. Pakiety powstają przez workflow wydawniczy (szablon
[`docs/ci/release.yml`](../ci/release.yml), przebieg: [release.md](release.md)) jako szkic
wydania na GitHubie:

| OS                                  | Pakiet                                                             | Instalacja                                                                                                             |
| ----------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| macOS 12+ (Apple Silicon i Intel)   | `Files and Folders_<v>_universal.dmg`                              | Otwórz DMG, przeciągnij aplikację do „Aplikacje”                                                                       |
| Windows 10/11                       | `Files and Folders_<v>_x64-setup.exe` (bez uprawnień admina) lub `.msi` | Uruchom instalator; WebView2 zostanie w razie potrzeby doinstalowany                                                   |
| Linux (x86_64)                      | `.deb` (Debian/Ubuntu), `.rpm` (Fedora/openSUSE), `.AppImage`      | `sudo apt install ./files-and-folders_<v>_amd64.deb` lub `sudo dnf install ./….rpm`; AppImage: `chmod +x` i uruchom    |

**Znane ograniczenia na poszczególnych platformach**

- **Niepodpisane pakiety** (dopóki nie są skonfigurowane certyfikaty): macOS zgłasza „niezweryfikowanego
  dewelopera” → w Finderze prawy klik → _Otwórz_ (albo Ustawienia systemowe → Prywatność i ochrona → _Mimo to
  otwórz_); Windows SmartScreen → _Więcej informacji_ → _Uruchom mimo to_.
- **macOS:** o dostęp do Biurka, Dokumentów, Pobranych oraz wolumenów zewnętrznych/sieciowych system pyta przy pierwszym
  użyciu. Kosz działa przez Findera (jednorazowa zgoda na „sterowanie Finderem”). Praktycznie testowane jak dotąd w niewielkim zakresie.
- **Windows:** na dyskach bez Kosza (sieciowych, niektórych pendrive'ach) system Windows podczas „Usuń do
  Kosza” może usunąć pliki trwale (własna weryfikacja jeszcze otwarta, Design 006 E1). Praktycznie testowane jak dotąd w niewielkim zakresie (CI
  kompiluje i testuje, zob. `docs/ci/`).
- **Linux:** wymaga WebKitGTK 4.1 (Ubuntu 22.04+, Debian 12+, Fedora 36+). AppImage wymaga FUSE
  (`libfuse2`) albo flagi `--appimage-extract-and-run`.
- **Sprawdź aktualizacje** (075): menu Pomoc lub menu aplikacji macOS „Sprawdź aktualizacje…”, przycisk w oknie O programie albo
  paleta poleceń – jedno zapytanie do GitHuba (stały URL, bez danych osobowych), powiadomienie z linkiem do strony wydania,
  „Pomiń tę wersję”. Automatycznie raz dziennie wyłącznie po włączeniu w Ustawieniach (Ogólne).
  Pobieranie i instalację użytkownik wykonuje samodzielnie (brak updatera, zob. `docs/release.md`).

Wersja znajduje się w oknie **O programie** (menu Pomoc albo w macOS „O Files and Folders”, lub przez paletę poleceń).

## Wymagania (programowanie)

| Narzędzie | Wersja                                                                                        |
| --------- | --------------------------------------------------------------------------------------------- |
| Node.js   | `^22.22.3`, `^24.15.0` lub `>=26` (wymaganie Angulara 22)                                     |
| pnpm      | 10.x (zob. `packageManager` w `package.json`; np. `corepack enable`)                          |
| Rust      | stable ≥ 1.90 (`rustup`)                                                                      |
| System    | [Wymagania Tauri](https://v2.tauri.app/start/prerequisites/) dla danego systemu operacyjnego  |

- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Windows:** Microsoft C++ Build Tools oraz WebView2 (w Windows 10/11 zazwyczaj obecne).
- **Linux (Debian/Ubuntu):**
  `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`

## Instalacja i uruchomienie

```bash
pnpm install
pnpm tauri dev        # uruchamia serwer deweloperski Angulara (port 1420) + aplikację desktopową
```

Samo `pnpm start` uruchamia wyłącznie frontend w przeglądarce; nie ma tam backendu i aplikacja
wyświetla komunikat „The desktop backend is not available”.

## Sprawdzenia

```bash
pnpm format:check     # Prettier
pnpm lint             # ESLint (angular-eslint)
pnpm test             # testy jednostkowe Angulara (Vitest, jsdom)
pnpm build            # produkcyjny build frontendu
pnpm rust:fmt         # cargo fmt --check
pnpm rust:lint        # cargo clippy -D warnings
pnpm rust:test        # cargo test
pnpm version:check    # zgodność wersji w package.json, tauri.conf.json, Cargo.toml/.lock
pnpm scripts:test     # testy skryptów (wersja, release notes, raport licencji)
pnpm check            # wszystko powyższe po kolei
```

Build wydawniczy: `pnpm tauri build` (pakiety w `src-tauri/target/release/bundle/`; Linux: deb, rpm, AppImage).
Ustawienie wersji: `pnpm version:set X.Y.Z`; Release Notes: `pnpm release:notes`; raport licencji:
`pnpm licenses:report > docs/licenses.md`. Podpisywanie i notoryzacja są przygotowane, ale nie skonfigurowane –
[release.md](release.md), szablony CI: [docs/ci/](../ci/README.md). Ikona aplikacji: źródło
`src-tauri/icons/source/app-icon.png` (1024 px, = `docs/icons/icon-new.png`) → `pnpm tauri icon
src-tauri/icons/source/app-icon.png -o src-tauri/icons` (następnie usunąć foldery `android/`, `ios/` oraz `64x64.png`);
okno O programie `public/app-icon.png` (192 px) i `public/favicon.ico` (16/32/48, bez marginesu) oraz `site/favicon.png`
(64 px, bez marginesu) z tego samego pliku.

## Struktura projektu

```
src/                       frontend Angular
  app/core/fs/             typy DTO, mapowanie błędów, FsApi (jedyne miejsce z invoke())
  app/features/browser/    FileBrowserStore (Signals), FileBrowser
    file-list/             FileList (GuiExpert Table), Controller, Bridge, kolumny, renderery
  app/shared/              formatowanie (rozmiar, data)
  styles.css               tokeny projektu (CSS Custom Properties)
src-tauri/                 backend Rust (Tauri 2)
  src/commands.rs          komendy Tauri (cienka warstwa)
  src/listing.rs           listowanie katalogów (czyste std, przetestowane)
  src/paths.rs             walidacja ścieżek, logika rodziców/okruszków
  src/model.rs, error.rs   DTO i ustrukturyzowane błędy
docs/                      architektura, roadmap, parytet funkcji, analiza starego kodu
prompts/                   prompty funkcji dla kolejnych etapów rozwoju (indeks: prompts/README.md)
CLAUDE.md                  przewodnik pracy z repozytorium (reguły, komendy, GuiExpert Table)
```

## Referencje i licencje

Referencje merytoryczne (wyłącznie zakres funkcji, bez przejętego kodu):

- npm [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) – MIT (według package.json)
- [krocon/node-files-and-folders](https://github.com/krocon/node-files-and-folders) – MIT (według package.json)
- [krocon/files-and-folders](https://github.com/krocon/files-and-folders) – „ISC” w package.json, brak pliku LICENSE
- [krocon/files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) – Custom Source-Available License (CSAL) v1.0 (właściciel praw: GUI Expert GmbH); użycie jako referencja, przejęcie kodu wyłącznie za wyraźną zgodą Marca
- [GuiExpert Table](https://github.com/guiexperttable/mono) – MIT (bieżące wydania)

Ten projekt udostępniany jest na [licencji MIT](../../LICENSE). Licencje zależności: [licenses.md](../licenses.md).
