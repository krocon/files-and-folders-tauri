import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SI_EN } from '../../features/selectif/select-if-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty okna „Zaznacz, jeśli…”. */
export const selectIf: PartialTranslation<typeof SI_EN> = {
  title: 'Zaznacz, jeśli…',
  template: 'Szablon',
  templatePlaceholder: 'Wybierz gotowy lub zapisany szablon…',
  builtInPresets: 'Szybkie szablony',
  ownTemplates: 'Zapisane szablony',
  saveTemplate: 'Zapisz szablon…',
  templateName: 'Nazwa szablonu',
  saveTemplateConfirm: 'Zapisz',
  deleteTemplate: (name) => `Usuń „${name}”`,
  templateSaved: (name) => `Zapisano szablon „${name}”.`,
  templatesFull: (max) =>
    `Można zapisać maksymalnie ${max} ${pl(max, 'szablon', 'szablony', 'szablonów')}.`,
  presets: {
    moviesWithCover: 'Filmy z okładką (łącznie z okładką)',
    moviesWithoutCover: 'Filmy bez okładki',
    moviesWithSubtitles: 'Filmy z napisami (łącznie z napisami)',
    orphanedImages: 'Osierocone obrazy bez filmu',
    rawWithoutJpeg: 'Zdjęcia RAW bez pliku JPEG',
    missingInOtherPanel: 'Brak w drugim panelu',
    emptyFiles: 'Puste pliki (0 B)',
    photosWithoutDate: 'Zdjęcia bez daty wykonania',
    photosWithGps: 'Zdjęcia z GPS',
  },
  checkSection: 'Sprawdź',
  entryKind: 'Elementy',
  entryKinds: {
    files: 'Pliki',
    dirs: 'Foldery',
    both: 'Pliki i foldery',
  },
  matcherKind: 'Filtr',
  matcherKinds: {
    any: 'Wszystkie',
    category: 'Kategoria',
    glob: 'Wzorzec (Glob)',
    regex: 'Wyrażenie regularne',
  },
  categoryLabel: 'Kategoria typu pliku',
  patternLabel: 'Wzorzec',
  globPlaceholder: '*.mkv *.mp4 -*probka*',
  regexPlaceholder: '\\(20\\d\\d\\)',
  whenSection: 'Gdy',
  matchModeLegend: 'Łączenie warunków',
  matchModes: {
    all: 'Spełnione wszystkie (ORAZ)',
    any: 'Spełniony co najmniej jeden (LUB)',
  },
  addCondition: '+ Warunek',
  removeCondition: (nr) => `Usuń warunek ${nr}`,
  conditionType: 'Kryterium',
  conditionKinds: {
    companion: 'Plik towarzyszący w tym samym folderze',
    otherPanel: 'Drugi panel',
    size: 'Rozmiar',
    modified: 'Data modyfikacji / wiek',
    name: 'Wzorzec nazwy',
    metadata: 'Metadane',
  },
  existenceOperators: {
    exists: 'istnieje',
    missing: 'brakuje',
  },
  partnerKind: 'Typ pliku towarzyszącego',
  partnerFilter: 'Filtr pliku towarzyszącego',
  stemMatchLabel: 'Nazwa bazowa',
  stemMatches: {
    exact: 'Dokładna (Film.mkv ↔ Film.jpg)',
    prefix: 'Prefiks (w tym .pl.srt, -poster)',
  },
  includeCompanions: 'Zaznacz także pasujące pliki towarzyszące',
  otherPanelCompareLabel: 'Dopasuj według',
  otherPanelCompares: {
    sameName: 'Ta sama nazwa',
    sameStem: 'Ta sama nazwa bazowa',
    sameNameAndSize: 'Ta sama nazwa i rozmiar',
    newer: 'Ta sama nazwa, tu nowszy',
    older: 'Ta sama nazwa, tu starszy',
  },
  noOtherPanelHint: 'Drugi panel nie wyświetla obecnie żadnych elementów.',
  sizeOperators: {
    gt: 'większy niż (>)',
    lt: 'mniejszy niż (<)',
    between: 'między',
    empty: 'pusty (0 B)',
  },
  sizeValue: 'Wartość rozmiaru',
  sizeMax: 'Górna granica',
  sizeUnit: 'Jednostka rozmiaru',
  rangeTo: 'do',
  modifiedOperators: {
    withinLast: 'w ciągu ostatnich',
    olderThan: 'starszy niż',
    after: 'od daty',
    before: 'przed datą',
    between: 'między datami',
  },
  ageAmount: 'Okres',
  ageUnits: {
    hours: 'godzin',
    days: 'dni',
  },
  dateFrom: 'Data od (RRRR-MM-DD)',
  dateTo: 'Data do (RRRR-MM-DD)',
  datePlaceholder: 'RRRR-MM-DD',
  nameOperators: {
    matches: 'pasuje do',
    notMatches: 'nie pasuje do',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Regex',
  },
  metaKey: 'Znacznik',
  metaOperator: 'Operator',
  metaValue: 'Wartość',
  metaOperators: {
    exists: 'istnieje',
    missing: 'brakuje',
    equals: 'jest równe',
    contains: 'zawiera',
    regex: 'pasuje (wyrażenie regularne)',
    gt: 'większe niż',
    lt: 'mniejsze niż',
    before: 'przed',
    after: 'po',
  },
  metaExistsHelp:
    '„istnieje” oznacza: ma użyteczną wartość. Wartość binarna, pusta lub z zerową datą liczy się jako brakująca.',
  metaUnavailable: 'Metadane nie są tu dostępne.',
  metaProgress: (done, total) => `Metadane: odczytano ${done} z ${total}`,
  metaRetry: 'Spróbuj ponownie',
  metaUnreadable: (n) => `Nie można odczytać plików: ${n}`,
  effectLegend: 'Wpływ na bieżące zaznaczenie',
  combineModes: {
    replace: 'Zastąp',
    add: 'Dodaj',
    remove: 'Odznacz',
    intersect: 'Część wspólna',
  },
  preview: 'Podgląd',
  showExcluded: 'Pokaż niepasujących kandydatów',
  colNr: 'Nr',
  colName: 'Nazwa',
  colFolder: 'Podfolder',
  colRole: 'Rola',
  colSize: 'Rozmiar',
  roles: {
    primary: 'Główne dopasowanie',
    companion: 'Towarzyszący',
    excluded: 'Wykluczony kandydat',
    unmarkPrimary: 'Odznacz (główny)',
    unmarkCompanion: 'Odznacz (towarzyszący)',
  },
  summaryReplace: (marked, total, primary, companions, sizeText) =>
    `${marked} z ${total} ${Math.abs(total) === 1 ? 'elementu' : 'elementów'} ${pl(marked, 'zostanie zaznaczony', 'zostaną zaznaczone', 'zostanie zaznaczonych')}` +
    (companions > 0
      ? ` (${primary} ${pl(primary, 'główny', 'główne', 'głównych')} + ${companions} ${pl(companions, 'towarzyszący', 'towarzyszące', 'towarzyszących')} · ${sizeText})`
      : ` (${sizeText})`),
  summaryAdd: (added, resulting, total, sizeText) =>
    `${added} ${pl(added, 'nowo zaznaczony', 'nowo zaznaczone', 'nowo zaznaczonych')} → ${resulting} z ${total} ${Math.abs(total) === 1 ? 'elementu' : 'elementów'} zaznaczonych (${sizeText})`,
  summaryRemove: (removed, remaining, total) =>
    `${removed} ${pl(removed, 'element zostanie odznaczony', 'elementy zostaną odznaczone', 'elementów zostanie odznaczonych')} (${remaining} z ${total} ${pl(remaining, 'pozostaje zaznaczony', 'pozostają zaznaczone', 'pozostaje zaznaczonych')})`,
  summaryIntersect: (kept, total, sizeText) =>
    `${kept} z ${total} ${Math.abs(total) === 1 ? 'elementu' : 'elementów'} ${pl(kept, 'pozostaje zaznaczony', 'pozostają zaznaczone', 'pozostaje zaznaczonych')} po części wspólnej (${sizeText})`,
  problems: {
    unknownCategory: (cat) =>
      `Kategoria typu pliku „${cat}” już nie istnieje. Wybierz dostępną kategorię lub wzorzec.`,
    emptyPattern: 'Wpisz wzorzec.',
    invalidRegex: (detail) => `Nieprawidłowe wyrażenie regularne: ${detail}`,
    invalidNumber: 'Wpisz prawidłową liczbę dodatnią.',
    invalidDate: 'Wpisz prawidłową datę w formacie RRRR-MM-DD.',
    invalidRange: 'Wartość minimalna nie może być większa niż maksymalna.',
    invalidKey: 'Wpisz znacznik, np. Artist, EXIF:Model lub @taken.',
    barredGroup: 'Tej grupy nie można użyć w warunku.',
    emptyValue: 'Wpisz wartość.',
    metaNumber: 'Wpisz liczbę.',
    noConditions: 'Dodaj co najmniej jeden warunek.',
  },
  cancel: 'Anuluj',
  apply: 'Zaznacz',
};
