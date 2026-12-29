import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'A Files and Folders névjegye',
  version: 'Verzió',
  build: 'Build',
  buildDebug: 'fejlesztői build',
  buildRelease: 'kiadás',
  platform: 'Platform',
  crateMismatch: (v: string) => `háttérprogram: ${v} – a verziók eltérnek`,
  author: 'Szerző',
  authorValue: 'Marc Kronberg',
  website: 'Webhely',
  source: 'Forráskód',
  credits: 'Fájllista',
  creditsValue: 'GuiExpert Table',
  editor: 'Szerkesztő',
  editorValue: 'Editlicious',
  loading: 'Betöltés…',
  noBackend: 'A verzióadatok csak az asztali alkalmazásban érhetők el.',
  copy: 'Másolás',
  copied: 'A vágólapra másolva.',
  close: 'Bezárás',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
