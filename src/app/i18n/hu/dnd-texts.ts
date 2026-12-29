import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Másolás',
  move: 'Áthelyezés',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elem`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Másolás' : kind === 'move' ? 'Áthelyezés' : 'Hivatkozás'}: ${count === 1 ? first : `${count} elem`}` +
    (target ? ` → ${target.name}` : ' – ide nem lehet'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: áthelyezés · ⌘⌥: hivatkozás' : 'Shift: áthelyezés · Ctrl+Shift: hivatkozás'} · Esc: mégse · az ablakon kívülre: más alkalmazások`,
  notFromArchive:
    'Az archívumban lévő elemek nem húzhatók más alkalmazásokba – előbb bontsa ki őket.',
  dropFromSystem: (count: number) => `${count} elem másolása ide`,
  nothingDropped: 'Az idehúzott elemek (már) nem léteznek.',
  missingDropped: (n: number) => `${n} idehúzott elem nem létezik, ezért kimaradt.`,
  saveImageHere: 'Kép mentése ide',
  imageLocalOnly: 'A böngészőből húzott kép csak helyi mappába menthető.',
  imageFailed: (reason: string) => `A kép nem lett elmentve: ${reason}`,
};
