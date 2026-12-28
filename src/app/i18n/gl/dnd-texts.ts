import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  what: (count: number, first: string) => (count === 1 ? first : `${count} entradas`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copiar' : kind === 'move' ? 'Mover' : 'Crear ligazón a'} ${count === 1 ? first : `${count} entradas`}` +
    (target ? ` → ${target.name}` : ' – aquí non hai destino'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: mover · ⌘⌥: ligazón' : 'Shift: mover · Ctrl+Shift: ligazón'} · Esc: cancelar · fóra da xanela: outras aplicacións`,
  notFromArchive:
    'As entradas de dentro dun arquivo comprimido non se poden arrastrar a outras aplicacións: descomprímaas primeiro.',
  dropFromSystem: (count: number) =>
    `Copiar aquí ${count === 1 ? '1 elemento' : `${count} elementos`}`,
  nothingDropped: 'Os elementos soltados (xa) non existen.',
  missingDropped: (n: number) =>
    n === 1
      ? '1 elemento soltado non existe e non se tivo en conta.'
      : `${n} elementos soltados non existen e non se tiveron en conta.`,
  saveImageHere: 'Gardar a imaxe aquí',
  imageLocalOnly: 'Unha imaxe dun navegador só se pode gardar nun cartafol local.',
  imageFailed: (reason: string) => `A imaxe non se gardou: ${reason}`,
};
