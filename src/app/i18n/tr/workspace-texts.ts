import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Sol panel' : 'Sağ panel'),
  pathLabel: (side: 'left' | 'right') => (side === 'left' ? 'Yol, sol panel' : 'Yol, sağ panel'),
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Sekmeler, sol panel' : 'Sekmeler, sağ panel',
  homeFolder: 'ana klasör',
  homeTitle: 'Ana klasör',
  favoriteAdd: 'Sık kullanılanlara ekle',
  favoriteRemove: 'Sık kullanılanlardan kaldır',
  newTab: 'Sekmeyi çoğalt',
  closeTab: 'Sekmeyi kapat',
  tabMenu: {
    reload: 'Yeniden yükle',
    close: 'Sekmeyi kapat',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Sekmeyi sağ panele taşı' : 'Sekmeyi sol panele taşı',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Sekmeyi sağ panele çoğalt' : 'Sekmeyi sol panele çoğalt',
    moveLeft: 'Sekmeyi sola taşı',
    moveRight: 'Sekmeyi sağa taşı',
    history: 'Geçmiş',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `Sekmeyi ${copy ? 'kopyala' : 'taşı'}: ${title} → ${side === 'left' ? 'sol' : 'sağ'}, konum ${position}`,
    noTarget: (title: string) => `Sekme ${title} – burada hedef yok`,
    lastTab: (isMac: boolean) =>
      `Bir tarafın son sekmesi yerinde kalır – ${isMac ? '⌥' : 'Ctrl'}: kopyala`,
    full: 'O tarafta zaten en fazla sayıda sekme var',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopyala · Esc: iptal`,
  },
  splitter: 'Panel ayırıcısı (çift tıklama: 50 / 50)',
  dismiss: 'Kapat',
  missing: {
    volume: (name: string) => `“${name}” sürücüsü bağlı değil.`,
    network: 'Klasör ağ sürücüsünde bulunamadı – yalnızca şu anda erişilemiyor olabilir.',
    removeFavorite: 'Sık kullanılanlardan kaldır',
    goTo: (name: string) => `Git: “${name}”`,
    retry: 'Yeniden dene',
  },
  sessionLoadFailed: 'Kaydedilen oturum yüklenemedi.',
  sessionSaveFailed: 'Oturum kaydedilemedi:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Klasör belleği (folder-memory.json) geçersizdi ve şu adla saklandı: ${bad}; boş olarak başlıyor.`
      : 'Klasör belleği (folder-memory.json) geçersizdi; boş olarak başlıyor ve bu oturumda kaydedilmiyor.',
  folderMemoryUnreadable:
    'Klasör belleği (folder-memory.json) okunamadı; bu oturumda kaydedilmiyor.',
  folderMemorySaveFailed: 'Klasör belleği kaydedilemedi:',
  folderReplaced: (from: string, to: string) =>
    `Klasör artık yok: ${from} – bunun yerine gösterilen: ${to}.`,
  comingIn: (prompt: string) => `Şu istemle gelecek: ${prompt}`,
  loading: 'Yükleniyor…',
  slowFolder: 'Klasör yavaş yanıt veriyor…',
  cancelLoading: 'İptal',
  cancelHint: 'Esc',
  openCancelled: 'Klasörün açılması iptal edildi.',
  retry: 'Yeniden dene',
  refreshing: 'yenileniyor…',
  cachedAt: (at: Date) =>
    `saat ${at.toLocaleTimeString(localeFor('tr'), { hour: '2-digit', minute: '2-digit' })} itibarıyla · denetleniyor…`,
  cachedTitle: (at: Date) =>
    `Bellekten gösteriliyor (${at.toLocaleString(localeFor('tr'))}) – klasör yeniden okunuyor. Silme, taşıma ve yeniden adlandırma o zamana kadar bekler.`,
  cachedAnnounce: 'Bellekten gösteriliyor, klasör denetleniyor.',
  unchecked: 'klasör hâlâ denetleniyor – birazdan yeniden deneyin',
  unreadable: (n: number) => `${n} okunamadı`,
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'otomatik yenilenmiyor (ağ sürücüsü)' : 'otomatik yenilenmiyor',
  slowWatched: 'düzenli sorgulamayla otomatik yenileniyor',
  watchHint: 'Yeniden yükle eylemiyle yenileyin (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Klasör boyutu hesaplanıyor…' : `${n} klasörün boyutu hesaplanıyor…`,
  hiddenMarked: (n: number) => `+${n} işaretli ama filtreyle gizlenmiş`,
  removing: 'Kaldırılıyor…',
  arriving: {
    row: 'İndiriliyor – henüz dosya değil',
    processing: 'İndirildi – işleniyor…',
    of: (done: string, total: string) => `${done} / ${total}`,
    sofar: (done: string) => `şimdiye kadar ${done}`,
  },
  runProgramTitle: 'Program çalıştırılsın mı?',
  runProgramMessage: 'Bu dosya bir program. Yalnızca güveniyorsanız çalıştırın.',
  runProgramConfirm: 'Çalıştır',
  pathInput: 'Yola git',
  pathPlaceholder: 'Klasör veya dosya – dosya açılır (Shift+Enter: yalnızca oraya git)',
  pathFieldHint:
    'Enter: klasöre gider; bir dosya yolu, dosyayı çift tıklamadaki gibi açar da.\nShift+Enter: yalnızca oraya gider, hiçbir şey açılmaz.\nEsc: iptal eder.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Yol girmek için tıklayın (${shortcut})` : 'Yol girmek için tıklayın') +
    ' – bir dosya yolu dosyayı açar',
  folderMenu:
    'Klasörler: ana klasör, sürücüler, diğer panelin sekmeleri, sık kullanılanlar, son kullanılanlar',
  showHidden: 'Gizli dosyaları göster',
  filter: 'Filtre',
  filterPlaceholder: '*.txt -taslak',
  quickSearch: {
    label: 'Hızlı arama',
    placeholder: 'Hızlı arama…',
    prevMatch: 'Önceki eşleşme (↑)',
    nextMatch: 'Sonraki eşleşme (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Görünümü filtrele (Ctrl+S / ⌘S)' : 'Görünümü filtrele (Ctrl+S)',
    close: 'Hızlı aramayı kapat (Esc)',
    noMatch: 'Eşleşme yok',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Klasörleri filtrele…',
  folderMenuNoMatch: 'Eşleşme yok',
  menuHome: 'Ana klasör',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Sol panelin sekmeleri' : 'Sağ panelin sekmeleri',
  menuFavorites: 'Sık kullanılanlar',
  menuRecent: 'Son kullanılanlar',
  menuConnected: 'bağlı',
  menuUnreachable: 'ulaşılamıyor',
  menuEmpty: '(yok)',
  emptyFolder: 'Bu klasör boş.',
  noHits: '(Henüz) sonuç yok.',
  marked: 'işaretli, ',
  lossyName: 'Ad geçersiz karakterler içeriyor – gezinme henüz desteklenmiyor',
  columns: {
    name: 'Ad',
    ext: 'Uzantı',
    size: 'Boyut',
    modified: 'Değiştirilme',
    folder: 'Klasör',
    path: 'Yol',
    group: 'Grup',
    created: 'Oluşturulma',
    accessed: 'Son erişim',
    attrs: 'İzinler',
    type: 'Tür',
  },
  types: { folder: 'Klasör', link: 'Bağlantı', file: 'Dosya' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bayt`,
  status: {
    in: '·',
    files: (n: number) => `${n} dosya`,
    folders: (n: number) => `${n} klasör`,
  },
};
