import type { DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entriesAcc } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiraj',
  move: 'Premakni',
  what: (count, first) => (count === 1 ? first : entriesAcc(count)),
  label: (kind, count, first, target) =>
    `${kind === 'copy' ? 'Kopiraj' : kind === 'move' ? 'Premakni' : 'Ustvari povezavo na'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – tukaj ni cilja'),
  hint: (isMac) =>
    `${isMac ? '⌘: premik · ⌘⌥: povezava' : 'Shift: premik · Ctrl+Shift: povezava'} · Esc: preklic · iz okna: drugi programi`,
  notFromArchive: 'Elementov iz arhiva ni mogoče povleči v druge programe – najprej jih razširite.',
  dropFromSystem: (count) => `Kopiraj ${entriesAcc(count)} sem`,
  nothingDropped: 'Spuščeni elementi ne obstajajo (več).',
  missingDropped: (n) =>
    `${counted({
      one: 'spuščeni element ne obstaja in je bil izpuščen',
      two: 'spuščena elementa ne obstajata in sta bila izpuščena',
      few: 'spuščeni elementi ne obstajajo in so bili izpuščeni',
      other: 'spuščenih elementov ne obstaja in so bili izpuščeni',
    })(n)}.`,
  saveImageHere: 'Shrani sliko sem',
  imageLocalOnly: 'Sliko iz brskalnika je mogoče shraniti samo v lokalno mapo.',
  imageFailed: (reason) => `Slika ni bila shranjena: ${reason}`,
};
