import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminaller',
  newTab: 'Yeni terminal',
  newTabWith: 'Şununla yeni terminal…',
  closeTab: (name: string) => `Kapat: ${name}`,
  split: 'Böl',
  find: 'Çıktıda bul',
  cdHere: 'Etkin panelin klasörüne git',
  hide: 'Terminali gizle',
  resize: 'Terminalin yüksekliği',
  screen: (name: string) => `Terminal: ${name}`,
  empty: 'Çalışan terminal yok.',
  start: 'Terminali başlat',
  starting: 'Başlatılıyor…',
  exited: (code: number | null) =>
    code === null ? 'Kabuk sona erdi.' : `Kabuk sona erdi (çıkış kodu ${code}).`,
  closePane: 'Kapat',
  restart: 'Yeniden başlat',
  failed: (reason: string) => `Terminal başlatılamadı. ${reason}`,
  findLabel: 'Bul',
  findPlaceholder: 'Çıktıda bul',
  findNext: 'Sonraki eşleşme',
  findPrev: 'Önceki eşleşme',
  findClose: 'Aramayı kapat',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Eşleşme yok' : `${index} / ${count}`,
  tooMany: 'Çok fazla terminal açık – önce birini kapatın.',
  cdBusy: 'Bu terminalde tam ekran bir program çalışıyor.',
  pasteAsk: (lines: number) =>
    `${lines} satır yapıştırılsın mı? Bu kabuk her satırı hemen çalıştırır.`,
  paste: 'Yapıştır',
  pasteCancel: 'İptal',
  noFolder: 'Bu panel yerel bir klasör göstermiyor.',
  announceOpen: 'Terminal gösteriliyor',
  announceHidden: 'Terminal gizlendi',
};
