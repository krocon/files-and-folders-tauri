import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Teave: Files and Folders',
  version: 'Versioon',
  build: 'Järk',
  buildDebug: 'arendusjärk',
  buildRelease: 'väljalase',
  platform: 'Platvorm',
  crateMismatch: (v: string) => `taustaosa pakett ${v} – versioonid erinevad`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Veebisait',
  source: 'Lähtekood',
  credits: 'Faililoend',
  creditsValue: 'GuiExpert Table',
  editor: 'Redaktor',
  editorValue: 'Editlicious',
  loading: 'Laadimine…',
  noBackend: 'Versiooniteave on saadaval ainult töölauarakenduses.',
  copy: 'Kopeeri',
  copied: 'Kopeeriti lõikelauale.',
  close: 'Sule',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
