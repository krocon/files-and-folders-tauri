import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Ezarpenak',
  search: 'Bilatu ezarpenak',
  searchPlaceholder: 'Bilatu ezarpenak…',
  categories: 'Kategoriak',
  results: (n: number) => (n === 1 ? 'ezarpen 1 aurkitu da' : `${n} ezarpen aurkitu dira`),
  noResults: 'Ez dago bat datorren ezarpenik.',
  resetSection: 'Berrezarri atala',
  resetSectionOf: (name: string) => `Berrezarri atal hau: ${name}`,
  close: 'Itxi',
  changed: 'aldatuta',
  restart: 'Hurrengo abiaraztean aplikatzen da.',
  newTabs: 'Fitxa berrietan aplikatzen da.',
  cat: {
    general: 'Orokorra',
    view: 'Ikuspegia',
    behavior: 'Portaera',
    shell: 'Shell',
    palette: 'Paleta eta indizea',
    mcp: 'MCP (AA agenteak)',
    keyboard: 'Teklatua',
    tools: 'Tresnak',
    customize: 'Botoiak eta fitxategi motak',
    data: 'Datuak',
  },
  items: {
    'general.language': {
      label: 'Hizkuntza',
      help: 'Erabiltzaile-interfazearen hizkuntza; datek eta zenbakiek hari jarraitzen diote.',
      keywords: 'hizkuntza locale language euskara deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Abiaraztean',
      help: 'Zer erakusten duten bi panelek aplikazioa abiaraztean.',
      keywords: 'abiarazi hasi karpeta saioa fitxak karpeta nagusia start home',
    },
    'general.checkForUpdates': {
      label: 'Bilatu eguneraketak automatikoki',
      help: 'Egunean behin, eskaera bat bidaltzen du GitHub zerbitzura (datu pertsonalik gabe) eta ohar bat erakusten du bertsio berriago bat argitaratzen denean.',
      keywords: 'eguneraketa eguneratu bertsioa argitalpena berria github internet sarea update',
    },
    'general.diskAccessHint': {
      label: 'Disko osorako sarbidearen oharra (macOS)',
      help: 'Ohar bat erakusten du macOS sistemak babestutako karpeta bakoitzeko bereizita galdetzen duen bitartean. Oharrak Sistemaren ezarpenetako etengailura eramaten du.',
      keywords:
        'disko osorako sarbidea baimena pribatutasuna macos dokumentuak baimendu galdera full disk access',
    },
    'view.sizeFormat': {
      label: 'Fitxategien tamainak',
      help: 'Bitarra (1 KB = 1024 byte), hamartarra (1 kB = 1000 byte) edo byte zehatzak.',
      keywords: 'tamaina byte kb mb unitateak size',
    },
    'view.dateFormat': {
      label: 'Data-formatua',
      help: 'Zure hizkuntzan bezala, edo urtea-hilabetea-eguna orduarekin (bertsio zaharrean bezala).',
      keywords: 'data ordua iso formatua date time',
    },
    'view.density': {
      label: 'Errenkaden altuera',
      help: 'Trinkoa 24 px, normala 30 px, zabala 34 px (bertsio zaharrean bezala).',
      keywords: 'dentsitatea trinkoa errenkada lerroa altuera density compact row height',
    },
    'view.sizeBars': {
      label: 'Tamaina-barrak zerrendan',
      help: 'Barra leun bat tamaina bakoitzaren atzean, eskuinetik hazten dena: erakutsitako sarrerarik handienak zutabea betetzen du, besteek proportzioan. Karpetek haien tamaina ezagutzen denean hartzen dute parte.',
      keywords: 'tamaina barra barrak diagrama proportzioa handiena zutabea size bar chart',
    },
    'view.downloadRows': {
      label: 'Erakutsi deskargak izango diren fitxategi gisa',
      help: '“Deskargatu URLetatik” fitxategi bat idazten ari den bitartean, zerrendak errenkada bakar bat erakusten du haren etorkizuneko izenarekin eta aurrerapenarekin – letra etzanez, eta ezin da markatu edo erabili. Desaktibatuta: zerrendak yt-dlp programaren .part eta .ytdl fitxategiak dauden bezala erakusten ditu.',
      keywords: 'deskarga url yt-dlp part ytdl aurrerapena barra download progress',
    },
    'view.folderBrackets': {
      label: 'Karpetak kortxete artean',
      help: 'Karpetak [Izena] gisa erakusten ditu (bertsio zaharra).',
      keywords: 'karpeta kortxeteak izena folder brackets',
    },
    'view.hideExtension': {
      label: 'Izenak luzapenik gabe',
      help: 'Luzapena ikusgai geratzen da Luz. zutabean.',
      keywords: 'luzapena atzizkia izena extension',
    },
    'view.showHidden': {
      label: 'Erakutsi ezkutuko fitxategiak',
      help: 'Fitxa berrietarako lehenetsia; txandakatzeak (Ctrl+H / ⌘⇧.) uneko fitxa aldatzen du.',
      keywords: 'ezkutuko puntua fitxategiak hidden dot files',
    },
    'view.menuBar': {
      label: 'Menu-barra',
      help: 'Windows eta Linux; hura gabe, menu-barra erabiltzen duzun bitartean agertzen da (Alt+M).',
      keywords: 'menua barra menu bar',
    },
    'view.dialogKeys': {
      label: 'Laster-teklak elkarrizketa-koadroetako botoietan',
      help: 'Tekla-kapa: laster-tekla etiketaren ondoren (⌘D, Enter, Esc). Azpimarratutako letra: Alt (⌥ Mac-ean) + azpimarratutako letra, uneko hizkuntzako etiketatik aukeratua; Enter eta Esc teklek funtzionatzen jarraitzen dute, eta atzera bueltarik ez duten botoiek tekla-kapa mantentzen dute.',
      keywords:
        'elkarrizketa-koadroa botoia laster-tekla tekla letra azpimarratu alt dialog shortcut',
    },
    'view.columns': {
      label: 'Fitxategi-zerrendaren zutabeak',
      help: 'Zein zutabe erakusten dituen zerrendak eta zein ordenatan, bi paneletan eta fitxa guztietan. Hemen ere bai: eskuineko klika zutabe-goiburuan, Ikusi menua → Zutabeak. Zabalerak fitxa bakoitzeko gordetzen dira.',
      keywords:
        'zutabeak sortze-data atzipena baimenak atributuak mota ordena ezkutatu erakutsi columns',
    },
    'view.thumbnailSize': {
      label: 'Miniaturen ikuspegia: lauzen tamaina',
      help: 'Lauza baten zabalera pixeletan (64–320) fitxa baten miniaturen ikuspegian (Ikusi → Miniaturen ikuspegia).',
      keywords: 'miniaturak lauzak tamaina irudiak argazkiak aurrebista ikuspegia thumbnails',
    },
    'keyboard.layout': {
      label: 'Teklatuaren diseinua',
      help: 'Teklen etiketak “Laster-teklak” elkarrizketa-koadroan. Automatikoa: sakatzen dituzun tekletatik ondorioztatzen da. Marraztutako teklatuak etiketa okerrak baditu, aukeratu hemen zure diseinua.',
      keywords: 'teklatua diseinua banaketa qwerty qwertz teklak etiketak keyboard layout',
    },
    'keyboard.showMap': {
      label: 'Erakutsi teklatua laster-teklen elkarrizketa-koadroan',
      help: 'Zerrendaren gainean marraztutako teklatu batek tekla bakoitzak zer egiten duen erakusten du. Gutxienez 1000 × 700 pixeleko leihoa behar du.',
      keywords: 'teklatua marrazkia mapa teklak laster-teklak keyboard shortcuts',
    },
    'folderMenu.recentOrder': {
      label: 'Azken karpetak ▾ karpeten menuan',
      help: 'Alfabetikoa (leku bereko karpetak elkarrekin daude) edo berrienak lehenik.',
      keywords: 'karpeta menua azkenak historia ordena recent',
    },
    'behavior.deleteToTrash': {
      label: 'Ezabatzean, eraman zakarrontzira',
      help: 'Desaktibatuta: Ezabatu (F8) ekintzak betiko ezabatzen du – beti galdetuta.',
      keywords: 'ezabatu zakarrontzia betiko delete trash recycle bin',
    },
    'behavior.confirmTrash': {
      label: 'Galdetu zakarrontzira eraman aurretik',
      help: 'Betiko ezabatzean beti galdetzen da.',
      keywords: 'berretsi galdera ezabatu zakarrontzia confirm delete trash',
    },
    'behavior.doubleClick': {
      label: 'Klik bikoitza fitxategi batean',
      help: 'Karpetak beti ireki egiten dira.',
      keywords: 'klik bikoitza sagua ireki ikusi double click',
    },
    'behavior.spaceCalcSize': {
      label: 'Zuriune-teklak karpeten tamainak kalkulatzen ditu',
      help: 'Karpeta bat zuriune-teklarekin markatzeak haren tamaina ere kalkulatzen du.',
      keywords: 'zuriunea markatu karpeta tamaina space',
    },
    'behavior.propertiesAutoCount': {
      label: 'Zenbatu automatikoki Propietateetan',
      help: 'Karpeta baten propietateek berehala zenbatzen dituzte haren fitxategiak, azpikarpetak eta tamaina. Desaktibatuta: “Kalkulatu” sakatu ondoren bakarrik.',
      keywords:
        'propietateak karpeta tamaina zenbatu fitxategiak azpikarpetak kalkulatu automatikoa properties',
    },
    'behavior.rememberFolders': {
      label: 'Gogoratu kurtsorea eta markak karpeta bakoitzeko',
      help: 'Fitxa bakoitzak azken 50 karpeten kurtsorea, markak eta korritze-posizioa gogoratzen ditu, baita berrabiarazi ondoren ere (folder-memory.json). Desaktibatuz gero, gordetakoa ahaztu egiten da.',
      keywords:
        'gogoratu kurtsorea markak hautapena karpeta berrabiarazi memoria historia remember',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Kendu markak karpetaz aldatzean',
      help: 'Karpeta batean sartzean – maila bat gora edo behera, atzera/aurrera edo bide-izen berri bat – markarik gabe hasten da, baita itzultzen zarenean ere. Kurtsorea eta korritze-posizioa gogoratzen dira oraindik; fitxaz aldatzeak eta berrabiarazteak markak mantentzen dituzte.',
      keywords: 'garbitu kendu markak hautapena nabigatu karpeta gora behera atzera clear',
    },
    'diskUsage.sizeMode': {
      label: 'Disko-erabilera: tamainak',
      help: '“Diskoan” aukerak fitxategi batek hartzen dituen blokeak zenbatzen ditu (fitxategi barreiatuek eta hodeikoek gutxi hartzen dute); tamaina fitxategiak berak adierazten duena da. Eskaneatze berrietan aplikatzen da.',
      keywords: 'disko-erabilera lekua esleituta logikoa tamaina blokeak disk usage',
    },
    'diskUsage.crossFilesystems': {
      label: 'Disko-erabilera: eskaneatu azpiko beste unitateak',
      help: 'Desaktibatuta: eskaneatutako karpetaren barruan muntatutako unitateak erakutsi bai, baina ez dira eskaneatzen.',
      keywords: 'disko-erabilera muntatu unitatea bolumena sarea fitxategi-sistema mount',
    },
    'diskUsage.chart': {
      label: 'Disko-erabilera: diagrama',
      help: 'Eraztunek karpeta-mailak erakusten dituzte; lauzek hobekien erakusten dituzte barru-barruko fitxategi handiak.',
      keywords: 'disko-erabilera diagrama eraztunak lauzak sunburst treemap chart',
    },
    'watch.pollNetwork': {
      label: 'Zaindu sareko unitateak galdeketa bidez',
      help: 'Sareko unitateek ez dute aldaketa-gertaerarik bidaltzen; galdeketak segundo gutxiro freskatzen ditu (karga gehiago).',
      keywords: 'zaindu freskatu sarea nfs smb galdeketa polling watch',
    },
    'shell.enabled': {
      label: 'Shell-barra',
      help: 'Botoien gaineko komando-lerroa (Shift+F11). Zuk idatzi eta Enter teklarekin berresten duzuna bakarrik exekutatzen du.',
      keywords: 'shell komandoa komando-lerroa terminala kontsola cmd gonbita',
    },
    'shell.loginPath': {
      label: 'Saio-hasierako shell-eko programak',
      help: 'PATH eta hizkuntza zure saio-hasierako shell-etik irakurtzen ditu, Homebrew, nvm, pnpm edo cargo bidezko programak aurkitzeko. “.zshrc/.bashrc barne” aukerak abiarazte-fitxategi interaktiboa ere irakurtzen du, tresna askok hor zabaltzen baitute PATH; “Saio-hasierako shell-a” aukerak .zprofile/.bash_profile bakarrik irakurtzen du – orduan, ezarri PATH hor.',
      keywords: 'path homebrew brew ingurunea login profila zshrc bashrc zprofile saio-hasiera',
    },
    'shell.windowsShell': {
      label: 'Shell-a Windows sisteman',
      help: 'cmd.exe Total Commander programan bezala, edo PowerShell (pwsh, instalatuta badago).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminala',
      help: 'Leihoaren beheko terminal-eremua (Mod+J): benetako shell-ak fitxekin. Han idazten duzuna bakarrik iristen da shell batera. Ezarpenak inportatzeak ez du inoiz etengailu hau aldatzen.',
      keywords: 'terminala kontsola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminalaren letra-tamaina',
      help: 'Pixeletan.',
      keywords: 'terminala letra-tipoa letra-tamaina font size',
    },
    'terminal.scrollback': {
      label: 'Terminalaren historiako lerroak',
      help: 'Irteerako zenbat lerro mantentzen dituen terminalak atzera korritzeko eta bilatzeko.',
      keywords: 'terminala korritu historia lerroak bufferra scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Deskargatu URLetatik)',
      help: 'yt-dlp programaren bide-izen osoa. Hutsik: zure saio-hasierako shell-aren PATH aldagaian eta ohiko lekuetan (Homebrew …) bilatzen da. Aplikazioak ez du inoiz yt-dlp deskargatzen edo eguneratzen.',
      keywords: 'deskarga url yt-dlp youtube bideoa audioa programa bide-izena download',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Deskargatu URLetatik)',
      help: 'ffmpeg programaren bide-izen osoa (ffprobe haren ondoan egotea espero da). Hutsik: bilatu egiten da. Audioa bakarrik, mp4/mkv edukiontziak eta kapsulatzea erabiltzeko behar da.',
      keywords: 'deskarga ffmpeg ffprobe batu audioa mp3 programa bide-izena download',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript exekuzio-ingurunea (Deskargatu URLetatik)',
      help: 'deno edo node programaren bide-izen osoa. Hutsik: bilatu egiten da (deno lehenik). YouTube webguneak bat behar du.',
      keywords: 'deskarga deno node javascript exekuzio-ingurunea runtime youtube programa',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool programa',
      help: 'exiftool programaren bide-izen osoa. Hutsik: zure saio-hasierako shell-aren PATH aldagaian eta ohiko lekuetan (Homebrew …) bilatzen da. Metadatuak irakurtzeko bakarrik erabiltzen da; aplikazioak ez du inoiz eguneratzen.',
      keywords: 'metadatuak exif exiftool argazkia musika etiketak programa bide-izena metadata',
    },
    'search.recent': {
      label: 'Azken bilaketak',
      help: 'Azken 10 bilaketak mantendu egiten dira berrabiarazi ondoren.',
      keywords: 'bilatu bilaketa historia azkenak search recent',
    },
    'search.templates': {
      label: 'Bilaketa-txantiloi propioak',
      help: 'Bilaketaren elkarrizketa-koadroan gordetako txantiloiak (gehienez 50); han banaka ezaba ditzakezu.',
      keywords: 'bilatu bilaketa txantiloia aurrezarpena propioa template',
    },
    'selectIf.templates': {
      label: '“Markatu baldin” txantiloi propioak',
      help: '“Markatu baldin…” elkarrizketa-koadroan gordetako txantiloiak (gehienez 50); han banaka ezaba ditzakezu.',
      keywords: 'markatu baldin baldintza laguntzailea txantiloia aurrezarpena propioa select if',
    },
    'dialogs.recent': {
      label: 'Tresnen elkarrizketa-koadroen azken sarrerak',
      help: 'Markatu baldin, Taldekatu fitxategiak, Garbitu karpetak, Sortu hainbat karpeta eta Sortu kontrol-baturak azken exekuzioko balioekin irekitzen dira.',
      keywords:
        'gogoratu azken sarrerak elkarrizketa-koadroa markatu taldekatu garbitu karpetak txantiloia',
    },
    'palette.index': {
      label: 'Paletaren izen-indizea',
      help: 'Bilaketa-karpeten azpiko sarreren izenak, tamainak eta datak, atzeko planoan eraikiak eta eguneratuta mantenduak – memorian bakarrik, inoiz ez diskoan, fitxategien edukirik gabe. Desaktibatuta: paletak zuzenean bilatzen du karpetetan (motelago).',
      keywords: 'paleta indizea bilatu fitxategiak dena bizkorra ireki index',
    },
    'palette.roots': {
      label: 'Bilaketa-karpetak',
      help: 'Karpeta bat lerro bakoitzeko; hutsik = karpeta nagusia. Zerbitzariko eta artxiboetako karpetetan hemen zerrendatuta daudenean bakarrik bilatzen da (zuzenean, indizerik gabe).',
      keywords: 'paleta indizea erroak karpetak bilatu non',
    },
    'palette.excludes': {
      label: 'Saltatutako izenak',
      help: 'Izenak edo ereduak, “;” bidez bereizita – horrelako fitxategi eta karpetak ez dira indexatzen eta haietan ez da bilatzen (adibidez node_modules; .git; *.tmp).',
      keywords: 'paleta indizea baztertu saltatu node_modules git exclude',
    },
    'palette.maxMemoryMb': {
      label: 'Indizearen memoria (MB)',
      help: 'Memoriako indizearen goiko muga (50 MB inguru milioi bat sarrerako). Betetzean, gainerakoa zuzenean bilatzen da.',
      keywords: 'paleta indizea memoria ram muga tamaina megabyte',
    },
    'palette.includeHidden': {
      label: 'Ezkutuko sarrerak paletan',
      help: 'Puntuz hasitako fitxategiak eta ezkutuko karpetak ere indexatu eta aurkitzen dira.',
      keywords: 'paleta ezkutuko puntua fitxategiak indizea hidden',
    },
    'palette.systemSearch': {
      label: 'Erabili sistemaren bilaketa',
      help: 'Spotlight (macOS) edo plocate/locate (Linux) ere erabiltzen du; emaitza bakoitza egiaztatu egiten da. Ez dago erabilgarri Windows sisteman.',
      keywords: 'paleta spotlight mdfind locate plocate sistema bilaketa',
    },
    'palette.maxHits': {
      label: 'Emaitzak kontsulta bakoitzeko',
      help: 'Gehienez hainbeste fitxategi eta karpeta kontsulta bakoitzeko (kontsulta bakoitzeko memoria txikia da).',
      keywords: 'paleta emaitzak muga kopurua hits',
    },
    'mcp.enabled': {
      label: 'Baimendu AA agenteei aplikazio honekin lan egitea (MCP)',
      help: 'Desaktibatuta: ez dago ezer entzuten. Aktibatuta: ordenagailu honetako MCP bezero batek (Claude Desktop, Claude Code) panelak ikus ditzake, baimendutako karpetetan bilatu eta fitxategi-eragiketak proposatu – bezero berri bakoitzari buruz galdetzen da, eta leiho honetan zuk berretsi gabe ez da ezer aldatzen.',
      keywords: 'mcp model context protocol ai aa agentea claude laguntzailea interfazea socket',
    },
    'mcp.allowContent': {
      label: 'Baimendu fitxategien edukiak',
      help: 'Agenteek testu-fitxategiak irakur ditzakete (gehienez 256 KiB bakoitza) eta fitxategien barruan bilatu. Desaktibatuta: izenak, tamainak eta datak bakarrik. Kredentzialak izan ohi dituzten fitxategiak (.ssh, .env …) ez dira inoiz irakurtzen.',
      keywords: 'mcp edukia irakurri testua pribatutasuna',
    },
    'mcp.roots': {
      label: 'Agenteek ikus ditzaketen karpetak',
      help: 'Karpeta bat lerro bakoitzeko; hutsik = zure karpeta nagusia. Kanpoko guztia ukatu egiten da – baita esteka baten bidez ere. Aplikazio honen karpetak (ezarpenak, konexioak) ez dira inoiz ikusgai.',
      keywords: 'mcp erroak karpetak esparrua baimenduta',
    },
    'mcp.clients': {
      label: 'Beti baimendutako bezeroak',
      help: '“Baimendu beti” erantzunda dituzun izenak, bat lerro bakoitzeko. Ezabatu lerro bat baimena kentzeko: bezeroa deskonektatu egiten da eta berriro galdetzen da hari buruz.',
      keywords: 'mcp bezeroak parekatzea beti baimena kendu',
    },
    'imageOverview.tileSize': {
      label: 'Irudien ikuspegi orokorra: lauzen tamaina',
      help: 'Lauza baten zabalera pixeletan (96–640); graduatzailearekin, Mod+= / Mod+- eta Mod+saguaren gurpilarekin ere bai.',
      keywords: 'irudiak ikuspegi orokorra miniaturak lauzak tamaina argazkiak',
    },
    'imageOverview.sort': {
      label: 'Irudien ikuspegi orokorra: ordena',
      help: 'Irudien ordena irudien ikuspegi orokorrean (Mod+Shift+I).',
      keywords: 'irudiak ikuspegi orokorra ordenatu ordena argazkiak',
    },
    'imageOverview.tree': {
      label: 'Irudien ikuspegi orokorra: karpeta-zuhaitza',
      help: 'Karpeta eta haren azpikarpetak erakusten ditu irudien ezkerrean.',
      keywords: 'irudiak ikuspegi orokorra zuhaitza karpetak',
    },
    'imageOverview.treeWidth': {
      label: 'Irudien ikuspegi orokorra: zuhaitzaren zabalera',
      help: 'Pixeletan; ertza arrastatuz ere alda daiteke.',
      keywords: 'irudiak ikuspegi orokorra zuhaitza zabalera',
    },
    'imageOverview.largeMode': {
      label: 'Irudien ikuspegi orokorra: ikuspegi handia',
      help: 'Non erakusten duen klik bikoitzak irudia; F teklak aldatu egiten du ikusgai dagoen bitartean.',
      keywords: 'irudiak ikuspegi orokorra handia pantaila osoa leihoa',
    },
  },
  values: {
    auto: 'Automatikoa',
    system: 'Sistema',
    session: 'Leheneratu fitxak',
    home: 'Karpeta nagusia',
    binary: 'Bitarra (KB)',
    decimal: 'Hamartarra (kB)',
    bytes: 'Byteak',
    locale: 'Hizkuntzaren formatua',
    iso: 'uuuu-hh-ee oo:mm',
    condensed: 'Trinkoa',
    normal: 'Normala',
    spacious: 'Zabala',
    open: 'Ireki aplikazio lehenetsiarekin',
    download: 'Deskargatu',
    view: 'Ikusi (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Desaktibatuta',
    login: 'Saio-hasierako shell-a (.zprofile)',
    loginInteractive: 'Saio-hasierako shell-a .zshrc/.bashrc barne',
    allocated: 'Diskoan',
    logical: 'Tamaina',
    sunburst: 'Eraztunak',
    treemap: 'Lauzak',
    alpha: 'Alfabetikoa',
    recent: 'Berrienak lehenik',
    window: 'Leihoan',
    screen: 'Pantaila osoan',
    name: 'Izena',
    date: 'Data',
    size: 'Tamaina',
    keycap: 'Tekla-kapa',
    underline: 'Azpimarratutako letra',
    type: 'Mota',
  } as Readonly<Record<string, string>>,
  on: 'Aktibatuta',
  clearRecent: 'Garbitu',
  shellIntro:
    'Shell-aren historia shell-history.json fitxategian gordetzen da, aplikazioaren karpetan (100 komando).',
  mcpIntro:
    'MCP bidez, AA agente batek martxan dagoen aplikazioarekin lan egin dezake: zuk ikusten duzuna ikusten du eta proposatu egiten du; zuk berretsi egiten duzu. Ez dago tresnarik shell-erako, fitxategiak irekitzeko, pasahitzetarako edo zerbitzarietara konektatzeko.',
  mcpSetup:
    'Konfiguratu bezeroa aplikazio honen komandoarekin eta --mcp argumentuarekin (docs/mcp.md). Ordenagailu honetako zure erabiltzaile-kontuko programak bakarrik konekta daitezke.',
  mcpShowLog: 'Konexioak eta erregistroa…',
  paletteIntro:
    'Komando-paletak (Mod+Shift+P) ekintzak, karpetak eta fitxategiak aurkitzen ditu. Indizea memorian bakarrik dago eta aplikazioarekin batera desagertzen da.',
  indexState: {
    off: 'Indizea desaktibatuta dago.',
    waiting: 'Indizea une bat barru hasiko da.',
    building: 'Indizea eraikitzen ari da…',
    ready: 'Indizea prest dago.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} sarrera, ${mb} / ${max} MB, eraikitzeko denbora: ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Memoria-mugara iritsi da: sarrera guztiak ez daude indizean.',
  indexProblems: (list: readonly string[]) =>
    `Kanpoan utzita (ez da karpeta edo eredu erabilgarria): ${list.join(', ')}`,
  indexWakesDisks:
    'Indizea eraikitzeak karpeta guztiak irakurtzen ditu eta lotan dauden diskoak esnatzen ditu. Hura gabe, paletak zuzenean bilatzen du eta gutxiago aurkitzen du.',
  indexNotWatching: 'Aldaketak ez dira zaintzen (karpeta gehiegi) – indizea orduro berritzen da.',
  rebuildIndex: 'Eraiki berriro',
  clearIndex: 'Kendu memoriatik',
  linesPlaceholder: 'Bat lerro bakoitzeko',
  clearShellHistory: 'Garbitu shell-aren historia',
  shellHistoryCleared: 'Shell-aren historia garbitu da.',
  recentCount: (n: number) => (n === 1 ? 'gogoratutako bilaketa 1' : `gogoratutako ${n} bilaketa`),
  templateCount: (n: number) => (n === 1 ? 'txantiloi propio 1' : `${n} txantiloi propio`),
  dialogCount: (n: number) =>
    n === 1 ? 'gogoratutako elkarrizketa-koadro 1' : `gogoratutako ${n} elkarrizketa-koadro`,
  // keyboard
  keyboardIntro:
    'Laster-teklak ekintza bakoitzeko; zure aldaketak keymap.json fitxategian gordetzen dira.',
  editShortcuts: 'Editatu laster-teklak…',
  resetShortcuts: 'Berrezarri laster-tekla guztiak',
  overridden: (n: number) => (n === 1 ? 'aldatutako ekintza 1' : `aldatutako ${n} ekintza`),
  conflicts: (n: number) =>
    n === 0 ? 'Ez dago gatazkarik.' : n === 1 ? 'gatazka 1:' : `${n} gatazka:`,
  // tools
  toolsIntro:
    'Kanpoko tresnak tools.json fitxategian konfiguratzen dira (shell-ik gabe, argumentuen zerrendak).',
  editTools: 'Tresnen konfigurazioa…',
  toolCount: (n: number) => (n === 1 ? 'tresna 1' : `${n} tresna`),
  // buttons & file types (design 022)
  customizeIntro:
    'Beheko barrako botoiak (buttons.json) eta ikonoetarako eta markatzeko fitxategi motak (filetypes.json).',
  editButtons: 'Botoien konfigurazioa…',
  editFileTypes: 'Fitxategi motak…',
  editColumns: 'Zutabeak…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Botoiak: integratuak.'
      : n === 1
        ? 'Botoiak: multzo 1 aldatuta.'
        : `Botoiak: ${n} multzo aldatuta.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Fitxategi motak: ${n === 1 ? 'kategoria 1' : `${n} kategoria`}${own ? ' (zureak)' : ' (integratuak)'}.`,
  // data
  dataIntro:
    'Ezarpen guztiak fitxategi bakarrean: ezarpenak, laster-teklak, kolore-eskemak, berrizendatze-aurrezarpenak, tresnak, botoiak, fitxategi motak.',
  exportTo: 'Esportatu karpeta honetara',
  export: 'Esportatu',
  exported: (path: string) => `Hona esportatu da: ${path}`,
  importFrom: 'Inportatzeko fitxategia',
  import: 'Inportatu',
  importParts: 'Zer inportatu',
  parts: {
    settings: 'Ezarpenak',
    keymap: 'Laster-teklak',
    themes: 'Kolore-eskemak',
    renamePresets: 'Berrizendatze-aurrezarpenak',
    tools: 'Tresnak',
    buttons: 'Botoiak',
    fileTypes: 'Fitxategi motak',
    starter: 'Abiarazleen menua',
    fileActions: 'Klik bikoitzaren ekintzak',
    urlDownload: 'Deskarga-aurrezarpenak',
    connections: 'Zerbitzari-konexioak (pasahitzik gabe)',
  },
  toolsWarning:
    'Tresnek, abiarazleen sarrerek eta klik bikoitzaren ekintzek programak abiarazten dituzte – inportatu bakarrik fidatzen zaren fitxategi batetik.',
  imported: (parts: string) => `Inportatuta: ${parts}.`,
  importedNothing: 'Ez da ezer inportatu.',
  skipped: (part: string) => `${part}: falta da edo baliogabea da fitxategian – saltatu egin da.`,
  failed: (part: string, path: string) => `${part}: ezin izan da idatzi (${path}).`,
  resetAll: 'Berrezarri ezarpen guztiak',
  resetAllConfirm:
    'Ezarpen guztiak balio lehenetsietara berrezarri? Laster-teklak, kolore-eskemak eta tresnak mantendu egiten dira.',
  resetAllTitle: 'Berrezarri ezarpenak',
  resetAllButton: 'Berrezarri',
  fileHint: 'Panel aktiboaren karpeta eta kurtsorearen azpiko fitxategia proposatzen dira.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Ezin izan da hizkuntza hau kargatu: ${name} – hizkuntza dagoen bezala geratzen da. Birkargatu orria edo abiarazi aplikazioa berriro.`,
    broken: (path: string | null) =>
      path
        ? `Ezarpen-fitxategia hondatuta zegoen; balio lehenetsiak erabiltzen dira. Fitxategi zaharra izen honekin gorde da: ${path}.`
        : 'Ezarpen-fitxategia hondatuta zegoen; balio lehenetsiak erabiltzen dira eta saio honetako aldaketak ez dira gordeko.',
    unreadable: (path: string | null) =>
      `Ezin izan da ezarpen-fitxategia irakurri (${path ?? 'settings.json'}); saio honetako aldaketak ez dira gordeko.`,
    newer_version: () =>
      'Ezarpen-fitxategia bertsio berriago batekoa da; erabili bai, baina ez da gainidazten.',
    invalid_value: (key: string | null) =>
      `${key ?? ''} ezarpenak balio baliogabea zuen – lehenetsia erabili da.`,
    unknown_dropped: (key: string | null) =>
      `${key ?? ''} ezarpen ezezaguna baztertu da (handiegia).`,
    not_saved: () => 'Ezarpenak ez dira saio honetan gordetzen.',
    other: (code: string) => `Ezarpenak: ${code}`,
  },
  saveFailed: (msg: string) => `Ezin izan dira ezarpenak gorde: ${msg}`,
};
