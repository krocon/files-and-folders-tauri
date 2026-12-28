import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Cerca actualitzacions',
  checking: 'S’està consultant a GitHub l’última versió…',
  upToDate: (v: string) => `Teniu l’última versió (${v}).`,
  available: (v: string) => `La versió ${v} està disponible.`,
  yours: (v: string) => `Teniu la versió ${v}.`,
  published: (date: string) => `Data de publicació: ${date}.`,
  notes: 'Notes de la versió',
  notesCut: '(escurçades – les notes completes són a la pàgina de la versió)',
  skipped: 'Heu triat ometre aquesta versió.',
  failed: 'La comprovació ha fallat.',
  privacy: 'Una petició a GitHub, sense dades personals.',
  openPage: 'Obre la pàgina de la versió',
  skip: 'Omet aquesta versió',
  unskip: 'Torna a avisar-me’n',
  retry: 'Torna-ho a provar',
  close: 'Tanca',
  hint: (v: string) => `Files and Folders ${v} està disponible.`,
  details: 'Detalls…',
  dismiss: 'Amaga',
  aboutCheck: 'Cerca actualitzacions',
};
