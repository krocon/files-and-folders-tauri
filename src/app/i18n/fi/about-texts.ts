import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Tietoja sovelluksesta Files and Folders',
  version: 'Versio',
  build: 'Koontiversio',
  buildDebug: 'kehitysversio',
  buildRelease: 'julkaisuversio',
  platform: 'Alusta',
  crateMismatch: (v: string) => `taustaosan crate ${v} – versiot eroavat`,
  author: 'Tekijä',
  authorValue: 'Marc Kronberg',
  website: 'Verkkosivusto',
  source: 'Lähdekoodi',
  credits: 'Tiedostoluettelo',
  creditsValue: 'GuiExpert Table',
  editor: 'Editori',
  editorValue: 'Editlicious',
  loading: 'Ladataan…',
  noBackend: 'Versiotiedot ovat saatavilla vain työpöytäsovelluksessa.',
  copy: 'Kopioi',
  copied: 'Kopioitu leikepöydälle.',
  close: 'Sulje',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
