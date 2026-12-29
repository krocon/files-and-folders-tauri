import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Om Files and Folders',
  version: 'Versjon',
  build: 'Bygg',
  buildDebug: 'utviklingsbygg',
  buildRelease: 'utgivelse',
  platform: 'Plattform',
  crateMismatch: (v: string) => `backend-crate ${v} – versjonene er ulike`,
  author: 'Utvikler',
  authorValue: 'Marc Kronberg',
  website: 'Nettsted',
  source: 'Kildekode',
  credits: 'Filliste',
  creditsValue: 'GuiExpert Table',
  editor: 'Redigeringsprogram',
  editorValue: 'Editlicious',
  loading: 'Laster inn…',
  noBackend: 'Versjonsinformasjon er bare tilgjengelig i skrivebordsappen.',
  copy: 'Kopier',
  copied: 'Kopiert til utklippstavlen.',
  close: 'Lukk',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
