import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Tam Disk Erişimi',
  checking: 'Denetleniyor…',
  granted: 'Tam Disk Erişimi açık. macOS artık tek tek klasörler için sormaz.',
  denied:
    'macOS korunan her yer için ayrı ayrı sorar – Belgeler, Masaüstü, İndirilenler, harici sürücüler ve ağ sürücüleri. Bu sorular tek bir soruda birleştirilemez. Tam Disk Erişimi ile sona ererler.',
  unknown: 'Tam Disk Erişimi’nin açık olup olmadığı belirlenemedi.',
  notNeeded: 'Bu izin yalnızca macOS’te vardır. Bu sistemde yapılacak bir şey yok.',
  howTo: 'Nasıl açılır',
  step1: 'Sistem Ayarları → Gizlilik ve Güvenlik → Tam Disk Erişimi bölümünü açın.',
  step2:
    '“Files and Folders” seçeneğini açın. Listede yoksa “+” ile Uygulamalar klasöründen (veya uygulamayı başlattığınız klasörden) ekleyin.',
  step3:
    'Files and Folders uygulamasını yeniden başlatın – macOS bunun için “Çık ve Yeniden Aç” seçeneğini sunar.',
  unsigned:
    'macOS izni uygulamanın imzasına bağlar. Anahtar bir güncellemeden sonra sıfırlanırsa (örneğin eski, imzasız bir sürümden geçişte) eski kaydı “−” ile kaldırın, güncel uygulamayı “+” ile yeniden ekleyin ve Uygulamalar klasöründe eski bir kopya kalmadığından emin olun.',
  openFailed: 'Sistem Ayarları açılmadı.',
  openSettings: 'Sistem Ayarları’nı aç',
  recheck: 'Yeniden denetle',
  close: 'Kapat',
  hint: 'macOS her klasör için ayrı ayrı sorar. Tam Disk Erişimi bu soruları sona erdirir.',
  details: 'Ayrıntılar…',
  dismiss: 'Bir daha gösterme',
};
