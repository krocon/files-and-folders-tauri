[English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · [Español](README-es.md) · **Polski** · [Русский](README-ru.md)

<p align="center">
  <img src="docs/logo/png/ff-green-128x128.png" width="96" height="96" alt="Logo Files and Folders">
</p>

<h1 align="center">Files and Folders (FnF)</h1>

<p align="center">
  <b>Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux –<br>
  w duchu Norton Commandera i Total Commandera.</b>
</p>

<p align="center">
  <img alt="Licencja: MIT" src="https://img.shields.io/badge/license-MIT-green">
  <img alt="Platformy: macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue">
  <a href="https://github.com/krocon/files-and-folders-tauri/releases"><img alt="Wydanie: v1.22.0" src="https://img.shields.io/github/v/release/krocon/files-and-folders-tauri?label=release"></a>
</p>

![Files and Folders w klasycznym schemacie kolorów Norton: dwa panele z kartami, cztery zaznaczone zdjęcia i pasek przycisków](docs/screenshots/readme/two-panels.png)

**Zostań mistrzem zarządzania plikami.** Buduję menedżery plików dla siebie od 2016 roku – najpierw wersję działającą
w przeglądarce, a teraz prawdziwą aplikację desktopową. FnF ustawia dwa foldery obok siebie, pozwala zrobić wszystko z
klawiatury i wykonuje wolne operacje w tle, podczas gdy Ty pracujesz dalej. Kopiuj, przenoś, zmieniaj nazwy setek
plików naraz, wyszukuj duplikaty, zaglądaj do archiwów i na serwery – bez sięgania po mysz.

> [!NOTE]
> **Dostępna jest wersja 1.22.0** – pakiety dla macOS, Windows i Linux na [stronie wydań GitHub](https://github.com/krocon/files-and-folders-tauri/releases)
> (zob. [Instalacja](#instalacja)).
> Automatyczne testy działają na Linuksie, macOS i Windows, ale część niuansów platformowych (kosz per dysk w Windows,
> atrybuty, dowiązania) nadal wymaga testów na prawdziwych maszynach macOS i Windows. Rób kopie zapasowe tego, co dla
> Ciebie ważne – i daj znać, jeśli coś się zepsuje.

## Główne funkcje

1. [Dwa panele, wszędzie karty](#dwa-panele-wszędzie-karty)
2. [Klawiatura na pierwszym miejscu – każda funkcja pod jednym skrótem](#klawiatura-na-pierwszym-miejscu)
3. [Znajdź cokolwiek z Palety poleceń](#znajdź-cokolwiek-z-palety-poleceń)
4. [Zadania w tle](#zadania-w-tle)
5. [Bezpieczny domyślnie](#bezpieczny-domyślnie)
6. [Wielokrotna zmiana nazw z podglądem i cofaniem](#wielokrotna-zmiana-nazw-z-podglądem-i-cofaniem)
7. [Metadane z ExifTool](#metadane-z-exiftool)
8. [Wyszukiwanie do karty](#wyszukiwanie-do-karty)
9. [Widok płaski](#widok-płaski)
10. [Duplikaty i podobne obrazy](#duplikaty-i-podobne-obrazy)
11. [Zajętość dysku](#zajętość-dysku)
12. [Archiwa jak foldery](#archiwa-jak-foldery)
13. [Serwery FTP, FTPS i SFTP](#serwery-ftp-ftps-i-sftp)
14. [Podgląd i szybki podgląd](#podgląd-i-szybki-podgląd)
15. [Porównywanie plików](#porównywanie-plików)
16. [Porównywanie i synchronizacja folderów](#porównywanie-i-synchronizacja-folderów)
17. [Grupowanie plików i porządkowanie folderów](#grupowanie-plików-i-porządkowanie-folderów)
18. [Pobieranie z adresów URL](#pobieranie-z-adresów-url)
19. [Czyszczenie Maca z Mole](#czyszczenie-maca-z-mole)
20. [Wiersz poleceń](#wiersz-poleceń)
21. [Terminal](#terminal)
22. [Menu Start](#menu-start)
23. [Schematy kolorów](#schematy-kolorów)
24. [I jeszcze więcej](#i-jeszcze-więcej)

Skróty podano jako _Windows/Linux · macOS_. Każdy z nich można zmienić.

## Dwa panele, wszędzie karty

**Źródło po lewej, cel po prawej – najszybszy sposób na przenoszenie plików.**
Każda strona ma klikalną ścieżkę, ulubione, pasek stanu i dowolną liczbę kart. Przeciągaj karty, aby zmienić ich
kolejność lub przenieść na drugą stronę, zamieniaj panele miejscami albo pokaż w celu ten sam folder co w źródle.
Karty, kursor, zaznaczenia, sortowanie i szerokości kolumn przetrwają restart; każda karta pamięta nawet swoje ostatnie
50 folderów.

Kliknij w pasek ścieżki (lub naciśnij `Ctrl+L` / `⌘L`) i wpisz lub wklej cel. Folder zostanie wyświetlony; pełna ścieżka
do **pliku** przenosi kartę do jego folderu, ustawia na nim kursor i otwiera go tak samo jak podwójne kliknięcie –
łącznie z Twoimi akcjami dwukliku. `Shift+Enter` jedynie przechodzi do miejsca bez otwierania.

`Tab` przełącz stronę · `Ctrl+T` / `Ctrl+W` nowa / zamknij kartę · `Ctrl+U` zamień panele · `Ctrl+Alt+O` cel = źródło ·
macOS: `Tab` · `⌘⌥T` / `⌘⌥W` · `⌘U` · `⌘⌥O`

## Klawiatura na pierwszym miejscu

**Każda funkcja to akcja z nazwą i skrótem – wpisz kilka liter, naciśnij Enter.**
_Paleta poleceń_ znajduje dowolną akcję po nazwie i pokazuje jej skrót, więc uczysz się klawiszy przy okazji. Menu
_Akcje_ prezentuje je wszystkie w grupach. Klasyczne klawisze są tam, gdzie ich oczekujesz: `F3` podgląd, `F5` kopiuj,
`F6` przenieś, `F7` nowy folder, `F8` usuń. Dolny pasek przycisków zmienia się wraz z `Shift`, `Alt` i `Ctrl`.

`Ctrl+Shift+P` paleta · `Ctrl+F12` menu Akcje · `Ctrl+Shift+K` skróty ·
macOS: `⌘⇧P` · `⌃K ⌃M` · `⌘⇧K`

Każde okno dialogowe działa tak samo: `Enter` = główny przycisk (także z pola tekstowego lub pola wyboru), `Esc` =
anuluj, `Ctrl`/`⌘` + litera = pozostałe przyciski (przytrzymaj klawisz, aby zobaczyć litery). Nieodwracalne przyciski,
takie jak _Usuń trwale_, wymagają `Ctrl+Shift`/`⌘⇧` + litera – `Enter` nigdy nie usuwa bezpowrotnie.

![Paleta poleceń: wpisanie „co” wyświetla Copy, Connect to server … z ich skrótami, a poniżej pasujące foldery](docs/screenshots/readme/keyboard.png)

<details>
<summary>Menu <i>Akcje</i> – wszystkie akcje w czterech kolumnach</summary>

![Menu Akcje: wszystkie akcje pogrupowane w czterech kolumnach wraz ze skrótami klawiszowymi](docs/screenshots/readme/actions-menu.png)

</details>

## Znajdź cokolwiek z Palety poleceń

**Wpisz `invoice 2025` – pliki ze wszystkich Twoich folderów, akcje i foldery na jednej liście, z natychmiastową akcją na wyniku.**
Paleta przeszukuje indeks nazw budowany i aktualizowany w tle (wyłącznie nazwy, rozmiary i daty, wyłącznie w pamięci
RAM – ok. 50 MB na milion plików) oraz bezpośrednio Twoje karty, ulubione i ostatnie foldery. Każde słowo musi wystąpić
w nazwie lub nadrzędnym folderze; wielkość liter i znaki diakrytyczne nie mają znaczenia. Zawężaj wyniki przez
`ext:pdf`, `in:Projects`, `size>10m`, `modified:2025` lub `is:dir`; `>` pokazuje tylko akcje, `~/` uzupełnia ścieżkę.
Na trafieniu działają znane klawisze: `Enter` otwiera, `F3` pokazuje podgląd obok listy, `F5`/`F6` otwierają okno
kopiowania/przenoszenia z drugą stroną jako celem, `Shift+F6` zmienia nazwę; `Tab` oferuje resztę – przejdź do
lokalizacji, znajdź podobne pliki, przeanalizuj folder nadrzędny, pokaż wszystkie wyniki w karcie.

`Ctrl+Shift+P` paleta · `Tab` akcje dla wyniku · `Insert` zaznacz wiele ·
macOS: `⌘⇧P` · `Tab` · `Insert`

![Paleta poleceń dla „invoice 2025”: pięć plików z Downloads, Documents i Projects z podświetlonymi słowami](docs/screenshots/readme/palette.png)

## Zadania w tle

**Rozpocznij duże kopiowanie i pracuj dalej – aplikacja nigdy się nie zawiesza.**
Kopiowanie, przenoszenie, usuwanie, pakowanie i wyszukiwanie działają jako zadania z postępem, prędkością i pozostałym
czasem. Wstrzymuj je, wznawiaj i anuluj; wiele zadań ustawia się w kolejce. Wolne dyski sieciowe i serwery obsługiwane
są tak samo – panele pozostają sprawne.

`F5` kopiuj · `F6` przenieś · `Ctrl+F11` zadania · macOS: `F5` · `F6` · `⌃K F6`

![Lista zadań: kopiowanie na 62 procentach z prędkością i przyciskiem pauzy, oczekujące przenoszenie i zakończone usuwanie](docs/screenshots/readme/jobs.png)

## Bezpieczny domyślnie

**Usuwanie trafia do kosza, nic nie jest nadpisywane bez pytania.**
Gdy plik już istnieje, widzisz obie wersje z rozmiarem i datą i decydujesz raz – albo dla wszystkich kolejnych
konfliktów: nadpisz, pomiń, nadpisz jeśli nowszy lub zmień nazwę. Kopie zapisywane są najpierw pod nazwą tymczasową,
więc pod właściwą nazwą nigdy nie pojawi się niedokończony plik. Zmiana nazwy nigdy nie nadpisuje, a groźne cele (dysk
główny, katalog domowy, foldery systemowe) wymagają drugiego potwierdzenia.

`F8` kosz · `Shift+F8` usuń trwale · macOS: `F8`, `⌘⌫` · `⇧F8`, `⌘⌥⌫`

![Pytanie o konflikt: nowy i istniejący plik IMG_4738.jpg z rozmiarem i datą, przyciski Nadpisz, Pomiń, Zmień nazwę, Nadpisz jeśli nowszy i Anuluj kopiowanie](docs/screenshots/readme/safety.png)

## Wielokrotna zmiana nazw z podglądem i cofaniem

**Zmień nazwy setek plików naraz – i zobacz każdą nową nazwę, zanim klikniesz przycisk.**
Buduj nazwy z makr takich jak `[N]` nazwa, `[E]` rozszerzenie, `[C]` licznik, `[D]` data, stosuj reguły wielkości
liter, wyszukiwanie i zamianę z wyrażeniami regularnymi, zamieniaj znaki diakrytyczne i ryzykowne znaki. Błędy
(zduplikowane nazwy, niedozwolone znaki) widać od razu na podglądzie. Zapisuj wzorce jako szablony – a jeśli coś poszło
nie tak: cofnij.

`Ctrl+M` · macOS: `⌘F6`

![Wielokrotna zmiana nazw: wzorzec „Italy 2026 - [C].[E]” zamienia cztery zdjęcia w „Italy 2026 - 0001.jpg” itd.](docs/screenshots/readme/multi-rename.png)

## Metadane z ExifTool

**Nazywaj zdjęcia według dnia wykonania, a muzykę według wykonawcy i tytułu.**
Gdy zainstalowany jest [ExifTool](https://exiftool.org/), FnF czyta to, co jest w Twoich plikach – tylko czyta,
nigdy nie zmienia metadanych.

- **Wielokrotna zmiana nazw** przyjmuje pola, z menu _Metadane…_ lub wpisane ręcznie: `[=@taken]_[C].[E]` →
  `2026-08-14_17-03-22_0001.jpg`, `[=Artist] - [=Title].[E]`, `[=@track] - [=Title].[E]`. Wybierasz, co się dzieje,
  gdy brakuje wartości (pomiń plik, użyj daty pliku, własny tekst) i czy licznik idzie za listą, czy za datą
  wykonania. Wartość nigdy nie wyjdzie poza folder: separatory i znaki sterujące są usuwane.
- **Tabela wszystkich metadanych** pliku z filtrem, kopiowaniem wartości i kopiowaniem jako pole:
  `Alt+F3` · `⌥F3`, `M` w podglądzie (`F3`), przełącznik w szybkim podglądzie, karta we właściwościach.
- **Grupowanie plików według metadanych** (np. `[=@taken;YM]` – folder na miesiąc), **Select if…** z warunkami na
  metadanych (_Zdjęcia bez daty wykonania_, _Zdjęcia z GPS_) i **wyszukiwanie po metadanych** (do trzech warunków,
  np. `Model` zawiera `X-T5`).

ExifTool **nie jest częścią Files and Folders**. Potrzebna jest wersja 12.38 lub nowsza: w macOS komunikat w oknie
instaluje go przez Homebrew po jednym kliknięciu (`brew install exiftool`), można też wziąć pakiet z exiftool.org;
w Linuksie `sudo apt install libimage-exiftool-perl` lub `sudo dnf install perl-Image-ExifTool`; w Windows pobierz
pakiet z exiftool.org i zmień nazwę `exiftool(-k).exe` na `exiftool.exe`. Czytane są tylko pliki lokalne (nie na
serwerach i nie wewnątrz archiwów). W KDE `Alt+F3` otwiera menu okna pulpitu – przypisz tam akcji inny skrót.

![Wielokrotna zmiana nazw z polem metadanych: wzorzec „[=@taken]_[C].[E]” nadaje zdjęciom nazwy z daty wykonania i licznika](docs/screenshots/readme/metadata.png)

## Wyszukiwanie do karty

**Wyniki wyszukiwania trafiają do karty, w której pracujesz jak w zwykłym folderze.**
Szukaj po nazwie (glob lub regex), treści, rozmiarze, dacie i głębokości; wyniki spływają na bieżąco w trakcie
szukania. Kopiuj, przenoś, usuwaj, zmieniaj nazwy i oglądaj trafienia bezpośrednio, przechodź do folderu trafienia lub
ponawiaj wyszukiwanie. Zachowuj ulubione wyszukiwania jako szablony.

`Alt+F7` szukaj · `Ctrl+Shift+F7` szukaj ponownie · `Alt+F10` znajdź folder · macOS: `⌥F7` · `⌘⇧F7` · `⌥F10`

![Wyszukiwanie *.jpg: 22 trafienia we własnej karcie z kolumną folderu](docs/screenshots/readme/search.png)

## Widok płaski

**Wszystkie pliki pod folderem na jednej liście.**
Jak płaski widok w Total Commanderze: wszystkie pliki ze wszystkich podfolderów w tej samej karcie, z kolumną _Ścieżka_.
Sortuj je, zaznaczaj, kopiuj, usuwaj i zmieniaj ich nazwy w poprzek wszystkich podfolderów jednocześnie. Ten sam
klawisz przywraca zwykły widok.

`Ctrl+B` · macOS: `⌘B`

![Widok płaski folderu ze zdjęciami: 36 pozycji z folderu i jego podfolderów Edited, Panorama oraz Videos](docs/screenshots/readme/flat-view.png)

## Przegląd obrazów

**Znajdź zdjęcie, patrząc na nie.**
Jeden klawisz zmienia okno z dwóch paneli w siatkę miniatur, jak w przeglądarce zdjęć: drzewo folderów po lewej,
kafelki powiększane i pomniejszane suwakiem (lub `Ctrl` + kółko myszy), opcjonalnie wszystkie obrazy ze wszystkich
podfolderów. Podwójne kliknięcie pokazuje obraz na dużym widoku – w oknie lub na pełnym ekranie (`F` przełącza), a
strzałki przełączają kolejne. Zaznaczaj obrazy i kopiuj, przenoś lub usuwaj je jak zwykle; ten sam klawisz (lub `Esc`)
przywraca panele dokładnie tak, jak były. Miniatury tworzą się w tle (najnowsze żądanie pierwsze) i są zapisywane w
pamięci podręcznej; pliki RAW z aparatów pokazują wbudowany podgląd.

`Ctrl+Shift+I` · macOS: `⌘⇧I`

## Duplikaty i podobne obrazy

**Zwalniaj miejsce bez strachu: reguły decydują, która kopia zostaje.**
Znajduj pliki o tej samej zawartości (SHA-256, opcjonalnie bajt po bajcie), **podobne obrazy** (inny rozmiar, jakość
lub format) albo podobne komiksy. Reguły takie jak _zachowaj najstarszy_, _najkrótszą ścieżkę_, _wyższą rozdzielczość_
lub _nie ten z „copy” w nazwie_ zaznaczają resztę; dowiązania twarde rozpoznawane są jako ten sam plik. Sprawdź każdą
grupę na miniaturach, a potem usuń do kosza, trwale lub do folderu – każda kopia jest porównywana ponownie tuż przed
usunięciem.

`Alt+Shift+F7` · `Alt+↓` / `Alt+↑` następna / poprzednia grupa · macOS: `⌥⇧F7` · `⌥↓` / `⌥↑`

![Podobne obrazy: oryginał i jego edytowana kopia obok siebie jako miniatury, lista zaznacza mniejszą kopię do usunięcia](docs/screenshots/readme/duplicates.png)

## Zajętość dysku

**Zobacz jednym rzutem oka, co zjada Twój dysk.**
Skanuj zaznaczone foldery, folder pod kursorem albo cały dysk. Lista pokazuje rozmiary z paskami udziału, a drugi panel
rysuje pierścienie lub kafelki. Wchodź do folderów przez `Enter`, wyświetlaj największe pliki, zbierz z wielu folderów
to, co może zniknąć, i usuń przez `F8`.

`Ctrl+Shift+D` · macOS: `⌘⇧D`

![Zajętość dysku katalogu domowego: lista według rozmiaru z paskami udziału i wykresem pierścieniowym; dwa foldery zaznaczone do usunięcia](docs/screenshots/readme/disk-usage.png)

## Archiwa jak foldery

**Otwieraj ZIP, TAR, 7z i RAR jak każdy inny folder.**
Naciśnij `Enter` na archiwum i przeglądaj je; podglądaj (`F3`) i otwieraj pliki w środku, kopiuj je na zewnątrz. Pakuj
do ZIP, 7z, TAR lub TAR.GZ i wypakowuj, także z hasłami (ZIP AES/ZipCrypto, 7z, RAR) trzymanymi wyłącznie w pamięci.
Zewnętrzne archiwa traktowane są jako nieufne: bez zip-slip i bez zip-bomb.
ZIP, TAR i TAR.GZ można modyfikować: kopiuj lub przenoś do nich pliki (`F5`/`F6`, przeciągnij i upuść), usuwaj wpisy
(`F8`) i twórz foldery (`F7`). Archiwum jest zapisywane do pliku tymczasowego i podmieniane dopiero po zakończeniu –
nietknięte wpisy pozostają bit w bit takie same, a anulowanie zostawia oryginał bez zmian. 7z i RAR pozostają tylko do
odczytu.

`Enter` otwórz · `Alt+F5` pakuj · `Alt+F9` wypakuj · `F5`/`F6`/`F8`/`F7` do lub wewnątrz ZIP/TAR · macOS: `Enter` · `⌥F5` · `⌥F9`

![Wewnątrz „Italy 2026 best of.zip”: foldery i zdjęcia z archiwum](docs/screenshots/readme/archives.png)

## Serwery FTP, FTPS i SFTP

**Twoja przestrzeń na serwerze jako folder w panelu.**
Łącz się z serwerami FTP, FTPS i SFTP i pracuj z nimi jak z lokalnym folderem: karty, historia, kopiowanie i
przenoszenie w obie strony jako zadania, usuwanie, zmiana nazw, podgląd. Hasła i hasła do kluczy przechowywane są
**wyłącznie w pęku kluczy systemu** (Pęk kluczy macOS, Menedżer poświadczeń Windows, Secret Service). Klucze hostów SSH
i certyfikaty FTPS są sprawdzane; zwykłe FTP jest oznaczane jako nieszyfrowane.

`Ctrl+K` · macOS: `⌘K`

![Prawy panel pokazuje folder example.org na serwerze SFTP „My server”](docs/screenshots/readme/servers.png)

## Podgląd i szybki podgląd

**Zaglądaj do plików bez otwierania innego programu.**
`F3` pokazuje tekst (z wyszukiwaniem i wykrywaniem kodowania), widok szesnastkowy oraz obrazy. Szybki podgląd pokazuje
plik pod kursorem w drugim panelu podczas poruszania się po liście. _Właściwości_ pokazują daty, uprawnienia i
właściciela.

`F3` podgląd · `Ctrl+Q` szybki podgląd · `Alt+Enter` właściwości · macOS: `F3` · `⌃Q` · `⌘I`

![Szybki podgląd: lewy panel pokazuje zdjęcie spod kursora prawego panelu](docs/screenshots/readme/viewer.png)

### Wbudowany edytor

**Zmień plik tekstowy bez wychodzenia z programu.**
Każdy plik otwiera się we własnym oknie, w kolorach Twojego schematu: kolorowanie składni, szukanie i zamiana, wiele
kursorów, cofanie. Kodowanie, końce wierszy, uprawnienia i atrybuty pozostają bez zmian – albo wybierasz inne na dole.
Jeśli inny program zmieni w tym czasie plik, nic nie zostanie nadpisane bez pytania. `F4` nadal otwiera Twój własny
edytor.

`Ctrl+F4` · macOS: `⌘F4` · w wersji przeglądarkowej: `F4`, w karcie przeglądarki

![Wbudowany edytor przed głównym oknem w błękicie Nortona: docker-compose.yml z kolorową składnią](docs/screenshots/readme/editor.png)

## Porównywanie plików

**Dwa pliki obok siebie, różnice w kolorze.**
Numery wierszy, zmienione, dodane i usunięte linie; ignorowanie białych znaków lub wielkości liter; cały plik albo
wyłącznie zmiany, `F7` skacze do następnej. Pliki binarne porównywane są bajt po bajcie – albo przekaż oba pliki do
FileMerge, WinMerge lub Meld.

Zaznacz dwa pliki – w jednym panelu albo po jednym po obu stronach – i wybierz _Plik ▸ Porównaj pliki…_

![Porównanie tsconfig.json z tsconfig.spec.json: trzy różnice zaznaczone kolorem](docs/screenshots/readme/compare.png)

## Porównywanie i synchronizacja folderów

**Które pliki się różnią – i jak zrównać obie strony.**
`Shift+F2` zaznacza to, czego brakuje lub co jest nowsze po drugiej stronie (poziom główny, jak w Total Commanderze).
_Plik ▸ Synchronizuj foldery…_ (`Ctrl+Shift+S` / `⌘⇧S`) porównuje oba foldery ze wszystkimi podfolderami – rozmiar i
datę z tolerancją (FAT/SMB: 2 s, opcjonalnie ignorując przesunięcie o 1 godzinę), opcjonalnie bajt po bajcie – i
sugeruje akcję dla każdego wiersza: kopiuj →, kopiuj ←, usuń, nic. Zmieniaj je strzałkami, `Del` i `Spacją`, sprawdź
podsumowanie i startuj. Kopie korzystają z plików tymczasowych, usunięcia trafiają do kosza, a nic zmienionego od
chwili porównania nie zostanie nadpisane. Nazwy w NFC i NFD (macOS) oraz – tam, gdzie system ignoruje wielkość liter –
`A.txt` i `a.txt` rozpoznawane są jako ten sam plik.

![Synchronizacja folderów: folder ze zdjęciami wobec kopii zapasowej, jedenaście plików do skopiowania w prawo i jeden w lewo](docs/screenshots/readme/sync.png)

## Grupowanie plików i porządkowanie folderów

**Uporządkuj zabałaganiony folder jednym ruchem.**
_Grupuj pliki_ przenosi lub kopiuje pliki do folderów tworzonych na podstawie ich nazw (część przed kolejnym numerem,
pierwsze słowo, tekst przed myślnikiem, pierwsze litery) – z podglądem. _Wyczyść foldery_ ocenia każdy zaznaczony
folder – a bez zaznaczenia każdy folder wewnątrz wyświetlanego: _pozostałość_ zawiera wyłącznie puste foldery i dodatki
i znika w całości, folder z zawartością zostaje – a okno podaje powód („3 pliki · 1,8 GB (.cbr)”). Profil _Tylko puste
foldery_ jest bezpieczny wszędzie; _Pozostałości wydań_ traktuje jako dodatki także `.nfo`, `.sfv` i próbki wideo
(„sample” powyżej 300 MiB to film i zachowuje swój folder; `sample-contract.docx` to dokument i zostaje; napisy znikają
tylko razem z taką pozostałością – same lub obok filmu są treścią – podobnie obrazy z wydania: te w folderze `Proof`
oraz ten nazwany jak jego folder; folder ze zdjęciami zostaje); _Własny_ przyjmuje Twoje nazwy i wzorce, np. `*.bak`.
Domyślnie wszystko trafia do kosza, każda pozostałość jako jeden wpis. _Utwórz foldery_ zakłada wiele folderów z
szablonu.
_Grupuj seriale według sezonów_ zbiera odcinki jednego lub wielu zaznaczonych folderów seriali – także z podfolderów
wydań – i kopiuje (lub przenosi) je do `S01`, `S02` … po drugiej stronie, w samym folderze serialu albo w folderze o
jego nazwie, rozpoznając `S01E01`, `1x01` i pokrewne; próbki i pliki `.nfo` są pomijane, a po przeniesieniu opróżnione
foldery wydań mogą trafić do kosza.

`Alt+G` grupuj · `Alt+Shift+G` seriale według sezonów · `Ctrl+Alt+R` wyczyść · `Ctrl+F7` wiele folderów · macOS: `⌥G` · `⌥⇧G` · `⌘⌥R` · `⌘F7`

![Grupowanie plików: cztery zdjęcia trafiają do folderu IMG, pokazane na podglądzie](docs/screenshots/readme/organize.png)

![Czyszczenie folderów: trzy foldery wydań z samymi plikami .nfo i próbkami to pozostałości, komiksy zostają](docs/screenshots/readme/clean-folders.png)

## Pobieranie z adresów URL

**Wklej adresy, wybierz folder lewego lub prawego panelu, kliknij Pobierz.**
Files and Folders przekazuje każdy adres do [yt-dlp](https://github.com/yt-dlp/yt-dlp) i pokazuje pobieranie jako
zadanie: postęp dla każdego adresu, anulowanie (także uruchomionego `ffmpeg`), _Ponów_ dla nieudanych. Profile
pokrywają typowe przypadki – _Najlepsze wideo_, _Wideo do 1080p (mp4)_, _Tylko audio (mp3)_ – a nazwa pliku powstaje z
szablonu z podglądem. Podczas pobierania lista pokazuje jeden wiersz kursywą z przyszłą nazwą i paskiem postępu –
zamiast plików `.part` i `.ytdl` z yt-dlp (ustawienie _Pokazuj pobieranie jako docelowy plik_). Akceptowane są tylko
zwykłe adresy `http`/`https` i nie ma pola na dowolne opcje yt-dlp: program uruchamiany jest bezpośrednio, nigdy przez
powłokę, i zapisuje wyłącznie w wybranym folderze.

yt-dlp **nie jest częścią Files and Folders** – zainstaluj go samodzielnie (`brew install yt-dlp ffmpeg deno`,
`winget install yt-dlp.yt-dlp`, `pipx install yt-dlp`); `ffmpeg` jest potrzebny do audio i łączenia strumieni, a
środowisko JavaScript takie jak `deno` do YouTube. Okno pokazuje, co wykryto. To Ty odpowiadasz za posiadanie prawa do
pobierania treści.

`Ctrl+Alt+U` · macOS: `⌘⌥U`

![Pobieranie z adresów URL: folder docelowy, trzy adresy, z których jeden został odrzucony, profil Najlepsze wideo i szablon nazwy pliku](docs/screenshots/readme/url-download.png)

## Czyszczenie Maca z Mole

**Zobacz, co usunęłoby czyszczenie – zanim cokolwiek zostanie usunięte.** _(macOS)_
Files and Folders obsługuje [Mole](https://github.com/tw93/Mole), otwarte narzędzie do czyszczenia `mo clean`. Jego
podgląd staje się tabelą – obszar, ścieżka, rozmiar, największe na górze – a pod nią uwagi Mole i jego własna suma.
_Pokaż w panelu_ przechodzi do wpisu, _Chroń_ dodaje go do listy ochrony Mole. _Wyczyść…_ pyta jeszcze raz i mówi,
co to oznacza: Mole usuwa trwale i opróżnia kosz. Przebieg jest zadaniem, które możesz anulować.

Mole **nie jest częścią Files and Folders**. Jeśli go brakuje, okno proponuje instalację przez Homebrew
(`brew install mole`) – jedno kliknięcie, a bez niego nic się nie dzieje; aktualizacje pozostają po stronie
Homebrew. Aplikacja nigdy nie używa `sudo` i nigdy nie pyta o hasło: pamięci podręczne systemu pozostają nietknięte,
a na Macu, na którym `sudo` działa bez hasła, okno odsyła do terminala.

Menu _Commands → Wyczyść Maca (Mole)…_ albo paleta poleceń.

![Czyszczenie Maca z Mole: podgląd jako tabela z obszarem, ścieżką i rozmiarem, uwagami i sumą Mole oraz przyciskami Pokaż w panelu, Chroń i Wyczyść](docs/screenshots/readme/mole.png)

## Wiersz poleceń

**Linia poleceń pod panelami – w folderze, który właśnie oglądasz.**
Wpisz polecenie, naciśnij `Enter`; wynik strumieniuje poniżej, a historia pamięta Twoje komendy. `Ctrl+Shift+Enter`
wstawia zaznaczone nazwy, poprawnie zacytowane dla Twojej powłoki. Do programów interaktywnych _Otwórz terminal tutaj_
uruchamia prawdziwy terminal.

`Shift+F11` · macOS: `⇧F11`

![Wiersz poleceń z wynikiem git status w folderze ze zdjęciami](docs/screenshots/readme/shell.png)

## Terminal

**Prawdziwy terminal pod panelami – do wszystkiego, czego wiersz poleceń nie potrafi.**
`vim`, `htop`, `ssh` z prośbą o hasło, pager, kolory: terminal uruchamia Twoją powłokę (zsh, bash, fish; PowerShell
lub cmd w Windows) w folderze aktywnego panelu. Wiele terminali w kartach, dwa obok siebie, wyszukiwanie w wyjściu,
kopiowanie i wklejanie. Gdy tam piszesz, każdy klawisz trafia do powłoki – `F5` niczego nie kopiuje. _Przejdź do
folderu aktywnego panelu_ wpisuje za Ciebie `cd`, a `Enter` zostawia Tobie; terminal nigdy sam nie zmienia folderu
panelu. Można go wyłączyć w ustawieniach.

`Ctrl+J` · macOS: `⌘J` pokazuje go i ukrywa, `Ctrl+Shift+J` · `⌘⇧J` przełącza między listą plików a terminalem.

![Dwa terminale obok siebie pod panelami, wyszukiwanie znalazło README dwa razy](docs/screenshots/readme/terminal.png)

## Menu Start

**Twój własny starter programów, skryptów i folderów.**
Zbuduj menu z podmenu i przypisz pozycjom własne skróty. Parametry działają jak w Total Commanderze: `%P%N` plik pod
kursorem, `%S` wszystkie zaznaczone pliki, `%T` folder z drugiej strony. Programy uruchamiane są bezpośrednio – nigdy
przez powłokę – albo, per pozycja, w oknie terminala, które pokazuje wynik i zostaje otwarte.

`Alt+S` · macOS: `⌥S`

![Menu Start: VS Code, GIMP, Terminal tutaj, Projects, Backup drive i podmenu Scripts](docs/screenshots/readme/starter.png)

## Schematy kolorów

**Błękit Nortona? Biel papieru? Ciemny motyw? Twój wybór – albo własny projekt.**
Dwadzieścia siedem wbudowanych schematów: osiem klasycznych z wcześniejszych wersji (Light, Paper, Bitbucket, Cypress,
Blackboard, Coffee, Combat, Norton) plus nowoczesne Light, Dark, Crimson, Combat 2, G-Man, One Dark, One Dark Vivid, True Dark, True
Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 oraz pięć motywów Rainglow (Bold, Earthsong, Legacy,
Heroku, Piggy). _Zgodnie z systemem_ przełącza między jasnym a ciemnym schematem. Edytor na żywo sprawdza każdą parę
kolorów pod kątem kontrastu WCAG; schematy można eksportować i importować.

_Konfiguracja ▸ Edytor motywów…_ · `Ctrl+Alt+Shift+T` następny schemat · macOS: `⌘⌃⌥T` · Pochodzenie i uwagi o kontraście: [docs/pl/themes.md](docs/pl/themes.md)

![Edytor schematów kolorów z wybranym schematem Norton i zaliczonym testem kontrastu](docs/screenshots/readme/themes.png)

### Edycja kolorów na żywo

**Wskaż, zmień, od razu zobacz.**
Mały edytor we własnym oknie – aplikacja obok pozostaje bez zmian i natychmiast pokazuje każdy ruch suwaka.
**Wskaźnik** podaje kolory klikniętego obszaru: tekst, tło, linia. Pole koloru, suwaki, HEX, RGB i HSL, kolory już użyte
w schemacie oraz **pipeta** dla aplikacji i (macOS, Windows) całego ekranu; kontrast jest sprawdzany na bieżąco. Cofnij
wycofuje całe przeciągnięcia. Wbudowane schematy nigdy się nie zmieniają: pracujesz na kopii.

_Widok ▸ Schemat kolorów ▸ Edytuj kolory na żywo…_ · Wskaźnik `Ctrl+Shift+E` · macOS: `⌘⇧E`

![Edytor kolorów na żywo obok głównego okna w błękicie Nortona: wskaźnik podaje kolory listy plików](docs/screenshots/readme/live-colour-editor.png)

Wszystkie dwadzieścia siedem schematów:

![Główne okno we wszystkich dwudziestu siedmiu schematach kolorów](docs/screenshots/colour-schemes-overview.png)

## I jeszcze więcej

Drobiazgi, które codziennie oszczędzają czas:

- **Szybki filtr na kartę** – wpisz `*.jpg -thumb`, a lista pokaże tylko pasujące pozycje (`Ctrl+Alt+F` · `⌘⌥F`);
  ukryte pliki włączane i wyłączane (`Ctrl+H` · `⌘⇧.`)
- **Kolumny i widoki na kartę** – wybierz kolumny listy i ich kolejność (prawy klik na nagłówek kolumny lub _Widok →
  Kolumny_): rozszerzenie, rozmiar, zmodyfikowany, utworzony, ostatni dostęp, uprawnienia, typ – dla obu paneli i
  wszystkich kart, przy zachowaniu szerokości na kartę. Każda karta pokazuje folder w widoku _pełnym_ (`Ctrl+F2` ·
  `⌘1`), _skróconym_ z nazwami obok siebie (`Ctrl+F1` · `⌘2`) lub jako _miniatury_ (`Ctrl+Shift+F1` · `⌘3`) – ten sam
  kursor, zaznaczenia i klawisze we wszystkich trzech
- **Rozmiary folderów** – `Spacja` na folderze zaznacza go i oblicza jego rozmiar, `Alt+Shift+Enter` robi to dla
  wszystkich zaznaczonych folderów (można anulować, bez podążania za dowiązaniami symbolicznymi)
- **Menu folderu ▾** – dyski z systemem plików i wolnym miejscem, serwery, ulubione (`Ctrl+D` · `⌘D`) i ostatnio
  odwiedzane foldery w jednym menu (`Alt+F1` / `Alt+F2`)
- **Historia na kartę** – wstecz i dalej z pozycją kursora i przewijania (`Alt+←` / `Alt+→` · `⌘[` / `⌘]`, także
  przyciski myszy 4/5)
- **Zaznacz według wzorca** – _Rozszerz / Zawęź zaznaczenie_ z symbolami wieloznacznymi lub regex i gotowymi
  przyciskami dla typów plików (obrazy, filmy, dokumenty…; `Num+` / `Num−`)
- **Agenci AI (MCP)** – klient MCP na Twoim komputerze (Claude Desktop, Claude Code) widzi panele i zaznaczone pliki,
  korzysta z wyszukiwania, zajętości dysku, duplikatów i porównywania folderów oraz _proponuje_ kopiowanie,
  przenoszenie, zmianę nazw lub usuwanie: otwiera się zwykłe okno dialogowe z pełną listą i nic nie zmienia się, dopóki
  tam nie potwierdzisz. Domyślnie wyłączone, wyłącznie lokalne, brak narzędzia do powłoki czy otwierania plików – zob.
  [docs/pl/mcp.md](docs/pl/mcp.md)
- **Zaznacz, jeśli…** – warunkowe zaznaczanie według plików towarzyszących w tym samym folderze (np. _wszystkie filmy i
  ich okładki, gdy okładka istnieje_, filmy bez okładki, RAW bez JPEG), porównanie z drugim panelem, rozmiar, data/wiek
  i reguły nazwy, z podglądem na żywo i zapisywanymi szablonami (`Ctrl+Alt+S` · `⌘⌥S`)
- **Schowek** – nazwy lub pełne ścieżki zaznaczonych wpisów, także jako JSON (`Ctrl+Alt+N` / `Ctrl+Alt+C` ·
  `⌘⌥N` / `⌘⌥C`)
- **Menu kontekstowe** dopasowane do zaznaczenia (`Shift+F10`), pasek menu ze wszystkimi akcjami – natywny w macOS
- **Nowe pliki i zagnieżdżone foldery** – `Shift+F4` tworzy plik, `F7` przyjmuje `a/b/c`, a po `S01`, `S02` proponuje
  `S03`
- **Prywatność** – bez konta, bez telemetrii, nic nie dzwoni do domu; hasła serwerów mieszkają w systemowym pęku kluczy,
  a hasła archiwów wyłącznie w pamięci
- **Sprawdzanie aktualizacji** – pyta GitHub o najnowsze wydanie tylko wtedy, gdy wybierzesz _Pomoc → Sprawdź
  aktualizacje…_ (macOS: menu aplikacji) lub raz dziennie, jeśli włączysz to w ustawieniach; nową wersję pobierasz sam
- **Z myślą o dostępności** – każde okno dialogowe, menu i lista działają samą klawiaturą; role i komunikaty ARIA są na
  miejscu, choć aplikacja nie była jeszcze testowana z czytnikiem ekranu

Oraz większe narzędzia:

- **Zmiana atrybutów** – uprawnienia (ósemkowo lub bitowo), atrybuty Windows, _ukryty_ w macOS, czasy; dla wielu wpisów
  naraz i opcjonalnie dla zawartości folderów (`Ctrl+Shift+F2` · `⌘⇧F2`)
- **Sumy kontrolne** – tworzenie i weryfikacja list SHA-256/SHA-512/SHA-1/MD5 (zgodnych z `sha256sum`)
- **Przeciągnij i upuść** między panelami oraz z/do Findera/Eksploratora/Twojego menedżera plików; z `Ctrl+Shift`
  (`⌘⌥`) tworzy dowiązania symboliczne
- **Obrazy z przeglądarki** – przeciągnij obraz ze strony internetowej do panelu: zostanie pobrany i tam zapisany
  (macOS; nigdy nie zastępuje pliku)
- **Automatyczne odświeżanie** – zmiany wprowadzone przez inne programy pojawiają się w mniej niż sekundę
- **Zewnętrzne narzędzia** oraz _Otwórz terminal tutaj_ / _Pokaż w Finderze/Eksploratorze_ – uruchamiane bez powłoki
- **Konfigurowalne** – pasek przycisków, typy plików, skróty dla każdego systemu; okno ustawień z wyszukiwaniem,
  eksportem i importem
- **Import z poprzedniej wersji** (_files-and-folders-mr_): skróty, przyciski, schematy kolorów, narzędzia…
- **41 języków** – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara,
  Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti,
  Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe,
  Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська. Aplikacja używa języka systemu albo
  wybranego w ustawieniach i przełącza się od razu. Większość to tłumaczenia maszynowe, jeszcze niesprawdzone przez
  rodzimych użytkowników – poprawki są mile widziane
- Sprawna praca z **wolnymi i sieciowymi dyskami** (pamięć podręczna list, nic nie blokuje okna)

Pełna lista ze wszystkimi szczegółami znajduje się w [docs/pl/features.md](docs/pl/features.md).

## Instalacja

**Wersja 1.22.0** jest dostępna na [stronie wydań GitHub](https://github.com/krocon/files-and-folders-tauri/releases);
możesz też zbudować aplikację samodzielnie (zob. [Rozwój](#rozwój)):

| System  | Minimum                                               | Pakiet                                    |
| ------- | ----------------------------------------------------- | ----------------------------------------- |
| macOS   | 12 Monterey (Apple Silicon i Intel)                   | `.dmg` (uniwersalny)                      |
| Windows | 10 / 11 (x64)                                         | `-setup.exe` (bez admina) lub `.msi`      |
| Linux   | WebKitGTK 4.1 – Ubuntu 22.04+, Debian 12+, Fedora 36+ | `.deb`, `.rpm`, `.AppImage`               |

Aplikacja dla macOS jest podpisana certyfikatem Apple Developer ID i notaryzowana przez Apple. Instalatory dla Windows
**nie są jeszcze podpisane**: w SmartScreen wybierz _Więcej informacji_ → _Uruchom mimo to_.

### Na serwerze (Unraid, Docker)

Ten sam menedżer plików dla udziałów serwera NAS, obsługiwany w przeglądarce: `ghcr.io/krocon/files-and-folders`
(amd64, arm64), ukazuje się z każdym wydaniem. Udział systemowy jest zablokowany, pojedyncze dyski są ukryte, można
zablokować kolejne foldery, usunięte pliki trafiają do `.Recycle.Bin` w swoim udziale, a hasło jest wymagane.
Instrukcja: [docs/unraid.md](docs/unraid.md), wszystkie ustawienia: [docs/server.md](docs/server.md) (po angielsku).

## Skróty klawiszowe (wybór)

Wszystkie skróty można zmienić w **Skróty klawiszowe…** (`Ctrl+Shift+K` / `⌘⇧K`); paleta poleceń
(`Ctrl+Shift+P` / `⌘⇧P`) wyświetla każdą akcję.

| Akcja                                            | Windows / Linux                       | macOS                   |
| ------------------------------------------------ | ------------------------------------- | ----------------------- |
| Podgląd                                          | `F3`                                  | `F3`                    |
| Edytuj (narzędzie `edit`)                        | `F4`                                  | `F4`                    |
| Edytuj we wbudowanym edytorze                    | `Ctrl+F4`                             | `⌘F4`                   |
| Kopiuj / Przenieś                                | `F5` / `F6`                           | `F5` / `F6`             |
| Utwórz folder                                    | `F7`                                  | `F7`                    |
| Usuń (kosz) / usuń trwale                        | `F8` / `Shift+F8`                     | `F8`, `⌘⌫` / `⌘⌥⌫`      |
| Zmień nazwę na liście / w oknie dialogowym       | `F2` / `Shift+F6`                     | `F2` / `⇧F6`            |
| Wielokrotna zmiana nazw                          | `Ctrl+M`                              | `⌘F6`                   |
| Pokaż metadane                                   | `Alt+F3`                              | `⌥F3`                   |
| Paleta poleceń – akcje, foldery i pliki          | `Ctrl+Shift+P`                        | `⌘⇧P`                   |
| Menu Akcje ▴ / menu Start ▴                      | `Alt+A` / `Alt+S`                     | `⌥A` / `⌥S`             |
| Szukaj                                           | `Alt+F7`                              | `⌥F7`                   |
| Znajdź folder (zmiana katalogu)                  | `Alt+F10`                             | `⌥F10`                  |
| Porównaj foldery (zaznacz) / synchronizuj        | `Shift+F2` / `Ctrl+Shift+S`           | `⇧F2` / `⌘⇧S`           |
| Widok płaski (wszystkie pliki poniżej)           | `Ctrl+B`                              | `⌘B`                    |
| Przegląd obrazów (kafelki, duży widok)           | `Ctrl+Shift+I`                        | `⌘⇧I`                   |
| Widok pełny / skrócony / miniatur karty          | `Ctrl+F2`, `Ctrl+F1`, `Ctrl+Shift+F1` | `⌘1`, `⌘2`, `⌘3`        |
| Zaznacz / odznacz                                | `Spacja`, `Insert`                    | `Spacja`                |
| Zaznacz, jeśli… (zaznaczanie warunkowe)          | `Ctrl+Alt+S`                          | `⌘⌥S`                   |
| Przełącz panel                                   | `Tab`                                 | `Tab`                   |
| Nowa karta / zamknij kartę                       | `Ctrl+T` / `Ctrl+W`                   | `⌘⌥T` / `⌘⌥W`           |
| Zamień panele (ze wszystkimi kartami)            | `Ctrl+U` (`Ctrl+Shift+U`)             | `⌘U` (`⌘⇧U`)            |
| Cel = źródło / otwórz w drugim panelu            | `Ctrl+Alt+O` / `Ctrl+←`, `Ctrl+→`     | `⌘⌥O` / `⌘⌥←`, `⌘⌥→`    |
| Przesuń kartę w lewo / w prawo                   | `Ctrl+Shift+PgUp` / `Ctrl+Shift+PgDn` | `⌃⇧PgUp` / `⌃⇧PgDn`     |
| Utwórz dowiązanie                                | `Ctrl+Shift+F5`                       | `⌘⇧F5`                  |
| Przejdź do ścieżki                               | `Ctrl+L`                              | `⌘L`                    |
| Przełącz ukryte pliki                            | `Ctrl+H`                              | `⌘⇧.`                   |
| Szybki podgląd                                   | `Ctrl+Q`                              | `⌃Q`                    |
| Pakuj / wypakuj                                  | `Alt+F5` / `Alt+F9`                   | `⌥F5` / `⌥F9`           |
| Grupuj seriale według sezonów                    | `Alt+Shift+G`                         | `⌥⇧G`                   |
| Znajdź duplikaty / następna, poprzednia grupa    | `Alt+Shift+F7` / `Alt+↓`, `Alt+↑`     | `⌥⇧F7` / `⌥↓`, `⌥↑`     |
| Właściwości / zmień atrybuty                     | `Alt+Enter` / `Ctrl+Shift+F2`         | `⌘I` / `⌘⇧F2`           |
| Otwórz terminal tutaj                            | `Ctrl+Shift+C`                        | `⌘⇧C`                   |
| Połącz z serwerem                                | `Ctrl+K`, `Ctrl+N`                    | `⌘K`, `⌘N`              |
| Wiersz poleceń                                   | `Shift+F11`                           | `⇧F11`                  |
| Terminal / lista ↔ terminal                      | `Ctrl+J` / `Ctrl+Shift+J`             | `⌘J` / `⌘⇧J`            |
| Pełny ekran                                      | `F11`                                 | `⌃⌘F` (menu _Okno_)     |
| Ustawienia                                       | `Ctrl+,`                              | `⌘,`                    |

Pełna tabela znajduje się w [docs/pl/features.md](docs/pl/features.md).

## Personalizacja

Wszystko jest zapisywane jako JSON w folderze konfiguracji aplikacji i można to edytować w samej aplikacji:

- **Kolory** – okno _Schematy kolorów…_ z podglądem na żywo; schematy można eksportować jako `<name>.theme.json` i
  ponownie importować (obsługiwany jest też dawny format `--fnf-*` z poprzednich wersji).
- **Skróty** – osobno na system (`macos`, `windows`, `linux`), nadpisania w `keymap.json`. Akcja może mieć wiele
  skrótów, możliwe są też sekwencje takie jak `⌃K F6`.
- **Narzędzia zewnętrzne** – `tools.json`: `program` + tablica `args` ze znacznikami takimi jak `{file}`, `{files}`,
  `{dir}`, `{targetDir}`; opcjonalny `shortcut`. Przykład:

  ```json
  { "id": "edit", "label": "Edit", "program": "code", "args": ["{files}"] }
  ```

- **Akcje podwójnego kliknięcia** – menu _Konfiguracja_ lub _Akcje_ → _Akcje podwójnego kliknięcia…_: reguły z wzorcem
  pliku, opcjonalnym pytaniem tak/nie oraz poleceniem (`*.js` → `node %N`) decydują, co robi dwuklik na pasującym
  pliku zamiast go otwierać – z przytrzymanymi klawiszami lub bez, więc Shift+dwuklik może uruchamiać `node %N`, podczas
  gdy zwykły dwuklik dalej otwiera plik (reguła wymaga dokładnie swoich klawiszy; zaznaczenia po pierwszym kliknięciu są
  przywracane). Program uruchamia się w folderze pliku, w tle lub w oknie terminala pokazującym wyjście i pozostającym
  otwartym; nazwy plików nigdy nie stają się składnią powłoki. Każda pasująca reguła pojawia się również w menu
  kontekstowym pliku (_Uruchom: node %N_) oraz w palecie poleceń. Preinstalowane: `node %N` dla `*.js *.mjs *.cjs` w
  oknie terminala (⌘/Ctrl+dwuklik). Okno dialogowe ma własną pomoc. Zapisane w `file-actions.json`.
- **Menu Start** – menu _Start_, przycisk _Start ▴_ obok _Akcje ▴_ lub `Alt+S`: własne pozycje szybkiego uruchamiania
  (programy, skrypty, foldery, podmenu), edytowane przez _Zmień menu Start…_ i zapisane w `starter.json`. Parametry jak
  w Total Commanderze – `%P%N` plik pod kursorem, `%N` nazwa, `%O`/`%E` nazwa bez rozszerzenia / samo rozszerzenie,
  `%P`/`%T` folder strony aktywnej/drugiej, `%S` wszystkie zaznaczone pozycje; każde słowo to osobny argument, nic nie
  przechodzi przez powłokę. Każda pozycja może mieć własny skrót.
- **Przyciski** – _Konfiguracja przycisków…_ (menu _Konfiguracja_): dla każdego zestawu modyfikatorów (brak, `Shift`,
  `Ctrl`/`⌘`, `Alt`) akcje dolnego paska; zmienione zestawy trafiają do `buttons.json`.
- **Typy plików** – _Typy plików…_: kategorie z rozszerzeniami, ikoną i kolorem; sterują ikonami plików oraz szablonami
  w _Zaznacz według wzorca_ (`filetypes.json`, odczytywany jest też dawny format `[{label, extensions}]`).
- **Ustawienia** – `settings.json` (rozmiary, format daty, wysokość wiersza, kosz, folder startowy, język, własne
  szablony wyszukiwania…); całą konfigurację można wyeksportować i zaimportować jako jeden plik.
- **Migracja z poprzedniej wersji** – _Importuj z Files and Folders (stare)…_ (menu _Konfiguracja_, _Ustawienia ▸
  Dane_) czyta folder `assets` z _files-and-folders-mr_ (wystarczy folder repozytorium), pokazuje dla każdego obszaru,
  co zostanie zaimportowane, co koliduje i czego nie da się przenieść, a dla każdego zmienionego pliku zachowuje `.bak`.

## Rozwój

Wymagania: **Node.js** `^22.22.3` / `^24.15.0` / `>=26`, **pnpm** 10 (`corepack enable`), **Rust** stable ≥ 1.90 oraz
[wymagania wstępne Tauri](https://v2.tauri.app/start/prerequisites/) dla Twojego systemu
(macOS: Xcode Command Line Tools; Windows: narzędzia kompilacji C++ + WebView2; Linux: `libwebkit2gtk-4.1-dev` i
zależności).

```bash
git clone https://github.com/krocon/files-and-folders-tauri.git
cd files-and-folders-tauri
pnpm install
pnpm tauri dev        # Serwer deweloperski Angulara (port 1420) + okno desktopowe
```

| Zadanie                                                  | Polecenie                                                       |
| -------------------------------------------------------- | --------------------------------------------------------------- |
| Wszystkie sprawdzenia (format, lint, testy, build, Rust) | `pnpm check`                                                    |
| Testy frontendu (Vitest)                                 | `pnpm test`                                                     |
| Testy Rusta / Clippy                                     | `pnpm rust:test` / `pnpm rust:lint`                             |
| Build wydania (pakiety na system)                        | `pnpm tauri build`                                              |
| Zrzuty ekranu każdego schematu × każdego okna            | `pnpm screenshots` ([docs/screenshots.md](docs/screenshots.md)) |
| Obrazy tego README                                       | `pnpm screenshots:readme`                                       |

Architektura i zasady: [docs/pl/architecture.md](docs/pl/architecture.md) i [CLAUDE.md](CLAUDE.md);
proces wydawania: [docs/pl/release.md](docs/pl/release.md); co gotowe i co dalej:
[docs/roadmap.md](docs/roadmap.md) oraz [docs/feature-parity.md](docs/feature-parity.md).

### Stos technologiczny

- **Tauri 2** – lekka natywna powłoka, wąskie walidowane komendy, ścisłe CSP, brak szerokich wtyczek systemu plików czy powłoki
- **Rust** – listowanie, operacje na plikach, silnik zadań, wyszukiwanie, archiwa, obserwator zmian, kod platformowy
- **Angular 22** – komponenty standalone, sygnały, zoneless, czysty CSS z tokenami projektu
- **[GuiExpert Table](https://github.com/guiexperttable/mono)** – lista plików i wszystkie tabele podglądu
- **Font Awesome 4.5** – ikony

## Historia

FnF zaczął w 2016 roku jako mój poligon dla technologii webowych: menedżer plików działający w przeglądarce z serwerem
Node.js wykonującym operacje na plikach. W 2025 roku zbudowałem go od nowa z NestJS i Angularem, a w 2026 stał się
prawdziwą aplikacją desktopową – małym natywnym programem bez lokalnego serwera WWW i bez karty przeglądarki.

| Rok  | Projekt                                                                | Stos                                                  |
| ---- | ---------------------------------------------------------------------- | ----------------------------------------------------- |
| 2016 | [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) | Node.js, Socket.IO, AngularJS – działa w przeglądarce |
| 2025 | [files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) | NestJS, Angular 20 – działa w przeglądarce            |
| 2026 | **files-and-folders-tauri** (to repozytorium)                          | Tauri 2, Rust, Angular 22 – natywna aplikacja         |

## Współtworzenie

Zgłoszenia błędów i pomysły są mile widziane na [GitHubie](https://github.com/krocon/files-and-folders-tauri/issues).
Ponieważ aplikacja nadal szybko się rozwija, przed rozpoczęciem większego pull requesta otwórz proszę zgłoszenie.

## Licencja

[MIT](LICENSE) © Marc Kronberg

Licencje podmiotów trzecich: [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (pełne teksty dostarczane z aplikacją), przegląd w [docs/licenses.md](docs/licenses.md).
