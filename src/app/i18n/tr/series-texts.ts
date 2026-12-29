import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const episodes = (n: number) => `${n} bölüm`;

const seasons = (n: number) => `${n} sezon`;

const files = (n: number) => `${n} dosya`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Dizileri sezonlara göre grupla – ${seasons(s)}, ${episodes(n)}`,
  titleScanning: 'Dizileri sezonlara göre grupla',
  template: 'Klasör adı',
  custom: 'Kendi şablonum…',
  customTemplate: 'Şablon ({n} = 1, {nn} = 01)',
  target: 'Hedef',
  targets: {
    other: 'Diğer tarafın klasörü',
    source: 'Dizi klasörünün kendisi',
    otherSeries: 'Diğer taraf + dizinin adını taşıyan klasör',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Birden çok dizi aynı sezon klasörlerinde birbirine karışırdı – “Diğer taraf + dizinin adını taşıyan klasör” veya “Dizi klasörünün kendisi” seçeneğini seçin.',
  blockedSeriesName: (name: string, why: string) => `“${name}” bir klasör adı olamaz: ${why}`,
  seriesCount: (n: number) => `${n} dizi klasörü`,
  noOtherPanel: '(diğer taraf bir klasör göstermiyor)',
  subtitles: 'Altyazılar birlikte gider',
  showIgnored: 'Yok sayılan dosyaları göster',
  videos: 'Videolar',
  junk: 'Ek dosyalar (yok sayılır)',
  junkDirs: 'Klasörler',
  cleanup: 'Taşıdıktan sonra sürüm (release) klasörlerini temizle (Çöp Sepeti, önizlemeli)',
  preview: 'Önizleme',
  scanning: 'Dosyalar toplanıyor …',
  colNr: 'No.',
  colSource: 'Kaynak',
  colSeason: 'Sezon',
  colEpisode: 'Bölüm',
  colTarget: 'Hedef',
  colInfo: 'Bilgi',
  infoOk: 'Tamam',
  infoSubtitle: 'altyazı',
  infoInPlace: 'zaten sezon klasöründe',
  infoCopied: (folder: string) => `zaten şurada: ${folder}`,
  infoUnrecognized: 'sezon/bölüm bulunamadı',
  infoJunkDir: (name: string) => `klasör: ${name}`,
  infoJunk: 'ek dosya',
  infoNotVideo: 'video değil',
  infoDuplicate: 'bölüm iki kez var',
  infoInvalid: (why: string) => `geçersiz klasör adı: ${why}`,
  templateInvalid: 'Şablonda {n} veya {nn} bulunmalıdır.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} gruplanacak, ${ignored} yok sayıldı, ${other} diğer`,
  hintGaps: (list: string) => `Eksik bölümler: ${list}`,
  hintSeries: (names: string) => `Bu klasörde birden çok dizi var: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} iki kez bulundu (hepsi birlikte alınır)`,
  hintTruncated: 'Her şey okunmadı (çok fazla dosya veya klasör).',
  hintUnreadable: (n: number) => `${n} klasör okunamadı.`,
  cancel: 'İptal',
  copy: 'Kopyala',
  move: 'Taşı',
  noFolder: 'Bu taraf yerel bir klasör göstermiyor',
  failed: (msg: string) => `Diziler gruplanamadı: ${msg}`,
  withErrors: (n: number) => `Diziler gruplandı – ${files(n)} başarısız oldu`,
  done: (n: number) => `Diziler gruplandı: ${files(n)}`,
};
