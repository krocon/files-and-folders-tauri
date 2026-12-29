import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copiază',
  move: 'Mută',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copiază' : kind === 'move' ? 'Mută' : 'Creează legătură la'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – aici nu există o destinație'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: mută · ⌘⌥: legătură' : 'Shift: mută · Ctrl+Shift: legătură'} · Esc: anulează · în afara ferestrei: alte aplicații`,
  notFromArchive:
    'Elementele dintr-o arhivă nu pot fi trase în alte aplicații – dezarhivați-le mai întâi.',
  dropFromSystem: (count: number) => `Copiază ${entries(count)} aici`,
  nothingDropped: 'Elementele plasate nu (mai) există.',
  missingDropped: (n: number) =>
    n === 1
      ? '1 element plasat nu există și a fost omis.'
      : `${entries(n)} plasate nu există și au fost omise.`,
  saveImageHere: 'Salvează imaginea aici',
  imageLocalOnly: 'O imagine dintr-un browser poate fi salvată doar într-un dosar local.',
  imageFailed: (reason: string) => `Imaginea nu a fost salvată: ${reason}`,
};
