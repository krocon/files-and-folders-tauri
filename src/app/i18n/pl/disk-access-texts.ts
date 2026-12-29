import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';

/** Polskie teksty dotyczące Pełnego dostępu do dysku w systemie macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Pełny dostęp do dysku',
  checking: 'Sprawdzanie…',
  granted: 'Pełny dostęp do dysku jest włączony. macOS nie pyta już o pojedyncze foldery.',
  denied:
    'macOS pyta osobno o każde chronione miejsce – Dokumenty, Biurko, Pobrane, dyski zewnętrzne i sieciowe. Tych pytań nie da się połączyć w jedno. Z Pełnym dostępem do dysku znikają.',
  unknown: 'Nie udało się ustalić, czy Pełny dostęp do dysku jest włączony.',
  notNeeded: 'To uprawnienie dotyczy tylko systemu macOS. Na tym systemie nic nie trzeba robić.',
  howTo: 'Jak go włączyć',
  step1: 'Otwórz Ustawienia systemowe → Prywatność i ochrona → Pełny dostęp do dysku.',
  step2:
    'Włącz „Files and Folders”. Jeśli nie ma go na liście, dodaj go przyciskiem „+” z folderu Aplikacje (lub z folderu, z którego uruchomiono aplikację).',
  step3: 'Uruchom ponownie Files and Folders – macOS zaproponuje „Zakończ i otwórz ponownie”.',
  unsigned:
    'macOS wiąże uprawnienie z podpisem aplikacji. Jeśli przełącznik wyłącza się po aktualizacji (np. ze starszej niepodpisanej wersji), usuń stary wpis przyciskiem „−”, dodaj bieżącą aplikację ponownie przyciskiem „+” i upewnij się, że w folderze Aplikacje nie pozostała nieaktualna kopia.',
  openFailed: 'Nie udało się otworzyć Ustawień systemowych.',
  openSettings: 'Otwórz Ustawienia systemowe',
  recheck: 'Sprawdź ponownie',
  close: 'Zamknij',
  hint: 'macOS pyta o każdy folder osobno. Pełny dostęp do dysku kończy te pytania.',
  details: 'Szczegóły…',
  dismiss: 'Nie pokazuj ponownie',
};
