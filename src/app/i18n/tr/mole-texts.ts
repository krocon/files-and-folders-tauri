import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Mac’i temizle (Mole)',
  checking: 'Mole aranıyor…',
  unsupported: 'Mole yalnızca macOS’te kullanılabilir.',
  missing: 'Mole yüklü değil.',
  installInfo:
    'Mole, Mac için ücretsiz bir temizleyicidir (GPL-3.0, geliştiren: tw93). Files and Folders onu Homebrew ile homebrew-core deposundan yükleyebilir. Mole birlikte dağıtılmaz ve güncellenmez – güncellemeler Homebrew’a aittir.',
  noBrew:
    'Homebrew bulunamadı, bu yüzden Mole buradan yüklenemez. Önce Homebrew’u yükleyin veya bir terminalde şunu çalıştırın:',
  install: 'Homebrew ile yükle',
  homepage: 'Proje sayfasını aç',
  copyCommand: 'Komutu kopyala',
  installing: 'Mole, Homebrew ile yükleniyor…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} çok eski – Files and Folders için 1.53.0 veya daha yenisi gerekir. Bir terminalde güncelleyin:`
      : 'Bu Mole, sürümünü bildirmiyor – Files and Folders için 1.53.0 veya daha yenisi gerekir. Bir terminalde güncelleyin:',
  scanning:
    'Adım 1 / 2 – önizleme. Mole nelerin temizlenebileceğine bakıyor; henüz hiçbir şey silinmiyor.',
  stepsLabel: 'Mole’un incelediği alanlar',
  stepDone: 'bitti',
  stepRunning: 'sürüyor',
  starting: 'Başlatılıyor…',
  idle: 'Henüz önizleme yok.',
  makePreview: 'Önizleme oluştur',
  refresh: 'Önizlemeyi yenile',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Alan',
  colPath: 'Yol',
  colSize: 'Boyut',
  tableLabel: 'Mole’un sileceği öğeler',
  trashEntries: (n: number) => `(${n} öğe)`,
  notesTitle: 'Ayrıca, yolu belirtilmeyenler',
  systemSkipped: 'Sistem önbelleklerine dokunulmaz (sudo gerektirirler).',
  summary: (space: string, items: number) => `Kazanılabilecek alan: ${space} · ${items} öğe`,
  protectedCount: (n: number) => `${n} desen korunuyor`,
  showWhitelist: 'Koruma listesini göster',
  notRecognised: 'Files and Folders bu önizlemenin biçimini tanımadı. Mole’un kendi metni şöyle:',
  adminSession:
    'Mole bu Mac’te yönetici erişimine sahip olabilir (parolasız sudo). O zaman sistem önbelleklerini de temizler – Files and Folders bunu yapmaz. Bunun yerine bir terminalde şunu çalıştırın:',
  reveal: 'Panelde göster',
  protect: 'Koru',
  protectHint:
    '“Koru”, yolu Mole’un koruma listesine ekler. Mole bundan sonra bu tek öğeden fazlasını da koruyabilir (üstündeki klasörleri).',
  clean: 'Temizle…',
  close: 'Kapat',
  cancel: 'İptal',
  cleaning: 'Adım 2 / 2 – Mole temizliyor…',
  done: 'Mole işini bitirdi.',
  cancelledClean: 'İptal edildi. Mole’un o ana kadar sildikleri silinmiş kalır.',
  newPreview: 'Yeni önizleme',
  retry: 'Yeniden dene',
  failed: 'Bu işlem başarısız oldu.',
  confirmTitle: 'Şimdi temizlensin mi?',
  confirmPermanent: 'Mole kalıcı olarak siler – Çöp Sepeti’ne taşımaz.',
  confirmTrashCount: (n: number) => `Mole, Çöp Sepeti’ni boşaltır (${n} öğe).`,
  confirmTrashMaybe: 'Mole, o ana kadar boş değilse Çöp Sepeti’ni boşaltır.',
  confirmDecides:
    'Mole çalışırken yeniden karar verir. Önizlemedekinden daha çok veya daha az olabilir.',
  confirmTools: 'Mole bunun için başka programlar da çalıştırır (örneğin Homebrew, npm).',
  confirmSpace: (space: string) => `Önizlemenin bulduğu alan: yaklaşık ${space}.`,
  confirmClean: 'Temizle',
};
