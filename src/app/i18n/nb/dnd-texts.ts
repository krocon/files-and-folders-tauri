import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopier',
  move: 'Flytt',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elementer`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopier' : kind === 'move' ? 'Flytt' : 'Lenk til'} ${count === 1 ? first : `${count} elementer`}` +
    (target ? ` → ${target.name}` : ' – ikke noe mål her'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: flytt · ⌘⌥: lenke' : 'Shift: flytt · Ctrl+Shift: lenke'} · Esc: avbryt · ut av vinduet: andre apper`,
  notFromArchive: 'Elementer inne i et arkiv kan ikke dras til andre apper – pakk dem ut først.',
  dropFromSystem: (count: number) =>
    `Kopier ${count === 1 ? '1 element' : `${count} elementer`} hit`,
  nothingDropped: 'Elementene du slapp, finnes ikke (lenger).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 element du slapp, finnes ikke og ble utelatt.'
      : `${n} elementer du slapp, finnes ikke og ble utelatt.`,
  saveImageHere: 'Lagre bildet her',
  imageLocalOnly: 'Et bilde fra en nettleser kan bare lagres i en lokal mappe.',
  imageFailed: (reason: string) => `Bildet ble ikke lagret: ${reason}`,
};
