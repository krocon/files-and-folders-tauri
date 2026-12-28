import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O programu Files and Folders',
  version: 'Verzija',
  build: 'Izdanje',
  buildDebug: 'razvojno izdanje',
  buildRelease: 'objavljeno izdanje',
  platform: 'Platforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `pozadinski modul ${v} – verzije se razlikuju`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Izvorni kod',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista datoteka',
  creditsValue: 'GuiExpert Table',
  loading: 'Učitavanje…',
  noBackend: 'Podaci o verziji dostupni su samo u aplikaciji za računar.',
  copy: 'Kopiraj',
  copied: 'Kopirano u međuspremnik.',
  close: 'Zatvori',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
