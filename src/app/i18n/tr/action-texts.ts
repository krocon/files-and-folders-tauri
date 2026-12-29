import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Varsayılan tuş eşlemesi',
  shortcutFile: 'Kısayol dosyası',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: “${raw}” geçerli bir kısayol değil (eylem: ${id}).`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: “${raw}” ayrılmış bir kısayol, yok sayıldı (eylem: ${id}).`,
  unknownDefault: (id: string) => `Varsayılan tuş eşlemesi: bilinmeyen eylem ${id}.`,
  unknownOverride: (id: string) => `Kısayol dosyası: bilinmeyen eylem yok sayıldı: ${id}.`,
  conflict: (s: string, owner: string, id: string) =>
    `${s} kısayolunu hem ${owner} hem ${id} kullanıyor; kısayol şu eylemde kalır: ${owner}.`,
  chordBlocked: (first: string, s: string) => `${first} kısayolu şu tuş dizisini engelliyor: ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: “${shortcut}” kısayolu geçerli değil.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: ${shortcut} kısayolu zaten kullanılıyor: “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – şu istemle gelecek: ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Klavye kısayolları yüklenemedi: ${message}`,
  saveFailed: (message: string) => `Klavye kısayolları kaydedilemedi: ${message}`,
  menuFailed: (message: string) => `Menü: ${message}`,
  jobsUnavailable: (message: string) => `Görevler kullanılamıyor: ${message}`,
  themesLoadFailed: (message: string) => `Renk şemaları yüklenemedi: ${message}`,
  themesSaveFailed: (message: string) => `Renk şemaları kaydedilemedi: ${message}`,
  cancel: 'İptal',
};
