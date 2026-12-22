import type { Translation } from '../../core/i18n/i18n';
import type { METADATA_EN } from './metadata-texts';

/** Polskie teksty metadanych (083). */
export const METADATA_PL: Translation<typeof METADATA_EN> = {
  searching: 'Szukanie ExifTool…',
  found: 'Znaleziono ExifTool.',
  missing: 'ExifTool nie jest zainstalowany.',
  tooOld: (found) => `ExifTool jest zbyt stary (znaleziono ${found}, wymagana 12.38).`,
  failed: 'Nie udało się uruchomić ExifTool.',
  macPackage: 'Albo zainstaluj pakiet dla macOS z exiftool.org.',
  windowsPackage: 'Zainstaluj pakiet dla Windows z exiftool.org.',
  windowsRename: 'Zmień nazwę programu z pakietu – inaczej nie zostanie znaleziony:',
  setting:
    'Zainstalowano gdzie indziej? Podaj pełną ścieżkę w Ustawienia → Narzędzia → „Program ExifTool”.',
  configuredMissing:
    'Pod ustawioną ścieżką nie ma programu. Popraw ją lub wyczyść w Ustawienia → Narzędzia → „Program ExifTool”.',
  rescan: 'Szukaj ponownie',
  install: 'Zainstaluj przez Homebrew',
  installing: 'Instalowanie ExifTool…',
  installInfo:
    'ExifTool (licencja Perla: Artistic lub GPL) jest instalowany przez Homebrew z homebrew-core. Files and Folders go nie dostarcza ani nie aktualizuje.',
  homepage: 'Otwórz stronę projektu',
};
