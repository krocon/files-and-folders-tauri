import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Tietoja sovelluksesta Files and Folders',
  version: 'Versio',
  build: 'Koontiversio',
  buildDebug: 'kehitysversio',
  buildRelease: 'julkaisuversio',
  platform: 'Alusta',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `taustaosan crate ${v} – versiot eroavat`,
  author: 'Tekijä',
  authorValue: 'Marc Kronberg',
  source: 'Lähdekoodi',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Tiedostoluettelo',
  creditsValue: 'GuiExpert Table',
  loading: 'Ladataan…',
  noBackend: 'Versiotiedot ovat saatavilla vain työpöytäsovelluksessa.',
  copy: 'Kopioi',
  copied: 'Kopioitu leikepöydälle.',
  close: 'Sulje',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
