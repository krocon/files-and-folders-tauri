import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopēt',
  move: 'Pārvietot',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    (kind === 'copy'
      ? `Kopēt ${count === 1 ? first : entriesAcc(count)}`
      : kind === 'move'
        ? `Pārvietot ${count === 1 ? first : entriesAcc(count)}`
        : `Saite uz ${count === 1 ? first : `${count} ${form(count, { one: 'vienumu', other: 'vienumiem' })}`}`) +
    (target ? ` → ${target.name}` : ' – šeit nav mērķa'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: pārvietot · ⌘⌥: saite' : 'Shift: pārvietot · Ctrl+Shift: saite'} · Esc: atcelt · ārpus loga: citas lietotnes`,
  notFromArchive: 'Vienumus no arhīva nevar vilkt uz citām lietotnēm – vispirms izpakojiet tos.',
  dropFromSystem: (count: number) => `Kopēt ${entriesAcc(count)} šeit`,
  nothingDropped: 'Nomestie vienumi (vairs) nepastāv.',
  missingDropped: (n: number) =>
    form(n, {
      one: `${n} nomestais vienums nepastāv un tika izlaists.`,
      other: `${n} nomestie vienumi nepastāv un tika izlaisti.`,
    }),
  saveImageHere: 'Saglabāt attēlu šeit',
  imageLocalOnly: 'Attēlu no pārlūka var saglabāt tikai vietējā mapē.',
  imageFailed: (reason: string) => `Attēls netika saglabāts: ${reason}`,
};
