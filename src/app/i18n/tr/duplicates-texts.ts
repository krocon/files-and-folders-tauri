import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Yinelenen dosyaları bul',
  searchIn: 'Aranacak yer',
  markedFolders: (n: number) => `${n} işaretli klasör`,
  folders: (n: number) => `${n} klasör`,
  compare: 'Eşitlik ölçütü',
  compareContent: 'aynı içerik (boyut, ardından SHA-256)',
  compareSize: 'yalnızca aynı boyut (hızlı, sadece bir ipucu)',
  sameName: 've aynı ad',
  minSize: 'Şundan küçük dosyaları yok say',
  hidden: 'Gizli öğeler',
  excludes: 'Hariç tut',
  maxFiles: 'Karşılaştırılacak en fazla dosya',
  find: 'Bul',
  cancel: 'İptal',
  invalidNumber: 'Lütfen bir sayı girin.',
  tooLarge: (max: number) => `En fazla ${formatCount(max)}.`,
  noFolder: 'Aranacak klasör yok.',
  header: 'Yinelenenler',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} grup, ${formatCount(files)} dosya, ${redundant} fazlalık`,
  scanning: (files: number) => `taranıyor… ${formatCount(files)} dosya`,
  hashing: (done: string, total: string) => `içerikler karşılaştırılıyor… ${done} / ${total}`,
  keep: 'Tut:',
  keepNewest: 'en yeni',
  keepOldest: 'en eski',
  keepFirst: 'ilk',
  keepTitle:
    'Her grupta biri dışında tüm dosyaları işaretler – işaretli olanları F8 ile silin (Çöp Sepeti)',
  groupColumn: 'Grup',
  sizeOnlyHeader:
    'yalnızca aynı boyut – içerikler karşılaştırılmadı, tutma yardımcıları kullanılamaz',
  sizeOnlyDelete:
    'Bu dosyaların yalnızca boyutları aynı – içerikleri karşılaştırılmadı, pekâlâ farklı olabilirler.',
  wholeGroups: (n: number) =>
    n === 1
      ? '1 yinelenenler grubundaki tüm dosyalar işaretli – geriye hiçbir kopyası kalmaz.'
      : `${n} yinelenenler grubundaki tüm dosyalar işaretli – geriye hiçbir kopyaları kalmaz.`,
  mode: 'Bul',
  modeExact: 'birebir yinelenenler (aynı içerik)',
  modeImages: 'benzer resimler',
  modeComics: 'benzer çizgi romanlar (.cbz, .cbr, .cb7)',
  names: 'Dosya adı desenleri',
  namesHint: 'örneğin *.jpg;*.png – boş = tümü',
  paranoid: 'ayrıca bayt bayt karşılaştır (daha yavaş)',
  similarity: 'Benzerlik',
  strict: 'katı',
  loose: 'gevşek',
  thresholdValue: (n: number) => `64 bitin en fazla ${n} biti farklı olabilir`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC ve AVIF desteklenmez',
  ruleSet: 'Ardından şununla işaretle',
  ruleSetHint: 'yalnızca işaretler – siz onaylamadan hiçbir şey silinmez',
  noRules: 'kural yok (hiçbir şeyi işaretleme)',
  builtIn: {
    copyNamesThenOldest: 'Kopya adı taşıyan dosyalar silinir, yoksa en eskisi tutulur',
    oldest: 'En eskiyi tut',
    newest: 'En yeniyi tut',
    shortestPath: 'En kısa yolu tut',
    resolution: 'En yüksek çözünürlüğü, ardından en büyük dosyayı tut',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'benzer resimler'
      : mode === 'comics'
        ? 'benzer çizgi romanlar'
        : 'birebir',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'hiçbir şey işaretli değil'
      : `silinecek: ${formatCount(files)} dosya, boşalacak: ${bytes}`,
  undecided: (n: number) => `${formatCount(n)} grupta karar verilemedi`,
  withoutKeep: (n: number) => `${formatCount(n)} grupta tutulacak dosya yok`,
  imaging: (done: number, total: number) =>
    `resimler okunuyor… ${formatCount(done)} / ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF atlandı`,
  apply: 'Uygula',
  applyTitle: 'Kopyaları seçilen kurallara göre işaretler (var olan işaretlerin yerine geçer)',
  rulesButton: 'Kurallar…',
  deleteButton: 'Sil…',
  deleteTitle: 'İşaretli kopyaları siler – önce siz onaylarsınız (F8)',
  ruleSetLabel: 'Kural takımı',
  replaceManual: 'Kurallar uygulansın ve kendi işaretleriniz değiştirilsin mi?',
  decisionColumn: 'Karar',
  decision: {
    keep: 'tut',
    delete: 'sil',
    same: 'aynı dosya',
    spare: 'sabit bağlantı',
    undecided: 'karar yok',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Bu gruptaki bir dosyanın başka bir adı (sabit bağlantı) – aynı dosya, hiçbir zaman silinmez',
    spare: 'Bu dosyanın başka adları da var (sabit bağlantılar) – bunu silmek yer açmaz',
    undecided: 'Hiçbir kural bu dosyaları birbirinden ayırmadı – hiçbir şey işaretlenmedi',
  } as Record<string, string>,
  reasonManual: 'sizin seçiminiz',
  reasonLinks: 'sabit bağlantıları var',
  sameFileNoMark: 'Gruptaki başka bir dosyayla aynı dosya (sabit bağlantı) – silmek yer açmaz.',
  resolutionColumn: 'Piksel',
  pages: (n: number) => `${formatCount(n)} sayfa`,
  distance: (n: number) => (n === 0 ? 'aynı görünüm' : `${n} bit farklı`),
  groupOf: (g: number, n: number) => `Grup ${formatCount(g)} / ${formatCount(n)}`,
  groupRegion: 'İmlecin altındaki yinelenenler grubunun dosyaları',
  keepThis: 'Bunu tut (Enter)',
  noGroup: 'Grubunu burada görmek için imleci yinelenen bir dosyaya getirin.',
  rule: {
    oldest: 'en eski dosya (değiştirilme)',
    newest: 'en yeni dosya (değiştirilme)',
    shortestName: 'en kısa ad',
    longestName: 'en uzun ad',
    shortestPath: 'en kısa yol',
    longestPath: 'en uzun yol',
    pathPattern: 'yol bir desenle eşleşiyor',
    inFolder: 'belirli bir klasörün içinde',
    noCopySuffix: 'adında “kopya” geçmeyen (Kopie, copy, (1) …)',
    largerResolution: 'daha yüksek çözünürlük',
    largerFile: 'daha büyük dosya',
    firstFound: 'ilk bulunan',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'en eski',
    newest: 'en yeni',
    shortestName: 'en kısa ad',
    longestName: 'en uzun ad',
    shortestPath: 'en kısa yol',
    longestPath: 'en uzun yol',
    pathPattern: 'desen',
    inFolder: 'klasör',
    noCopySuffix: 'kopya adı değil',
    largerResolution: 'çözünürlük',
    largerFile: 'daha büyük dosya',
    firstFound: 'ilk bulunan',
  } as Record<string, string>,
  preferKeep: 'bunları tut',
  preferDelete: 'bunları sil',
  glob: 'Glob',
  regex: 'Düzenli ifade',
  caseSensitive: 'Büyük/küçük harfe duyarlı',
  pattern: 'Desen',
  folder: 'Klasör',
  folderFromOther: 'Diğer tarafın klasörü',
  ruleErrors: {
    emptyPattern: 'Kural {n}: bir desen girin.',
    badRegex: 'Kural {n}: düzenli ifade geçersiz.',
    noFolder: 'Kural {n}: bir klasör seçin.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Kural {n} geçersiz.').replace('{n}', String(n)),
  rulesTitle: 'Hangi dosya kalacak?',
  rulesIntro:
    'Kurallar sırayla çalışır; bir grubun dosyalarını birbirinden ayıran ilk kural karar verir, sonrakiler eşitliği bozar. Hiçbiri ayıramazsa grup işaretsiz kalır.',
  addRule: 'Kural ekle',
  removeRule: 'Kaldır',
  moveUp: 'Yukarı',
  moveDown: 'Aşağı',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} grupta karar verildi, ${formatCount(undecided)} grupta verilemedi`,
  presetName: 'Farklı kaydet',
  save: 'Kaydet',
  deletePreset: 'Takımı sil',
  applyAndClose: 'Uygula',
  close: 'Kapat',
  rulesList: 'Kurallar',
  dedupeTitle: 'Yinelenenleri sil',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(groups)} gruptan ${formatCount(files)} kopya · boşalacak alan: ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – bunlardan hiçbir şey silinmez`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Kopyalara ne olacak',
  actionTrash: 'Çöp Sepeti’ne taşı',
  actionPermanent: 'Kalıcı olarak sil',
  actionMove: 'Bir klasöre taşı',
  moveTarget: (path: string) => `Hedef: ${path}`,
  noMoveTarget: 'Diğer taraf bir klasör göstermiyor.',
  verifyContent: 'Hemen öncesinde her kopya, kalan dosyayla bayt bayt karşılaştırılır.',
  verifyUnchanged:
    'Hemen öncesinde her dosyanın aramadan beri değişmediği denetlenir. Benzer dosyalar aynı değildir – resimlere bakın.',
  groupsTitle: 'Gruplar',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} / ${n}`,
  previous: 'Önceki',
  next: 'Sonraki',
  stays: 'kalır',
  goes: 'gider',
  confirm: (n: number) => `${formatCount(n)} kopyayı sil`,
  confirmMove: (n: number) => `${formatCount(n)} kopyayı taşı`,
  confirmPermanent: 'Gerçekten kalıcı olarak silinsin mi?',
  nothingMarked:
    'Hiçbir kopya işaretli değil – önce kuralları uygulayın veya kopyaları işaretleyin.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} dosyaya dokunulmadı – bkz. Görevler.`,
};
