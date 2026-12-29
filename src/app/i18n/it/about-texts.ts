import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Informazioni su Files and Folders',
  version: 'Versione',
  build: 'Build',
  buildDebug: 'build di sviluppo',
  buildRelease: 'versione di rilascio',
  platform: 'Piattaforma',
  crateMismatch: (v: string) => `crate del backend ${v} – le versioni non coincidono`,
  author: 'Autore',
  authorValue: 'Marc Kronberg',
  website: 'Sito web',
  source: 'Codice sorgente',
  credits: 'Elenco file',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Caricamento…',
  noBackend: 'Le informazioni sulla versione sono disponibili solo nell’app desktop.',
  copy: 'Copia',
  copied: 'Copiato negli appunti.',
  close: 'Chiudi',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
