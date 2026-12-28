import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count as counted, entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopioi',
  move: 'Siirrä',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopioi' : kind === 'move' ? 'Siirrä' : 'Luo linkki:'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – tähän ei voi pudottaa'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: siirrä · ⌘⌥: linkki' : 'Shift: siirrä · Ctrl+Shift: linkki'} · Esc: peruuta · ikkunan ulkopuolelle: muut sovellukset`,
  notFromArchive: 'Arkistossa olevia kohteita ei voi vetää muihin sovelluksiin – pura ne ensin.',
  dropFromSystem: (count: number) => `Kopioi ${entries(count)} tähän`,
  nothingDropped: 'Pudotettuja kohteita ei ole (enää) olemassa.',
  missingDropped: (n: number) =>
    `${counted(n, 'pudotettu kohde', 'pudotettua kohdetta')} jätettiin pois, koska ${n === 1 ? 'sitä' : 'niitä'} ei ole olemassa.`,
  saveImageHere: 'Tallenna kuva tähän',
  imageLocalOnly: 'Selaimesta vedetyn kuvan voi tallentaa vain paikalliseen kansioon.',
  imageFailed: (reason: string) => `Kuvaa ei tallennettu: ${reason}`,
};
