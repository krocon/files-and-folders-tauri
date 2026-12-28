// Made from ../sr/dnd-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiraj',
  move: 'Premesti',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiraj' : kind === 'move' ? 'Premesti' : 'Napravi vezu za'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – ovde nema odredišta'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: premesti · ⌘⌥: veza' : 'Shift: premesti · Ctrl+Shift: veza'} · Esc: otkaži · van prozora: druge aplikacije`,
  notFromArchive:
    'Stavke unutar arhive ne mogu da se prevuku u druge aplikacije – najpre ih raspakujte.',
  dropFromSystem: (count: number) => `Kopiraj ${entriesAcc(count)} ovde`,
  nothingDropped: 'Prevučene stavke (više) ne postoje.',
  missingDropped: (n: number) =>
    form(n, {
      one: `${n} prevučena stavka ne postoji i izostavljena je.`,
      few: `${n} prevučene stavke ne postoje i izostavljene su.`,
      other: `${n} prevučenih stavki ne postoji i izostavljeno je.`,
    }),
  saveImageHere: 'Sačuvaj sliku ovde',
  imageLocalOnly: 'Slika iz pregledača može da se sačuva samo u lokalnoj fascikli.',
  imageFailed: (reason: string) => `Slika nije sačuvana: ${reason}`,
};
