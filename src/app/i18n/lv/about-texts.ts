import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Par Files and Folders',
  version: 'Versija',
  build: 'Būvējums',
  buildDebug: 'izstrādes būvējums',
  buildRelease: 'laidiens',
  platform: 'Platforma',
  crateMismatch: (v: string) => `aizmugursistēmas pakotne ${v} – versijas atšķiras`,
  author: 'Autors',
  authorValue: 'Marc Kronberg',
  website: 'Vietne',
  source: 'Pirmkods',
  credits: 'Failu saraksts',
  creditsValue: 'GuiExpert Table',
  editor: 'Redaktors',
  editorValue: 'Editlicious',
  loading: 'Ielādē…',
  noBackend: 'Informācija par versiju ir pieejama tikai darbvirsmas lietotnē.',
  copy: 'Kopēt',
  copied: 'Nokopēts starpliktuvē.',
  close: 'Aizvērt',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
