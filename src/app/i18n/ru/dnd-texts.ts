import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DND_EN } from '../../features/dnd/dnd-logic';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const items = (count: number) => `${count} ${ru(count, 'элемент', 'элемента', 'элементов')}`;

/** Русские тексты перетаскивания (design 015). */
export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Копировать',
  move: 'Переместить',
  what: (count, first) => (count === 1 ? first : items(count)),
  label: (kind, count, first, target) =>
    `${kind === 'copy' ? 'Копировать' : kind === 'move' ? 'Переместить' : 'Ссылка на'} ${count === 1 ? first : items(count)}` +
    (target ? ` → ${target.name}` : ' – здесь нет цели'),
  hint: (isMac) =>
    `${isMac ? '⌘: переместить · ⌘⌥: ссылка' : 'Shift: переместить · Ctrl+Shift: ссылка'} · Esc: отмена · за окно: другие приложения`,
  notFromArchive:
    'Элементы из архива нельзя перетаскивать в другие приложения – сначала распакуйте их.',
  dropFromSystem: (count) => `Копировать сюда ${items(count)}`,
  nothingDropped: 'Перетащенные элементы (больше) не существуют.',
  missingDropped: (n) =>
    `${n} ${ru(
      n,
      'перетащенный элемент не существует и был пропущен',
      'перетащенных элемента не существуют и были пропущены',
      'перетащенных элементов не существует и было пропущено',
    )}.`,
  saveImageHere: 'Сохранить изображение здесь',
  imageLocalOnly: 'Изображение из браузера можно сохранить только в локальной папке.',
  imageFailed: (reason) => `Изображение не сохранено: ${reason}`,
};
