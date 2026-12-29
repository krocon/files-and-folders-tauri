import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiraj',
  move: 'Premjesti',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiranje' : kind === 'move' ? 'Premještanje' : 'Link na'}: ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – ovdje nema odredišta'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: premjesti · ⌘⌥: link' : 'Shift: premjesti · Ctrl+Shift: link'} · Esc: otkaži · izvan prozora: druge aplikacije`,
  notFromArchive: 'Stavke iz arhive ne mogu se prevući u druge aplikacije – prvo ih raspakujte.',
  dropFromSystem: (count: number) => `Kopiraj ${entriesAcc(count)} ovamo`,
  nothingDropped: 'Ispuštene stavke (više) ne postoje.',
  missingDropped: (n: number) =>
    `${n} ${form(n, {
      one: 'ispuštena stavka ne postoji i izostavljena je',
      few: 'ispuštene stavke ne postoje i izostavljene su',
      other: 'ispuštenih stavki ne postoji i izostavljeno je',
    })}.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Sačuvaj sliku ovdje',
  imageLocalOnly: 'Slika iz preglednika može se sačuvati samo u lokalnu fasciklu.',
  imageFailed: (reason: string) => `Slika nije sačuvana: ${reason}`,
};
