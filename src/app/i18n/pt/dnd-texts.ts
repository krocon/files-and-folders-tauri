import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copiar' : kind === 'move' ? 'Mover' : 'Criar link para'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – sem destino aqui'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: mover · ⌘⌥: link' : 'Shift: mover · Ctrl+Shift: link'} · Esc: cancelar · fora da janela: outras aplicações`,
  notFromArchive:
    'Os itens dentro de um arquivo compactado não podem ser arrastados para outras aplicações – descompacte-os primeiro.',
  dropFromSystem: (count: number) => `Copiar ${entries(count)} para aqui`,
  nothingDropped: 'Os itens largados não existem (ou já não existem).',
  missingDropped: (n: number) =>
    n === 1
      ? `${n} item largado não existe e foi deixado de fora.`
      : `${n} itens largados não existem e foram deixados de fora.`,
  saveImageHere: 'Guardar imagem aqui',
  imageLocalOnly: 'Uma imagem de um navegador só pode ser guardada numa pasta local.',
  imageFailed: (reason: string) => `A imagem não foi guardada: ${reason}`,
};
