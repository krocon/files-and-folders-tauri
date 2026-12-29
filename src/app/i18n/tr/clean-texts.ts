import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => `${n} klasör`;

const files = (n: number) => `${n} dosya`;

const entries = (n: number) => `${n} öğe`;

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Klasörleri temizle – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)}, konum: ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Yalnızca boş klasörler',
    release: 'Sürüm (release) kalıntıları',
    custom: 'Özel',
  },
  profileHelp: {
    empty:
      'İçinde hiçbir şey bulunmayan – veya yalnızca .DS_Store, Thumbs.db, desktop.ini bulunan – klasörler.',
    release:
      'İçinde yalnızca bir sürümün kalıntıları (.nfo, .sfv, örnek videolar …) bulunan klasör bütün olarak silinir. Geri kalan her şey içerik sayılır ve kalır.',
    custom: 'Kendi adlarınız ve desenleriniz.',
  },
  rules: 'Kurallar',
  extras: (names: string) => `Ek dosyalar: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Örnek videolar: ${shapes} – yalnızca videolar (${endings})`,
  loosened: 'varsayılanlardan daha geniş',
  junkMax: 'Desene uyan ek dosyalar, en fazla (MiB)',
  sampleMax: 'Örnek videolar, en fazla (MiB)',
  junkDirs:
    'İçeriğin yanında duran ve yalnızca ek dosya içeren klasörler de (filmin yanındaki Sample/)',
  emptyDirs: 'Boş klasörleri sil',
  junk: 'Yalnızca şunları içeren klasörleri boş say',
  junkField: 'Gereksiz dosya adları veya *.nfo gibi desenler (; ile ayrılır)',
  patterns: 'Şunlarla eşleşen dosyaları sil',
  patternsField: 'Dosya adı desenleri (* ve ?, ; ile ayrılır)',
  listLabel: 'Klasörler',
  colFolder: 'Klasör',
  colVerdict: 'Karar',
  colRemoves: 'Silinecek',
  colKeeps: 'Kalacak',
  verdict: {
    residue: 'kalıntı',
    partial: 'kısmen',
    keep: 'kalır',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `sınırdan büyük örnek video (sınır: ${limit})`
      : `sınırdan büyük ${n} örnek video (sınır: ${limit})`,
  tooLarge: (n: number, limit: string) => `sınırdan büyük ${n} ek dosya (sınır: ${limit})`,
  hiddenFiles: (n: number) => `${n} gizli öğe`,
  links: (n: number) => `${n} bağlantı`,
  blocked: (n: number) => `denetlenemeyen ${n} öğe`,
  junkKept: (n: number) => `${n} ek dosya içeriğin yanında kalır`,
  onlyExtras: (n: number) => `yalnızca ${n} ek dosya`,
  danger: {
    root: 'bir sürücü veya birim kökü hiçbir zaman silinmez',
    home: 'ana klasörünüz hiçbir zaman silinmez',
    system: 'bir sistem klasörü hiçbir zaman silinmez',
  },
  linkedRoot: 'bir bağlantı üzerinden erişildi – hiçbir zaman bütün olarak silinmez',
  ownFolder: 'panelin kendi klasörü kalır',
  incomplete: 'tamamı aranmadı',
  empty: 'boş',
  details: (name: string) => `Ayrıntılar – ${name}`,
  detailsNone: 'Ayrıntılar',
  colWhat: 'Ne olacak',
  colEntry: 'Öğe',
  colInfo: 'Neden',
  goes: 'silinir',
  stays: 'kalır',
  wholeFolder: '(klasörün kendisi)',
  kindDir: 'klasör',
  kindFile: 'dosya',
  emptyDir: 'boş klasör',
  matchesPattern: 'silme deseniyle eşleşiyor',
  junkInside: (n: number, size: string) => `içinde ${n} ek dosya (${size})`,
  keepReason: {
    content: 'içerik',
    tooLarge: (limit: string) => `sınırdan büyük ek dosya (sınır: ${limit})`,
    sampleTooLarge: (limit: string) => `sınırdan büyük örnek video (sınır: ${limit})`,
    hidden: 'gizli – hiçbir zaman dokunulmaz',
    link: 'bağlantı – hiçbir zaman izlenmez',
    unreadable: 'okunamıyor',
    otherFs: 'başka bir dosya sistemi',
    special: 'özel dosya',
    package: 'paket – hiçbir zaman açılmaz',
  },
  moreKept: (n: number) => `… ve ${entries(n)} daha`,
  keysHelp: 'Boşluk tuşu klasörü seçer veya seçimini kaldırır · ↑ ↓ gezinir · Enter temizler',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', seçili' : ''}`,
  scanning: 'Aranıyor…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${dirs(roots)} temizlenecek · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) => `${n} işaretli dosya yok sayıldı`,
  unreadable: (n: number) => `${n} klasör okunamıyor`,
  truncated: 'Arama sınırına ulaştı ve durdu – geri kalanı için daha küçük bir klasör seçin',
  nothing: 'Silinecek bir şey yok',
  noneSelected: 'Klasör seçilmedi',
  tryRelease:
    'Klasörler boş değil. İçlerinde yalnızca .nfo dosyaları veya örnek videolar gibi kalıntılar varsa “Sürüm (release) kalıntıları” profilini deneyin.',
  tryReleaseButton: 'Sürüm (release) kalıntıları',
  mode: 'Silme',
  trash: 'Çöp Sepeti’ne',
  permanent: 'kalıcı olarak',
  cancel: 'İptal',
  delete: 'Temizle',
  deletePermanent: 'Kalıcı olarak sil',
  noFolder: 'Bu taraf bir klasör göstermiyor',
  failed: (msg: string) => `Temizleme başarısız oldu: ${msg}`,
  withErrors: (n: number) => `Temizleme bitti – ${entries(n)} yerinde bırakıldı`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} temizlendi – Çöp Sepeti’ne taşınan: ${size}`,
  donePermanent: (n: number, size: string) => `${entries(n)} temizlendi – boşaltılan alan: ${size}`,
};
