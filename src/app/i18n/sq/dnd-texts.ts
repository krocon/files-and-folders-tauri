import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopjo',
  move: 'Zhvendos',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elemente`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopjo' : kind === 'move' ? 'Zhvendos' : 'Krijo lidhje për'} ${count === 1 ? first : `${count} elemente`}` +
    (target ? ` → ${target.name}` : ' – këtu nuk ka destinacion'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: zhvendos · ⌘⌥: lidhje' : 'Shift: zhvendos · Ctrl+Shift: lidhje'} · Esc: anulo · jashtë dritares: aplikacione të tjera`,
  notFromArchive:
    'Elementet brenda një arkivi nuk mund të zvarriten në aplikacione të tjera – më parë çpaketojini.',
  dropFromSystem: (count: number) =>
    `Kopjo ${count === 1 ? '1 element' : `${count} elemente`} këtu`,
  nothingDropped: 'Elementet e lëshuara nuk ekzistojnë (më).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 element i lëshuar nuk ekziston dhe u la jashtë.'
      : `${n} elemente të lëshuara nuk ekzistojnë dhe u lanë jashtë.`,
  saveImageHere: 'Ruaje imazhin këtu',
  imageLocalOnly: 'Një imazh nga shfletuesi mund të ruhet vetëm në një dosje lokale.',
  imageFailed: (reason: string) => `Imazhi nuk u ruajt: ${reason}`,
};
