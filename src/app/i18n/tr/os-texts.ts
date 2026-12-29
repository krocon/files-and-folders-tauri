import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Sürücüler',
  readingDrives: 'Sürücüler okunuyor…',
  noDrives: '(bulunamadı)',
  notReachable: 'ulaşılamıyor',
  nothingSelected: 'Hiçbir şey seçilmedi – öğeleri işaretleyin veya imleci bir öğeye getirin.',
  noFolder: 'Bu panel bir klasör göstermiyor.',
  noEditTool: '“edit” adlı bir araç yapılandırılmamış (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? 'ad' : 'yol'}${json ? ' JSON olarak' : ''} kopyalandı.`,
  pasteNoFiles: 'Panoda dosya yok – önce dosya yöneticisinde kopyalayın.',
  pasteGone: 'Panodaki dosyalar (artık) yok.',
  pasteSameFolder: 'Panodaki dosyalar zaten bu klasörde.',
  pasteMissing: (n: number) => `Panodaki ${n} öğe bulunamadı ve atlandı.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} başlatıldı.` : `${label} ${n} kez başlatıldı.`,
  toolsHeading: 'Araçlar',
  toolsPalette: 'Araçla aç',
  configTitle: 'Araç yapılandırması',
  configIntro:
    'Araçlar bir JSON dosyasında yapılandırılır (program + bağımsız değişken listesi; her bağımsız değişkende {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} yer tutucuları kullanılabilir; hiçbir şey kabuktan geçmez). Eski files-and-folders biçimindeki kayıtlar (cmd, para, $file, $dir) yüklenirken dönüştürülür.',
  configFile: 'Dosya',
  configNoFile: '(uygulama yapılandırma klasörü kullanılamıyor)',
  openFile: 'tools.json dosyasını aç',
  reload: 'Yeniden yükle',
  close: 'Kapat',
  warnings: 'Sorunlar',
  perFile: (limit: number) => `öğe başına bir başlatma, en fazla ${limit}`,
  allFiles: (limit: number) => `tüm öğeler tek başlatmada, en fazla ${limit}`,
  noFiles: 'öğe gerekmez',
  reloaded: (n: number) => `${n} araç yüklendi.`,
  freeOf: (free: string, total: string) => `${free} boş, toplam ${total}`,
};
