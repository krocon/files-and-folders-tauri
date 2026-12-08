import type { Translation } from '../../core/i18n/i18n';
import type { ABOUT_EN } from './about-texts';

/** Textes français de la boîte de dialogue À propos (017, 015). */
export const ABOUT_FR: Translation<typeof ABOUT_EN> = {
  title: 'À propos de Files and Folders',
  version: 'Version',
  build: 'Build',
  buildDebug: 'build de développement',
  buildRelease: 'version finale',
  platform: 'Plateforme',
  tauri: 'Tauri',
  crateMismatch: (v) => `crate backend ${v} – les versions diffèrent`,
  author: 'Auteur',
  authorValue: 'Marc Kronberg',
  source: 'Code source',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Liste des fichiers',
  creditsValue: 'GuiExpert Table',
  loading: 'Chargement…',
  noBackend: 'Les informations de version ne sont disponibles que dans l’application de bureau.',
  copy: 'Copier',
  copied: 'Copié dans le presse-papiers.',
  close: 'Fermer',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
