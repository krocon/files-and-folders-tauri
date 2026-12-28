import type { DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiraj',
  move: 'Premjesti',
  what: (count, first) => (count === 1 ? first : entries(count)),
  label: (kind, count, first, target) =>
    `${kind === 'copy' ? 'Kopiraj' : kind === 'move' ? 'Premjesti' : 'Stvori poveznicu na'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – ovdje nema odredišta'),
  hint: (isMac) =>
    `${isMac ? '⌘: premjesti · ⌘⌥: poveznica' : 'Shift: premjesti · Ctrl+Shift: poveznica'} · Esc: odustani · izvan prozora: druge aplikacije`,
  notFromArchive:
    'Stavke u arhivi ne mogu se povući u druge aplikacije – najprije ih raspakirajte.',
  dropFromSystem: (count) => `Kopiraj ${entriesAcc(count)} ovamo`,
  nothingDropped: 'Ispuštene stavke (više) ne postoje.',
  missingDropped: (n) =>
    `${n} ${form(n, { one: 'ispuštena stavka ne postoji i izostavljena je', few: 'ispuštene stavke ne postoje i izostavljene su', other: 'ispuštenih stavki ne postoji i izostavljeno je' })}.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Spremi sliku ovdje',
  imageLocalOnly: 'Slika iz preglednika može se spremiti samo u lokalnu mapu.',
  imageFailed: (reason) => `Slika nije spremljena: ${reason}`,
};
