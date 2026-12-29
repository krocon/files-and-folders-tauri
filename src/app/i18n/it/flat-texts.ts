import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Vista piatta: ${folder}`,
  headerTitle: (root: string) => `Tutti i file sotto ${root} – Mod+B: torna alla vista normale`,
  tabTitle: (path: string) => `Vista piatta: ${path}`,
  entries: (n: number) => (n === 1 ? '1 elemento' : `${formatCount(n)} elementi`),
  listing: 'Creazione dell’elenco…',
  refreshing: 'Aggiornamento…',
  truncated: (n: number) => `limite ${formatCount(n)} – incompleto`,
  cancelled: 'interrotto – incompleto',
  showDirs: 'Mostra cartelle',
  normalView: 'Vista normale',
  normalViewTitle: 'Torna alla vista normale (Mod+B)',
  finished: (n: number) => `Vista piatta: ${n === 1 ? '1 elemento' : `${formatCount(n)} elementi`}`,
  finishedTruncated: (n: number) =>
    `Vista piatta: ${n === 1 ? '1 elemento' : `${formatCount(n)} elementi`} – elenco incompleto (limite)`,
  pathColumn: 'Percorso',
  notHere: 'La vista piatta richiede una cartella locale',
};
