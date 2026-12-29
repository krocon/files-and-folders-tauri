import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Maidir le Files and Folders',
  version: 'Leagan',
  build: 'Tógáil',
  buildDebug: 'tógáil forbartha',
  buildRelease: 'eisiúint',
  platform: 'Ardán',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate an innill chúil ${v} – níl na leaganacha mar a chéile`,
  author: 'Údar',
  authorValue: 'Marc Kronberg',
  source: 'Cód foinseach',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Liosta comhad',
  creditsValue: 'GuiExpert Table',
  loading: 'Á lódáil…',
  noBackend: 'Níl eolas faoin leagan ar fáil ach san aip deisce.',
  copy: 'Cóipeáil',
  copied: 'Cóipeáladh chuig an ngearrthaisce é.',
  close: 'Dún',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
