import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiera',
  move: 'Flytta',
  what: (count: number, first: string) => (count === 1 ? first : `${count} objekt`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiera' : kind === 'move' ? 'Flytta' : 'Länka till'} ${count === 1 ? first : `${count} objekt`}` +
    (target ? ` → ${target.name}` : ' – inget mål här'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: flytta · ⌘⌥: länka' : 'Shift: flytta · Ctrl+Shift: länka'} · Esc: avbryt · ut ur fönstret: andra appar`,
  notFromArchive: 'Objekt i ett arkiv kan inte dras till andra appar – packa upp dem först.',
  dropFromSystem: (count: number) => `Kopiera ${count} objekt hit`,
  nothingDropped: 'De släppta objekten finns inte (längre).',
  missingDropped: (n: number) => `${n} av de släppta objekten finns inte och har utelämnats.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Spara bilden här',
  imageLocalOnly: 'En bild från en webbläsare kan bara sparas i en lokal mapp.',
  imageFailed: (reason: string) => `Bilden sparades inte: ${reason}`,
};
