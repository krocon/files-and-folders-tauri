import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiér',
  move: 'Flyt',
  what: (count: number, first: string) => (count === 1 ? first : `${count} elementer`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiér' : kind === 'move' ? 'Flyt' : 'Link til'} ${count === 1 ? first : `${count} elementer`}` +
    (target ? ` → ${target.name}` : ' – intet mål her'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: flyt · ⌘⌥: link' : 'Shift: flyt · Ctrl+Shift: link'} · Esc: annullér · ud af vinduet: andre apps`,
  notFromArchive: 'Elementer inde i et arkiv kan ikke trækkes til andre apps – udpak dem først.',
  dropFromSystem: (count: number) =>
    `Kopiér ${count === 1 ? '1 element' : `${count} elementer`} hertil`,
  nothingDropped: 'De slupne elementer findes ikke (længere).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 sluppet element findes ikke og blev udeladt.'
      : `${n} slupne elementer findes ikke og blev udeladt.`,
  saveImageHere: 'Gem billedet her',
  imageLocalOnly: 'Et billede fra en browser kan kun gemmes i en lokal mappe.',
  imageFailed: (reason: string) => `Billedet blev ikke gemt: ${reason}`,
};
