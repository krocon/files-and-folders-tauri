import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DND_EN } from '../../features/dnd/dnd-logic';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const items = (count: number) => `${count} ${pl(count, 'element', 'elementy', 'elementów')}`;

/** Polskie teksty funkcji przeciągnij i upuść (design 015). */
export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiuj',
  move: 'Przenieś',
  what: (count, first) => (count === 1 ? first : items(count)),
  label: (kind, count, first, target) =>
    (kind === 'link'
      ? `Utwórz dowiązanie do ${count === 1 ? first : `${count} ${pl(count, 'elementu', 'elementów', 'elementów')}`}`
      : `${kind === 'copy' ? 'Kopiuj' : 'Przenieś'} ${count === 1 ? first : items(count)}`) +
    (target ? ` → ${target.name}` : ' – brak celu tutaj'),
  hint: (isMac) =>
    `${isMac ? '⌘: przenieś · ⌘⌥: dowiązanie' : 'Shift: przenieś · Ctrl+Shift: dowiązanie'} · Esc: anuluj · poza okno: inne aplikacje`,
  notFromArchive:
    'Elementów z archiwum nie można przeciągać do innych aplikacji – najpierw je rozpakuj.',
  dropFromSystem: (count) => `Kopiuj tutaj ${items(count)}`,
  nothingDropped: 'Upuszczone elementy już nie istnieją.',
  missingDropped: (n) =>
    `${n} ${pl(
      n,
      'upuszczony element nie istnieje i został pominięty',
      'upuszczone elementy nie istnieją i zostały pominięte',
      'upuszczonych elementów nie istnieje i zostało pominiętych',
    )}.`,
  saveImageHere: 'Zapisz obraz tutaj',
  imageLocalOnly: 'Obraz z przeglądarki można zapisać tylko w folderze lokalnym.',
  imageFailed: (reason) => `Obraz nie został zapisany: ${reason}`,
};
