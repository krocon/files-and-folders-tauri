import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'За Files and Folders',
  version: 'Верзија',
  build: 'Изградба',
  buildDebug: 'развојна изградба',
  buildRelease: 'издание',
  platform: 'Платформа',
  crateMismatch: (v: string) => `backend-пакет ${v} – верзиите се разликуваат`,
  author: 'Автор',
  authorValue: 'Marc Kronberg',
  website: 'Веб-страница',
  source: 'Изворен код',
  credits: 'Список на датотеки',
  creditsValue: 'GuiExpert Table',
  editor: 'Уредувач',
  editorValue: 'Editlicious',
  loading: 'Се вчитува…',
  noBackend: 'Информациите за верзијата се достапни само во апликацијата за компјутер.',
  copy: 'Копирај',
  copied: 'Копирано во таблата со исечоци.',
  close: 'Затвори',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
