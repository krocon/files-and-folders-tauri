import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O programu Files and Folders',
  version: 'Različica',
  build: 'Gradnja',
  buildDebug: 'razvojna gradnja',
  buildRelease: 'izdaja',
  platform: 'Platforma',
  crateMismatch: (v) => `zaledni paket ${v} – različici se razlikujeta`,
  author: 'Avtor',
  authorValue: 'Marc Kronberg',
  website: 'Spletna stran',
  source: 'Izvorna koda',
  credits: 'Seznam datotek',
  creditsValue: 'GuiExpert Table',
  editor: 'Urejevalnik',
  editorValue: 'Editlicious',
  loading: 'Nalaganje…',
  noBackend: 'Podatki o različici so na voljo samo v namizni aplikaciji.',
  copy: 'Kopiraj',
  copied: 'Kopirano v odložišče.',
  close: 'Zapri',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
