import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Um Files and Folders',
  version: 'Útgáfa',
  build: 'Smíð',
  buildDebug: 'þróunarútgáfa',
  buildRelease: 'opinber útgáfa',
  platform: 'Stýrikerfi',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `bakendi ${v} – útgáfurnar eru ekki þær sömu`,
  author: 'Höfundur',
  authorValue: 'Marc Kronberg',
  source: 'Frumkóði',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Skráalisti',
  creditsValue: 'GuiExpert Table',
  loading: 'Hleð inn…',
  noBackend: 'Upplýsingar um útgáfu eru aðeins tiltækar í skjáborðsforritinu.',
  copy: 'Afrita',
  copied: 'Afritað á klippispjaldið.',
  close: 'Loka',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
