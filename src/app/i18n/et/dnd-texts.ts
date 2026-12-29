import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (count: number, first: string) => (count === 1 ? first : `${count} kirjet`);

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopeeri',
  move: 'Teisalda',
  what: entries,
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopeeri' : kind === 'move' ? 'Teisalda' : 'Loo link'}: ${entries(count, first)}` +
    (target ? ` → ${target.name}` : ' – siia ei saa panna'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: teisalda · ⌘⌥: loo link' : 'Shift: teisalda · Ctrl+Shift: loo link'} · Esc: loobu · aknast välja: teised rakendused`,
  notFromArchive:
    'Arhiivi sees olevaid kirjeid ei saa teistesse rakendustesse lohistada – pakkige need enne lahti.',
  dropFromSystem: (count: number) => `Kopeeri siia ${count === 1 ? '1 üksus' : `${count} üksust`}`,
  nothingDropped: 'Lohistatud üksusi pole (enam) olemas.',
  missingDropped: (n: number) => `Lohistatud üksusi, mida pole olemas ja mis jäeti välja: ${n}.`,
  saveImageHere: 'Salvesta pilt siia',
  imageLocalOnly: 'Brauserist pärit pilti saab salvestada ainult kohalikku kausta.',
  imageFailed: (reason: string) => `Pilti ei salvestatud: ${reason}`,
};
