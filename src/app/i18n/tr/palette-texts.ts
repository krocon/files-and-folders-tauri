import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Dosyalar, klasörler, eylemler… (> yalnızca eylemler, ~/ yol, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Dosyalar ve klasörler… (~/ yol, ext:pdf, in:, size>, modified:)',
  groupActions: 'Eylemler',
  groupFolders: 'Klasörler',
  groupFiles: 'Dosyalar',
  groupEntries: 'Bu klasörde',
  more: (n: number) => `${n} sonuç daha…`,
  goTo: (path: string) => `Şuraya git: ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} / ${total.toLocaleString('tr-TR')}` : `${shown}`,
  searching: 'Aranıyor…',
  results: (n: number) => `${n} sonuç`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Hiçbir şey bulunamadı',
  marked: (n: number) => `${n} işaretli`,
  hitActions: 'Sonuç için eylemler',
  hitActionsFor: (name: string) => `Eylemler: ${name}`,
  hitActionsHint: 'Tab veya → sonuçla neler yapabileceğinizi gösterir',
  previewTitle: 'Önizleme',
  previewNone: 'Bu öğe için önizleme yok',
  previewHint: 'F3: önizleme',
  index: {
    off: 'İndeks kapalı',
    waiting: 'İndeksleme birazdan başlıyor',
    building: 'İndeks oluşturuluyor – klasörlerde doğrudan aranıyor',
    ready: (entries: number) => `İndeks: ${entries.toLocaleString('tr-TR')} öğe`,
    truncated: 'İndeks dolu (bellek sınırı) – geri kalanı doğrudan aranır',
  },
  sources: {
    index: 'İndeks',
    live: 'Klasör',
    system: 'Sistem araması',
    path: 'Yol',
  } as Readonly<Record<string, string>>,
  noFolder: 'Bu öğe gösterilebilecek bir klasörde değil',
  oneOnly: 'Yalnızca tek bir sonuç için',
  resultLabel: (text: string) => `Palet: ${text}`,
  similarLabel: (name: string) => `Benzerler: ${name}`,
};
