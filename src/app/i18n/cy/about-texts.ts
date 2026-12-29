import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Ynghylch Files and Folders',
  version: 'Fersiwn',
  build: 'Adeiladwaith',
  buildDebug: 'adeiladwaith datblygu',
  buildRelease: 'fersiwn rhyddhau',
  platform: 'Platfform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate y cefn ${v} – mae’r fersiynau’n wahanol`,
  author: 'Awdur',
  authorValue: 'Marc Kronberg',
  source: 'Cod ffynhonnell',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Rhestr ffeiliau',
  creditsValue: 'GuiExpert Table',
  loading: 'Yn llwytho…',
  noBackend: 'Dim ond yn yr ap bwrdd gwaith y mae gwybodaeth am y fersiwn ar gael.',
  copy: 'Copïo',
  copied: 'Copïwyd i’r clipfwrdd.',
  close: 'Cau',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
