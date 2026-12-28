import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopyala',
  move: 'Taşı',
  what: (count: number, first: string) => (count === 1 ? first : `${count} öğe`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopyala' : kind === 'move' ? 'Taşı' : 'Bağlantı oluştur'}: ${count === 1 ? first : `${count} öğe`}` +
    (target ? ` → ${target.name}` : ' – burada hedef yok'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: taşı · ⌘⌥: bağlantı' : 'Shift: taşı · Ctrl+Shift: bağlantı'} · Esc: iptal · pencerenin dışına: diğer uygulamalar`,
  notFromArchive: 'Arşiv içindeki öğeler başka uygulamalara sürüklenemez – önce ayıklayın.',
  dropFromSystem: (count: number) => `${count} öğeyi buraya kopyala`,
  nothingDropped: 'Bırakılan öğeler (artık) yok.',
  missingDropped: (n: number) => `Bırakılan ${n} öğe bulunamadı ve atlandı.`,
  saveImageHere: 'Resmi buraya kaydet',
  imageLocalOnly: 'Tarayıcıdan gelen bir resim yalnızca yerel bir klasöre kaydedilebilir.',
  imageFailed: (reason: string) => `Resim kaydedilmedi: ${reason}`,
};
