import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';

const entries = (n: number) => (n === 1 ? '1 elemento' : `${formatCount(n)} elementos`);

/** Textos en español de la vista plana (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Vista plana: ${folder}`,
  headerTitle: (root) => `Todos los archivos bajo ${root} – Mod+B: volver a la vista normal`,
  tabTitle: (path) => `Vista plana: ${path}`,
  entries,
  listing: 'Listando…',
  refreshing: 'Actualizando…',
  truncated: (n) => `límite ${formatCount(n)} – incompleta`,
  cancelled: 'detenida – incompleta',
  showDirs: 'Mostrar carpetas',
  normalView: 'Vista normal',
  normalViewTitle: 'Volver a la vista normal (Mod+B)',
  finished: (n) => `Vista plana: ${entries(n)}`,
  finishedTruncated: (n) => `Vista plana: ${entries(n)} – lista incompleta (límite)`,
  pathColumn: 'Ruta',
  notHere: 'La vista plana requiere una carpeta local',
};
