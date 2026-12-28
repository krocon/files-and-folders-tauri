import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MOLE_EN } from '../../features/mole/mole-texts';

/** Polskie teksty okna Mole (projekt 082). */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Wyczyść Maca (Mole)',
  checking: 'Szukam Mole…',
  unsupported: 'Mole jest dostępny tylko w systemie macOS.',
  missing: 'Mole nie jest zainstalowany.',
  installInfo:
    'Mole to wolne narzędzie do czyszczenia Maca (GPL-3.0, autor: tw93). Files and Folders może je zainstalować przez Homebrew z homebrew-core. Aplikacja nie dostarcza Mole i go nie aktualizuje – aktualizacje pozostają po stronie Homebrew.',
  noBrew:
    'Nie znaleziono Homebrew, więc Mole nie można zainstalować z tego miejsca. Najpierw zainstaluj Homebrew albo uruchom to w terminalu:',
  install: 'Zainstaluj przez Homebrew',
  homepage: 'Otwórz stronę projektu',
  copyCommand: 'Kopiuj polecenie',
  installing: 'Instaluję Mole przez Homebrew…',
  tooOld: (version) =>
    version
      ? `Mole ${version} jest zbyt stary – Files and Folders wymaga wersji 1.53.0 lub nowszej. Zaktualizuj go w terminalu:`
      : 'Ten Mole nie podaje swojej wersji – Files and Folders wymaga wersji 1.53.0 lub nowszej. Zaktualizuj go w terminalu:',
  scanning: 'Krok 1 z 2 – podgląd. Mole szuka, co można wyczyścić; nic nie jest jeszcze usuwane.',
  stepsLabel: 'Obszary, które Mole już sprawdził',
  stepDone: 'gotowe',
  stepRunning: 'w toku',
  starting: 'Uruchamianie…',
  idle: 'Nie ma jeszcze podglądu.',
  makePreview: 'Utwórz podgląd',
  refresh: 'Odśwież podgląd',
  version: (version) => `Mole ${version}`,
  colSection: 'Obszar',
  colPath: 'Ścieżka',
  colSize: 'Rozmiar',
  tableLabel: 'Co Mole by usunął',
  trashEntries: (n) => `(wpisy: ${n})`,
  notesTitle: 'Ponadto, bez ścieżki',
  systemSkipped: 'Pamięci podręczne systemu pozostają nietknięte (wymagają sudo).',
  summary: (space, items) => `Możliwe: ${space} · wpisy: ${items}`,
  protectedCount: (n) => `chronione wzorce: ${n}`,
  showWhitelist: 'Pokaż listę ochrony',
  notRecognised: 'Files and Folders nie rozpoznał formatu tego podglądu. To własny tekst Mole:',
  adminSession:
    'Mole może mieć na tym Macu uprawnienia administratora (sudo bez hasła). Wyczyściłby wtedy także pamięci podręczne systemu – Files and Folders tego nie robi. Zamiast tego uruchom to w terminalu:',
  reveal: 'Pokaż w panelu',
  protect: 'Chroń',
  protectHint:
    '„Chroń” dodaje ścieżkę do listy ochrony Mole. Mole może wtedy zachować więcej niż ten jeden wpis (foldery powyżej).',
  clean: 'Wyczyść…',
  close: 'Zamknij',
  cancel: 'Anuluj',
  cleaning: 'Krok 2 z 2 – Mole czyści…',
  done: 'Mole zakończył pracę.',
  cancelledClean: 'Anulowano. To, co Mole usunął do tej pory, pozostaje usunięte.',
  newPreview: 'Nowy podgląd',
  retry: 'Spróbuj ponownie',
  failed: 'To się nie udało.',
  confirmTitle: 'Wyczyścić teraz?',
  confirmPermanent: 'Mole usuwa trwale – nie do kosza.',
  confirmTrashCount: (n) => `Mole opróżnia kosz (wpisy: ${n}).`,
  confirmTrashMaybe: 'Mole opróżnia kosz, jeśli nie będzie wtedy pusty.',
  confirmDecides:
    'Mole decyduje ponownie podczas działania. Może to być więcej lub mniej niż w podglądzie.',
  confirmTools: 'Mole uruchamia przy tym także inne programy (na przykład Homebrew, npm).',
  confirmSpace: (space) => `Podgląd znalazł około ${space}.`,
  confirmClean: 'Wyczyść',
};
