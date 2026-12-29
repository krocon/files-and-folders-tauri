import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Maidir le Files and Folders',
  version: 'Leagan',
  build: 'Tógáil',
  buildDebug: 'tógáil forbartha',
  buildRelease: 'eisiúint',
  platform: 'Ardán',
  crateMismatch: (v: string) => `crate an innill chúil ${v} – níl na leaganacha mar a chéile`,
  author: 'Údar',
  authorValue: 'Marc Kronberg',
  website: 'Suíomh gréasáin',
  source: 'Cód foinseach',
  credits: 'Liosta comhad',
  creditsValue: 'GuiExpert Table',
  editor: 'Eagarthóir',
  editorValue: 'Editlicious',
  loading: 'Á lódáil…',
  noBackend: 'Níl eolas faoin leagan ar fáil ach san aip deisce.',
  copy: 'Cóipeáil',
  copied: 'Cóipeáladh chuig an ngearrthaisce é.',
  close: 'Dún',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
