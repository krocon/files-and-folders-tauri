import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Dwar Files and Folders',
  version: 'Verżjoni',
  build: 'Kompilazzjoni',
  buildDebug: 'verżjoni tal-iżvilupp',
  buildRelease: 'verżjoni finali',
  platform: 'Pjattaforma',
  crateMismatch: (v: string) => `backend crate ${v} – il-verżjonijiet huma differenti`,
  author: 'Awtur',
  authorValue: 'Marc Kronberg',
  website: 'Sit web',
  source: 'Kodiċi sors',
  credits: 'Lista tal-fajls',
  creditsValue: 'GuiExpert Table',
  editor: 'Editur',
  editorValue: 'Editlicious',
  loading: 'Qed jitgħabba…',
  noBackend: 'L-informazzjoni dwar il-verżjoni hija disponibbli biss fl-app tad-desktop.',
  copy: 'Ikkopja',
  copied: 'Ikkopjat fil-clipboard.',
  close: 'Agħlaq',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
