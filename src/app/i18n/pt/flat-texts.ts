import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entriesF } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Vista plana: ${folder}`,
  headerTitle: (root: string) =>
    `Todos os ficheiros dentro de ${root} e das subpastas – Mod+B: voltar à vista normal`,
  tabTitle: (path: string) => `Vista plana: ${path}`,
  entries: (n: number) => entriesF(n),
  listing: 'A listar…',
  refreshing: 'A atualizar…',
  truncated: (n: number) => `limite ${formatCount(n)} – incompleta`,
  cancelled: 'parada – incompleta',
  showDirs: 'Mostrar pastas',
  normalView: 'Vista normal',
  normalViewTitle: 'Voltar à vista normal (Mod+B)',
  finished: (n: number) => `Vista plana: ${entriesF(n)}`,
  finishedTruncated: (n: number) => `Vista plana: ${entriesF(n)} – lista incompleta (limite)`,
  pathColumn: 'Caminho',
  notHere: 'A vista plana precisa de uma pasta local',
};
