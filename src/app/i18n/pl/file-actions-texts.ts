import type { PartialTranslation } from '../../core/i18n/i18n';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';

/** Polskie teksty akcji podwójnego kliknięcia (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Akcje podwójnego kliknięcia',
  intro:
    'Co robi podwójne kliknięcie pasującego pliku zamiast jego otwarcia – z przytrzymanymi klawiszami lub bez nich (Shift, ⌘/Ctrl, Alt). Wygrywa pierwsza reguła od góry z takimi samymi klawiszami i pasującym wzorcem. Nic nie jest uruchamiane przez powłokę – każde słowo polecenia to osobny argument. Polecenie działa w tle, chyba że wybierzesz okno terminala. Pasujące reguły pojawiają się także w menu kontekstowym pliku (prawy przycisk myszy).',
  rules: 'Reguły',
  noRules: 'Brak reguł – dodaj jedną przyciskiem poniżej.',
  listHelp: 'Alt+↑/↓ przenosi, Delete usuwa.',
  add: 'Dodaj',
  remove: 'Usuń',
  moveUp: 'W górę',
  moveDown: 'W dół',
  newPattern: '(brak wzorca)',
  noSelection: 'Wybierz regułę po lewej lub dodaj nową.',
  trigger: 'Wyzwalacz',
  triggers: { doubleClick: 'Podwójne kliknięcie' },
  keysHeld: 'Przytrzymane klawisze (żaden niezaznaczony = bez klawisza)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  },
  ruleHeading: (keys, kind, pattern) =>
    `${keys ? `${keys} ` : ''}${kind} dla ${pattern || '(brak wzorca)'}`,
  shadowed: 'Nigdy się nie uruchamia: taka sama reguła jest wyżej.',
  shadowedHint:
    'Reguła powyżej ma ten sam wyzwalacz, te same klawisze i ten sam wzorzec, więc ta nigdy się nie uruchamia. Zmień klawisze lub wzorzec albo ją usuń.',
  pattern: 'Wzorzec pliku',
  patternHelp:
    'Na przykład *.js – kilka oddzielonych średnikiem ; lub spacjami, wielkość liter nie ma znaczenia.',
  confirm: 'Zapytaj przed uruchomieniem',
  terminal: 'Uruchom w oknie terminala',
  command: 'Polecenie',
  commandHelp:
    'Na przykład node %N – działa w folderze pliku. %N lub %name nazwa pliku · %P%N pełna ścieżka · %O nazwa bez rozszerzenia · %E rozszerzenie · %T folder drugiego panelu · %% znak procentu. Cudzysłowy grupują słowa.',
  problems: {
    trigger:
      'Ten wyzwalacz lub jeden z jego klawiszy jest nieznany tej wersji – wybierz wyzwalacz i klawisze ponownie.',
    pattern: 'Wzorzec pliku jest pusty.',
    program:
      'Polecenie musi zaczynać się od nazwy programu lub ścieżki bezwzględnej, bez zmiennych zastępczych.',
    params_quote: 'Cudzysłów w poleceniu nie jest zamknięty.',
    params_files: '%S musi być osobnym słowem.',
    too_long: 'Polecenie ma zbyt wiele słów.',
  },
  fixProblems: 'Najpierw popraw zaznaczone reguły.',
  help: 'Pomoc',
  cancel: 'Anuluj',
  save: 'Zapisz',
  saveFailed: (reason) => `Zapisywanie nie powiodło się: ${reason}`,
  loadFailed: (reason) => `Nie udało się wczytać akcji podwójnego kliknięcia: ${reason}`,
  confirmTitle: 'Uruchomić polecenie?',
  confirmRun: 'Uruchom',
  started: (command, name) => `Uruchomiono ${command} dla ${name}`,
  menuRun: (command) => `Uruchom: ${command}`,
  helpContent: {
    title: 'Pomoc: akcje podwójnego kliknięcia',
    close: 'Zamknij',
    howHeading: 'Jak to działa',
    how: 'Podwójne kliknięcie pliku sprawdza reguły od góry. Pierwsza z takimi samymi przytrzymanymi klawiszami i pasującym wzorcem uruchamia swoje polecenie zamiast otwierać plik. Jeśli żadna nie pasuje, plik otwiera się jak zwykle – także z przytrzymanym klawiszem. Foldery, archiwa, foldery serwerowe i widok duplikatów nigdy nie są objęte regułami, a Enter zawsze otwiera plik normalnie.',
    fieldsHeading: 'Pola',
    fields: [
      {
        term: 'Wyzwalacz',
        text: 'Co uruchamia regułę. Obecnie jest to podwójne kliknięcie.',
      },
      {
        term: 'Przytrzymane klawisze',
        text: 'Klawisze, które muszą być przytrzymane podczas podwójnego kliknięcia – dokładnie te: reguła dla Shift+podwójne kliknięcie nie uruchomi się przy zwykłym podwójnym kliknięciu, a reguła bez klawiszy nie uruchomi się przy Shift+podwójnym kliknięciu. ⌘ w macOS odpowiada Ctrl w Windows i Linux. Ctrl w macOS otwiera menu kontekstowe i dlatego nie jest oferowany. Niektóre środowiska graficzne Linux przesuwają okno przy Alt+przeciągnięciu; tam Alt+podwójne kliknięcie może nie dotrzeć do aplikacji.',
      },
      {
        term: 'Wzorzec pliku',
        text: 'Porównywany z nazwą pliku: * oznacza dowolny tekst, ? jeden znak. Kilka wzorców: *.js;*.mjs. Wielkość liter nie ma znaczenia.',
      },
      {
        term: 'Zapytaj przed uruchomieniem',
        text: 'Najpierw pokazuje polecenie i plik. Enter oznacza tam Anuluj: uruchamia się tylko czerwonym przyciskiem.',
      },
      {
        term: 'Uruchom w oknie terminala',
        text: 'Otwiera Terminal (macOS), cmd (Windows) lub Twój program terminala (Linux; pierwszeństwo ma $TERMINAL). Widzisz wynik i możesz odpowiadać na pytania; potem okno pozostaje otwarte z wierszem poleceń w folderze pliku. Bez tej opcji program działa w tle, a zgłaszany jest jedynie błąd uruchomienia.',
      },
      {
        term: 'Polecenie',
        text: 'Najpierw program, potem jego argumenty. Program to nazwa z PATH lub pełna ścieżka; ~ to Twój folder domowy. Działa w folderze pliku.',
      },
    ],
    placeholdersHeading: 'Zmienne zastępcze',
    placeholdersIntro: 'Dla pliku /home/marc/docs/report final.js z /backup w drugim panelu:',
    placeholders: [
      'Nazwa pliku',
      'Pełna ścieżka',
      'Nazwa bez rozszerzenia',
      'Rozszerzenie bez kropki',
      'Folder pliku',
      'Folder drugiego panelu',
      'Znak procentu',
    ],
    placeholdersNote: 'Nazwa ze spacjami pozostaje jednym argumentem, więc nie wymaga cudzysłowów.',
    examplesHeading: 'Przykłady',
    examples: [
      'Uruchamia skrypt; w oknie terminala widzisz jego wyjście.',
      'Stały argument po nazwie pliku.',
      'Tworzy report final.mp3 obok pliku.',
      'Kopiuje plik do drugiego panelu.',
    ],
    limitsHeading: 'Ograniczenia',
    keysHeading: 'Przytrzymane klawisze',
    keysExample:
      'Przykład: dwie reguły dla *.js – Shift+podwójne kliknięcie uruchamia node %N w oknie terminala, ⌘/Ctrl+podwójne kliknięcie uruchamia code %N. Podwójne kliknięcie bez klawisza nie ma reguły i otwiera plik jak zwykle.',
    keysNote:
      'Kliknięcie z ⌘/Ctrl lub Shift zaznacza pliki. Gdy reguła przejmuje podwójne kliknięcie, zaznaczenia wracają do stanu sprzed pierwszego kliknięcia – mogą mignąć na chwilę.',
    limits:
      'Polecenia nie są uruchamiane przez powłokę, więc |, && i > są przekazywane jako zwykły tekst. W takim przypadku napisz krótki skrypt i uruchom go. Podwójne cudzysłowy łączą kilka słów w jeden argument. W systemie Windows podwójnego cudzysłowu nie da się przekazać w oknie terminala.',
  },
};
