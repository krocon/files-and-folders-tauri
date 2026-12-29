import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Sätted',
  search: 'Otsi sätteid',
  searchPlaceholder: 'Otsi sätteid…',
  categories: 'Kategooriad',
  results: (n: number) => (n === 1 ? 'Leiti 1 säte' : `Leiti ${n} sätet`),
  noResults: 'Ükski säte ei vasta otsingule.',
  resetSection: 'Lähtesta jaotis',
  resetSectionOf: (name: string) => `Lähtesta jaotis „${name}”`,
  close: 'Sule',
  changed: 'muudetud',
  restart: 'Rakendub järgmisel käivitamisel.',
  newTabs: 'Rakendub uutele vahekaartidele.',
  cat: {
    general: 'Üldine',
    view: 'Vaade',
    behavior: 'Käitumine',
    shell: 'Kest',
    palette: 'Käsupalett ja indeks',
    mcp: 'MCP (TI-agendid)',
    keyboard: 'Klaviatuur',
    tools: 'Tööriistad',
    customize: 'Nupud ja failitüübid',
    data: 'Andmed',
  },
  items: {
    'general.language': {
      label: 'Keel',
      help: 'Kasutajaliidese keel; sellest sõltub ka kuupäevade ja arvude kuju.',
      keywords:
        'keel eesti inglise locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Käivitamisel',
      help: 'Mida mõlemad paneelid rakenduse käivitumisel näitavad.',
      keywords: 'käivitamine algus kaust seanss vahekaardid kodukaust',
    },
    'general.checkForUpdates': {
      label: 'Otsi värskendusi automaatselt',
      help: 'Saadab kord päevas ühe päringu GitHubile (ilma isikuandmeteta) ja näitab vihjet, kui avaldatud on uuem versioon.',
      keywords: 'värskendus uuendus versioon väljalase uus github internet võrk',
    },
    'general.diskAccessHint': {
      label: 'Vihje täieliku kettajuurdepääsu kohta (macOS)',
      help: 'Näitab vihjet, kuni macOS küsib iga kaitstud kausta jaoks eraldi luba. Vihje juhatab süsteemisätetes oleva lülitini.',
      keywords:
        'täielik juurdepääs kettale luba privaatsus macos dokumendid küsimus full disk access',
    },
    'view.sizeFormat': {
      label: 'Failide suurused',
      help: 'Kahendühikutes (1 KB = 1024 baiti), kümnendühikutes (1 kB = 1000 baiti) või täpselt baitides.',
      keywords: 'suurus baidid kb mb ühikud',
    },
    'view.dateFormat': {
      label: 'Kuupäevavorming',
      help: 'Teie keelele omasel kujul või aasta-kuu-päev koos kellaajaga (nagu vanas versioonis).',
      keywords: 'kuupäev kellaaeg aeg iso vorming',
    },
    'view.density': {
      label: 'Rea kõrgus',
      help: 'Tihe 24 px, tavaline 30 px, hõre 34 px (nagu vanas versioonis).',
      keywords: 'tihedus tihe kompaktne hõre rea kõrgus',
    },
    'view.sizeBars': {
      label: 'Suuruseribad loendis',
      help: 'Iga suuruse taga on paremalt kasvav hele riba: suurim kuvatud kirje täidab veeru, teised on sellega võrdelised. Kaustad arvestatakse sisse siis, kui nende suurus on teada.',
      keywords: 'suurus riba ribad diagramm graafik osakaal suurim veerg',
    },
    'view.downloadRows': {
      label: 'Näita allalaaditavat selle failina, milleks see saab',
      help: 'Kuni „Laadi URL-idelt alla” faili kirjutab, on loendis üks rida tulevase nime ja edenemisega – kursiivis, seda ei saa märkida ega kasutada. Väljas: loend näitab yt-dlp faile .part ja .ytdl nii, nagu need on.',
      keywords: 'allalaadimine url yt-dlp part ytdl edenemine riba saabuv kohatäide',
    },
    'view.folderBrackets': {
      label: 'Kaustad nurksulgudes',
      help: 'Näitab kaustu kujul [Nimi] (vana versioon).',
      keywords: 'kaust sulud nurksulud nimi',
    },
    'view.hideExtension': {
      label: 'Nimed ilma laiendita',
      help: 'Laiend jääb nähtavaks laiendi veerus.',
      keywords: 'laiend faililaiend järelliide nimi',
    },
    'view.showHidden': {
      label: 'Näita peidetud faile',
      help: 'Vaikesäte uutele vahekaartidele; lüliti (Ctrl+H / ⌘⇧.) muudab praegust vahekaarti.',
      keywords: 'peidetud punktiga algavad failid',
    },
    'view.menuBar': {
      label: 'Menüüriba',
      help: 'Windows ja Linux; väljalülitatult ilmub menüüriba ainult selle kasutamise ajaks (Alt+M).',
      keywords: 'menüü riba menüüriba',
    },
    'view.dialogKeys': {
      label: 'Kiirklahvid dialoogide nuppudel',
      help: 'Klahvikujutis: kiirklahv on sildi järel (⌘D, Enter, Esc). Allajoonitud täht: Alt (Macis ⌥) + allajoonitud täht, mis valitakse praeguse keele sildist; Enter ja Esc töötavad edasi ning pöördumatu mõjuga nupud säilitavad klahvikujutise.',
      keywords: 'dialoog nupp kiirklahv klahv täht allajoonitud alt klahvikujutis',
    },
    'view.columns': {
      label: 'Faililoendi veerud',
      help: 'Milliseid veerge ja mis järjekorras loend näitab – mõlemal paneelil ja kõigil vahekaartidel. Samuti: paremklõps veerupäisel, menüü Vaade → Veerud. Laiused jäetakse meelde vahekaardi kaupa.',
      keywords: 'veerud loodud avatud õigused atribuudid tüüp järjekord peida näita',
    },
    'view.thumbnailSize': {
      label: 'Pisipiltide vaade: paani suurus',
      help: 'Paani laius pikslites (64–320) vahekaardi pisipiltide vaates (Vaade → Pisipiltide vaade).',
      keywords: 'pisipildid paanid suurus pildid fotod eelvaade vaade režiim',
    },
    'keyboard.layout': {
      label: 'Klaviatuuripaigutus',
      help: 'Klahvide tähised dialoogis „Kiirklahvid”. Automaatne: tuvastatakse klahvide järgi, mida vajutate. Kui joonistatud klaviatuuril on valed tähised, valige siin oma paigutus.',
      keywords: 'klaviatuur paigutus qwerty qwertz klahvid tähised',
    },
    'keyboard.showMap': {
      label: 'Näita kiirklahvide dialoogis klaviatuuri',
      help: 'Loendi kohale joonistatud klaviatuur näitab, mida iga klahv teeb. Selleks peab aken olema vähemalt 1000 × 700 pikslit.',
      keywords: 'klaviatuur joonis kaart klahvid kiirklahvid',
    },
    'folderMenu.recentOrder': {
      label: 'Hiljutised kaustad kaustamenüüs ▾',
      help: 'Tähestiku järjekorras (sama koha kaustad on kõrvuti) või hiljutisemad eespool.',
      keywords: 'kaust menüü hiljutised ajalugu järjekord sortimine',
    },
    'behavior.deleteToTrash': {
      label: 'Kustutamine teisaldab prügikasti',
      help: 'Väljas: Kustuta (F8) kustutab jäädavalt – alati pärast küsimist.',
      keywords: 'kustuta prügikast jäädavalt',
    },
    'behavior.confirmTrash': {
      label: 'Küsi enne prügikasti teisaldamist',
      help: 'Enne jäädavat kustutamist küsitakse alati.',
      keywords: 'kinnitus küsimus kustuta prügikast',
    },
    'behavior.doubleClick': {
      label: 'Topeltklõps failil',
      help: 'Kaustad avatakse alati.',
      keywords: 'topeltklõps hiir ava vaata',
    },
    'behavior.spaceCalcSize': {
      label: 'Tühikuklahv arvutab kaustade suurused',
      help: 'Kausta märkimine tühikuklahviga arvutab ühtlasi selle suuruse.',
      keywords: 'tühik tühikuklahv märgi kaust suurus',
    },
    'behavior.propertiesAutoCount': {
      label: 'Loenda omaduste dialoogis automaatselt',
      help: 'Kausta omadused loendavad kohe selle failid, alamkaustad ja suuruse. Väljas: alles pärast nuppu „Arvuta”.',
      keywords: 'omadused kaust suurus loenda failid alamkaustad arvuta automaatne',
    },
    'behavior.rememberFolders': {
      label: 'Jäta kursor ja märgistus kausta kaupa meelde',
      help: 'Iga vahekaart mäletab oma viimase 50 kausta kursorit, märgistust ja kerimisasendit, ka pärast taaskäivitamist (folder-memory.json). Väljalülitamisel unustatakse kõik senine.',
      keywords: 'mäleta kursor märgistus valik kaust taaskäivitamine mälu ajalugu',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Eemalda märgistus kausta vahetamisel',
      help: 'Kausta sisenemisel – tase üles või alla, tagasi/edasi või uus asukoht – pole miski märgitud, ka siis, kui naasete. Kursor ja kerimisasend jäävad siiski meelde; vahekaardi vahetamine ja taaskäivitamine säilitavad märgistuse.',
      keywords: 'eemalda märgistus valik liikumine kaust üles alla tagasi',
    },
    'diskUsage.sizeMode': {
      label: 'Kettakasutus: suurused',
      help: '„Kettal” loendab plokid, mille fail enda alla võtab (hõredad ja pilvefailid võtavad vähe); „Suurus” on see, mida fail ise teatab. Rakendub uutele skannimistele.',
      keywords: 'kettakasutus ruum eraldatud loogiline suurus plokid',
    },
    'diskUsage.crossFilesystems': {
      label: 'Kettakasutus: skanni ka allpool olevaid draive',
      help: 'Väljas: skannitavasse kausta haagitud draive näidatakse, kuid ei skannita.',
      keywords: 'kettakasutus haakimine draiv köide võrk failisüsteem',
    },
    'diskUsage.chart': {
      label: 'Kettakasutus: diagramm',
      help: 'Rõngad näitavad kaustatasemeid, paanid toovad kõige paremini esile sügaval asuvad suured failid.',
      keywords: 'kettakasutus diagramm sunburst treemap rõngad paanid',
    },
    'watch.pollNetwork': {
      label: 'Jälgi võrgudraive pollimisega',
      help: 'Võrgudraivid ei teata muudatustest; pollimine värskendab neid iga paari sekundi järel (suurem koormus).',
      keywords: 'jälgi värskenda võrk nfs smb pollimine',
    },
    'shell.enabled': {
      label: 'Kestarida',
      help: 'Käsurida nuppude kohal (Shift+F11). See käivitab ainult selle, mille tipite ja Enteriga kinnitate.',
      keywords: 'kest käsurida terminal konsool cmd shell viip',
    },
    'shell.loginPath': {
      label: 'Sisselogimiskesta programmid',
      help: 'Loeb sisselogimiskestast PATH-i ja keele, nii et leitakse Homebrew, nvm-i, pnpm-i või cargo programmid. „Koos failiga .zshrc/.bashrc” loeb ka interaktiivse käivitusfaili, kus paljud tööriistad PATH-i täiendavad; „Sisselogimiskest” loeb ainult faili .zprofile/.bash_profile – määrake PATH siis seal.',
      keywords: 'path homebrew brew keskkond sisselogimine profiil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Kest Windowsis',
      help: 'cmd.exe nagu Total Commanderis või PowerShell (pwsh, kui see on installitud).',
      keywords: 'windows cmd powershell pwsh kest',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Terminaliväli akna allosas (Mod+J): päris kestad vahekaartidega. Kestani jõuab ainult see, mida te seal tipite. Sätete import ei muuda seda lülitit kunagi.',
      keywords: 'terminal konsool pty kest zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminali kirja suurus',
      help: 'Pikslites.',
      keywords: 'terminal kiri font suurus',
    },
    'terminal.scrollback': {
      label: 'Terminali tagasikeritavad read',
      help: 'Mitu väljundirida terminal tagasikerimiseks ja otsimiseks alles hoiab.',
      keywords: 'terminal kerimine ajalugu read puhver',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (URL-idelt allalaadimine)',
      help: 'Programmi yt-dlp täielik tee. Tühi: seda otsitakse teie sisselogimiskesta PATH-ist ja tavapärastest kohtadest (Homebrew …). Rakendus ei laadi yt-dlp-d kunagi alla ega uuenda seda.',
      keywords: 'allalaadimine url yt-dlp youtube video heli programm tee',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (URL-idelt allalaadimine)',
      help: 'Programmi ffmpeg täielik tee (ffprobe peaks olema selle kõrval). Tühi: otsitakse. Vajalik ainult heli salvestamiseks, mp4-/mkv-konteinerite ja manustamise jaoks.',
      keywords: 'allalaadimine ffmpeg ffprobe ühendamine heli mp3 programm tee',
    },
    'download.jsRuntimePath': {
      label: 'JavaScripti käituskeskkond (URL-idelt allalaadimine)',
      help: 'Programmi deno või node täielik tee. Tühi: otsitakse (kõigepealt deno). YouTube vajab üht neist.',
      keywords: 'allalaadimine deno node javascript käituskeskkond youtube programm tee',
    },
    'metadata.exiftoolPath': {
      label: 'Programm ExifTool',
      help: 'Programmi exiftool täielik tee. Tühi: seda otsitakse teie sisselogimiskesta PATH-ist ja tavapärastest kohtadest (Homebrew …). Kasutatakse ainult metaandmete lugemiseks; rakendus ei uuenda seda kunagi.',
      keywords: 'metaandmed exif exiftool foto muusika sildid programm tee',
    },
    'search.recent': {
      label: 'Hiljutised otsingud',
      help: 'Viimased 10 otsingut säilivad ka pärast taaskäivitamist.',
      keywords: 'otsing otsi ajalugu hiljutised',
    },
    'search.templates': {
      label: 'Oma otsingumallid',
      help: 'Otsingudialoogis salvestatud mallid (kuni 50); üksikuid saab kustutada sealsamas.',
      keywords: 'otsing otsi mall eelseadistus oma',
    },
    'selectIf.templates': {
      label: 'Oma „Märgi, kui” mallid',
      help: 'Dialoogis „Märgi, kui…” salvestatud mallid (kuni 50); üksikuid saab kustutada sealsamas.',
      keywords: 'märgi kui kaasfail mall eelseadistus oma select if',
    },
    'dialogs.recent': {
      label: 'Tööriistadialoogide viimased sisestused',
      help: '„Märgi, kui”, „Rühmita failid”, „Korrasta kaustad”, „Loo mitu kausta” ja „Loo kontrollsummad” avanevad viimase käivituse väärtustega.',
      keywords: 'mäleta viimased sisestused dialoog märgi kui rühmita korrasta kaustad mall',
    },
    'palette.index': {
      label: 'Nimeindeks käsupaleti jaoks',
      help: 'Otsingukaustades olevate kirjete nimed, suurused ja kuupäevad; indeks luuakse taustal ja hoitakse ajakohasena – ainult mälus, mitte kunagi kettal, ilma failide sisuta. Väljas: käsupalett otsib otse kaustadest (aeglasem).',
      keywords: 'palett indeks otsing otsi failid kõik kiire ava',
    },
    'palette.roots': {
      label: 'Otsingukaustad',
      help: 'Üks kaust reas; tühi = kodukaust. Serveri- ja arhiivikaustadest otsitakse ainult siis, kui need on siin loetletud (otse, ilma indeksita).',
      keywords: 'palett indeks juurkaustad kaustad otsing kus',
    },
    'palette.excludes': {
      label: 'Vahele jäetavad nimed',
      help: 'Nimed või mustrid, eraldajaks „;” – selliseid faile ja kaustu ei indekseerita ega otsita (nt node_modules; .git; *.tmp).',
      keywords: 'palett indeks välista jäta vahele eira node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indeksi mälu (MB)',
      help: 'Indeksi mälukasutuse ülempiir (umbes 50 MB miljoni kirje kohta). Kui see on täis, otsitakse ülejäänut otse.',
      keywords: 'palett indeks mälu ram piirang suurus megabaidid',
    },
    'palette.includeHidden': {
      label: 'Peidetud kirjed käsupaletis',
      help: 'Indekseeritakse ja leitakse ka punktiga algavad failid ja peidetud kaustad.',
      keywords: 'palett peidetud punktiga failid indeks',
    },
    'palette.systemSearch': {
      label: 'Kasuta süsteemi otsingut',
      help: 'Küsib lisaks Spotlightilt (macOS) või plocate’ilt/locate’ilt (Linux); iga tulemust kontrollitakse. Windowsis pole saadaval.',
      keywords: 'palett spotlight mdfind locate plocate süsteem otsing',
    },
    'palette.maxHits': {
      label: 'Vasteid päringu kohta',
      help: 'Kõige rohkem nii palju faile ja kaustu päringu kohta (mälukulu päringu kohta jääb väikeseks).',
      keywords: 'palett vasted piirang tulemused arv',
    },
    'mcp.enabled': {
      label: 'Luba TI-agentidel selle rakendusega töötada (MCP)',
      help: 'Väljas: miski ei kuula. Sees: selles arvutis töötav MCP-klient (Claude Desktop, Claude Code) näeb paneele, saab otsida lubatud kaustadest ja teha ettepanekuid failitoiminguteks – iga uue kliendi kohta küsitakse teilt ja midagi ei muudeta ilma teie kinnituseta selles aknas.',
      keywords:
        'mcp model context protocol ti tehisintellekt ai agent claude assistent liides sokkel',
    },
    'mcp.allowContent': {
      label: 'Luba failide sisu',
      help: 'Agendid võivad lugeda tekstifaile (igaüks kuni 256 KiB) ja otsida failide seest. Väljas: ainult nimed, suurused ja kuupäevad. Faile, mis tavaliselt sisaldavad pääsuandmeid (.ssh, .env …), ei loeta kunagi.',
      keywords: 'mcp sisu lugemine tekst privaatsus',
    },
    'mcp.roots': {
      label: 'Kaustad, mida agendid võivad näha',
      help: 'Üks kaust reas; tühi = teie kodukaust. Kõigest väljaspool keeldutakse – ka lingi kaudu. Selle rakenduse kaustad (sätted, ühendused) pole kunagi nähtavad.',
      keywords: 'mcp juurkaustad kaustad ulatus lubatud',
    },
    'mcp.clients': {
      label: 'Alati lubatud kliendid',
      help: 'Nimed, mille kohta vastasite „Luba alati”, igaüks omal real. Loa tagasivõtmiseks kustutage rida: kliendi ühendus katkestatakse ja tema kohta küsitakse uuesti.',
      keywords: 'mcp kliendid sidumine alati tühista luba',
    },
    'imageOverview.tileSize': {
      label: 'Piltide ülevaade: paani suurus',
      help: 'Paani laius pikslites (96–640); ka liuguriga, klahvidega Mod+= / Mod+- ja Mod+hiireratas.',
      keywords: 'piltide ülevaade pisipildid paanid suurus pildid fotod',
    },
    'imageOverview.sort': {
      label: 'Piltide ülevaade: järjekord',
      help: 'Piltide järjekord piltide ülevaates (Mod+Shift+I).',
      keywords: 'piltide ülevaade sortimine järjekord pildid',
    },
    'imageOverview.tree': {
      label: 'Piltide ülevaade: kaustapuu',
      help: 'Näitab piltidest vasakul kausta ja selle alamkaustu.',
      keywords: 'piltide ülevaade puu kaustad',
    },
    'imageOverview.treeWidth': {
      label: 'Piltide ülevaade: kaustapuu laius',
      help: 'Pikslites; muudetav ka serva lohistades.',
      keywords: 'piltide ülevaade puu laius',
    },
    'imageOverview.largeMode': {
      label: 'Piltide ülevaade: suur vaade',
      help: 'Kus topeltklõps pilti näitab; vaatamise ajal lülitab klahv F.',
      keywords: 'piltide ülevaade suur vaade täisekraan aken',
    },
  },
  values: {
    auto: 'Automaatne',
    system: 'Süsteem',
    session: 'Taasta vahekaardid',
    home: 'Kodukaust',
    binary: 'Kahendühikud (KB)',
    decimal: 'Kümnendühikud (kB)',
    bytes: 'Baidid',
    locale: 'Keele vorming',
    iso: 'aaaa-kk-pp hh:mm',
    condensed: 'Tihe',
    normal: 'Tavaline',
    spacious: 'Hõre',
    open: 'Ava vaikerakendusega',
    download: 'Laadi alla',
    view: 'Vaata (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Väljas',
    login: 'Sisselogimiskest (.zprofile)',
    loginInteractive: 'Sisselogimiskest koos failiga .zshrc/.bashrc',
    allocated: 'Kettal',
    logical: 'Suurus',
    sunburst: 'Rõngad',
    treemap: 'Paanid',
    alpha: 'Tähestiku järjekorras',
    recent: 'Hiljutisemad eespool',
    window: 'Aknas',
    screen: 'Kogu ekraanil',
    name: 'Nimi',
    date: 'Kuupäev',
    size: 'Suurus',
    keycap: 'Klahvikujutis',
    underline: 'Allajoonitud täht',
    type: 'Tüüp',
  } as Readonly<Record<string, string>>,
  on: 'Sees',
  clearRecent: 'Tühjenda',
  shellIntro: 'Kesta ajalugu hoitakse rakenduse kausta failis shell-history.json (100 käsku).',
  mcpIntro:
    'MCP laseb TI-agendil töötada käimasoleva rakendusega: ta näeb seda, mida teiegi, ja teeb ettepanekuid; teie kinnitate. Kesta, failide avamise, paroolide ega serveritega ühendumise jaoks tööriista pole.',
  mcpSetup:
    'Seadistage klient selle rakenduse käsuga ja argumendiga --mcp (docs/mcp.md). Ühenduse saavad luua ainult teie kasutajakonto programmid selles arvutis.',
  mcpShowLog: 'Ühendused ja logi…',
  paletteIntro:
    'Käsupalett (Mod+Shift+P) leiab toiminguid, kaustu ja faile. Indeks on ainult mälus ja kaob koos rakenduse sulgemisega.',
  indexState: {
    off: 'Indeks on väljas.',
    waiting: 'Indeksi loomine algab hetke pärast.',
    building: 'Indeksit luuakse…',
    ready: 'Indeks on valmis.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} ${entries === 1 ? 'kirje' : 'kirjet'}, ${mb} / ${max} MB, loomise aeg ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Mälupiirang on täis: kõik kirjed ei ole indeksis.',
  indexProblems: (list: readonly string[]) =>
    `Välja jäetud (ei ole kasutatav kaust ega muster): ${list.join(', ')}`,
  indexWakesDisks:
    'Indeksi loomine loeb läbi kõik kaustad ja äratab puhkeolekus kettad. Ilma indeksita otsib käsupalett otse ja leiab vähem.',
  indexNotWatching:
    'Muudatusi ei jälgita (kaustu on liiga palju) – indeksit uuendatakse iga tunni järel.',
  rebuildIndex: 'Loo uuesti',
  clearIndex: 'Eemalda mälust',
  linesPlaceholder: 'Üks reas',
  clearShellHistory: 'Tühjenda kesta ajalugu',
  shellHistoryCleared: 'Kesta ajalugu tühjendati.',
  recentCount: (n: number) => (n === 1 ? 'Meeles 1 otsing' : `Meeles ${n} otsingut`),
  templateCount: (n: number) => (n === 1 ? '1 oma mall' : `${n} oma malli`),
  dialogCount: (n: number) => (n === 1 ? 'Meeles 1 dialoog' : `Meeles ${n} dialoogi`),
  keyboardIntro: 'Toimingute kiirklahvid; teie muudatused salvestatakse faili keymap.json.',
  editShortcuts: 'Muuda kiirklahve…',
  resetShortcuts: 'Lähtesta kõik kiirklahvid',
  overridden: (n: number) => (n === 1 ? 'Muudetud 1 toiming' : `Muudetud ${n} toimingut`),
  conflicts: (n: number) =>
    n === 0 ? 'Konflikte pole.' : n === 1 ? '1 konflikt:' : `${n} konflikti:`,
  toolsIntro:
    'Välised tööriistad seadistatakse failis tools.json (ilma kestata, argumentide loendid).',
  editTools: 'Tööriistade seadistus…',
  toolCount: (n: number) => (n === 1 ? '1 tööriist' : `${n} tööriista`),
  customizeIntro:
    'Alumise riba nupud (buttons.json) ning ikoonide ja märkimise failitüübid (filetypes.json).',
  editButtons: 'Nuppude seadistus…',
  editFileTypes: 'Failitüübid…',
  editColumns: 'Veerud…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Nupud: sisseehitatud.'
      : n === 1
        ? 'Nupud: muudetud 1 komplekt.'
        : `Nupud: muudetud ${n} komplekti.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Failitüübid: ${n} ${n === 1 ? 'kategooria' : 'kategooriat'}${own ? ' (teie oma)' : ' (sisseehitatud)'}.`,
  dataIntro:
    'Kõik sätted ühes failis: sätted, kiirklahvid, värviskeemid, ümbernimetamise eelseadistused, tööriistad, nupud, failitüübid.',
  exportTo: 'Ekspordi kausta',
  export: 'Ekspordi',
  exported: (path: string) => `Eksporditud: ${path}`,
  importFrom: 'Imporditav fail',
  import: 'Impordi',
  importParts: 'Mida importida',
  parts: {
    settings: 'Sätted',
    keymap: 'Kiirklahvid',
    themes: 'Värviskeemid',
    renamePresets: 'Ümbernimetamise eelseadistused',
    tools: 'Tööriistad',
    buttons: 'Nupud',
    fileTypes: 'Failitüübid',
    starter: 'Käivitusmenüü',
    fileActions: 'Topeltklõpsu toimingud',
    urlDownload: 'Allalaadimise eelseadistused',
    connections: 'Serveriühendused (ilma paroolideta)',
  },
  toolsWarning:
    'Tööriistad, käivitusmenüü kirjed ja topeltklõpsu toimingud käivitavad programme – importige neid ainult failist, mida usaldate.',
  imported: (parts: string) => `Imporditud: ${parts}.`,
  importedNothing: 'Midagi ei imporditud.',
  skipped: (part: string) => `${part}: failis puudub või on vigane – jäeti vahele.`,
  failed: (part: string, path: string) => `${part}: kirjutamine ei õnnestunud (${path}).`,
  resetAll: 'Lähtesta kõik sätted',
  resetAllConfirm:
    'Kas lähtestada kõik sätted vaikeväärtustele? Kiirklahvid, värviskeemid ja tööriistad jäävad alles.',
  resetAllTitle: 'Sätete lähtestamine',
  resetAllButton: 'Lähtesta',
  fileHint: 'Pakutakse aktiivse paneeli kausta ja kursori all olevat faili.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Keelt ${name} ei saanud laadida – keel jääb endiseks. Laadige leht uuesti või taaskäivitage rakendus.`,
    broken: (path: string | null) =>
      path
        ? `Sätete fail oli rikutud; kasutatakse vaikeväärtusi. Vana fail säilitati nimega ${path}.`
        : 'Sätete fail oli rikutud; kasutatakse vaikeväärtusi ja muudatusi selles seansis ei salvestata.',
    unreadable: (path: string | null) =>
      `Sätete faili ei saanud lugeda (${path ?? 'settings.json'}); muudatusi selles seansis ei salvestata.`,
    newer_version: () =>
      'Sätete fail pärineb uuemast versioonist; seda kasutatakse, kuid ei kirjutata üle.',
    invalid_value: (key: string | null) =>
      `Sättel ${key ?? ''} oli vigane väärtus – kasutatakse vaikeväärtust.`,
    unknown_dropped: (key: string | null) =>
      `Tundmatu säte ${key ?? ''} jäeti kõrvale (liiga suur).`,
    not_saved: () => 'Selles seansis sätteid ei salvestata.',
    other: (code: string) => `Sätted: ${code}`,
  },
  saveFailed: (msg: string) => `Sätteid ei saanud salvestada: ${msg}`,
};
