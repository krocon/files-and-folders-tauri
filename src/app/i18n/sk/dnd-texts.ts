import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopírovať',
  move: 'Presunúť',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopírovať' : kind === 'move' ? 'Presunúť' : 'Odkaz na'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – tu nie je cieľ'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: presunúť · ⌘⌥: odkaz' : 'Shift: presunúť · Ctrl+Shift: odkaz'} · Esc: zrušiť · von z okna: iné aplikácie`,
  notFromArchive:
    'Položky v archíve nemožno presúvať myšou do iných aplikácií – najprv ich rozbaľte.',
  dropFromSystem: (count: number) => `Kopírovať sem ${entriesAcc(count)}`,
  nothingDropped: 'Pustené položky (už) neexistujú.',
  missingDropped: (n: number) =>
    form(n, {
      one: `${n} pustená položka neexistuje a bola vynechaná.`,
      few: `${n} pustené položky neexistujú a boli vynechané.`,
      other: `${n} pustených položiek neexistuje a bolo vynechaných.`,
    }),
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Uložiť obrázok sem',
  imageLocalOnly: 'Obrázok z prehliadača možno uložiť iba do lokálneho priečinka.',
  imageFailed: (reason: string) => `Obrázok sa neuložil: ${reason}`,
};
