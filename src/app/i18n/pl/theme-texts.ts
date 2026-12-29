import type { PartialTranslation } from '../../core/i18n/i18n';
import type { THEME_EN } from '../../features/themes/theme-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty okna schematów kolorów (design 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Schematy kolorów',
  followSystem: 'Zgodnie z systemem',
  lightScheme: 'Jasny system',
  darkScheme: 'Ciemny system',
  schemes: 'Schematy',
  builtIn: 'wbudowany',
  name: 'Nazwa',
  dark: 'Ciemny schemat',
  more: 'Więcej (nieznane tej wersji)',
  pickColor: (label) => `${label}: wybierz kolor`,
  valueOf: (label) => `${label}: wartość`,
  invalidValue: 'Nieprawidłowa wartość – nie została zastosowana.',
  contrastOk: 'Wszystkie testy kontrastu zaliczone (WCAG AA).',
  contrastProblems: (n) =>
    `${n} ${pl(n, 'problem z kontrastem', 'problemy z kontrastem', 'problemów z kontrastem')} (WCAG AA):`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label}: nie można rozpoznać koloru`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (min. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Niski kontrast – zobacz listę u góry',
  save: 'Zapisz',
  saveAs: 'Zapisz jako nowy',
  delete: 'Usuń',
  reset: 'Resetuj',
  import: 'Importuj',
  export: 'Eksportuj',
  exportLegacy: 'Eksportuj (stary format)',
  close: 'Zamknij',
  importHelp:
    'Import wczytuje plik pod kursorem (także stare schematy *.json); eksport zapisuje w folderze aktywnego panelu.',
  unsavedFirst: 'Najpierw zapisz lub zresetuj swoje zmiany.',
  builtInReadOnly: 'Wbudowane schematy są tylko do odczytu – użyj „Zapisz jako nowy”.',
  saved: (name) => `Zapisano „${name}”.`,
  deleted: (name) => `Usunięto „${name}”.`,
  noFile: 'Ustaw kursor na pliku schematu (*.json), aby go zaimportować.',
  noFolder: 'Aktywny panel nie pokazuje folderu do eksportu.',
  imported: (name, unknown, dropped) =>
    `Zaimportowano „${name}”.` +
    (unknown
      ? ` ${unknown} ${pl(unknown, 'zmienna jest nieznana tej wersji i została zachowana.', 'zmienne są nieznane tej wersji i zostały zachowane.', 'zmiennych jest nieznanych tej wersji i zostało zachowanych.')}`
      : '') +
    (dropped
      ? ` ${dropped} ${pl(dropped, 'wartość została odrzucona.', 'wartości zostały odrzucone.', 'wartości zostało odrzuconych.')}`
      : ''),
  adjusted: (n) =>
    `${n} ${pl(n, 'kolor został lekko skorygowany', 'kolory zostały lekko skorygowane', 'kolorów zostało lekko skorygowanych')} dla kontrastu (WCAG AA).`,
  notSelected: (n) =>
    `Nie wybrano: ${n} ${pl(n, 'problem z kontrastem', 'problemy z kontrastem', 'problemów z kontrastem')} – popraw wartości i zapisz (Zapisz również go wybiera).`,
  noPicker: 'Przezroczysty – wpisz kolor, aby go zastąpić',
  exported: (path) => `Wyeksportowano do ${path}`,
  menuLabel: 'Schemat kolorów',
  menuEdit: 'Edytuj schematy kolorów…',
  menuEditLive: 'Edytuj na żywo…',
  menuFollow: 'Zgodnie z systemem',
  paletteEntry: (name) => `Schemat kolorów: ${name}`,
  pickerTitle: 'Schemat kolorów',
  pickerOpen: 'Schemat kolorów…',
  pickerFilter: 'Filtr',
  pickerFilterPlaceholder: 'Nazwa, jasny, ciemny …',
  pickerList: 'Schematy kolorów',
  pickerHint: 'Strzałki podglądają schemat, Enter go zachowuje, Esc przywraca poprzedni.',
  pickerCountOf: (n, total) =>
    `${n} z ${total} ${Math.abs(total) === 1 ? 'schematu' : 'schematów'}`,
  pickerClear: 'Wyczyść filtr',
  pickerNone: 'Żaden schemat nie pasuje do filtra.',
  groupOwn: 'Własne schematy',
  groupBuiltIn: 'Wbudowane',
  groupClassic: 'Motywy ze starej wersji',
  wordLight: 'jasny',
  wordDark: 'ciemny',
  ok: 'OK',
  cancel: 'Anuluj',
};
