import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Iwwer Files and Folders',
  version: 'Versioun',
  build: 'Build',
  buildDebug: 'Entwécklungsversioun',
  buildRelease: 'Release',
  platform: 'Plattform',
  crateMismatch: (v: string) => `Backend-Crate ${v} – d’Versioune sinn ënnerschiddlech`,
  author: 'Auteur',
  authorValue: 'Marc Kronberg',
  website: 'Websäit',
  source: 'Quellcode',
  credits: 'Fichierslëscht',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Gëtt gelueden…',
  noBackend: 'Informatiounen iwwer d’Versioun gëtt et nëmmen an der Desktop-App.',
  copy: 'Kopéieren',
  copied: 'An d’Zwëschenoflag kopéiert.',
  close: 'Zoumaachen',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
