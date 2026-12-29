import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`);

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiatu',
  move: 'Eraman',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopiatu' : kind === 'move' ? 'Eraman' : 'Estekatu'}: ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – hemen ez dago helbururik'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: eraman · ⌘⌥: estekatu' : 'Shift: eraman · Ctrl+Shift: estekatu'} · Esc: utzi · leihotik kanpo: beste aplikazioak`,
  notFromArchive:
    'Artxibo baten barruko sarrerak ezin dira beste aplikazioetara arrastatu – despaketatu lehenik.',
  dropFromSystem: (count: number) =>
    `Kopiatu hona: ${count === 1 ? 'elementu 1' : `${count} elementu`}`,
  nothingDropped: 'Jaregindako elementuak ez dira (jada) existitzen.',
  missingDropped: (n: number) =>
    n === 1
      ? 'Jaregindako elementu 1 ez da existitzen eta kanpoan utzi da.'
      : `Jaregindako ${n} elementu ez dira existitzen eta kanpoan utzi dira.`,
  saveImageHere: 'Gorde irudia hemen',
  imageLocalOnly: 'Nabigatzaileko irudi bat tokiko karpeta batean bakarrik gorde daiteke.',
  imageFailed: (reason: string) => `Irudia ez da gorde: ${reason}`,
};
