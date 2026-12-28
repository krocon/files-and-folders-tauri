import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copia',
  move: 'Sposta',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elementi`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copia' : kind === 'move' ? 'Sposta' : 'Collega'} ${count === 1 ? first : `${count} elementi`}` +
    (target ? ` → ${target.name}` : ' – nessuna destinazione qui'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: sposta · ⌘⌥: collega' : 'Shift: sposta · Ctrl+Shift: collega'} · Esc: annulla · fuori dalla finestra: altre app`,
  notFromArchive:
    'Gli elementi all’interno di un archivio non si possono trascinare in altre app – decomprimili prima.',
  dropFromSystem: (count: number) =>
    `Copia qui ${count === 1 ? '1 elemento' : `${count} elementi`}`,
  nothingDropped: 'Gli elementi rilasciati non esistono (più).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 elemento rilasciato non esiste ed è stato tralasciato.'
      : `${n} elementi rilasciati non esistono e sono stati tralasciati.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Salva immagine qui',
  imageLocalOnly: 'Un’immagine da un browser si può salvare solo in una cartella locale.',
  imageFailed: (reason: string) => `L’immagine non è stata salvata: ${reason}`,
};
