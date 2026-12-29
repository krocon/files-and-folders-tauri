import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Ayarlar',
  search: 'Ayarlarda ara',
  searchPlaceholder: 'Ayarlarda ara…',
  categories: 'Kategoriler',
  results: (n: number) => `${n} ayar bulundu`,
  noResults: 'Eşleşen ayar yok.',
  resetSection: 'Bölümü sıfırla',
  resetSectionOf: (name: string) => `Bölümü sıfırla: ${name}`,
  close: 'Kapat',
  changed: 'değiştirildi',
  restart: 'Bir sonraki başlatmada geçerli olur.',
  newTabs: 'Yeni sekmeler için geçerlidir.',
  cat: {
    general: 'Genel',
    view: 'Görünüm',
    behavior: 'Davranış',
    shell: 'Kabuk',
    palette: 'Palet ve indeks',
    mcp: 'MCP (yapay zekâ aracıları)',
    keyboard: 'Klavye',
    tools: 'Araçlar',
    customize: 'Düğmeler ve dosya türleri',
    data: 'Veriler',
  },
  items: {
    'general.language': {
      label: 'Dil',
      help: 'Kullanıcı arayüzünün dili; tarihler ve sayılar da buna uyar.',
      keywords: 'locale language dil türkçe deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Başlangıçta',
      help: 'Uygulama başladığında iki panelin ne göstereceği.',
      keywords: 'başlangıç klasör oturum sekmeler ana klasör',
    },
    'general.checkForUpdates': {
      label: 'Güncellemeleri otomatik olarak denetle',
      help: 'Günde bir kez GitHub’a tek bir istek gönderir (kişisel veri olmadan) ve daha yeni bir sürüm yayımlandığında bir ipucu gösterir.',
      keywords: 'güncelleme update sürüm yayın yeni github internet ağ',
    },
    'general.diskAccessHint': {
      label: 'Tam Disk Erişimi ipucu (macOS)',
      help: 'macOS korunan her klasör için hâlâ ayrı ayrı sorduğu sürece bir ipucu gösterir. İpucu, Sistem Ayarları’ndaki anahtara götürür.',
      keywords: 'tam disk erişimi izin gizlilik macos belgeler izin ver soru',
    },
    'view.sizeFormat': {
      label: 'Dosya boyutları',
      help: 'İkili (1 KB = 1024 bayt), ondalık (1 kB = 1000 bayt) veya tam bayt sayısı.',
      keywords: 'boyut bayt kb mb birim',
    },
    'view.dateFormat': {
      label: 'Tarih biçimi',
      help: 'Dilinizdeki gibi veya saatle birlikte yıl-ay-gün (eski sürümdeki gibi).',
      keywords: 'tarih saat iso biçim',
    },
    'view.density': {
      label: 'Satır yüksekliği',
      help: 'Sıkışık 24 px, normal 30 px, geniş 34 px (eski sürümdeki gibi).',
      keywords: 'yoğunluk sıkışık satır yükseklik',
    },
    'view.sizeBars': {
      label: 'Listede boyut çubukları',
      help: 'Her boyutun arkasında, sağdan büyüyen soluk bir çubuk: gösterilen en büyük öğe sütunu doldurur, diğerleri orantılı olur. Klasörler, boyutları bilindiğinde katılır.',
      keywords: 'boyut çubuk grafik oran en büyük sütun',
    },
    'view.downloadRows': {
      label: 'İndirmeleri olacakları dosya olarak göster',
      help: '“URL’lerden indir” bir dosya yazarken liste, dosyanın gelecekteki adını ve ilerlemeyi içeren tek bir satır gösterir – italik yazılır, işaretlenemez ve kullanılamaz. Kapalı: liste, yt-dlp’nin .part ve .ytdl dosyalarını olduğu gibi gösterir.',
      keywords: 'indirme download url yt-dlp part ytdl ilerleme çubuk yer tutucu',
    },
    'view.folderBrackets': {
      label: 'Klasörler köşeli ayraç içinde',
      help: 'Klasörleri [Ad] biçiminde gösterir (eski sürüm).',
      keywords: 'klasör ayraç parantez ad',
    },
    'view.hideExtension': {
      label: 'Uzantısız adlar',
      help: 'Uzantı, Uzantı sütununda görünmeye devam eder.',
      keywords: 'uzantı sonek ad',
    },
    'view.showHidden': {
      label: 'Gizli dosyaları göster',
      help: 'Yeni sekmeler için varsayılan; anahtar (Ctrl+H / ⌘⇧.) geçerli sekmeyi değiştirir.',
      keywords: 'gizli nokta dosyalar',
    },
    'view.menuBar': {
      label: 'Menü çubuğu',
      help: 'Windows ve Linux; kapalıyken menü çubuğu yalnızca kullandığınız sürece görünür (Alt+M).',
      keywords: 'menü çubuğu',
    },
    'view.dialogKeys': {
      label: 'İletişim kutusu düğmelerinde kısayollar',
      help: 'Tuş kutucuğu: kısayol etiketin arkasında durur (⌘D, Enter, Esc). Altı çizili harf: Alt (Mac’te ⌥) + geçerli dildeki etiketten seçilen altı çizili harf; Enter ve Esc çalışmaya devam eder, geri alınamaz düğmeler tuş kutucuğunu korur.',
      keywords: 'iletişim kutusu düğme kısayol tuş altı çizili harf alt kutucuk',
    },
    'view.columns': {
      label: 'Dosya listesinin sütunları',
      help: 'Listenin hangi sütunları hangi sırayla göstereceği; iki panel ve tüm sekmeler için. Ayrıca: sütun başlığına sağ tıklama, Görünüm → Sütunlar menüsü. Genişlikler her sekmede ayrı saklanır.',
      keywords: 'sütun oluşturulma erişim izinler öznitelikler tür sıra gizle göster',
    },
    'view.thumbnailSize': {
      label: 'Küçük resim görünümü: kutucuk boyutu',
      help: 'Bir sekmenin küçük resim görünümünde kutucuğun piksel olarak genişliği (64–320) (Görünüm → Küçük resimler).',
      keywords: 'küçük resim kutucuk boyut resimler fotoğraflar önizleme görünüm',
    },
    'keyboard.layout': {
      label: 'Klavye düzeni',
      help: '“Klavye kısayolları” iletişim kutusundaki tuşların etiketleri. Otomatik: bastığınız tuşlardan anlaşılır. Çizili klavyedeki etiketler yanlışsa kendi düzeninizi buradan seçin.',
      keywords: 'klavye düzeni qwerty qwertz tuşlar etiketler',
    },
    'keyboard.showMap': {
      label: 'Kısayol iletişim kutusunda klavyeyi göster',
      help: 'Listenin üzerindeki çizili klavye, her tuşun ne yaptığını gösterir. En az 1000 × 700 piksellik bir pencere gerekir.',
      keywords: 'klavye çizim harita tuşlar kısayollar',
    },
    'folderMenu.recentOrder': {
      label: 'Klasör menüsünde son klasörler ▾',
      help: 'Alfabetik (aynı yerdeki klasörler bir arada durur) veya en son kullanılan önce.',
      keywords: 'klasör menüsü son geçmiş sıra sıralama',
    },
    'behavior.deleteToTrash': {
      label: 'Sil komutu Çöp Sepeti’ne taşır',
      help: 'Kapalı: Sil (F8) kalıcı olarak siler – her zaman sorarak.',
      keywords: 'sil çöp sepeti geri dönüşüm kutusu kalıcı',
    },
    'behavior.confirmTrash': {
      label: 'Çöp Sepeti’ne taşımadan önce sor',
      help: 'Kalıcı olarak silmeden önce her zaman sorulur.',
      keywords: 'onay soru sil çöp sepeti',
    },
    'behavior.doubleClick': {
      label: 'Bir dosyaya çift tıklama',
      help: 'Klasörler her zaman açılır.',
      keywords: 'çift tıklama fare aç görüntüle',
    },
    'behavior.spaceCalcSize': {
      label: 'Boşluk tuşu klasör boyutlarını hesaplar',
      help: 'Bir klasörü Boşluk tuşuyla işaretlemek boyutunu da hesaplar.',
      keywords: 'boşluk tuşu işaretle klasör boyut',
    },
    'behavior.propertiesAutoCount': {
      label: 'Özellikler’de otomatik olarak say',
      help: 'Bir klasörün özellikleri dosyalarını, alt klasörlerini ve boyutunu hemen sayar. Kapalı: yalnızca “Hesapla” seçildikten sonra.',
      keywords: 'özellikler klasör boyut say dosyalar alt klasörler hesapla otomatik',
    },
    'behavior.rememberFolders': {
      label: 'Her klasör için imleci ve işaretleri hatırla',
      help: 'Her sekme son 50 klasörünün imlecini, işaretlerini ve kaydırma konumunu yeniden başlatmalarda da hatırlar (folder-memory.json). Kapatmak, saklananları unutur.',
      keywords: 'hatırla imleç işaret seçim klasör yeniden başlatma bellek geçmiş',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Klasör değiştirirken işaretleri kaldır',
      help: 'Bir klasöre girildiğinde – bir düzey yukarı veya aşağı, geri/ileri ya da yeni bir yolla – işaret yoktur, geri dönüldüğünde de. İmleç ve kaydırma konumu yine hatırlanır; sekme değiştirmek ve yeniden başlatmak işaretleri korur.',
      keywords: 'işaret kaldır temizle seçim gezinme klasör yukarı aşağı geri',
    },
    'diskUsage.sizeMode': {
      label: 'Disk kullanımı: boyutlar',
      help: 'Diskte: bir dosyanın kapladığı blokları sayar (seyrek dosyalar ve bulut dosyaları az yer kaplar); Boyut: dosyanın bildirdiği değerdir. Yeni taramalar için geçerlidir.',
      keywords: 'disk kullanımı alan ayrılmış mantıksal boyut blok',
    },
    'diskUsage.crossFilesystems': {
      label: 'Disk kullanımı: alttaki diğer sürücüleri de tara',
      help: 'Kapalı: taranan klasörün içine bağlanmış sürücüler gösterilir ama taranmaz.',
      keywords: 'disk kullanımı bağlama sürücü birim ağ dosya sistemi',
    },
    'diskUsage.chart': {
      label: 'Disk kullanımı: grafik',
      help: 'Halkalar klasör düzeylerini gösterir, kutucuklar derindeki büyük dosyaları en iyi gösterir.',
      keywords: 'disk kullanımı grafik halkalar kutucuklar sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Ağ sürücülerini düzenli sorgulayarak izle',
      help: 'Ağ sürücüleri değişiklik bildirimi göndermez; düzenli sorgulama onları birkaç saniyede bir yeniler (daha fazla yük).',
      keywords: 'izle yenile ağ nfs smb sorgulama polling',
    },
    'shell.enabled': {
      label: 'Kabuk çubuğu',
      help: 'Düğmelerin üstündeki komut satırı (Shift+F11). Yalnızca sizin yazıp Enter ile onayladığınızı çalıştırır.',
      keywords: 'kabuk shell komut satırı terminal konsol cmd istem',
    },
    'shell.loginPath': {
      label: 'Oturum açma kabuğundaki programlar',
      help: 'PATH ve dil değerlerini oturum açma kabuğunuzdan okur; böylece Homebrew, nvm, pnpm veya cargo programları bulunur. “.zshrc/.bashrc ile” seçeneği, birçok aracın PATH değerini genişlettiği etkileşimli başlangıç dosyasını da okur; “Oturum açma kabuğu” yalnızca .zprofile/.bash_profile dosyasını okur – o zaman PATH değerini orada ayarlayın.',
      keywords: 'path homebrew brew ortam oturum açma profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Windows’ta kabuk',
      help: 'Total Commander’daki gibi cmd.exe veya PowerShell (yüklüyse pwsh).',
      keywords: 'windows cmd powershell pwsh komut istemi',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Pencerenin altındaki terminal alanı (Mod+J): sekmeli gerçek kabuklar. Kabuğa yalnızca orada yazdıklarınız ulaşır. Ayarların içe aktarılması bu anahtarı hiçbir zaman değiştirmez.',
      keywords: 'terminal konsol pty kabuk shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminal yazı tipi boyutu',
      help: 'Piksel olarak.',
      keywords: 'terminal yazı tipi boyut',
    },
    'terminal.scrollback': {
      label: 'Terminalde geri kaydırma satırları',
      help: 'Bir terminalin geri kaydırma ve arama için kaç satır çıktı saklayacağı.',
      keywords: 'terminal geri kaydırma geçmiş satır arabellek',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (URL’lerden indir)',
      help: 'yt-dlp programının tam yolu. Boş: oturum açma kabuğunuzun PATH değerinde ve alışılmış yerlerde (Homebrew …) aranır. Uygulama yt-dlp programını hiçbir zaman indirmez veya güncellemez.',
      keywords: 'indir download url yt-dlp youtube video ses program yol',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (URL’lerden indir)',
      help: 'ffmpeg programının tam yolu (ffprobe onun yanında beklenir). Boş: aranır. Yalnızca ses, mp4/mkv kapsayıcıları ve gömme için gerekir.',
      keywords: 'indir ffmpeg ffprobe birleştir ses mp3 program yol',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript çalışma zamanı (URL’lerden indir)',
      help: 'deno veya node programının tam yolu. Boş: aranır (önce deno). YouTube için biri gerekir.',
      keywords: 'indir deno node javascript çalışma zamanı youtube program yol',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool programı',
      help: 'exiftool programının tam yolu. Boş: oturum açma kabuğunuzun PATH değerinde ve alışılmış yerlerde (Homebrew …) aranır. Yalnızca meta verileri okumak için kullanılır; uygulama onu hiçbir zaman güncellemez.',
      keywords: 'meta veri exif exiftool fotoğraf müzik etiket program yol',
    },
    'search.recent': {
      label: 'Son aramalar',
      help: 'Son 10 arama yeniden başlatmalarda korunur.',
      keywords: 'ara bul geçmiş son',
    },
    'search.templates': {
      label: 'Kendi arama şablonlarınız',
      help: 'Bul iletişim kutusunda kaydedilen şablonlar (en fazla 50); tek tek orada silinir.',
      keywords: 'ara bul şablon ön ayar kendi',
    },
    'selectIf.templates': {
      label: 'Kendi “Koşullu işaretle” şablonlarınız',
      help: '“Koşullu işaretle…” iletişim kutusunda kaydedilen şablonlar (en fazla 50); tek tek orada silinir.',
      keywords: 'select if koşullu işaretle eşlik eden şablon ön ayar kendi',
    },
    'dialogs.recent': {
      label: 'Araç iletişim kutularının son girdileri',
      help: 'Koşullu işaretle, Dosyaları grupla, Klasörleri temizle, Birden çok klasör oluştur ve Sağlama toplamı oluştur, son çalıştırmadaki değerlerle açılır.',
      keywords:
        'hatırla son girdiler iletişim kutusu koşullu işaretle grupla temizle klasör oluştur şablon',
    },
    'palette.index': {
      label: 'Palet için ad indeksi',
      help: 'Arama klasörlerinin altındaki öğelerin adları, boyutları ve tarihleri; arka planda oluşturulur ve güncel tutulur – yalnızca bellekte, hiçbir zaman diskte değil, dosya içerikleri olmadan. Kapalı: palet doğrudan klasörlerde arar (daha yavaş).',
      keywords: 'palet indeks dizin ara bul dosyalar hızlı aç',
    },
    'palette.roots': {
      label: 'Arama klasörleri',
      help: 'Her satıra bir klasör; boş = ana klasör. Sunucu ve arşiv klasörleri yalnızca burada listelenmişlerse aranır (doğrudan, indekslenmeden).',
      keywords: 'palet indeks kök klasörler ara nerede',
    },
    'palette.excludes': {
      label: 'Atlanan adlar',
      help: '“;” ile ayrılmış adlar veya desenler – böyle dosya ve klasörler ne indekslenir ne de aranır (örneğin node_modules; .git; *.tmp).',
      keywords: 'palet indeks hariç atla yok say node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'İndeks belleği (MB)',
      help: 'İndeksin bellekteki üst sınırı (milyon öğe başına yaklaşık 50 MB). Dolduğunda geri kalanı doğrudan aranır.',
      keywords: 'palet indeks bellek ram sınır boyut megabayt',
    },
    'palette.includeHidden': {
      label: 'Palette gizli öğeler',
      help: 'Noktayla başlayan dosyalar ve gizli klasörler de indekslenir ve bulunur.',
      keywords: 'palet gizli nokta dosyalar indeks',
    },
    'palette.systemSearch': {
      label: 'Sistem aramasını kullan',
      help: 'Ayrıca Spotlight’a (macOS) veya plocate/locate’e (Linux) sorar; her sonuç denetlenir. Windows’ta kullanılamaz.',
      keywords: 'palet spotlight mdfind locate plocate sistem araması',
    },
    'palette.maxHits': {
      label: 'Sorgu başına sonuç',
      help: 'Sorgu başına en fazla bu kadar dosya ve klasör (sorgu başına bellek kullanımı düşük kalır).',
      keywords: 'palet sonuç sınır sayı',
    },
    'mcp.enabled': {
      label: 'Yapay zekâ aracılarının bu uygulamayla çalışmasına izin ver (MCP)',
      help: 'Kapalı: hiçbir şey dinlemez. Açık: bu bilgisayardaki bir MCP istemcisi (Claude Desktop, Claude Code) panelleri görebilir, izin verilen klasörlerde arama yapabilir ve dosya işlemleri önerebilir – her yeni istemci için sorulur ve bu pencerede siz onaylamadan hiçbir şey değiştirilmez.',
      keywords: 'mcp model context protocol yapay zekâ ai agent aracı claude asistan arayüz soket',
    },
    'mcp.allowContent': {
      label: 'Dosya içeriklerine izin ver',
      help: 'Aracılar metin dosyalarını okuyabilir (her biri en fazla 256 KiB) ve dosyaların içinde arama yapabilir. Kapalı: yalnızca adlar, boyutlar ve tarihler. Genellikle kimlik bilgileri içeren dosyalar (.ssh, .env …) hiçbir zaman okunmaz.',
      keywords: 'mcp içerik oku metin gizlilik',
    },
    'mcp.roots': {
      label: 'Aracıların görebileceği klasörler',
      help: 'Her satıra bir klasör; boş = ana klasörünüz. Bunların dışındaki her şey reddedilir – bir bağlantı üzerinden de olsa. Bu uygulamanın klasörleri (ayarlar, bağlantılar) hiçbir zaman görünmez.',
      keywords: 'mcp kök klasörler kapsam izin verilen',
    },
    'mcp.clients': {
      label: 'Her zaman izin verilen istemciler',
      help: '“Her zaman izin ver” yanıtını verdiğiniz adlar, her satırda bir tane. Geri almak için satırı silin: istemcinin bağlantısı kesilir ve yeniden sorulur.',
      keywords: 'mcp istemci eşleştirme her zaman geri al',
    },
    'imageOverview.tileSize': {
      label: 'Resim galerisi: kutucuk boyutu',
      help: 'Kutucuğun piksel olarak genişliği (96–640); kaydırıcıyla, Mod+= / Mod+- ve Mod+fare tekerleğiyle de değişir.',
      keywords: 'resim galerisi küçük resim kutucuk boyut fotoğraflar',
    },
    'imageOverview.sort': {
      label: 'Resim galerisi: sıralama',
      help: 'Resim galerisindeki resimlerin sırası (Mod+Shift+I).',
      keywords: 'resim galerisi sırala sıra',
    },
    'imageOverview.tree': {
      label: 'Resim galerisi: klasör ağacı',
      help: 'Klasörü ve alt klasörlerini resimlerin solunda gösterir.',
      keywords: 'resim galerisi ağaç klasörler',
    },
    'imageOverview.treeWidth': {
      label: 'Resim galerisi: ağacın genişliği',
      help: 'Piksel olarak; kenarını sürükleyerek de değişir.',
      keywords: 'resim galerisi ağaç genişlik',
    },
    'imageOverview.largeMode': {
      label: 'Resim galerisi: büyük görünüm',
      help: 'Çift tıklamanın bir resmi nerede göstereceği; resim gösterilirken F değiştirir.',
      keywords: 'resim galerisi büyük görünüm tam ekran pencere',
    },
  },
  values: {
    auto: 'Otomatik',
    system: 'Sistem',
    session: 'Sekmeleri geri yükle',
    home: 'Ana klasör',
    binary: 'İkili (KB)',
    decimal: 'Ondalık (kB)',
    bytes: 'Bayt',
    locale: 'Dilin biçimi',
    iso: 'yyyy-aa-gg ss:dd',
    condensed: 'Sıkışık',
    normal: 'Normal',
    spacious: 'Geniş',
    open: 'Varsayılan uygulamayla aç',
    download: 'İndir',
    view: 'Görüntüle (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Kapalı',
    login: 'Oturum açma kabuğu (.zprofile)',
    loginInteractive: 'Oturum açma kabuğu, .zshrc/.bashrc ile',
    allocated: 'Diskte',
    logical: 'Boyut',
    sunburst: 'Halkalar',
    treemap: 'Kutucuklar',
    alpha: 'Alfabetik',
    recent: 'En son kullanılan önce',
    window: 'Pencerede',
    screen: 'Tüm ekran',
    name: 'Ad',
    date: 'Tarih',
    size: 'Boyut',
    keycap: 'Tuş kutucuğu',
    underline: 'Altı çizili harf',
    type: 'Tür',
  } as Readonly<Record<string, string>>,
  on: 'Açık',
  clearRecent: 'Temizle',
  shellIntro:
    'Kabuk geçmişi, uygulama klasöründeki shell-history.json dosyasında saklanır (100 komut).',
  mcpIntro:
    'MCP, bir yapay zekâ aracısının çalışan uygulamayla birlikte çalışmasını sağlar: sizin gördüğünüzü görür ve önerir; siz onaylarsınız. Kabuk, dosya açma, parolalar veya sunuculara bağlanma için bir araç yoktur.',
  mcpSetup:
    'İstemciyi bu uygulamanın komutu ve --mcp bağımsız değişkeniyle ayarlayın (docs/mcp.md). Yalnızca bu bilgisayardaki kullanıcı hesabınıza ait programlar bağlanabilir.',
  mcpShowLog: 'Bağlantılar ve günlük…',
  paletteIntro:
    'Komut paleti (Mod+Shift+P) eylemleri, klasörleri ve dosyaları bulur. İndeks yalnızca bellekte yaşar ve uygulamayla birlikte kaybolur.',
  indexState: {
    off: 'İndeks kapalı.',
    waiting: 'İndeksleme birazdan başlıyor.',
    building: 'İndeks oluşturuluyor…',
    ready: 'İndeks hazır.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('tr-TR')} öğe, ${mb} / ${max} MB, oluşturma süresi ${(ms / 1000).toFixed(1).replace('.', ',')} sn`,
  indexFull: 'Bellek sınırına ulaşıldı: her öğe indekste değil.',
  indexProblems: (list: readonly string[]) =>
    `Atlandı (kullanılabilir bir klasör veya desen değil): ${list.join(', ')}`,
  indexWakesDisks:
    'İndeks oluşturulurken her klasör okunur ve uyuyan diskler uyanır. İndeks olmadan palet canlı arar ve daha az sonuç bulur.',
  indexNotWatching: 'Değişiklikler izlenmiyor (çok fazla klasör) – indeks her saat yenilenir.',
  rebuildIndex: 'Yeniden oluştur',
  clearIndex: 'Bellekten kaldır',
  linesPlaceholder: 'Her satıra bir tane',
  clearShellHistory: 'Kabuk geçmişini temizle',
  shellHistoryCleared: 'Kabuk geçmişi temizlendi.',
  recentCount: (n: number) => `${n} arama hatırlanıyor`,
  templateCount: (n: number) => `${n} kendi şablonunuz`,
  dialogCount: (n: number) => `${n} iletişim kutusu hatırlanıyor`,
  keyboardIntro: 'Eylem başına kısayollar; değişiklikleriniz keymap.json dosyasında saklanır.',
  editShortcuts: 'Kısayolları düzenle…',
  resetShortcuts: 'Tüm kısayolları sıfırla',
  overridden: (n: number) => `${n} eylem değiştirildi`,
  conflicts: (n: number) => (n === 0 ? 'Çakışma yok.' : `${n} çakışma:`),
  toolsIntro:
    'Harici araçlar tools.json dosyasında yapılandırılır (kabuk yok, bağımsız değişken listeleri).',
  editTools: 'Araç yapılandırması…',
  toolCount: (n: number) => `${n} araç`,
  customizeIntro:
    'Alt çubuktaki düğmeler (buttons.json) ve simgeler ile işaretleme için dosya türleri (filetypes.json).',
  editButtons: 'Düğme yapılandırması…',
  editFileTypes: 'Dosya türleri…',
  editColumns: 'Sütunlar…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Düğmeler: yerleşik.' : `Düğmeler: ${n} takım değiştirildi.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Dosya türleri: ${n} kategori${own ? ' (kendi ayarınız)' : ' (yerleşik)'}.`,
  dataIntro:
    'Tüm ayarlar tek bir dosyada: ayarlar, kısayollar, renk şemaları, yeniden adlandırma ön ayarları, araçlar, düğmeler, dosya türleri.',
  exportTo: 'Dışa aktarılacak klasör',
  export: 'Dışa aktar',
  exported: (path: string) => `Dışa aktarıldı: ${path}`,
  importFrom: 'İçe aktarılacak dosya',
  import: 'İçe aktar',
  importParts: 'İçe aktarılacaklar',
  parts: {
    settings: 'Ayarlar',
    keymap: 'Kısayollar',
    themes: 'Renk şemaları',
    renamePresets: 'Yeniden adlandırma ön ayarları',
    tools: 'Araçlar',
    buttons: 'Düğmeler',
    fileTypes: 'Dosya türleri',
    starter: 'Başlatıcı menüsü',
    fileActions: 'Çift tıklama eylemleri',
    urlDownload: 'İndirme ön ayarları',
    connections: 'Sunucu bağlantıları (parolasız)',
  },
  toolsWarning:
    'Araçlar, başlatıcı öğeleri ve çift tıklama eylemleri program başlatır – bunları yalnızca güvendiğiniz bir dosyadan içe aktarın.',
  imported: (parts: string) => `İçe aktarıldı: ${parts}.`,
  importedNothing: 'Hiçbir şey içe aktarılmadı.',
  skipped: (part: string) => `${part}: dosyada eksik veya geçersiz – atlandı.`,
  failed: (part: string, path: string) => `${part}: yazılamadı (${path}).`,
  resetAll: 'Tüm ayarları sıfırla',
  resetAllConfirm:
    'Tüm ayarlar varsayılanlara sıfırlansın mı? Kısayollar, renk şemaları ve araçlar kalır.',
  resetAllTitle: 'Ayarları sıfırla',
  resetAllButton: 'Sıfırla',
  fileHint: 'Etkin panelin klasörü ve imlecin altındaki dosya önerilir.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} yüklenemedi – dil olduğu gibi kalır. Sayfayı yeniden yükleyin veya uygulamayı yeniden başlatın.`,
    broken: (path: string | null) =>
      path
        ? `Ayarlar dosyası hasarlıydı; varsayılanlar kullanılıyor. Eski dosya şu adla saklandı: ${path}.`
        : 'Ayarlar dosyası hasarlıydı; varsayılanlar kullanılıyor ve değişiklikler bu oturumda kaydedilmiyor.',
    unreadable: (path: string | null) =>
      `Ayarlar dosyası okunamadı (${path ?? 'settings.json'}); değişiklikler bu oturumda kaydedilmiyor.`,
    newer_version: () =>
      'Ayarlar dosyası daha yeni bir sürüme ait; kullanılıyor ama üzerine yazılmıyor.',
    invalid_value: (key: string | null) =>
      `Bir ayarın değeri geçersizdi – varsayılan kullanıldı: ${key ?? ''}.`,
    unknown_dropped: (key: string | null) =>
      `Bilinmeyen bir ayar atıldı (çok büyük): ${key ?? ''}.`,
    not_saved: () => 'Ayarlar bu oturumda kaydedilmiyor.',
    other: (code: string) => `Ayarlar: ${code}`,
  },
  saveFailed: (msg: string) => `Ayarlar kaydedilemedi: ${msg}`,
};
