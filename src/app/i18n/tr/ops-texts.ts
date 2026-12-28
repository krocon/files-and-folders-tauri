import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopyala',
  move: 'Taşı',
  entries: (n: number) => `${n} öğe`,
  counting: 'sayılıyor…',
  counted: (files: number, dirs: number, size: string) => `${files} dosya, ${dirs} klasör, ${size}`,
  unreadable: (n: number) => ` (${n} okunamadı)`,
  to: 'Hedef klasör',
  suggestions: 'Öneriler',
  newName: 'Hedef klasördeki ad',
  ifExists: 'Dosya zaten varsa',
  conflictDefaults: {
    ask: 'Sor',
    overwrite: 'Üzerine yaz',
    skip: 'Atla',
    overwriteIfNewer: 'Daha yeniyse üzerine yaz',
    rename: 'İkisini de tut (yeni ad)',
  },
  background: 'Arka planda çalıştır (diğer görevlerin yanında)',
  sameNames: (names: readonly string[]) =>
    `Farklı klasörlerdeki öğelerin adları aynı (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – hedef klasörde çakışırlar.`,
  sameNamesOverwrite:
    '“Üzerine yaz” seçiliyken sonraki bir öğe, aynı adlı önceki öğenin yerine sormadan geçer.',
  cancel: 'İptal',
  ctrlEnter: 'Ctrl/⌘+Enter başlatır · Esc iptal eder',
  targetIsFile: 'Hedef bir dosya – bir klasör seçin.',
  sameFolder: 'Kaynak ve hedef klasör aynı – başka bir klasör veya yeni bir ad seçin.',
  sameFolderMulti: 'Kaynak ve hedef klasör aynı – başka bir klasör seçin.',
  emptyTarget: 'Bir hedef klasör girin.',

  deleteTitle: 'Sil',
  deletePermanentTitle: 'Kalıcı olarak sil',
  deleteTrashMessage: (n: number) => `${n} öğe Çöp Sepeti’ne taşınsın mı?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `${num(n)} öğe${detail ? ` (${detail})` : ''} kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`,
  filesAndSize: (files: number, size: string) => `${num(files)} dosya, ${size}`,
  sizeUnknown: 'bilinmiyor – sayılamadı',
  noCountInArchive: 'arşivlerin içinde sayılmaz',
  trashHint: (n: number) =>
    n === 1
      ? 'Öğeyi Çöp Sepeti’nden geri yükleyebilirsiniz.'
      : 'Öğeleri Çöp Sepeti’nden geri yükleyebilirsiniz.',
  moreEntries: (n: number) => `… ve ${n} öğe daha`,
  deleteSize: 'Boyut',
  sizeAtLeast: (size: string) => `en az ${size}`,
  countedSoFar: (n: number) =>
    `Şimdiye kadar ${n} öğe sayıldı – sayım sürüyor, yine de silebilirsiniz`,
  filesAndDirs: (files: number, dirs: number) => `${num(files)} dosya, ${num(dirs)} klasör`,
  toTrash: 'Çöp Sepeti’ne taşı',
  deletePermanent: 'Kalıcı olarak sil',

  dangerTitle: 'Dikkat',
  danger: (d: Danger) =>
    d === 'root' ? 'sürücü veya birim kökü' : d === 'home' ? 'ana klasörünüz' : 'sistem klasörü',
  dangerConfirm: 'Ne yaptığımı biliyorum – bu yolları da dahil et',

  mkdirTitle: 'Klasör oluştur',
  mkdirLabel: 'Klasör adı',
  mkdirHelp: 'a/b/c iç içe klasörler oluşturur.',
  mkdirConfirm: 'Oluştur',
  createFileTitle: 'Dosya oluştur',
  createFileLabel: 'Dosya adı',
  createFileConfirm: 'Oluştur',
  renameTitle: 'Yeniden adlandır',
  renameLabel: 'Yeni ad',
  renameConfirm: 'Yeniden adlandır',
  renameAnyway: 'Yine de yeniden adlandır',
  currentName: 'Geçerli ad',
  emptyName: 'Bir ad girin.',

  nothingSelected: 'Hiçbir şey seçilmedi – öğeleri işaretleyin veya imleci bir öğeye getirin.',
  noFolder: 'Bu panel bir klasör göstermiyor.',
  oneEntry: 'Yeniden adlandırmak için tam olarak bir öğe gerekir.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} hata – ayrıntılar Görevler listesinde.`,
  failed: (title: string, message: string) => `Başarısız oldu – ${title}: ${message}`,
  otherPanel: 'Diğer panel',
  thisPanel: 'Bu panel',
  tabGroup: 'Sekme',
  favouriteGroup: 'Sık kullanılan',
  recentGroup: 'Son kullanılan',
  link: 'Bağlantı oluştur',
  linkConfirm: 'Bağlantı oluştur',
  linkName: 'Bağlantının adı',
  relative: 'Göreli bağlantı (kaynak ve bağlantı birlikte taşınırsa geçerli kalır)',
  ifLinkExists: 'Ad zaten varsa',
  linkExists: {
    fail: 'Hata bildir (hiçbir zaman değiştirme)',
    keepBoth: 'İkisini de tut (yeni ad)',
  },
  linkFromArchive: 'Arşiv içindeki öğelere bağlantı oluşturulamaz – önce ayıklayın.',
};
