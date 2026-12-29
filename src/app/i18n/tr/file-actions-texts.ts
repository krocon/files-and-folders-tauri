import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Çift tıklama eylemleri',
  intro:
    'Eşleşen bir dosyaya çift tıklamanın, dosyayı açmak yerine ne yapacağı – basılı tuşlarla (Shift, ⌘/Ctrl, Alt) veya tuşsuz. Yukarıdan başlayarak tuşları aynı olan ve deseni eşleşen ilk kural geçerlidir. Hiçbir şey kabuk üzerinden çalışmaz – komutun her sözcüğü bir bağımsız değişkendir. Bir terminal penceresi seçmediğiniz sürece komut arka planda çalışır. Eşleşen kurallar dosyanın bağlam menüsünde de yer alır (sağ tıklama).',
  rules: 'Kurallar',
  noRules: 'Henüz kural yok – aşağıdaki düğmeyle bir kural ekleyin.',
  listHelp: 'Alt+↑/↓ taşır, Delete kaldırır.',
  add: 'Ekle',
  remove: 'Kaldır',
  moveUp: 'Yukarı',
  moveDown: 'Aşağı',
  newPattern: '(desen yok)',
  noSelection: 'Soldan bir kural seçin veya yeni bir kural ekleyin.',
  trigger: 'Tetikleyici',
  triggers: { doubleClick: 'Çift tıklama' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Basılı tuşlar (hiçbiri işaretli değilse = tuşsuz)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(desen yok)'}`,
  shadowed: 'Hiç çalışmaz: aynı kural daha yukarıda var.',
  shadowedHint:
    'Yukarıdaki bir kuralın tetikleyicisi, tuşları ve deseni aynı, bu yüzden bu kural hiç çalışmaz. Tuşları veya deseni değiştirin ya da kuralı kaldırın.',
  pattern: 'Dosya deseni',
  patternHelp:
    'Örneğin *.js – birden çok desen ; veya boşlukla ayrılır, büyük/küçük harf fark etmez.',
  confirm: 'Çalıştırmadan önce sor',
  terminal: 'Terminal penceresinde çalıştır',
  command: 'Komut',
  commandHelp:
    'Örneğin node %N – dosyanın klasöründe çalışır. %N veya %name dosyanın adı · %P%N tam yol · %O uzantısız ad · %E uzantı · %T diğer panelin klasörü · %% yüzde işareti. Tırnaklar sözcükleri bir arada tutar.',
  problems: {
    trigger:
      'Bu sürüm bu tetikleyiciyi veya tuşlarından birini tanımıyor – tetikleyiciyi ve tuşları yeniden seçin.',
    pattern: 'Dosya deseni boş.',
    program: 'Komut, yer tutucu içermeyen bir program adıyla veya mutlak bir yolla başlamalıdır.',
    params_quote: 'Komuttaki bir tırnak kapatılmamış.',
    params_files: '%S tek başına bir sözcük olmalıdır.',
    too_long: 'Komut çok fazla sözcük içeriyor.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Lütfen önce işaretlenmiş kuralları düzeltin.',
  help: 'Yardım',
  cancel: 'İptal',
  save: 'Kaydet',
  saveFailed: (reason: string) => `Kaydedilemedi: ${reason}`,
  loadFailed: (reason: string) => `Çift tıklama eylemleri yüklenemedi: ${reason}`,
  confirmTitle: 'Komut çalıştırılsın mı?',
  confirmRun: 'Çalıştır',
  started: (command: string, name: string) => `${command} başlatıldı, dosya: ${name}`,
  menuRun: (command: string) => `Çalıştır: ${command}`,
  helpContent: {
    title: 'Yardım: çift tıklama eylemleri',
    close: 'Kapat',
    howHeading: 'Nasıl çalışır',
    how: 'Bir dosyaya çift tıklandığında kurallar yukarıdan aşağıya denetlenir. Aynı tuşların basılı olduğu ve deseni eşleşen ilk kural, dosyayı açmak yerine kendi komutunu çalıştırır. Hiçbiri eşleşmezse dosya her zamanki gibi açılır – bir tuş basılı olsa bile. Klasörler, arşivler, sunucu klasörleri ve yinelenenler görünümü bundan hiçbir zaman etkilenmez; Enter ise dosyayı her zaman normal şekilde açar.',
    fieldsHeading: 'Alanlar',
    fields: [
      {
        term: 'Tetikleyici',
        text: 'Kuralı harekete geçiren şey. Şimdilik bu, çift tıklamadır.',
      },
      {
        term: 'Basılı tuşlar',
        text: 'Çift tıklama sırasında basılı olması gereken tuşlar – tam olarak bunlar: Shift+çift tıklama kuralı düz çift tıklamada çalışmaz, tuşsuz bir kural da Shift+çift tıklamada çalışmaz. macOS’teki ⌘, Windows ve Linux’ta Ctrl tuşudur. macOS’te Ctrl bağlam menüsünü açtığı için sunulmaz. Bazı Linux masaüstleri Alt+sürükleme ile pencereyi taşır; orada Alt+çift tıklama uygulamaya ulaşmayabilir.',
      },
      {
        term: 'Dosya deseni',
        text: 'Dosya adıyla karşılaştırılır: * herhangi bir metin, ? tek bir karakter yerine geçer. Birden çok desen: *.js;*.mjs. Büyük ve küçük harf fark etmez.',
      },
      {
        term: 'Çalıştırmadan önce sor',
        text: 'Önce komutu ve dosyayı gösterir. Orada Enter, İptal anlamına gelir: komut yalnızca kırmızı düğmeyle çalışır.',
      },
      {
        term: 'Terminal penceresinde çalıştır',
        text: 'Terminal’i (macOS), cmd’yi (Windows) veya terminal programınızı (Linux; önce $TERMINAL denenir) açar. Çıktıyı görür ve soruları yanıtlayabilirsiniz; ardından pencere, dosyanın klasöründe bir komut istemiyle açık kalır. Bu seçenek olmadan program görünmeden çalışır ve yalnızca başlatılamadığında bildirilir.',
      },
      {
        term: 'Komut',
        text: 'Önce program, ardından bağımsız değişkenleri. Program, PATH içinde bulunan bir ad veya tam bir yoldur; ~ ana klasörünüzdür. Komut, dosyanın klasöründe çalışır.',
      },
    ],
    placeholdersHeading: 'Yer tutucular',
    placeholdersIntro:
      '/home/marc/docs/report final.js dosyası ve diğer panelde /backup klasörü için:',
    placeholders: [
      'Dosyanın adı',
      'Tam yol',
      'Uzantısız ad',
      'Noktasız uzantı',
      'Dosyanın klasörü',
      'Diğer panelin klasörü',
      'Yüzde işareti',
    ],
    placeholdersNote:
      'Boşluk içeren bir ad tek bir bağımsız değişken olarak kalır, bu yüzden tırnak gerekmez.',
    examplesHeading: 'Örnekler',
    examples: [
      'Bir betik çalıştırır; terminal penceresiyle ne yazdığını görürsünüz.',
      'Dosyadan sonra sabit bir bağımsız değişken.',
      'Dosyanın yanında report final.mp3 dosyasını oluşturur.',
      'Dosyayı diğer panele kopyalar.',
    ],
    limitsHeading: 'Sınırlar',
    keysHeading: 'Basılı tuşlar',
    keysExample:
      'Örnek: *.js için iki kural – Shift+çift tıklama, node %N komutunu terminal penceresinde çalıştırır; ⌘/Ctrl+çift tıklama ise code %N komutunu çalıştırır. Tuşsuz çift tıklamanın kuralı yoktur ve dosyayı her zamanki gibi açar.',
    keysNote:
      '⌘/Ctrl veya Shift ile tıklamak dosyaları işaretler. Çift tıklamayı bir kural üstlendiğinde işaretler ilk tıklamadan önceki hâline geri döner – kısa bir an görünebilirler.',
    limits:
      'Komutlar kabuk üzerinden çalışmaz, bu yüzden |, && ve > düz metin olarak aktarılır. Bunlar için küçük bir betik yazın ve o betiği çalıştırın. Çift tırnaklar birden çok sözcüğü tek bir bağımsız değişkende toplar. Windows’ta çift tırnak bir terminal penceresine aktarılamaz.',
  },
};
