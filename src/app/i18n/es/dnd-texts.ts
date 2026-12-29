import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DND_EN } from '../../features/dnd/dnd-logic';

const items = (count: number) => (count === 1 ? '1 elemento' : `${count} elementos`);

/** Textos en español de arrastrar y soltar (design 015). */
export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  what: (count, first) => (count === 1 ? first : items(count)),
  label: (kind, count, first, target) =>
    `${kind === 'copy' ? 'Copiar' : kind === 'move' ? 'Mover' : 'Enlazar'} ${count === 1 ? first : items(count)}` +
    (target ? ` → ${target.name}` : ' – sin destino aquí'),
  hint: (isMac) =>
    `${isMac ? '⌘: mover · ⌘⌥: enlazar' : 'Mayús: mover · Ctrl+Mayús: enlazar'} · Esc: cancelar · fuera de la ventana: otras apps`,
  notFromArchive:
    'Los elementos dentro de un archivo comprimido no se pueden arrastrar a otras apps – extráelos primero.',
  dropFromSystem: (count) => `Copiar ${items(count)} aquí`,
  nothingDropped: 'Los elementos soltados ya no existen.',
  missingDropped: (n) =>
    n === 1
      ? '1 elemento soltado no existe y se omitió.'
      : `${n} elementos soltados no existen y se omitieron.`,
  saveImageHere: 'Guardar la imagen aquí',
  imageLocalOnly: 'Una imagen de un navegador solo se puede guardar en una carpeta local.',
  imageFailed: (reason) => `La imagen no se guardó: ${reason}`,
};
