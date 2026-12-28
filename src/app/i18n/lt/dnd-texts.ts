import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopijuoti',
  move: 'Perkelti',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopijuoti' : kind === 'move' ? 'Perkelti' : 'Sukurti nuorodą'}: ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – čia padėti negalima'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: perkelti · ⌘⌥: nuoroda' : 'Shift: perkelti · Ctrl+Shift: nuoroda'} · Esc: atšaukti · už lango: į kitas programas`,
  notFromArchive:
    'Archyve esančių elementų vilkti į kitas programas negalima – pirma juos išpakuokite.',
  dropFromSystem: (count: number) => `Kopijuoti ${entriesAcc(count)} čia`,
  nothingDropped: 'Atvilktų elementų nėra (arba nebėra).',
  missingDropped: (n: number) => `Nėra kai kurių atvilktų elementų (${n}); jie praleisti.`,
  saveImageHere: 'Įrašyti paveikslėlį čia',
  imageLocalOnly: 'Paveikslėlį iš naršyklės galima įrašyti tik į vietinį aplanką.',
  imageFailed: (reason: string) => `Paveikslėlis neįrašytas: ${reason}`,
};
