import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiraj',
  move: 'Premjesti',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiraj' : kind === 'move' ? 'Premjesti' : 'Napravi vezu za'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – ovdje nema odredišta'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: premjesti · ⌘⌥: veza' : 'Shift: premjesti · Ctrl+Shift: veza'} · Esc: otkaži · van prozora: druge aplikacije`,
  notFromArchive:
    'Stavke unutar arhive se ne mogu prevući u druge aplikacije – najprije ih raspakujte.',
  dropFromSystem: (count: number) => `Kopiraj ${entriesAcc(count)} ovdje`,
  nothingDropped: 'Prevučene stavke (više) ne postoje.',
  missingDropped: (n: number) =>
    form(n, {
      one: `${n} prevučena stavka ne postoji i izostavljena je.`,
      few: `${n} prevučene stavke ne postoje i izostavljene su.`,
      other: `${n} prevučenih stavki ne postoji i izostavljeno je.`,
    }),
  saveImageHere: 'Sačuvaj sliku ovdje',
  imageLocalOnly: 'Slika iz pregledača može se sačuvati samo u lokalnoj fascikli.',
  imageFailed: (reason: string) => `Slika nije sačuvana: ${reason}`,
};
