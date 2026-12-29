import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Files and Folders aplikazioari buruz',
  version: 'Bertsioa',
  build: 'Konpilazioa',
  buildDebug: 'garapeneko konpilazioa',
  buildRelease: 'argitaratutakoa',
  platform: 'Plataforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `backend-crate: ${v} – bertsioak ez datoz bat`,
  author: 'Egilea',
  authorValue: 'Marc Kronberg',
  source: 'Iturburu-kodea',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Fitxategi-zerrenda',
  creditsValue: 'GuiExpert Table',
  loading: 'Kargatzen…',
  noBackend: 'Bertsioaren informazioa mahaigaineko aplikazioan bakarrik dago erabilgarri.',
  copy: 'Kopiatu',
  copied: 'Arbelera kopiatu da.',
  close: 'Itxi',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
