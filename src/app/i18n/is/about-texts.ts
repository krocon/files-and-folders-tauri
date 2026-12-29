import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Um Files and Folders',
  version: 'Útgáfa',
  build: 'Smíð',
  buildDebug: 'þróunarútgáfa',
  buildRelease: 'opinber útgáfa',
  platform: 'Stýrikerfi',
  crateMismatch: (v: string) => `bakendi ${v} – útgáfurnar eru ekki þær sömu`,
  author: 'Höfundur',
  authorValue: 'Marc Kronberg',
  website: 'Vefsíða',
  source: 'Frumkóði',
  credits: 'Skráalisti',
  creditsValue: 'GuiExpert Table',
  editor: 'Ritill',
  editorValue: 'Editlicious',
  loading: 'Hleð inn…',
  noBackend: 'Upplýsingar um útgáfu eru aðeins tiltækar í skjáborðsforritinu.',
  copy: 'Afrita',
  copied: 'Afritað á klippispjaldið.',
  close: 'Loka',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
