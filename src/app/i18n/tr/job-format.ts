import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'Kopyalamayı',
  move: 'Taşımayı',
  delete: 'Silmeyi',
  extract: 'Ayıklamayı',
  pack: 'Sıkıştırmayı',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Görevler',
  jobsTitle: 'Görevler',
  noJobs: 'Görev yok.',
  pause: 'Duraklat',
  resume: 'Sürdür',
  cancel: 'İptal',
  answer: 'Yanıtla…',
  clearFinished: 'Bitenleri kaldır',
  details: 'Ayrıntılar',
  colStatus: 'Durum',
  colProgress: 'İlerleme',
  colBar: 'Biten',
  colAction: 'Görev',
  colButtons: 'Eylemler',
  detailsOf: (title: string) => `Ayrıntılar: ${title}`,
  selectHint: 'Ayrıntılarını görmek için bir göreve tıklayın.',
  close: 'Kapat',
  errors: (n: number) => `${n} hata`,
  moreErrors: (n: number) => `… ve ${n} tane daha`,
  copyError: 'Hatayı kopyalamak için tıklayın',
  errorCopied: 'Hata panoya kopyalandı',
  conflictTitle: 'Dosya zaten var',
  conflictIntro: 'Hedef klasörde bu ada sahip bir dosya zaten var.',
  readOnlyTitle: 'Yazmaya karşı korumalı',
  readOnlyIntro: 'Bu öğe yazmaya karşı korumalı. Yine de silinsin mi?',
  entry: 'Öğe',
  source: 'Yeni',
  target: 'Var olan',
  overwrite: 'Üzerine yaz',
  skip: 'Atla',
  rename: 'Yeniden adlandır',
  newer: 'Daha yeniyse üzerine yaz',
  cancelJob: 'Kopyalamayı iptal et',
  applyToAll: 'Sonraki tüm çakışmalara uygula',
  newName: 'Yeni ad',
  later: 'Daha sonra',
  diskFullHint: 'Biraz yer açın, ardından Sürdür’ü seçin – veya iptal edin.',
  copyTitle: 'Kopyala',
  copyMessage: (n: number) => `${n} öğe şuraya kopyalansın:`,
  copyConfirm: 'Kopyala',
  nothingToCopy: 'Kopyalanacak bir şey yok – öğeleri işaretleyin veya imleci bir öğeye getirin.',
  noTarget: 'Diğer panel bir klasör göstermiyor.',
  quitTitle: 'Görevler çalışıyor',
  quitMessage: (n: number) =>
    n === 1
      ? '1 görev hâlâ çalışıyor. İptal edilip çıkılsın mı?'
      : `${n} görev hâlâ çalışıyor. Hepsi iptal edilip çıkılsın mı?`,
  quitConfirm: 'Görevleri iptal et ve çık',
  startNow: 'Şimdi başlat',
  startNowTitle: 'Şimdi başlatılsın mı?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Bu görev, bitmemiş başka bir görevle aynı dosyalar veya klasörler üzerinde çalışıyor:'
      : `Bu görev, bitmemiş başka ${n} görevle aynı dosyalar veya klasörler üzerinde çalışıyor:`,
  startNowDetail:
    'İkisinin aynı anda çalışması birbirini engelleyebilir – örneğin bir dosya kopyalanırken taşınabilir.',
  startNowConfirm: 'Yine de başlat',
  undo: 'Geri al',
  undoLabel: (title: string) => `Geri al: ${title}`,
  retry: 'Yeniden dene',
  retryLabel: (title: string) => `Yeniden dene: ${title}`,
  retryFailed: 'Başarısızları yeniden dene',
  retryFailedLabel: (title: string) => `Başarısız öğeleri yeniden dene: ${title}`,
  retryRefused: (reason: string) => `Görev yeniden denenemedi: ${reason}`,
  of: (done: string, total: string) => `${done} / ${total}`,
  conflictHint: 'Alt+harf seçer · Esc:',
  conflictKeys: {
    overwrite: ['Üzerine ', 'y', 'az'],
    skip: ['', 'A', 'tla'],
    rename: ['Yeniden a', 'd', 'landır…'],
    newer: ['Daha ye', 'n', 'iyse üzerine yaz'],
    deleteAnyway: ['Yine de ', 's', 'il'],
    cancel: (kind: CancelKind) => [`${CANCEL_VERBS[kind]} i`, 'p', 'tal et'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} tamamlandı · ${skipped} atlandı · ${failed} başarısız`,
  left: (time: string) => `kalan: ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} / ${total}`,
  processing: 'işleniyor (ffmpeg)',
  doneCount: (done: number) => `${done} tamamlandı`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} atlandı · ${failed} başarısız`,
  states: {
    queued: 'Bekliyor',
    planning: 'Hazırlanıyor',
    running: 'Çalışıyor',
    paused: 'Duraklatıldı',
    waitingForDecision: 'Yanıtınız bekleniyor',
    done: 'Tamamlandı',
    doneWithErrors: 'Hatalarla tamamlandı',
    failed: 'Başarısız',
    cancelled: 'İptal edildi',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => `${n} öğe`,
    folders: (n: number) => `${n} klasör`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopyalama' : 'Taşıma'}: ${what} → ${target}${renameTo ? `, yeni ad: ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Çöp Sepeti’ne taşıma: ${what}` : `Kalıcı olarak silme: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Yeniden adlandırmayı geri alma: ${what}` : `Yeniden adlandırma: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Dosyaları gruplama, ${transfer === 'copy' ? 'kopyalama' : 'taşıma'}: ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Temizleme, ${where}: ${n} öğe (${trash ? 'Çöp Sepeti’ne taşıma' : 'kalıcı olarak silme'})`,
    search: (name: string, where: string) => `Arama: “${name}”, yer: ${where}`,
    extract: (what: string, target: string) => `Ayıklama: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${n} öğe, arşiv: ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Sıkıştırma: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Bağlantı oluşturma: ${what} → ${target}${renameTo ? `, yeni ad: ${renameTo}` : ''}`,
    duplicates: (where: string) => `Yinelenenleri bulma: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${n} yinelenen dosya: ${
        action === 'trash'
          ? 'Çöp Sepeti’ne taşıma'
          : action === 'permanent'
            ? 'kalıcı olarak silme'
            : `taşıma → ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo} sağlama toplamları: ${what}`,
    verifyChecksums: (file: string) => `Sağlama toplamlarını doğrulama: ${file}`,
    compare: (left: string, right: string) => `Karşılaştırma: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) => `Eşitleme: ${left} ↔ ${right} (${n} işlem)`,
    count: (what: string) => `Sayma: ${what}`,
    dirSize: (path: string) => `Klasör boyutu: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Disk kullanımı: yeniden tarama` : `Disk kullanımı: ${what}`,
    volumeOf: (path: string) => `tüm sürücü (${path})`,
    simulate: (n: number) => `Deneme görevi (${n} adım)`,
    shell: (command: string, cwd: string) => `Kabuk: ${command} (klasör: ${cwd})`,
    viewEntry: (path: string) => `Arşivden açma: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `Arşivin içine ${move ? 'taşıma' : 'kopyalama'}: ${what} → ${target}`,
    archiveDelete: (what: string) => `Arşivden silme: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Klasör oluşturma: ${name}, yer: ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Öznitelikleri değiştirme: ${what}${recursive ? ' ve içerikleri' : ''}`,
    download: (n: number, target: string) => `${n} URL indirme → ${target}`,
    fetchImage: (target: string) => `Tarayıcıdaki resmi kaydetme → ${target}`,
    metadata: (what: string) => `Meta verileri okuma: ${what}`,
    molePreview: 'Mole: önizleme',
    moleClean: 'Mole: temizleme',
    moleInstall: 'Mole yükleme (Homebrew)',
    metadataInstall: 'ExifTool yükleme (Homebrew)',
  },
};
