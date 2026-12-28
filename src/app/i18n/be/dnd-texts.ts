import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Капіяваць',
  move: 'Перамясціць',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Капіяваць' : kind === 'move' ? 'Перамясціць' : 'Спасылка на'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – тут нельга адпусціць'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: перамясціць · ⌘⌥: спасылка' : 'Shift: перамясціць · Ctrl+Shift: спасылка'} · Esc: скасаваць · за межы акна: іншыя праграмы`,
  notFromArchive: 'Элементы з архіва нельга перацягваць у іншыя праграмы – спачатку распакуйце іх.',
  dropFromSystem: (count: number) => `Капіяваць сюды ${entries(count)}`,
  nothingDropped: 'Перацягнутых элементаў (ужо) не існуе.',
  missingDropped: (n: number) => `Перацягнутыя элементы, якіх не існуе, прапушчаны: ${n}.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Захаваць выяву тут',
  imageLocalOnly: 'Выяву з браўзера можна захаваць толькі ў лакальнай папцы.',
  imageFailed: (reason: string) => `Выява не захавана: ${reason}`,
};
