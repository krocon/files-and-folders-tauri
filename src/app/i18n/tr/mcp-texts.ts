import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'MCP üzerinden erişim',
  pairQuestion: (client: string) =>
    `“${client}” adlı istemci Files and Folders ile çalışmak istiyor.`,
  pairWhat:
    'Açık klasörleri, sekmeleri ve işaretli dosyaları görebilir, izin verilen klasörlerin içinde arama ve karşılaştırma yapabilir, görünümü yönetebilir ve dosya işlemleri önerebilir. Bu pencerede siz onaylamadan hiçbir şey kopyalanmaz, taşınmaz, yeniden adlandırılmaz veya silinmez.',
  pairName:
    'Ad, programın kendisinden gelir ve doğrulanamaz. Programı siz başlatmadıysanız reddedin.',
  pairContentOn: 'Dosya içerikleri okunabilir (Ayarlar → MCP).',
  pairContentOff: 'Dosya içerikleri okunamaz (Ayarlar → MCP).',
  deny: 'Reddet',
  once: 'Bir kez izin ver',
  always: 'Her zaman izin ver',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} istemci`,
  indicatorTitle: (clients: string) => `MCP üzerinden bağlı: ${clients} – günlük için tıklayın`,
  logTitle: 'MCP',
  off: 'MCP kapalı. Hiçbir şey dinlemiyor. Ayarlar → MCP altında açabilirsiniz.',
  listening:
    'MCP açık. Yalnızca bu bilgisayardaki kullanıcı hesabınıza ait programlar bağlanabilir.',
  notListening: (reason: string) => `MCP açık ama dinlemiyor: ${reason}`,
  reasons: {
    unsupported: 'bu platformda henüz kullanılamıyor.',
    in_use: 'çalışan başka bir Files and Folders zaten MCP hizmeti veriyor.',
    socket_path_too_long: 'soketin yolu bu sistem için çok uzun.',
    io: 'soket oluşturulamadı.',
    not_available: 'ana klasör bilinmiyor.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'bilinmeyen neden.',
  clients: 'Bağlı',
  noClients: 'Bağlı istemci yok.',
  since: (time: string) => `başlangıç: ${time}`,
  calls: (n: number) => `${n} çağrı`,
  notPaired: 'henüz izin verilmedi',
  disconnect: 'Bağlantıyı kes',
  disconnectAll: 'Tüm bağlantıları kes',
  log: 'Bu oturumun çağrıları',
  logNote: 'Yalnızca bellekte tutulur – yollar, adlar veya içerikler olmadan.',
  noCalls: 'Henüz çağrı yok.',
  colTime: 'Saat',
  colClient: 'İstemci',
  colTool: 'Araç',
  colCount: 'Öğeler',
  colOutcome: 'Sonuç',
  close: 'Kapat',
  proposalFrom: (client: string) => `Öneren istemci: “${client}”.`,
  proposalCheck: 'Onaylamadan önce denetleyin – siz onaylayana kadar hiçbir şey olmaz.',
  proposalKeys:
    'Tıklayarak veya Ctrl/⌘+Enter ile onaylayın; burada tek başına Enter hiçbir şey yapmaz.',
  proposalLocked: 'Önce öneriye bakın.',
  changedBy: (client: string) =>
    `“${client}” adlı istemci MCP üzerinden seçimi veya hedefi değiştirdi.`,
  changedCheck: 'Onaylamadan önce bu iletişim kutusunun ne yapacağını denetleyin.',
  viewLocked: 'bir MCP istemcisi az önce görünümü değiştirdi – biraz bekleyin',
  indicatorChanged: (client: string) => `MCP: ${client} görünümü değiştirdi`,
  indicatorChangedTitle: (client: string) =>
    `“${client}” adlı istemci MCP üzerinden işaretleri, imleci veya klasörü değiştirdi. Bunları kendiniz değiştirene kadar Kopyala, Taşı ve Sil bir öneride olduğu gibi sorar. Günlük için tıklayın.`,
  pairKeys: 'İzin vermek için tıklamak gerekir. Esc reddeder.',
  allEntries: (n: number) => (n === 1 ? '1 öğe:' : `Tüm öğeler (${n}):`),
  renameList: 'Adlar öneriden gelir; kurallar uygulanmaz.',
  mkdirList: 'Adlar öneriden gelir.',
};
