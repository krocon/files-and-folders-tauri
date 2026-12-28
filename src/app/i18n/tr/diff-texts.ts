import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Karşılaştır: ${left} ↔ ${right}`,
  loading: 'Karşılaştırılıyor …',
  ignoreWhitespace: 'Boşlukları yok say',
  ignoreCase: 'Büyük/küçük harfi yok say',
  wholeFile: 'Tüm dosya',
  previous: 'Önceki',
  next: 'Sonraki',
  external: (tool: string) => `Araçla aç: ${tool}`,
  close: 'Kapat',
  colLine: '#',
  identical: 'İçerikler aynı.',
  identicalWith: 'İçerikler aynı (seçilen ayarlarla).',
  changes: (n: number) => `${n} fark`,
  position: (i: number, n: number) => `fark ${i} / ${n}`,
  skipped: (n: number) => `… ${n} eşit satır …`,
  truncated: 'Görünüm kısaltıldı – geri kalanı için harici aracı kullanın.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Dosyalar aynı (bayt bayt).',
  binaryDiffer: (bytes: number, ranges: number) => `${ranges} aralıkta ${bytes} bayt farklı`,
  binarySizes: 'Boyutlar farklı.',
  firstAt: (offset: string) => `İlk farkın konumu (ofset): ${offset}`,
  needTwo: 'Tam olarak iki dosya işaretleyin veya her iki tarafta da imleci bir dosyaya getirin',
  noOtherFile: 'Diğer tarafta imlecin altında dosya yok',
  notFiles: 'Yalnızca dosyalar karşılaştırılabilir',
  same: 'Bu aynı dosya',
};
