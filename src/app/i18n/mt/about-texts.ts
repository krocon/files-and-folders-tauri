import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Dwar Files and Folders',
  version: 'Verżjoni',
  build: 'Kompilazzjoni',
  buildDebug: 'verżjoni tal-iżvilupp',
  buildRelease: 'verżjoni finali',
  platform: 'Pjattaforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `backend crate ${v} – il-verżjonijiet huma differenti`,
  author: 'Awtur',
  authorValue: 'Marc Kronberg',
  source: 'Kodiċi sors',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista tal-fajls',
  creditsValue: 'GuiExpert Table',
  loading: 'Qed jitgħabba…',
  noBackend: 'L-informazzjoni dwar il-verżjoni hija disponibbli biss fl-app tad-desktop.',
  copy: 'Ikkopja',
  copied: 'Ikkopjat fil-clipboard.',
  close: 'Agħlaq',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
