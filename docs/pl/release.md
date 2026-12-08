[English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · [Español](../es/release.md) · **Polski** · [Русский](../ru/release.md)

# Wydawanie i dystrybucja

> Portale, repozytoria pakietów, katalogi kuratorowane i prompt do przeglądarki: [`distribution.md`](../distribution.md).

> Stan: Prompt 017 (projekt: `prompts/done/017-release-distribution.design.md`). **Wydania, tagi, podpisywanie i
> publikacja wyłącznie za wyraźną zgodą Marca.** Licencja: **MIT** (`LICENSE`, `license` w
> `Cargo.toml`/`package.json`, `bundle.license` w `tauri.conf.json`).

## Wersja – jedno źródło

| Plik | Wersja |
|---|---|
| `package.json` | **Źródło** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` – Tauri odczytuje ją stamtąd (aplikacja, pakiety, O programie) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Kopia, ustawiana przez `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # zapisuje package.json, Cargo.toml, Cargo.lock (bez commita, bez tagu)
pnpm version:check          # część `pnpm check` i CI; test Rusta `about::tests` sprawdza to samo
```

Wersja jest widoczna w oknie **O programie** (akcja `OPEN_ABOUT_DLG`, menu Pomoc lub natywne „O…” w macOS) razem z
rodzajem kompilacji, platformą i wersją Tauri; przycisk „Kopiuj” umieszcza tekst w schowku na potrzeby zgłoszeń błędów.

## Przebieg wydania (lista kontrolna)

1. Gałąź `main` jest zielona (CI na wszystkich trzech systemach).
2. `pnpm version:set X.Y.Z`, zaktualizować numer wersji w opisach (`README.md`: tekst alternatywny plakietki wydania,
   „Version X.Y.Z is available” u góry i w sekcji „Installation”; `site/index.html`: dwukrotnie „Version X.Y.Z” –
   wyszukać przez `grep -n "Version [0-9]\|Release: v" README.md site/index.html`), `pnpm check`, commit
   `chore: release X.Y.Z`.
3. Opis zmian: `pnpm release:notes` (Conventional Commits od ostatniego tagu, pogrupowane: Breaking, Features, Fixes,
   Performance, Docs; `chore`/`test`/`ci` ukryte).
4. Wypchnąć tag `vX.Y.Z` **lub** Actions → Release → Run workflow. Workflow tworzy **wersję roboczą (draft)**.
5. Zainstalować i uruchomić pakiety z wersji roboczej po jednym komputerze z każdej rodziny systemów (zob.
   „Weryfikacja”), wkleić opis zmian i opublikować wydanie.

## Pakiety dla każdego systemu (`tauri.conf.json` → `bundle`)

| System | Pakiety | Ustawienia |
|---|---|---|
| macOS | `.app`, `.dmg` (uniwersalny: Apple Silicon + Intel) | `minimumSystemVersion` **12.0** (WKWebView ≥ Safari 17 dla Angulara 22), `hardenedRuntime`, kategoria `Utility` (→ `public.app-category.utilities`), okno DMG 660×400 |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (bez praw administratora), języki angielski/niemiecki; WebView2 przez bootstrapper; stały `upgradeCode` WiX (aktualizacje zastępują starą wersję); SHA-256 + znacznik czasu przy podpisywaniu |
| Linux | `.deb`, `.rpm`, `.AppImage` | zależności (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) dodaje Tauri; sekcja `utils`; AppImage bez GStreamera (odtwarzanie mediów nie jest potrzebne) |

Zbudowane w kontenerze (Linux x86_64, 2026-10-18): zob. projekt 017 „Postęp” (rozmiary, testy).

## Podpisywanie i notoryzacja (przygotowane, nieskonfigurowane)

Bez sekretów `release.yml` buduje pakiety **niepodpisane**. Skutki dla użytkowników: README „Instalacja”.

### macOS – Developer ID + notoryzacja

Wymagania: Apple Developer Program (Team), certyfikat **Developer ID Application**.

Instrukcja krok po kroku (certyfikat, klucz API, lokalny build, sprawdzanie `spctl`/`stapler`, prompt do przeglądarki):
**[macos-signing.md](../macos-signing.md)** (Prompt 031).

| Sekret | Zawartość |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` certyfikatu Developer ID w base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | hasło pliku `.p12` |
| `APPLE_SIGNING_IDENTITY` | np. `Developer ID Application: GUI Expert GmbH (TEAMID)` |
| `APPLE_ID` | Apple ID do notoryzacji |
| `APPLE_PASSWORD` | hasło specyficzne dla aplikacji tego Apple ID |
| `APPLE_TEAM_ID` | Team ID |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | zamiast Apple ID (zalecane): klucz API App Store Connect – ID wystawcy, ID klucza, zawartość `.p8` |

Tauri podpisuje z Hardened Runtime i wysyła do notoryzacji przy ustawionych
`APPLE_ID`/`APPLE_PASSWORD`/`APPLE_TEAM_ID` (zamiast Apple ID działa też klucz API App Store Connect:
`APPLE_API_KEY`, `APPLE_API_ISSUER`, `APPLE_API_KEY_PATH`). Aplikacja nie wymaga obecnie uprawnień entitlements (brak
piaskownicy, brak JIT poza WebView). **Uwaga:** macOS pyta o dostęp do chronionych lokalizacji (`~/Library/…`, inne
woluminy) osobno dla każdego folderu; jest to niezależne od podpisu.

### Windows – Podpisywanie kodu

Wariant A (klasyczny, przygotowany w `release.yml`): certyfikat OV/EV jako `.pfx`.

| Sekret | Zawartość |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | hasło pliku `.pfx` |

Workflow importuje go i ustawia `bundle.windows.certificateThumbprint`; Tauri podpisuje `.exe`, `.msi` oraz instalator
NSIS (SHA-256, znacznik czasu `http://timestamp.digicert.com`). Od 2023 roku nowe klucze OV/EV trafiają zwykle na
sprzęt/HSM – wtedy **Wariant B**: Azure Trusted Signing lub podobne przez `bundle.windows.signCommand` (polecenie jako
tablica argumentów, np. `trusted-signing-cli`); sekrety wtedy `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`,
`AZURE_TENANT_ID`. Decyzja otwarta (koszty, firma).

### Linux

Podpis nie jest wymagany. Opcjonalnie: sumy kontrolne (`SHA256SUMS`) przy wydaniu, podpis GPG tego pliku.

### Pęk kluczy i podpis (połączenia serwerowe, 034)

Zapisane hasła serwerów trafiają do systemowego pęku kluczy (usługa `io.github.krocon.filesandfolders`). Pęk kluczy
macOS wiąże uprawnienie z **podpisem kodu**: niepodpisany lub podpisany ad-hoc build pyta po każdej nowej kompilacji
„… chce uzyskać dostęp do pęku kluczy” („Zawsze zezwalaj” działa tylko do następnego buildu). Z podpisem Developer ID
zgoda zachowuje się między aktualizacjami. Windows (Menedżer poświadczeń) i Linux (Secret Service) nie sprawdzają
podpisu.

## Sprawdzanie aktualizacji (075) – wdrożone, bez aktualizatorów

Aplikacja odpytuje `api.github.com/repos/krocon/files-and-folders-tauri/releases/latest` (ręcznie przez „Sprawdź
aktualizacje…”, automatycznie tylko przy `general.checkForUpdates`) i linkuje do strony wydania. **Wykrywane są tylko
opublikowane wydania**: wersje robocze (krok 4 wyżej) i pre-release nie są tam zwracane przez GitHub – nowe wydanie
dociera więc do użytkowników dopiero po publikacji. Tag musi być w formacie SemVer (`vX.Y.Z`, jak `pnpm version:set`).
Pobranie i instalacja pozostają po stronie użytkownika; właściwy mechanizm aktualizacji (poniżej) pozostaje otwarty.

## Aktualizator (`tauri-plugin-updater`) – oceniony, **nieaktywowany**

| Punkt | Ocena |
|---|---|
| Korzyść | Aktualizacje bez ręcznego pobierania; Windows/macOS/AppImage (bez deb/rpm – tam działa menedżer pakietów) |
| Wymagania | własna para kluczy (`pnpm tauri signer generate`), klucz publiczny w `tauri.conf.json` (`plugins.updater.pubkey`), klucz prywatny jako sekret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; punkt końcowy (`latest.json` z wydań GitHub, generowany przez `tauri-action`) |
| Bezpieczeństwo | Weryfikacja podpisu we wtyczce; nowe uprawnienie `updater:default` – wąskie, zgodne z CLAUDE.md §4. **Utrata klucza = brak kolejnych aktualizacji** dla zainstalowanych wersji (klucz przechowywać bezpiecznie) |
| macOS | Ma sens wyłącznie z podpisaną i notoryzowaną aplikacją |
| Rekomendacja | Dopiero po licencji, podpisywaniu i pierwszym publicznym wydaniu; do tego czasu ręczne wydania na GitHubie. Nie wygenerowano kluczy. |

## Weryfikacja (akceptacja)

| System | Co sprawdzić | Stan 017 |
|---|---|---|
| Linux | zainstalować `.deb` (`apt install ./…deb`), uruchomić, O programie pokazuje wersję; uruchomić AppImage | zbudowano w kontenerze, zob. projekt 017 |
| macOS | otworzyć `.dmg`, przeciągnąć aplikację do Aplikacji, uruchomić (niepodpisana: prawy klik → Otwórz) | **otwarte** (brak macOS w kontenerze) |
| Windows | zainstalować `-setup.exe` bez admina, uruchomić; zainstalować/odinstalować `.msi` | **otwarte** (brak Windows w kontenerze) |

## Licencje zależności

Raport: [`licenses.md`](../licenses.md) (`pnpm licenses:report > docs/licenses.md`). Stan 017: wszystkie zależności
uruchomieniowe npm są permisywne (MIT, Apache-2.0, 0BSD); Rust: niemal wszystko na MIT/Apache/BSD/ISC/Zlib/Unicode,
plus **MPL-2.0** w 5 crate’ach (`cssparser`, `cssparser-macros`, `dtoa-short`, `selectors` – przez przetwarzanie HTML
Tauri w czasie budowania; `option-ext` – przez `dirs`). MPL-2.0 to licencja copyleft na poziomie pliku: przy użyciu bez
zmian wystarcza informacja wraz ze źródłem; jest zgodna z każdą własną licencją (również zamkniętą).
Noty licencyjne podmiotów trzecich: **`THIRD-PARTY-NOTICES.txt`** w katalogu głównym repozytorium, generowany przez
`pnpm notices` (`scripts/notices.mjs`, bez `cargo about`): teksty licencji wszystkich dostarczanych składników –
crate’ów Rusta z normalnych zależności wszystkich platform docelowych (`cargo metadata`), pakietów uruchomieniowych npm,
Font Awesome (OFL 1.1 + MIT, `scripts/notices/`) oraz tekst licencji UnRAR. Identyczne teksty występują raz ze
wszystkimi komponentami; crate’y bez pliku licencji otrzymują standardowy tekst oferowanej licencji (MIT/BSD z autorami
z `Cargo.toml`). Plik trafia do każdego pakietu (`bundle.resources` w `tauri.conf.json`); `pnpm check` oraz workflow
wydania sprawdzają jego aktualność przez `pnpm notices:check` – po zmianach w zależnościach uruchom `pnpm notices`.
