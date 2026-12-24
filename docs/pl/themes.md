[English](../themes.md) · [Deutsch](../de/themes.md) · [Français](../fr/themes.md) · [Español](../es/themes.md) · **Polski** · [Русский](../ru/themes.md)

# Wbudowane schematy kolorów – pochodzenie

Poza bazowymi schematami `light`/`dark` (= `src/styles.css`), Crimson oraz ośmioma klasycznymi projektami z dawnej
wersji (`legacy/`, projekt 019), aplikacja zawiera schematy wzorowane na popularnych motywach edytorów
(`src/app/core/theme/themes/*.json`, zarejestrowane w `EXTRA_THEMES` w `builtin-themes.ts`).

- Przejmowane są wyłącznie **wartości kolorów**, ręcznie mapowane na nasze tokeny; żaden plik oryginałów nie wchodzi
  w skład kompilacji. Wartości kolorów nie podlegają ochronie prawnoautorskiej, więc tekst licencji w
  `THIRD-PARTY-NOTICES.txt` nie jest potrzebny; pochodzenie podano tu przez grzeczność.
- Każdy schemat definiuje wszystkie tokeny i zalicza wszystkie pary `CONTRAST_PAIRS` (WCAG AA) **bez** automatycznej
  korekty znanej z klasycznych schematów – tam, gdzie oryginalny kolor jest zbyt słaby dla danej roli, użyto jaśniejszego
  lub ciemniejszego stopnia (szczegóły poniżej).
- Materiały wzorcowe (pliki motywów, zrzuty ekranu) pozostają w `prompts/done/<NNN>-…/` wyłącznie jako odniesienie.

