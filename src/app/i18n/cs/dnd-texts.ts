import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopírovat',
  move: 'Přesunout',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopírovat' : kind === 'move' ? 'Přesunout' : 'Vytvořit odkaz na'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – sem nelze umístit'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: přesunout · ⌘⌥: odkaz' : 'Shift: přesunout · Ctrl+Shift: odkaz'} · Esc: zrušit · mimo okno: jiné aplikace`,
  notFromArchive: 'Položky v archivu nelze přetáhnout do jiných aplikací – nejprve je rozbalte.',
  dropFromSystem: (count: number) => `Kopírovat sem ${entriesAcc(count)}`,
  nothingDropped: 'Přetažené položky (už) neexistují.',
  missingDropped: (n: number) =>
    `${n} ${form(n, { one: 'přetažená položka neexistuje a byla vynechána', few: 'přetažené položky neexistují a byly vynechány', other: 'přetažených položek neexistuje a bylo vynecháno' })}.`,
  saveImageHere: 'Uložit obrázek sem',
  imageLocalOnly: 'Obrázek z prohlížeče lze uložit pouze do místní složky.',
  imageFailed: (reason: string) => `Obrázek nebyl uložen: ${reason}`,
};
