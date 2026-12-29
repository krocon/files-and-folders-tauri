import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Vista plana: ${folder}`,
  headerTitle: (root: string) =>
    `Todos os ficheiros dentro de ${root} – Mod+B: volver á vista normal`,
  tabTitle: (path: string) => `Vista plana: ${path}`,
  entries: (n: number) => (n === 1 ? '1 entrada' : `${formatCount(n)} entradas`),
  listing: 'Lendo a lista…',
  refreshing: 'Actualizando…',
  truncated: (n: number) => `límite ${formatCount(n)} – incompleto`,
  cancelled: 'detido – incompleto',
  showDirs: 'Mostrar os cartafoles',
  normalView: 'Vista normal',
  normalViewTitle: 'Volver á vista normal (Mod+B)',
  finished: (n: number) => `Vista plana: ${n === 1 ? '1 entrada' : `${formatCount(n)} entradas`}`,
  finishedTruncated: (n: number) =>
    `Vista plana: ${n === 1 ? '1 entrada' : `${formatCount(n)} entradas`} – lista incompleta (límite)`,
  pathColumn: 'Ruta',
  notHere: 'A vista plana precisa un cartafol local',
};
