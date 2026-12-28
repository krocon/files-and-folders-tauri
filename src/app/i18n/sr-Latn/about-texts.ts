// Made from ../sr/about-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O programu Files and Folders',
  version: 'Verzija',
  build: 'Izdanje',
  buildDebug: 'razvojna verzija',
  buildRelease: 'objavljena verzija',
  platform: 'Platforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `pozadinski deo ${v} – verzije se razlikuju`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Izvorni kod',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Spisak datoteka',
  creditsValue: 'GuiExpert Table',
  loading: 'Učitavanje…',
  noBackend: 'Podaci o verziji dostupni su samo u desktop aplikaciji.',
  copy: 'Kopiraj',
  copied: 'Kopirano u ostavu.',
  close: 'Zatvori',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
