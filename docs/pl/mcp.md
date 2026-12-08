[English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · [Español](../es/mcp.md) · **Polski** · [Русский](../ru/mcp.md)

# Interfejs MCP

Files and Folders ma wbudowany **serwer MCP** ([Model Context Protocol](https://modelcontextprotocol.io)): agent AI
(Claude Desktop, Claude Code, inni klienci MCP) współpracuje z **uruchomioną aplikacją**. Widzi to samo co Ty (panele,
karty, kursor, zaznaczone pliki), korzysta z silników aplikacji (wyszukiwanie, indeks nazw, zajętość dysku, duplikaty,
porównywanie folderów, sumy kontrolne) i **proponuje** operacje na plikach – wykonanie następuje dopiero po Twoim
potwierdzeniu w zwykłym oknie dialogowym aplikacji.

> Klient MCP nie zrobi niczego, czego nie mógłby zrobić użytkownik myszą i klawiaturą – ani niczego, co zmienia pliki,
> bez potwierdzenia w oknie.

Projekt, decyzje i model zagrożeń: [`prompts/done/071-mcp-schnittstelle.design.md`](../../prompts/done/071-mcp-schnittstelle.design.md).
Stan: macOS i Linux. Windows: brak jeszcze warstwy transportowej (ustawienie wyświetla „jeszcze niedostępne na tej
platformie”).

## Włączanie

MCP jest **wyłączony**, dopóki go nie włączysz: **Ustawienia → MCP (agenci AI)**.

| Ustawienie | Domyślnie | Znaczenie |
| --- | --- | --- |
| `mcp.enabled` – Pozwól agentom AI pracować z tą aplikacją | wył. | Wył.: nic nie nasłuchuje, gniazdo nie istnieje. Wł.: lokalni klienci mogą się łączyć. |
| `mcp.allowContent` – Zezwól na zawartość plików | wył. | `read_text` i wyszukiwanie w treści. Wył.: tylko nazwy, rozmiary, daty. Nawet po włączeniu: nigdy pliki z poświadczeniami ani nic z prywatnej części katalogu domowego (zob. Model bezpieczeństwa 7). |
| `mcp.roots` – Foldery widoczne dla agentów | puste = katalog domowy | Jeden folder na wiersz. Wszystko poza nimi jest odrzucane (`out_of_scope`), także przez dowiązanie symboliczne. Folder z prywatnej części katalogu domowego wpisany tutaj (`~/.config/mojprojekt`) jest tym samym dostępny również dla treści. |
| `mcp.clients` – Zawsze dozwoleni klienci | puste | Nazwy, dla których wybrano „Zawsze zezwalaj”. Usunięcie wiersza = cofnięcie zgody. |

Aplikacja musi działać. Mostek nigdy jej nie uruchamia.

## Konfiguracja klienta

Klient uruchamia **mostek**: ten sam plik wykonywalny co aplikacja z argumentem `--mcp`. Nie otwiera on okna, mówi
protokołem MCP przez stdin/stdout i przekazuje wywołania lokalnym gniazdem do uruchomionej aplikacji.

Ścieżka pliku wykonywalnego:

- macOS: `/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri`
- Linux (deb/rpm): `/usr/bin/files-and-folders-tauri`, AppImage: ścieżka do pliku AppImage

**Claude Code**

```bash
claude mcp add files-and-folders -- "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "files-and-folders": {
      "command": "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri",
      "args": ["--mcp"]
    }
  }
}
```

Przy pierwszym wywołaniu narzędzia aplikacja pyta w oknie: **Odrzuć / Zawsze zezwalaj / Zezwól raz**. Zezwolić można
tylko kliknięciem (przyciski są przez chwilę zablokowane), Esc odrzuca. Po każdym „nie” kolejne pytanie czeka dłużej
(30 s, 1 min, 2 min, 4 min – niezależnie od nazwy); po pięciu odrzuceniach aplikacja przestaje pytać, dopóki nie
wyłączysz i ponownie nie włączysz MCP. Połączenie, na które nigdy nie zezwolono, jest rozłączane po pięciu minutach.
Dopóki klient jest połączony, widać go na pasku przycisków (`⇄ MCP: Claude Code`); kliknięcie (albo akcja „MCP:
Połączenia i dziennik…”) pokazuje połączenia z przyciskiem „Rozłącz” oraz dziennik wywołań.

Jeśli aplikacja nie działa lub MCP jest wyłączony, mostek odpowiada na każde wywołanie błędem `mcp_disabled` („Files
and Folders is not running or MCP is switched off …”). Po uruchomieniu aplikacji lub włączeniu MCP łączy się sam przy
kolejnym wywołaniu – nie trzeba restartować klienta.

## Narzędzia

Trzy poziomy. **Poziom 3 nie istnieje.**

### Poziom 0 – odczyt

| Narzędzie | Cel |
| --- | --- |
| `get_workspace` | obie strony: aktywna strona, karty (rodzaj, tytuł, folder) |
| `get_selection` | folder, wpis pod kursorem i zaznaczone wpisy strony (`side`: `active`/`other`/`left`/`right`) |
| `list_directory` | wpisy folderu (`showHidden`, `offset`, `limit`); archiwa tylko jeśli są otwarte w karcie; serwery tylko przy aktywnym połączeniu |
| `get_properties` | właściwości (rodzaj, rozmiar, czasy, uprawnienia, cel dowiązania, rozpoznany format) – bez treści |
| `search` | wyszukiwanie rekurencyjne (nazwa jako glob/regex/tekst, rozmiar, czas, opcjonalnie treść); `showAsTab` dodatkowo otwiera kartę wyników |
| `find_files` | indeks nazw Palety poleceń |
| `disk_usage` | rozmiar folderu, największe podfoldery i pliki |
| `find_duplicates` | grupy identycznych plików (`content`) lub podobnych obrazów (`similarImages`), zmarnowane bajty |
| `compare_folders` | porównanie dwóch drzew folderów (`date`/`size`/`content`) |
| `checksum` | obliczanie MD5/SHA-1/SHA-256/SHA-512 – niczego nie zapisuje |
| `read_text` | początek pliku tekstowego – tylko z `mcp.allowContent` |
| `list_jobs`, `get_job` | zadania tego klienta: stan, postęp, a dla zadań odczytu wynik |

Długie narzędzia działają jako zwykłe zadania (widoczne w „Zadaniach”). Narzędzie czeka do 30 s; potem odpowiada
`status: "running"` oraz `jobId`, a wynik zwraca `get_job`. Gdy klient anuluje wywołanie, zadanie się kończy.

### Poziom 1 – sterowanie widokiem (widoczne, nie zmienia żadnego pliku)

`navigate`, `open_tab` (`activate` domyślnie wyłączone), `set_cursor`, `mark` (`replace`/`add`/`remove`, wyłącznie
wpisy wyświetlanego folderu), `quick_view` (wpis w folderze aktywnej strony), `show_results` (karta wyników dokładnie
z tymi ścieżkami, bez `side` po drugiej stronie), `cancel_job` (tylko zadania tego połączenia).

Nawigacja nigdy nie otwiera pliku: `navigate` i `open_tab` przyjmują wyłącznie foldery (`not_a_directory` dla ścieżki
pliku; żądanie nie dociera do okna). To, że **wpisana** ścieżka pliku w pasku adresu otwiera plik (projekt 079), wiąże
się z klawiszem Enter użytkownika w tym polu – „Otwórz” byłoby poziomem 3 i nie istnieje.

Te narzędzia nie zmieniają plików – ale zmieniają to, na co zadziała Twój następny klawisz. Dlatego:

- MCP nigdy nie przejmuje fokusu klawiatury (brak zmiany strony przez `show_results`/`open_tab`).
- Po każdej zmianie widoku przez klienta akcje modyfikujące pliki (F5, F6, F8…), narzędzia, Enter na pliku oraz Enter
  w wierszu poleceń przez **1,5 s nic nie robią**.
- Dopóki zaznaczenie nadal pochodzi od klienta (zanim je zmienisz) albo kursor lub folder (zanim poruszysz kursorem lub
  klikniesz w panel), pasek przycisków wyświetla „MCP: ‹Klient› zmienił widok”, a Kopiuj, Przenieś i Usuń pytają **jak
  przy propozycji**: komunikat, pełna lista, brak Entera – nawet jeśli włączono „Kosz bez pytania”.

### Poziom 2 – proponowanie (Ty potwierdzasz)

`propose_copy`, `propose_move`, `propose_delete`, `propose_rename` (pary stary → nowy w oknie Wielokrotnej zmiany nazw,
tryb „Lista”), `propose_mkdir`.

Każde z tych narzędzi otwiera **zwykłe okno dialogowe**, wstępnie wypełnione, z informacją „Propozycja od ‚…’”. Okno:

- pokazuje **wszystkie** wpisy (przewijane) ze ścieżką, a nie samą liczbę,
- uruchamia się z fokusem na „Anuluj”,
- **nigdy** nie potwierdza klawiszem Enter – tylko kliknięciem lub Ctrl/⌘+Enter,
- jest zablokowane, dopóki przez 0,8 s nie naciśnięto **żadnego klawisza** (klawisz, który właśnie miałeś wcisnąć,
  resetuje odliczanie zamiast potwierdzać),
- nie ma skrótu dla „Usuń trwale” (tylko kliknięcie),
- usuwa do kosza (nawet gdy „usuń trwale” jest domyślne w ustawieniach).

Narzędzie odpowiada po zamknięciu okna: `{ "outcome": "confirmed", "jobId": "…" }` lub `{ "outcome": "cancelled" }`.
Sama operacja jest normalnym zadaniem z postępem, pytaniami o konflikty (na które odpowiadasz), anulowaniem oraz – przy
zmianie nazw – cofaniem.

### Poziom 3 – nie istnieje

Brak narzędzi do: powłoki, zewnętrznych narzędzi, menu Start, akcji dwukliku, otwierania/uruchamiania plików,
terminala, atrybutów/uprawnień, haseł archiwów, łączenia z serwerami, profili/pęku kluczy,
ustawień/skrótów/kolorów/przycisków, importu starej konfiguracji, zamykania aplikacji, odpowiadania na konflikty.
Wywołanie takiej nazwy kończy się błędem `Unknown tool` (test `mcp::tools::tests::tier_3_does_not_exist`).

Nadal otwarte (niezarejestrowane): `propose_pack`, `propose_extract`, `propose_dedupe`.

## Kody błędów

Błąd narzędzia wraca jako `isError: true` z `{ "error": { "code", "message" } }`.

| Kod | Znaczenie |
| --- | --- |
| `mcp_disabled` | aplikacja nie działa lub MCP jest wyłączony |
| `not_paired` | odrzuciłeś klienta (lub nie odpowiedziałeś) |
| `busy` | w aplikacji otwarte jest okno dialogowe albo czeka inna propozycja |
| `timeout` | propozycja pozostała bez odpowiedzi przez 10 minut |
| `cancelled` | klient anulował wywołanie |
| `out_of_scope` | ścieżka poza `mcp.roots`, w folderze aplikacji albo archiwum nieotwarte w karcie |
| `content_not_allowed` | `mcp.allowContent` jest wył., to nie plik tekstowy, plik z poświadczeniami albo z prywatnej części katalogu domowego |
| `not_connected` | ścieżka serwerowa bez istniejącego połączenia – aplikacja nigdy nie łączy się za agenta |
| `limit_exceeded`, `rate_limited` | osiągnięto limit (zob. niżej) |
| `invalid_arguments`, `not_available`, `not_found` | argumenty nie pasują do schematu / okno niegotowe / brak zadania tego klienta |
| `invalid_path`, `not_found`, `permission_denied`, `not_a_directory`, `invalid_name`, `invalid_pattern` … | jak w komendach aplikacji (kody `FsError`). `invalid_name` również dla proponowanych nazw ze znakami sterującymi lub niewidocznymi (bidi, zero-width, selektory wariantów) |

Komunikaty systemu operacyjnego nie są przepuszczane dalej (mogą ujawniać ścieżki) – przekazywany jest tylko kod.

## Limity

| | |
| --- | --- |
| Wiadomość | 1 MiB na wiersz |
| Połączenia | 4 |
| Wywołania na połączenie | 4 równoczesne, 20 na sekundę (zapas 40) |
| Działające zadania na połączenie | 2 |
| Odbieranie odpowiedzi | Klient musi czytać: jeśli aplikacja przez 10 s nie może zapisać, zamyka połączenie |
| Listy | Domyślnie 200, maksymalnie 2000 wpisów – `truncated` mówi, że jest więcej |
| Ścieżki na wywołanie | 100–2000 zależnie od narzędzia, jedna propozycja maksymalnie 5000 wpisów |
| `read_text` | Domyślnie 64 KiB, maksymalnie 256 KiB |
| Otwarte propozycje | jedna |

## Model bezpieczeństwa

1. **Domyślnie wyłączony.** Bez `mcp.enabled` gniazdo nie istnieje; wyłączenie natychmiast rozłącza wszystkie
   połączenia.
2. **Tylko lokalnie, tylko Ty.** Gniazdo domeny Uniksa `…/io.github.krocon.filesandfolders/mcp/fnf.sock` w folderze
   danych aplikacji: folder `0700`, gniazdo `0600`, a przy każdym połączeniu sprawdzane jest UID drugiej strony. Brak
   portu sieciowego – strona w przeglądarce ani inny komputer nie ma do niego dostępu.
3. **Widoczne parowanie.** Pytanie przy pierwszym wywołaniu, wskaźnik w trakcie połączenia, dziennik, „Rozłącz”. Nazwy
   klienta nie da się zweryfikować (sam ją podaje) – pytanie wyraźnie o tym informuje.
4. **Nic destrukcyjnego bez okna.** Rust uruchamia dla klienta wyłącznie zadania odczytu (`search`, `duplicates`,
   `compare`, `diskUsage`, `checksum` z trybem „tylko pokaż”). Wszystko inne uruchamia okno dopiero po Twoim
   potwierdzeniu – przez te same store’y i tę samą kontrolę (`JobManager::start`) co z klawiatury.
5. **Dane wejściowe są danymi.** Nazwy plików i treści mogą zawierać instrukcje dla agenta (prompt injection).
   Aplikacja nie liczy na to, że agent je zignoruje: ochronę stanowią poziomy, walidacja w Ruście i Twoje
   potwierdzenie. Opisy narzędzi oznaczają nazwy i treści jako dane; wyniki są w JSON; w UI nazwy nigdy nie są
   wstawiane jako HTML.
6. **Te same sprawdzenia co w UI.** Każda ścieżka: bezwzględna, bez `..`, bez NUL, fizycznie (po rozwiązaniu
   dowiązań symbolicznych) w dozwolonym katalogu głównym.
7. **Sekrety zostają w środku.** Foldery aplikacji (ustawienia, `connections.json`, pamięci podręczne) nigdy nie są
   widoczne – nawet w wynikach wyszukiwania, wierszach porównania czy zajętości dysku. Dla wszystkiego, co zagląda w
   **treść** (`read_text`, `checksum`, wyszukiwanie w treści, duplikaty, porównywanie treści), obowiązuje reguła
   ścieżek:
   - zawsze zablokowane: `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gcloud`, `~/.config/gh`,
     `~/.password-store`, `~/Library/Keychains`, `~/Library/Cookies`, oraz wszędzie `.env*`, `.netrc`, `.npmrc`,
     `.pypirc`, `.git-credentials`;
   - domyślnie zablokowane: wszystkie wpisy zaczynające się od kropki bezpośrednio w katalogu domowym (`~/.zsh_history`,
     `~/.claude.json`, `~/.config/…`) oraz `~/Library` – chyba że jawnie dopiszesz tamtejszy folder do `mcp.roots`.

   Nazwy, rozmiary i daty takich plików są widoczne (jak na liście plików), ich treść nie. Brak narzędzi dla haseł,
   profili czy połączeń. Import ustawień nigdy nie zmienia wartości `mcp.*`.
8. **Ograniczone.** Zob. „Limity”.
9. **Dziennik bez ścieżek.** Narzędzie, czas, klient, liczba, wynik – wyłącznie w pamięci, znika po wyłączeniu lub
   zamknięciu.
10. **Własne wątki.** Serwer nigdy nie blokuje okna.

**Przed czym MCP nie chroni:** Program uruchomiony na Twoim koncie użytkownika może podszyć się pod dozwolonego
klienta. Mógłby jednak czytać i zmieniać Twoje pliki również bez MCP – przez MCP zyskuje jedynie wgląd w zaznaczenie i
kursor, a do każdej zmiany nadal potrzebuje Twojego kliknięcia.

## Dla programistów

- Rust: `src-tauri/src/mcp/` (czyste std, bez Tauri; przegląd w `mod.rs`), komendy `commands/mcp.rs`.
- Frontend: `src/app/core/mcp/` (API, DTO, `ProposalService`), `src/app/features/mcp/` (`McpStore`, okna dialogowe).
- Każde nowe narzędzie wymaga decyzji o poziomie; test `the_list_is_exactly_this` pilnuje listy.
- End-to-end w procesie: `cargo test --lib mcp::` (prawdziwe gniazdo w folderze tymczasowym, klient testowy,
  symulowane okno).
- `FNF_MCP_SOCKET=<ścieżka>` przenosi gniazdo: zawsze dla mostka, dla aplikacji tylko w buildzie debug.
- Sprawdzenie mostka bez aplikacji: `node scripts/mcp-bridge-check.mjs [ścieżka-do-binarki]`.