| Id | Nazwa | Oryginał | Licencja oryginału | Prompt |
|---|---|---|---|---|
| `combat-2` | Combat 2 | własny schemat, monochromatyczna czerwień na wzór klasycznego „combat” | – | – |
| `g-man` | G-Man | własny jasny schemat oparty na „cypress” i zrzucie ekranu Gmaila (kolory zmierzone z obrazu) | – | – |
| `one-dark` | One Dark | Wtyczka JetBrains „One Dark theme” autorstwa Marka Skeltona (na podstawie Atom One Dark) | MIT | 062 |
| `one-dark-vivid` | One Dark Vivid | ta sama, wariant „Vivid” | MIT | 062 |
| `true-dark` | True Dark | Motyw JetBrains „True Dark” autorstwa Ahmeda Elshaera (`ahmed3elshaer/IntelliJ-True-Black-Theme`) | MIT (README repozytorium) | 063 |
| `true-black` | True Black | ten sam, „True Black” | MIT | 063 |
| `true-light` | True Light | ten sam, „True Light” | MIT | 063 |
| `matrix` | Matrix | własny schemat na podstawie zrzutu zielonego motywu VS Code (kolory zmierzone z obrazu, bez pliku motywu) | – | 064 |
| `amber` | Amber | własny schemat „Amber” z edytora Marca *editlicious* (ten sam autor), bursztynowy monitor monochromatyczny | MIT | – |
| `solarized-light` | Solarized Light | wbudowany motyw VS Code „Solarized (light)” (`microsoft/vscode`, `extensions/theme-solarized-light`), paleta Ethana Schoonovera | MIT (oba) | 065 |
| `mystico-c64` | Mystico – C64 | Motyw VS Code „Mystico C64” autorstwa chibanti (`chibanti/mystico-c64-vscode-theme`); kolory zmierzone ze zrzutów. Port do Notepad++ `MysticoNpp_C64.xml` (luk3Z, GPL-2) został jedynie obejrzany, niczego nie skopiowano | MIT | 066 |
| `rainglow-bold` | Bold (Rainglow) | Rainglow „bold” autorstwa Dayle’a Reesa (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-earthsong` | Earthsong (Rainglow) | Rainglow „earthsong” autorstwa Dayle’a Reesa (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-legacy` | Legacy (Rainglow) | Rainglow „legacy” autorstwa Dayle’a Reesa (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-heroku` | Heroku (Rainglow) | Rainglow „heroku” autorstwa Dayle’a Reesa (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-piggy` | Piggy (Rainglow) | Rainglow „piggy” autorstwa Dayle’a Reesa | MIT | 068 |

## Odstępstwa od oryginałów (kontrast)

**Combat 2**

- Jedna oś czerwieni (odcień OKLCH ≈ 25°) dla wszystkich czerwieni, stopniowana wyłącznie jasnością i nasyceniem
  (karmin `#860815` dla kursora, zaznaczenia, głównego przycisku i licznika z `#eca098` / `#e8d8cc`).
- Czerń, powierzchnie (`#0a0607`, `#140e0f`, `#1b1314`) i obramowania (`#32201e`, `#462826`, `#66322f`) mają lekki
  odcień czerwieni, nigdy niebieskiego.
- Wyróżnienia (zaznaczone wpisy, gwiazdka ulubionych, klawisze skrótów, zaznaczone wartości paska stanu) używają
  ciepłej bieli `#e8d8cc` (pod kursorem `#f2e6dc`), a nie papierowej bieli.
- Bursztyn (`#e8a64c`, panel błędów `#2b1a04` z `#ebc082`) to jedyny drugi kolor i służy wyłącznie ostrzeżeniom, błędom
  i działaniom niebezpiecznym.
- Aktywny panel jest najciemniejszym polem (`#0a0607`) z najjaśniejszym tekstem (`#d85757`); panel nieaktywny jest o
  stopień jaśniejszy w tle (`#140e0f`) i o stopień ciemniejszy w tekście (`#c65c5d`), z ciemnoczerwonym nieaktywnym
  kursorem (`#220b0b`).
- Oprawa (nagłówki kolumn, niewybrane karty, pasek stanu, wyciszony/ukryty tekst) jest wyciszona (`#a96b69`), aby
  prowadziła lista; wszystkie pary zaliczają WCAG AA bez automatycznej korekty.

**G-Man**

- Jasny schemat zachowujący strukturę paneli z Cypress i kolory Gmail Material 3 zmierzone ze zrzutu: lodowobiała
  oprawa (`#f8fafd`) dla nagłówka i paska stanu, chłodnoszary błękit paska wyszukiwania (`#e9eef6`) dla pól i hover.
- Aktywny panel jest czysto biały (`#ffffff`, tekst `#1f1f1f`) jak nieprzeczytane wiersze, podczas gdy nieaktywny
  cofa się do odcienia przeczytanych wierszy (`#f2f5fc`, tekst `#3c4043`) bez paska kursora (`transparent`).
- Zaznaczone wpisy w aktywnym panelu mają podświetlenie zaznaczonych wierszy (`#c3dbff` z tekstem `#000000` i czerwonym
  znacznikiem `#cc0100`) – tak jak barwiony pas z Cypress – a w nieaktywnym panelu pozostają przezroczyste (`#0842a0`).
- Aktywny kursor i główne przyciski używają błękitu Google (`#0b57d0` z bielą; zaznaczone pod kursorem w ciepłym
  żółtym `#ffe066`); klawisze skrótów przejmują jasny błękit przycisku „Utwórz” (`#c2e7ff` z `#001d35`); gwiazdka
  ulubionych to złoty bursztyn (`#d47b00`, przyciemniony z `#ffae45` do 3:1 na `#f8fafd`).
- Błędy i ostrzeżenia wykorzystują czerwień Gmaila (`#c5221f`, licznik `#d93025`, panel błędów `#fce8e6` z `#a50e0e`);
  wszystkie pary zaliczają WCAG AA bez automatycznej korekty.

**One Dark / One Dark Vivid (062)**

- Wyciszony tekst `#8f96a2` zamiast `#7e8491` (3,7:1 na liście `#282c34`; komentarze `#5c6370` tylko 2,3:1).
- Kursor `#3d63b0` zamiast zaznaczenia drzewa `#4d78cc`: biel na `#4d78cc` daje 4,3:1, a żółty kolor zaznaczonego
  wpisu pod kursorem (`#ffe599`) wymaga tego ciemniejszego błękitu (4,7:1).
- Główny przycisk `#4269b9` z białym tekstem (akcent `#568af2` daje z bielą tylko 3,3:1); akcent pozostaje dla linii,
  obwódek fokusu i aktywnego panelu.
- Tekst błędów `#e8848c` (Vivid `#f47a8b`) zamiast `#e06c75`/`#ef596f` (4,4:1 / 4,2:1 na liście).
- Pominięto warianty „Islands”: różnią się od One Dark głównie kształtem (zaokrąglone wyspy na ciemniejszej ramie);
  ich kolory (rama `#202329`, lista `#282c34`) to już kolory One Dark.
- Ikony folderów żółte `#e5c07b` (kolor klas), nie niebieskie.

**True Dark / True Black / True Light (063)**

- True Dark: kursor i główny przycisk `#6d28d9` z białym tekstem (akcent `#8b5cf6` ma z bielą tylko 4,2:1); akcent dla
  linii/tekstu to `#9469f7` (`#8b5cf6` jako tekst na `#121212`: 4,4:1). Wyciszony tekst `#8a96a2` (numery linii
  `#5a6577`: 3:1). Panele, nagłówek i pasek stanu o stopień jaśniejsze (`#1f1f1f`), aby obszary się oddzielały.
  Zaznaczone = pomarańczowy `#ffa14f`, pod kursorem `#ffd9a8`.
- True Black: brak barwnego akcentu – fokus, linia aktywnego panelu i główny przycisk są białe; obramowania i
  rozdzielacz `#353535` (oryginalne `#1c1c1c` znika na czerni); kursor `#505050`, nieaktywny `#353535`; zaznaczone
  bursztynowe `#fbbf24`.
- True Light: akcent `#2a62dc` zamiast `#2d69eb` (4,4:1 na `#f2f4fe`), wyciszony tekst `#566180` (`#7f8aaa`/`#677290`
  zbyt słabe), zaznaczone `#96287e` (kolor łańcuchów `#ae3a93`, przyciemniony dla nieaktywnego kursora `#d0d0d0`),
  błędy `#c4002a`. Główny przycisk ma kolor ciemnego tuszu `#1c1a1a` z jasnym tekstem – nie da się wyrazić
  oryginalnego jasnego przycisku z obrysem (obramowanie przycisku dziedziczy po jego tle).
- Pominięto warianty „Islands” (te same kolory, tylko zaokrąglone kształty); ich wartości hover trafiły do podświetlenia
  wiersza.
- *Zgodnie z systemem* może łączyć True Light z True Dark/Black (można wybrać dowolny jasny i dowolny ciemny schemat).

**Matrix (064)**

- Wyciszony/ukryty tekst `#00a000` (ciemne zielenie z obrazu `#006600`/`#008800` osiągają tylko 2,7:1/4,2:1; zostają
  dla obramowań, rozdzielacza i ikony archiwum). Błędy i akcje niebezpieczne w jasnej magencie `#ff5fa8` (`#c70067` z
  obrazu ma 3,4:1 jako tekst; zostaje jako tło etykiety z białym tekstem).
- Kursor w inwersji jak w terminalu: `#00cc00` z czarnym tekstem; zaznaczone = złoto `#e6b422`, pod kursorem
  ciemnobrązowy `#4a3200`; nieaktywny kursor `#0f3d0f` z `#88ff88`.
- Lista używa fontu o stałej szerokości `ui-monospace, Menlo, Consolas, monospace` (wyłącznie wartość tokenu tego
  schematu).
- Ikony plików w odcieniach zieleni (wykonywalne złote) – typ rozróżnia kształt ikony.

**Amber (editlicious)**

- Kolory przejęte ze schematu `amber` edytora editlicious: okno `#0b0804`/`#120d06`, lista = edytor `#0f0b05`, tekst
  `#ffb000`, wyciszony `#b07a1a`, obramowania `#3a2a10`/`#5c4210` (margines), fokus `#ffc640`, akcenty z kolorów
  składni.
- Podobnie jak Matrix, monochromatyczny terminal: lista krojem monospace, kursor w inwersji (`#ffb000` z czarnym
  tekstem), nieaktywny kursor `#3a2a10` z `#ffcc33`. Zaznaczone = blady bursztyn `#ffe0a0`, pod kursorem ciemna rdza
  `#7a2e00`.
- Błędy/zagrożenie w czerwono-pomarańczowym `#ff5a1f` (`--syn-invalid`), etykiety pomarańczowe `#ff8c1a` z ciemnym
  tekstem; wszystkie pary zaliczają bez korekty.

**Solarized Light (065)**

- Tekst na kremowo-beżowych powierzchniach: obramowanie `#4a5d63`, lista `#586e75` (base00 `#657b83` ma 4,1:1 na
  `#fdf6e3`); wyciszony `#56676b`. Komentarze `#93a1a1` wyłącznie dekoracyjnie (wykres zajętości).
- Kursor `#dfca88` z `#073642` zamiast `#6c6c6c` (3,2:1); nieaktywny kursor `#d1cbb8`.
- Zaznaczone = ciemna czerwień Solarized `#a3221a` na `#f6e3c8` (`#dc322f` ma 4,3:1 i jest nieczytelne na złotym
  kursorze).
- Główny przycisk `#ac9d57` z `#002b36` (biel: 2,7:1); pola/przyciski `#ddd6c1` z `#3f5157`.
- Linia aktywnego panelu złota `#a07800` (= `#b58900` przyciemnione do 3:1 na liście; złoto jak etykieta i pasek
  postępu, niebieski zostaje dla ikon folderów); obwódka fokusu `#8f6f4c` (focusBorder `#b49471` ma 2,3:1); akcent jako
  tekst `#7a5c00`.
- Ikony z palety, cyjan/zieleń przyciemnione (`#1f8a82`, `#738500`) do 3:1; pola diffu jaśniejsze niż proponowane
  (`#fce9e2`, `#fbecdb`), by tekst listy zachował 4,5:1.
- *Zgodnie z systemem* oferuje go jako schemat jasny; naturalnym partnerem byłby „Solarized Dark” (osobny prompt).

**Mystico – C64 (066)**

- Nagłówek, karty i pasek stanu `#695ece` zamiast jasnoniebieskiego C64 `#7a70d3` (biel na nim: 4,1:1); `#7a70d3`
  zostaje dla rozdzielacza między panelami, obramowań, paska przewijania i ramek okien dialogowych – „ramki wokół
  ekranu”.
- Kursor w inwersji C64: biel z błękitem C64 `#3c319c`; zaznaczone żółte `#d2dc7f`, pod kursorem ciemna oliwka
  `#6b5a00`; nieaktywny kursor `#554ab2` z bielą.
- Wyciszony/ukryty tekst `#c2bee0` (kolor zmiennych `#8e85da` ma 3,1:1, komentarze `#808080` 2,5:1). Wybrana karta
  aktywnego panelu `#8e85da` z ciemnym `#1a1450` (biel na niej 3,2:1).
- Błędy jasnoróżowe `#ffa8b8`; strefa niebezpieczeństwa `#7a2f5e`; ostrzeżenie na pasku stanu `#ffeef2` jest niemal
  białe (pasek stanu nie daje miejsca na kolor o kontraście 4,5:1).
- Główny przycisk zieleń C64 `#b9e893` z granatem `#2a2270`. Ikony z palety C64, zieleń/brąz/cyjan rozjaśnione do 3:1
  (`#86c95c`, `#d9a39a`, `#8fc4d0`). Bez fontu C64 i bez napisów `READY.`.

**Rainglow: Bold, Earthsong, Legacy, Heroku (067)**

- Wygenerowane poleceniem `node scripts/rainglow-theme.mjs <rainglow.json> --id rainglow-<name> --name "<Name> (Rainglow)"
  --out src/app/core/theme/themes/rainglow-<name>.json` (test: `scripts/rainglow-theme.test.mjs`). Skrypt mapuje pięć
  poziomów bazowych oraz akcenty na wszystkie tokeny (lista = edytor, okno = pasek boczny, nagłówek = pasek kart, menu =
  rozwijana lista, dialogi = panel, pola = input) i przesuwa słaby kolor pierwszego planu ku bieli lub czerni, aż para
  zaliczy kontrast – to jednorazowa decyzja przy tworzeniu pliku, nie korekta w locie. Kolejne motywy Rainglow (> 100)
  powstają tak samo; po wygenerowaniu należy sprawdzić zrzuty ekranu.
- Nazwy zawierają „(Rainglow)”, aby „Legacy (Rainglow)” nie myliło się z klasycznymi projektami.
- Kolor przewodni wypełnia **pasek stanu i pasek przycisków** obu paneli (charakter tych motywów, jak pasek stanu w VS
  Code) oraz wybraną kartę aktywnego panelu; linia aktywnego panelu również go używa. Biały tekst tam, gdzie osiąga
  4,5:1 (Heroku), w przeciwnym razie ciemny kolor tytułu (zieleń Earthsong, błękit Legacy); morski `#3d8e91` w Bold
  jest lekko przyciemniony, aby biel była czytelna.
- Kursor = `list.activeSelection*` (Earthsong/Heroku: ciemny kolor tytułu jako tekst, bo foreground zaznaczenia nie
  osiąga 4,5:1). Zaznaczone = kolor łańcuchów znaków (Bold `#f7a21b`, Earthsong `#f8bb39`, Legacy `#ff410d`, Heroku
  `#a6fa62`), pod kursorem jego ciemniejsza mieszanka.
- Czerwień `#ba0e2e` tylko jako etykieta/tło; jako tekst jasna czerwień. Wyciszony tekst z koloru numerów linii,
  rozjaśniony.

**Piggy (068)**

- `node scripts/rainglow-theme.mjs prompts/done/067-rainglow/piggy.json --id rainglow-piggy --name "Piggy (Rainglow)"
  --marked "#e6db74" --symlink "#8fbe00" --hidden "#92757e"`, a następnie cztery ręczne poprawki: ikona archiwum i
  segment zajętości 6 żółty `#e6db74`, ikona pliku wykonywalnego i segment 8 zielony `#8fbe00` – inaczej niemal
  wszystko byłoby różowe.
- Bazowy ton z obecnego JSON-a (różowobrązowy `#3d2f34`); zrzut Marca pokazuje starszą, neutralnie ciemnoszarą wersję.
  Jeśli pożądany jest neutralny ton: `editor`/`sideBar` itd. z Bold (`#2a2626` …) z akcentami Piggy.
- Zaznaczone żółte `#e6db74`, dowiązania symboliczne zielone, ukryte `#92757e` rozjaśnione do `#ad989e`, tekst błędów
  bladoróżowy `#e7acb7` (odróżniony od różowych akcentów); pasek stanu to róż Piggy przyciemniony do `#dd2958`, by biel
  osiągnęła 4,5:1 – stąd zaznaczone wartości są tam niemal białe. Pod kursorem (`#fd6a5d`) zaznaczone wpisy są ciemne
  jak tekst kursora; odróżnia je znacznik wyboru w wierszu (żaden żółty nie osiąga 4,5:1 na tym koralowym tle).

## Wybrana karta = kolor listy (069)

We wszystkich schematach (od uzupełnienia 069 także `light`, `dark`, `crimson` i klasycznych projektach) wybrana karta
oraz wiersz nagłówków kolumn po każdej stronie mają kolor tła listy poniżej (`--color-tab-selected-bg` =
`var(--color-list-bg)`, `--color-active-panel-tab-bg` = `var(--color-active-list-bg)`) – karta i lista tworzą jedną
całość (Marc, 02.11.2026). Wcześniej Mystico – C64, True Dark/Black/Light oraz schematy Rainglow miały kolorową kartę po
aktywnej stronie (kolor przewodni). Aktywną stronę nadal rozpoznaje się po linii akcentu na karcie, kursorze i pasku
stanu. `scripts/rainglow-theme.mjs` generuje to w ten sam sposób; pilnuje tego reguła w `builtin-themes.spec.ts`.

## Własne schematy na żywo

_Widok ▸ Schemat kolorów ▸ Edytuj kolory na żywo…_ otwiera małe okno, które edytuje kopię aktywnego schematu (projekt 084).
Kliknij obszar wskaźnikiem, zmień jego kolor i obserwuj aplikację. Wiele kolorów podąża za innym (`var(--color-…)`): zacznij
od grupy ogólnej, a powiązany kolor zmieniaj tylko tam, gdzie schemat ma się różnić. Filtr kontrastu pokazuje pary poniżej
WCAG AA. Czcionki, cienie, import i eksport pozostają w oknie schematów kolorów.
