import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ABOUT_EN } from '../../features/about/about-texts';

/** Polskie teksty okna O programie (017, 015). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O programie Files and Folders',
  version: 'Wersja',
  build: 'Kompilacja',
  buildDebug: 'kompilacja deweloperska',
  buildRelease: 'wydanie',
  platform: 'Platforma',
  tauri: 'Tauri',
  crateMismatch: (v) => `pakiet backendu ${v} – wersje się różnią`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Kod źródłowy',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista plików',
  creditsValue: 'GuiExpert Table',
  loading: 'Ładowanie…',
  noBackend: 'Informacje o wersji są dostępne tylko w aplikacji desktopowej.',
  copy: 'Kopiuj',
  copied: 'Skopiowano do schowka.',
  close: 'Zamknij',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
