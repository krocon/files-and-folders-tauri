import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O programu Files and Folders',
  version: 'Verzija',
  build: 'Izdanje',
  buildDebug: 'razvojno izdanje',
  buildRelease: 'objavljeno izdanje',
  platform: 'Platforma',
  crateMismatch: (v: string) => `pozadinski modul ${v} – verzije se razlikuju`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Web stranica',
  source: 'Izvorni kod',
  credits: 'Lista datoteka',
  creditsValue: 'GuiExpert Table',
  editor: 'Uređivač',
  editorValue: 'Editlicious',
  loading: 'Učitavanje…',
  noBackend: 'Podaci o verziji dostupni su samo u aplikaciji za računar.',
  copy: 'Kopiraj',
  copied: 'Kopirano u međuspremnik.',
  close: 'Zatvori',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
