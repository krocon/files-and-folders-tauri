import type { PartialTranslation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from '../../features/update/update-texts';

/** Textos en español de la comprobación de actualizaciones (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Buscar actualizaciones',
  checking: 'Consultando a GitHub la última versión…',
  upToDate: (v) => `Tienes la última versión (${v}).`,
  available: (v) => `La versión ${v} está disponible.`,
  yours: (v) => `Tienes la versión ${v}.`,
  published: (date) => `Publicada el ${date}.`,
  notes: 'Notas de la versión',
  notesCut: '(resumidas – las notas completas están en la página de la versión)',
  skipped: 'Elegiste omitir esta versión.',
  failed: 'Error al comprobar actualizaciones.',
  privacy: 'Una petición a GitHub, sin datos personales.',
  openPage: 'Abrir página de la versión',
  skip: 'Omitir esta versión',
  unskip: 'Recordármelo de nuevo',
  retry: 'Reintentar',
  close: 'Cerrar',
  hint: (v) => `Files and Folders ${v} está disponible.`,
  details: 'Detalles…',
  dismiss: 'Descartar',
  aboutCheck: 'Buscar actualizaciones',
};
