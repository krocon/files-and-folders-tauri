import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${formatCount(n)} elements`);

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Vista plana: ${folder}`,
  headerTitle: (root: string) =>
    `Tots els fitxers dins de ${root} – Mod+B: torna a la vista normal`,
  tabTitle: (path: string) => `Vista plana: ${path}`,
  entries: (n: number) => entries(n),
  listing: 'S’està llistant…',
  refreshing: 'S’està actualitzant…',
  truncated: (n: number) => `límit ${formatCount(n)} – incompleta`,
  cancelled: 'aturada – incompleta',
  showDirs: 'Mostra les carpetes',
  normalView: 'Vista normal',
  normalViewTitle: 'Torna a la vista normal (Mod+B)',
  finished: (n: number) => `Vista plana: ${entries(n)}`,
  finishedTruncated: (n: number) => `Vista plana: ${entries(n)} – llista incompleta (límit)`,
  pathColumn: 'Camí',
  notHere: 'La vista plana necessita una carpeta local',
};
