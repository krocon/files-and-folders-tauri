import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copia',
  move: 'Mou',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elements`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copia' : kind === 'move' ? 'Mou' : 'Enllaça'} ${count === 1 ? first : `${count} elements`}` +
    (target ? ` → ${target.name}` : ' – aquí no hi ha cap destinació'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: mou · ⌘⌥: enllaça' : 'Shift: mou · Ctrl+Shift: enllaça'} · Esc: cancel·la · fora de la finestra: altres aplicacions`,
  notFromArchive:
    'Els elements de dins d’un arxiu no es poden arrossegar a altres aplicacions: descomprimiu-los primer.',
  dropFromSystem: (count: number) =>
    `Copia ${count === 1 ? '1 element' : `${count} elements`} aquí`,
  nothingDropped: 'Els elements que heu deixat anar no existeixen (o ja no).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 element que heu deixat anar no existeix i s’ha omès.'
      : `${n} elements que heu deixat anar no existeixen i s’han omès.`,
  saveImageHere: 'Desa la imatge aquí',
  imageLocalOnly: 'Una imatge d’un navegador només es pot desar en una carpeta local.',
  imageFailed: (reason: string) => `No s’ha desat la imatge: ${reason}`,
};
