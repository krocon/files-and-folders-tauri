import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Cilësimet',
  search: 'Kërko te cilësimet',
  searchPlaceholder: 'Kërko te cilësimet…',
  categories: 'Kategoritë',
  results: (n: number) => (n === 1 ? 'U gjet 1 cilësim' : `U gjetën ${n} cilësime`),
  noResults: 'Asnjë cilësim nuk përputhet.',
  resetSection: 'Rivendos seksionin',
  resetSectionOf: (name: string) => `Rivendos seksionin ${name}`,
  close: 'Mbyll',
  changed: 'ndryshuar',
  restart: 'Zbatohet në nisjen tjetër.',
  newTabs: 'Zbatohet për skedat e reja.',
  cat: {
    general: 'Të përgjithshme',
    view: 'Pamja',
    behavior: 'Sjellja',
    shell: 'Shell',
    palette: 'Paleta dhe indeksi',
    mcp: 'MCP (agjentë IA)',
    keyboard: 'Tastiera',
    tools: 'Mjetet',
    customize: 'Butonat dhe llojet e skedarëve',
    data: 'Të dhënat',
  },
  items: {
    'general.language': {
      label: 'Gjuha',
      help: 'Gjuha e ndërfaqes; datat dhe numrat e ndjekin atë.',
      keywords: 'gjuha shqip language locale deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Në nisje',
      help: 'Çfarë shfaqin të dy panelet kur niset aplikacioni.',
      keywords: 'nisje fillim dosje sesion skeda dosja personale',
    },
    'general.checkForUpdates': {
      label: 'Kontrollo automatikisht për përditësime',
      help: 'Një herë në ditë dërgon një kërkesë te GitHub (pa të dhëna personale) dhe shfaq një njoftim kur publikohet një version më i ri.',
      keywords: 'përditësim version i ri publikim github internet rrjet update',
    },
    'general.diskAccessHint': {
      label: 'Njoftim për qasjen e plotë në disk (macOS)',
      help: 'Shfaq një njoftim për sa kohë macOS pyet ende veçmas për çdo dosje të mbrojtur. Njoftimi të çon te çelësi në System Settings.',
      keywords: 'qasje e plotë në disk full disk access leje privatësi macos dokumente lejo pyetje',
    },
    'view.sizeFormat': {
      label: 'Madhësitë e skedarëve',
      help: 'Binare (1 KB = 1024 bajte), dhjetore (1 kB = 1000 bajte) ose bajte të sakta.',
      keywords: 'madhësi bajte kb mb njësi',
    },
    'view.dateFormat': {
      label: 'Formati i datës',
      help: 'Si në gjuhën tuaj, ose vit-muaj-ditë me orën (si në versionin e vjetër).',
      keywords: 'data ora koha iso format',
    },
    'view.density': {
      label: 'Lartësia e rreshtave',
      help: 'E ngjeshur 24 px, normale 30 px, e gjerë 34 px (si në versionin e vjetër).',
      keywords: 'dendësi kompakte e ngjeshur rresht lartësi',
    },
    'view.sizeBars': {
      label: 'Shiritat e madhësisë në listë',
      help: 'Një shirit i zbehtë pas çdo madhësie, që rritet nga e djathta: elementi më i madh i shfaqur e mbush kolonën, të tjerët në përpjesëtim. Dosjet përfshihen sapo të dihet madhësia e tyre.',
      keywords: 'madhësi shirit shirita grafik përpjesëtim më i madhi kolonë',
    },
    'view.downloadRows': {
      label: 'Shfaq shkarkimet si skedari që do të bëhen',
      help: 'Ndërsa „Shkarko nga URL-të“ po shkruan një skedar, lista shfaq një rresht me emrin e tij të ardhshëm dhe ecurinë – me shkronja të pjerrëta, nuk mund të shënohet ose të përdoret. Joaktiv: lista shfaq skedarët .part dhe .ytdl të yt-dlp siç janë.',
      keywords: 'shkarkim url yt-dlp part ytdl ecuri shirit vendmbajtës download',
    },
    'view.folderBrackets': {
      label: 'Dosjet në kllapa',
      help: 'I shfaq dosjet si [Emri] (versioni i vjetër).',
      keywords: 'dosje kllapa emër',
    },
    'view.hideExtension': {
      label: 'Emrat pa prapashtesë',
      help: 'Prapashtesa mbetet e dukshme në kolonën Prap.',
      keywords: 'prapashtesë zgjerim emër',
    },
    'view.showHidden': {
      label: 'Shfaq skedarët e fshehur',
      help: 'Parazgjedhja për skedat e reja; ndërrimi (Ctrl+H / ⌘⇧.) ndryshon skedën aktuale.',
      keywords: 'të fshehur skedarë me pikë',
    },
    'view.menuBar': {
      label: 'Shiriti i menysë',
      help: 'Windows dhe Linux; kur është joaktiv, shiriti i menysë shfaqet vetëm ndërsa e përdorni (Alt+M).',
      keywords: 'meny shirit',
    },
    'view.dialogKeys': {
      label: 'Shkurtoret në butonat e dialogëve',
      help: 'Tasti: shkurtorja pas etiketës (⌘D, Enter, Esc). Shkronja e nënvizuar: Alt (⌥ në Mac) + shkronja e nënvizuar, e zgjedhur nga etiketa në gjuhën aktuale; Enter dhe Esc vazhdojnë të funksionojnë, butonat e pakthyeshëm e mbajnë tastin e tyre.',
      keywords: 'dialog buton shkurtore tast shkronjë nënvizuar alt mnemonik',
    },
    'view.columns': {
      label: 'Kolonat e listës së skedarëve',
      help: 'Cilat kolona shfaq lista dhe me çfarë radhe, për të dy panelet dhe të gjitha skedat. Gjithashtu: klikim i djathtë mbi kreun e kolonave, menyja Pamja → Kolonat. Gjerësitë ruhen për çdo skedë.',
      keywords: 'kolona krijuar qasja leje atribute lloji radhë fshih shfaq',
    },
    'view.thumbnailSize': {
      label: 'Pamja me miniatura: madhësia e pllakave',
      help: 'Gjerësia e një pllake në piksele (64–320) në pamjen me miniatura të një skede (Pamja → Pamja me miniatura).',
      keywords: 'miniatura pllaka madhësi imazhe foto pamje paraprake mënyra e pamjes',
    },
    'keyboard.layout': {
      label: 'Struktura e tastierës',
      help: 'Etiketat e tasteve në dialogun „Shkurtoret e tastierës“. Automatik: zbulohet nga tastet që shtypni. Nëse tastiera e vizatuar ka etiketa të gabuara, zgjidhni këtu strukturën tuaj.',
      keywords: 'tastierë strukturë qwerty qwertz taste etiketa',
    },
    'keyboard.showMap': {
      label: 'Shfaq tastierën në dialogun e shkurtoreve',
      help: 'Një tastierë e vizatuar mbi listë tregon çfarë bën çdo tast. Kërkon një dritare prej të paktën 1000 × 700 pikselesh.',
      keywords: 'tastierë vizatim hartë taste shkurtore',
    },
    'folderMenu.recentOrder': {
      label: 'Dosjet e fundit në menynë e dosjeve ▾',
      help: 'Alfabetike (dosjet e të njëjtit vend qëndrojnë bashkë) ose më të fundit të parat.',
      keywords: 'dosje meny të fundit historik radhë renditje',
    },
    'behavior.deleteToTrash': {
      label: 'Fshirja zhvendos në kosh',
      help: 'Joaktiv: Fshi (F8) fshin përgjithmonë – gjithmonë pasi të pyesë.',
      keywords: 'fshi fshirje kosh koshi i riciklimit përgjithmonë',
    },
    'behavior.confirmTrash': {
      label: 'Pyet para zhvendosjes në kosh',
      help: 'Para fshirjes përgjithmonë pyetet gjithmonë.',
      keywords: 'konfirmim pyetje fshi kosh',
    },
    'behavior.doubleClick': {
      label: 'Klikimi i dyfishtë mbi një skedar',
      help: 'Dosjet hapen gjithmonë.',
      keywords: 'klikim i dyfishtë mi hap shiko',
    },
    'behavior.spaceCalcSize': {
      label: 'Space llogarit madhësitë e dosjeve',
      help: 'Shënimi i një dosjeje me Space llogarit edhe madhësinë e saj.',
      keywords: 'space hapësirë shëno dosje madhësi',
    },
    'behavior.propertiesAutoCount': {
      label: 'Numëro automatikisht te Vetitë',
      help: 'Vetitë e një dosjeje i numërojnë menjëherë skedarët, nëndosjet dhe madhësinë e saj. Joaktiv: vetëm pas „Llogarit“.',
      keywords: 'veti dosje madhësi numëro skedarë nëndosje llogarit automatik',
    },
    'behavior.rememberFolders': {
      label: 'Mbaj mend kursorin dhe shënimet për çdo dosje',
      help: 'Çdo skedë mban mend kursorin, shënimet dhe pozicionin e rrëshqitjes për 50 dosjet e saj të fundit, edhe pas rinisjes (folder-memory.json). Çaktivizimi e harron atë që ishte ruajtur.',
      keywords: 'mbaj mend kursor shënime përzgjedhje dosje rinisje memorie historik',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Hiq shënimet kur ndërrohet dosja',
      help: 'Hyrja në një dosje – një nivel lart ose poshtë, prapa/përpara ose një shteg i ri – nis pa shënime, edhe kur ktheheni. Kursori dhe pozicioni i rrëshqitjes mbahen mend gjithsesi; ndërrimi i skedave dhe rinisja i ruajnë shënimet.',
      keywords: 'hiq shënime përzgjedhje lundrim dosje lart poshtë prapa',
    },
    'diskUsage.sizeMode': {
      label: 'Përdorimi i diskut: madhësitë',
      help: '„Në disk“ numëron blloqet që zë një skedar (skedarët e rrallë dhe ata në re zënë pak); madhësia është ajo që raporton skedari. Zbatohet për skanimet e reja.',
      keywords: 'përdorimi i diskut hapësirë zënë madhësi blloqe',
    },
    'diskUsage.crossFilesystems': {
      label: 'Përdorimi i diskut: skano edhe disqet e tjera brenda',
      help: 'Joaktiv: disqet e montuara brenda dosjes së skanuar shfaqen, por nuk skanohen.',
      keywords: 'përdorimi i diskut montim disk vëllim rrjet sistem skedarësh',
    },
    'diskUsage.chart': {
      label: 'Përdorimi i diskut: grafiku',
      help: 'Unazat tregojnë nivelet e dosjeve, pllakat tregojnë më mirë skedarët e mëdhenj thellë brenda.',
      keywords: 'përdorimi i diskut grafik sunburst treemap unaza pllaka',
    },
    'watch.pollNetwork': {
      label: 'Mbikëqyr disqet e rrjetit me kontrolle periodike',
      help: 'Disqet e rrjetit nuk dërgojnë njoftime për ndryshimet; kontrolli periodik i rifreskon çdo disa sekonda (më shumë ngarkesë).',
      keywords: 'mbikëqyr rifresko rrjet nfs smb polling',
    },
    'shell.enabled': {
      label: 'Shiriti i shell-it',
      help: 'Rreshti i komandave mbi butonat (Shift+F11). Ekzekuton vetëm atë që shkruani dhe konfirmoni me Enter.',
      keywords: 'shell rresht komandash terminal konsolë cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programet nga shell-i i hyrjes',
      help: 'Lexon PATH-in dhe gjuhën nga shell-i juaj i hyrjes, në mënyrë që të gjenden programet nga Homebrew, nvm, pnpm ose cargo. „Me .zshrc/.bashrc“ lexon edhe skedarin e nisjes interaktive, ku shumë mjete e zgjerojnë PATH-in; „Shell-i i hyrjes“ lexon vetëm .zprofile/.bash_profile – atëherë vendoseni PATH-in atje.',
      keywords: 'path homebrew brew mjedis hyrje profil login zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell-i në Windows',
      help: 'cmd.exe si te Total Commander, ose PowerShell (pwsh nëse është i instaluar).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminali',
      help: 'Fusha e terminalit në fund të dritares (Mod+J): shell-e të vërteta me skeda. Te një shell arrin vetëm ajo që shkruani aty. Importimi i cilësimeve nuk e ndryshon kurrë këtë çelës.',
      keywords: 'terminal konsolë pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Madhësia e fontit të terminalit',
      help: 'Në piksele.',
      keywords: 'terminal font shkronja madhësi',
    },
    'terminal.scrollback': {
      label: 'Rreshtat e ruajtur të terminalit',
      help: 'Sa rreshta të daljes ruan një terminal për t’u kthyer prapa dhe për të kërkuar.',
      keywords: 'terminal rrëshqitje prapa historik rreshta',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Shkarko nga URL-të)',
      help: 'Shtegu i plotë i programit yt-dlp. Bosh: kërkohet në PATH-in e shell-it tuaj të hyrjes dhe në vendet e zakonshme (Homebrew …). Aplikacioni nuk e shkarkon dhe nuk e përditëson kurrë yt-dlp.',
      keywords: 'shkarko url yt-dlp youtube video audio program shteg',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Shkarko nga URL-të)',
      help: 'Shtegu i plotë i ffmpeg (ffprobe pritet të jetë pranë tij). Bosh: kërkohet. Nevojitet për vetëm audio, për kontejnerët mp4/mkv dhe për integrimin.',
      keywords: 'shkarko ffmpeg ffprobe bashko audio mp3 program shteg',
    },
    'download.jsRuntimePath': {
      label: 'Mjedisi JavaScript (Shkarko nga URL-të)',
      help: 'Shtegu i plotë i deno ose node. Bosh: kërkohet (së pari deno). YouTube kërkon një.',
      keywords: 'shkarko deno node javascript mjedis youtube program shteg',
    },
    'metadata.exiftoolPath': {
      label: 'Programi ExifTool',
      help: 'Shtegu i plotë i programit exiftool. Bosh: kërkohet në PATH-in e shell-it tuaj të hyrjes dhe në vendet e zakonshme (Homebrew …). Përdoret vetëm për të lexuar metadata; aplikacioni nuk e përditëson kurrë.',
      keywords: 'metadata exif exiftool foto muzikë etiketa program shteg',
    },
    'search.recent': {
      label: 'Kërkimet e fundit',
      help: '10 kërkimet e fundit ruhen edhe pas rinisjes.',
      keywords: 'kërko gjej historik të fundit',
    },
    'search.templates': {
      label: 'Shabllonet tuaja të kërkimit',
      help: 'Shabllonet e ruajtura te dialogu i kërkimit (deri në 50); të veçantat fshijini atje.',
      keywords: 'kërko gjej shabllon i vetë',
    },
    'selectIf.templates': {
      label: 'Shabllonet tuaja „Shëno nëse“',
      help: 'Shabllonet e ruajtura te dialogu „Shëno nëse…“ (deri në 50); të veçantat fshijini atje.',
      keywords: 'shëno nëse select if shoqërues shabllon i vetë',
    },
    'dialogs.recent': {
      label: 'Të dhënat e fundit të dialogëve të mjeteve',
      help: 'Shëno nëse, Grupo skedarët, Pastro dosjet, Krijo disa dosje dhe Krijo shuma kontrolli hapen me vlerat e përdorimit të fundit.',
      keywords: 'mbaj mend vlera të fundit dialog shëno nëse grupo pastro dosje krijo shabllon',
    },
    'palette.index': {
      label: 'Indeksi i emrave për paletën',
      help: 'Emrat, madhësitë dhe datat e elementeve nën dosjet e kërkimit, i ndërtuar në sfond dhe i mbajtur i përditësuar – vetëm në memorie, kurrë në disk, pa përmbajtje skedarësh. Joaktiv: paleta i kërkon dosjet drejtpërdrejt (më ngadalë).',
      keywords: 'paletë indeks kërko gjej skedarë gjithçka hap shpejt',
    },
    'palette.roots': {
      label: 'Dosjet e kërkimit',
      help: 'Një dosje për rresht; bosh = dosja personale. Dosjet e serverëve dhe të arkivave kërkohen vetëm kur renditen këtu (drejtpërdrejt, pa indeks).',
      keywords: 'paletë indeks rrënjë dosje kërko ku',
    },
    'palette.excludes': {
      label: 'Emrat që kapërcehen',
      help: 'Emra ose modele të ndara me „;“ – skedarët dhe dosjet e tilla nuk indeksohen dhe nuk kërkohen (p.sh. node_modules; .git; *.tmp).',
      keywords: 'paletë indeks përjashto kapërce shpërfill node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memoria e indeksit (MB)',
      help: 'Kufiri i sipërm i indeksit në memorie (rreth 50 MB për një milion elemente). Kur është plot, pjesa tjetër kërkohet drejtpërdrejt.',
      keywords: 'paletë indeks memorie ram kufi madhësi megabajt',
    },
    'palette.includeHidden': {
      label: 'Elementet e fshehura në paletë',
      help: 'Indeksohen dhe gjenden edhe skedarët me pikë dhe dosjet e fshehura.',
      keywords: 'paletë të fshehur skedarë me pikë indeks',
    },
    'palette.systemSearch': {
      label: 'Përdor kërkimin e sistemit',
      help: 'Pyet edhe Spotlight (macOS) ose plocate/locate (Linux); çdo rezultat kontrollohet. Nuk është i disponueshëm në Windows.',
      keywords: 'paletë spotlight mdfind locate plocate kërkim sistemi',
    },
    'palette.maxHits': {
      label: 'Rezultate për kërkesë',
      help: 'Të shumtën kaq skedarë dhe dosje për kërkesë (memoria për kërkesë mbetet e vogël).',
      keywords: 'paletë rezultate kufi numër',
    },
    'mcp.enabled': {
      label: 'Lejo agjentët IA të punojnë me këtë aplikacion (MCP)',
      help: 'Joaktiv: asgjë nuk dëgjon. Aktiv: një klient MCP në këtë kompjuter (Claude Desktop, Claude Code) mund t’i shohë panelet, të kërkojë në dosjet e lejuara dhe të propozojë veprime me skedarë – për çdo klient të ri pyeteni, dhe asgjë nuk ndryshohet pa konfirmimin tuaj në këtë dritare.',
      keywords: 'mcp model context protocol ia ai agjent claude asistent ndërfaqe socket',
    },
    'mcp.allowContent': {
      label: 'Lejo përmbajtjen e skedarëve',
      help: 'Agjentët mund të lexojnë skedarë teksti (deri në 256 KiB secili) dhe të kërkojnë brenda skedarëve. Joaktiv: vetëm emra, madhësi dhe data. Skedarët që zakonisht mbajnë kredenciale (.ssh, .env …) nuk lexohen kurrë.',
      keywords: 'mcp përmbajtje lexo tekst privatësi',
    },
    'mcp.roots': {
      label: 'Dosjet që mund të shohin agjentët',
      help: 'Një dosje për rresht; bosh = dosja juaj personale. Çdo gjë jashtë tyre refuzohet – edhe përmes një lidhjeje. Dosjet e këtij aplikacioni (cilësimet, lidhjet) nuk janë kurrë të dukshme.',
      keywords: 'mcp rrënjë dosje fushë të lejuara',
    },
    'mcp.clients': {
      label: 'Klientët e lejuar gjithmonë',
      help: 'Emrat për të cilët jeni përgjigjur „Lejo gjithmonë“, një për rresht. Fshini një rresht për ta tërhequr lejen: klienti shkëputet dhe për të pyeteni përsëri.',
      keywords: 'mcp klientë çiftim gjithmonë tërhiq',
    },
    'imageOverview.tileSize': {
      label: 'Përmbledhja e imazheve: madhësia e pllakave',
      help: 'Gjerësia e një pllake në piksele (96–640); edhe me rrëshqitësin, Mod+= / Mod+- dhe Mod+rrota e miut.',
      keywords: 'përmbledhje imazhe miniatura pllaka madhësi foto',
    },
    'imageOverview.sort': {
      label: 'Përmbledhja e imazheve: renditja',
      help: 'Renditja e imazheve në përmbledhjen e imazheve (Mod+Shift+I).',
      keywords: 'përmbledhje imazhe renditje radhë foto',
    },
    'imageOverview.tree': {
      label: 'Përmbledhja e imazheve: pema e dosjeve',
      help: 'Shfaq dosjen dhe nëndosjet e saj në të majtë të imazheve.',
      keywords: 'përmbledhje imazhe pemë dosje',
    },
    'imageOverview.treeWidth': {
      label: 'Përmbledhja e imazheve: gjerësia e pemës',
      help: 'Në piksele; edhe duke zvarritur skajin e saj.',
      keywords: 'përmbledhje imazhe pemë gjerësi',
    },
    'imageOverview.largeMode': {
      label: 'Përmbledhja e imazheve: pamja e madhe',
      help: 'Ku e shfaq një imazh klikimi i dyfishtë; F e ndërron ndërsa imazhi është i shfaqur.',
      keywords: 'përmbledhje imazhe pamje e madhe ekran i plotë dritare',
    },
  },
  values: {
    auto: 'Automatik',
    system: 'Sistemi',
    session: 'Rikthe skedat',
    home: 'Dosja personale',
    binary: 'Binare (KB)',
    decimal: 'Dhjetore (kB)',
    bytes: 'Bajte',
    locale: 'Formati i gjuhës',
    iso: 'vvvv-mm-dd oo:mm',
    condensed: 'E ngjeshur',
    normal: 'Normale',
    spacious: 'E gjerë',
    open: 'Hap me aplikacionin e parazgjedhur',
    download: 'Shkarko',
    view: 'Shiko (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Joaktiv',
    login: 'Shell-i i hyrjes (.zprofile)',
    loginInteractive: 'Shell-i i hyrjes me .zshrc/.bashrc',
    allocated: 'Në disk',
    logical: 'Madhësia',
    sunburst: 'Unaza',
    treemap: 'Pllaka',
    alpha: 'Alfabetike',
    recent: 'Më të fundit të parat',
    window: 'Në dritare',
    screen: 'Gjithë ekrani',
    name: 'Emri',
    date: 'Data',
    size: 'Madhësia',
    keycap: 'Tasti',
    underline: 'Shkronja e nënvizuar',
    type: 'Lloji',
  } as Readonly<Record<string, string>>,
  on: 'Aktiv',
  clearRecent: 'Pastro',
  shellIntro:
    'Historiku i shell-it ruhet në shell-history.json në dosjen e aplikacionit (100 komanda).',
  mcpIntro:
    'MCP i lejon një agjenti IA të punojë me aplikacionin e hapur: ai sheh atë që shihni ju dhe propozon; ju konfirmoni. Nuk ka mjet për shell-in, për hapjen e skedarëve, për fjalëkalimet ose për lidhjen me serverë.',
  mcpSetup:
    'Konfiguroni klientin me komandën e këtij aplikacioni dhe argumentin --mcp (docs/mcp.md). Mund të lidhen vetëm programe të llogarisë suaj në këtë kompjuter.',
  mcpShowLog: 'Lidhjet dhe regjistri…',
  paletteIntro:
    'Paleta e komandave (Mod+Shift+P) gjen veprime, dosje dhe skedarë. Indeksi jeton vetëm në memorie dhe zhduket bashkë me aplikacionin.',
  indexState: {
    off: 'Indeksi është joaktiv.',
    waiting: 'Indeksi nis pas pak.',
    building: 'Indeksi po ndërtohet…',
    ready: 'Indeksi është gati.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} elemente, ${mb} nga ${max} MB, i ndërtuar për ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'U arrit kufiri i memories: jo çdo element është në indeks.',
  indexProblems: (list: readonly string[]) =>
    `U lanë jashtë (jo dosje ose model i përdorshëm): ${list.join(', ')}`,
  indexWakesDisks:
    'Ndërtimi i indeksit lexon çdo dosje dhe i zgjon disqet në gjumë. Pa të paleta kërkon drejtpërdrejt dhe gjen më pak.',
  indexNotWatching: 'Ndryshimet nuk mbikëqyren (tepër shumë dosje) – indeksi rinovohet çdo orë.',
  rebuildIndex: 'Ndërto përsëri',
  clearIndex: 'Hiq nga memoria',
  linesPlaceholder: 'Një për rresht',
  clearShellHistory: 'Pastro historikun e shell-it',
  shellHistoryCleared: 'Historiku i shell-it u pastrua.',
  recentCount: (n: number) =>
    n === 1 ? '1 kërkim i mbajtur mend' : `${n} kërkime të mbajtura mend`,
  templateCount: (n: number) => (n === 1 ? '1 shabllon i ruajtur' : `${n} shabllone të ruajtura`),
  dialogCount: (n: number) =>
    n === 1 ? '1 dialog i mbajtur mend' : `${n} dialogë të mbajtur mend`,
  keyboardIntro: 'Shkurtoret për çdo veprim; ndryshimet tuaja ruhen në keymap.json.',
  editShortcuts: 'Redakto shkurtoret…',
  resetShortcuts: 'Rivendos të gjitha shkurtoret',
  overridden: (n: number) => (n === 1 ? '1 veprim i ndryshuar' : `${n} veprime të ndryshuara`),
  conflicts: (n: number) =>
    n === 0 ? 'Nuk ka konflikte.' : n === 1 ? '1 konflikt:' : `${n} konflikte:`,
  toolsIntro: 'Mjetet e jashtme konfigurohen në tools.json (pa shell, me lista argumentesh).',
  editTools: 'Konfigurimi i mjeteve…',
  toolCount: (n: number) => (n === 1 ? '1 mjet' : `${n} mjete`),
  customizeIntro:
    'Butonat e shiritit të poshtëm (buttons.json) dhe llojet e skedarëve për ikonat dhe shënimin (filetypes.json).',
  editButtons: 'Konfigurimi i butonave…',
  editFileTypes: 'Llojet e skedarëve…',
  editColumns: 'Kolonat…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Butonat: të integruar.'
      : n === 1
        ? 'Butonat: 1 grup i ndryshuar.'
        : `Butonat: ${n} grupe të ndryshuara.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Llojet e skedarëve: ${n === 1 ? '1 kategori' : `${n} kategori`}${own ? ' (tuajat)' : ' (të integruara)'}.`,
  dataIntro:
    'Gjithçka në një skedar: cilësimet, shkurtoret, skemat e ngjyrave, shabllonet e riemërtimit, mjetet, butonat, llojet e skedarëve.',
  exportTo: 'Eksporto në dosjen',
  export: 'Eksporto',
  exported: (path: string) => `U eksportua në ${path}`,
  importFrom: 'Importo skedarin',
  import: 'Importo',
  importParts: 'Importo',
  parts: {
    settings: 'Cilësimet',
    keymap: 'Shkurtoret',
    themes: 'Skemat e ngjyrave',
    renamePresets: 'Shabllonet e riemërtimit',
    tools: 'Mjetet',
    buttons: 'Butonat',
    fileTypes: 'Llojet e skedarëve',
    starter: 'Menyja e nisjes',
    fileActions: 'Veprimet e klikimit të dyfishtë',
    urlDownload: 'Shabllonet e shkarkimit',
    connections: 'Lidhjet me serverët (pa fjalëkalime)',
  },
  toolsWarning:
    'Mjetet, zërat e menysë së nisjes dhe veprimet e klikimit të dyfishtë nisin programe – importojini vetëm nga një skedar që i besoni.',
  imported: (parts: string) => `U importua: ${parts}.`,
  importedNothing: 'Nuk u importua asgjë.',
  skipped: (part: string) => `${part}: mungon ose është e pavlefshme në skedar – u kapërcye.`,
  failed: (part: string, path: string) => `${part}: nuk u shkrua dot (${path}).`,
  resetAll: 'Rivendos të gjitha cilësimet',
  resetAllConfirm:
    'Të rivendosen të gjitha cilësimet te parazgjedhjet? Shkurtoret, skemat e ngjyrave dhe mjetet mbeten.',
  resetAllTitle: 'Rivendos cilësimet',
  resetAllButton: 'Rivendos',
  fileHint: 'Sugjerohen dosja e panelit aktiv dhe skedari nën kursor.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} nuk u ngarkua dot – gjuha mbetet siç është. Ringarkoni faqen ose niseni përsëri aplikacionin.`,
    broken: (path: string | null) =>
      path
        ? `Skedari i cilësimeve ishte i dëmtuar; përdoren parazgjedhjet. Skedari i vjetër u ruajt si ${path}.`
        : 'Skedari i cilësimeve ishte i dëmtuar; përdoren parazgjedhjet dhe ndryshimet nuk ruhen në këtë sesion.',
    unreadable: (path: string | null) =>
      `Skedari i cilësimeve nuk u lexua dot (${path ?? 'settings.json'}); ndryshimet nuk ruhen në këtë sesion.`,
    newer_version: () =>
      'Skedari i cilësimeve vjen nga një version më i ri; përdoret, por nuk mbishkruhet.',
    invalid_value: (key: string | null) =>
      `Cilësimi ${key ?? ''} kishte një vlerë të pavlefshme – u përdor parazgjedhja.`,
    unknown_dropped: (key: string | null) =>
      `Cilësimi i panjohur ${key ?? ''} u hoq (tepër i madh).`,
    not_saved: () => 'Cilësimet nuk ruhen në këtë sesion.',
    other: (code: string) => `Cilësimet: ${code}`,
  },
  saveFailed: (msg: string) => `Cilësimet nuk u ruajtën dot: ${msg}`,
};
