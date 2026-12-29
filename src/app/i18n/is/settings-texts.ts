import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the settings dialog (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Stillingar',
  search: 'Leita í stillingum',
  searchPlaceholder: 'Leita í stillingum…',
  categories: 'Flokkar',
  results: (n: number) =>
    `${n} ${form(n, { one: 'stilling fannst', other: 'stillingar fundust' })}`,
  noResults: 'Engin stilling passar.',
  resetSection: 'Endurstilla hluta',
  resetSectionOf: (name: string) => `Endurstilla hlutann ${name}`,
  close: 'Loka',
  changed: 'breytt',
  restart: 'Tekur gildi við næstu ræsingu.',
  newTabs: 'Gildir fyrir nýja flipa.',
  cat: {
    general: 'Almennt',
    view: 'Sýn',
    behavior: 'Hegðun',
    shell: 'Skel',
    palette: 'Palletta og vísir',
    mcp: 'MCP (gervigreind)',
    keyboard: 'Lyklaborð',
    tools: 'Verkfæri',
    customize: 'Hnappar og skráategundir',
    data: 'Gögn',
  },
  items: {
    'general.language': {
      label: 'Tungumál',
      help: 'Tungumál notandaviðmótsins; dagsetningar og tölur fylgja því.',
      keywords: 'tungumál mál íslenska locale language deutsch english français español polski',
    },
    'general.startFolder': {
      label: 'Við ræsingu',
      help: 'Það sem bæði spjöldin sýna þegar forritið ræsist.',
      keywords: 'ræsing upphafsmappa seta flipar heimamappa',
    },
    'general.checkForUpdates': {
      label: 'Leita sjálfkrafa að uppfærslum',
      help: 'Sendir einu sinni á dag eina beiðni til GitHub (engin persónuleg gögn) og sýnir ábendingu þegar nýrri útgáfa hefur verið birt.',
      keywords: 'uppfærsla uppfæra útgáfa ný github internet net update',
    },
    'general.diskAccessHint': {
      label: 'Ábending um fullan diskaðgang (macOS)',
      help: 'Sýnir ábendingu á meðan macOS spyr enn sérstaklega um hverja verndaða möppu. Ábendingin vísar á rofann í System Settings.',
      keywords:
        'fullur diskaðgangur full disk access heimild leyfi persónuvernd macos skjöl spurning',
    },
    'view.sizeFormat': {
      label: 'Skráarstærðir',
      help: 'Tvíundakerfi (1 KB = 1024 bæti), tugakerfi (1 kB = 1000 bæti) eða nákvæm bæti.',
      keywords: 'stærð bæti kb mb einingar',
    },
    'view.dateFormat': {
      label: 'Dagsetningarsnið',
      help: 'Eins og í tungumálinu þínu, eða ár-mánuður-dagur með tíma (eins og í eldri útgáfunni).',
      keywords: 'dagsetning tími iso snið',
    },
    'view.density': {
      label: 'Línuhæð',
      help: 'Þétt 24 px, venjuleg 30 px, rúm 34 px (eins og í eldri útgáfunni).',
      keywords: 'þéttleiki þétt rúmt lína röð hæð',
    },
    'view.sizeBars': {
      label: 'Stærðarstikur í listanum',
      help: 'Mild stika á bak við hverja stærð sem vex frá hægri: stærsta atriðið sem er sýnt fyllir dálkinn og hin í hlutfalli við það. Möppur eru með um leið og stærð þeirra er þekkt.',
      keywords: 'stærð stika stikur myndrit graf hlutfall stærst dálkur',
    },
    'view.downloadRows': {
      label: 'Sýna niðurhal sem skrána sem það verður',
      help: 'Á meðan „Sækja af vefslóðum“ skrifar skrá sýnir listinn eina línu með endanlegu nafni hennar og framvindunni – skáletraða, og ekki er hægt að merkja hana eða nota. Slökkt: listinn sýnir .part- og .ytdl-skrár yt-dlp eins og þær eru.',
      keywords: 'niðurhal sækja vefslóð url yt-dlp part ytdl framvinda stika staðgengill',
    },
    'view.folderBrackets': {
      label: 'Möppur í hornklofum',
      help: 'Sýnir möppur sem [Nafn] (eldri útgáfa).',
      keywords: 'mappa hornklofar svigar nafn',
    },
    'view.hideExtension': {
      label: 'Nöfn án skráarendingar',
      help: 'Endingin sést áfram í dálkinum Ending.',
      keywords: 'skráarending viðskeyti nafn',
    },
    'view.showHidden': {
      label: 'Sýna faldar skrár',
      help: 'Sjálfgefið fyrir nýja flipa; rofinn (Ctrl+H / ⌘⇧.) breytir núverandi flipa.',
      keywords: 'faldar punktur skrár',
    },
    'view.menuBar': {
      label: 'Valmyndastika',
      help: 'Windows og Linux; án hennar birtist valmyndastikan á meðan þú notar hana (Alt+M).',
      keywords: 'valmynd stika',
    },
    'view.dialogKeys': {
      label: 'Flýtilyklar á hnöppum í samskiptagluggum',
      help: 'Lyklatákn: flýtilykillinn á eftir textanum (⌘D, Enter, Esc). Undirstrikaður bókstafur: Alt (⌥ á Mac) + undirstrikaði bókstafurinn, valinn úr textanum á núverandi tungumáli; Enter og Esc virka áfram og óafturkræfir hnappar halda lyklatákni sínu.',
      keywords: 'samskiptagluggi hnappur flýtilykill lykill undirstrika alt lyklatákn',
    },
    'view.columns': {
      label: 'Dálkar skráalistans',
      help: 'Hvaða dálka listinn sýnir og í hvaða röð, fyrir bæði spjöldin og alla flipa. Einnig: hægrismellur á dálkfyrirsögn, valmyndin Skoða → Dálkar. Breiddir eru geymdar fyrir hvern flipa.',
      keywords: 'dálkar stofnað opnað heimildir eigindi tegund röð fela sýna',
    },
    'view.thumbnailSize': {
      label: 'Smámyndasýn: stærð flísa',
      help: 'Breidd flísar í dílum (64–320) í smámyndasýn flipa (Skoða → Smámyndasýn).',
      keywords: 'smámyndir flísar stærð myndir ljósmyndir forskoðun sýn',
    },
    'keyboard.layout': {
      label: 'Lyklaskipan',
      help: 'Merkingar lyklanna í samskiptaglugganum „Flýtilyklar“. Sjálfvirkt: fundið út frá lyklunum sem þú ýtir á. Ef merkingarnar á teiknaða lyklaborðinu eru rangar skaltu velja þína lyklaskipan hér.',
      keywords: 'lyklaborð lyklaskipan uppsetning qwerty qwertz lyklar merkingar',
    },
    'keyboard.showMap': {
      label: 'Sýna lyklaborðið í samskiptaglugga flýtilykla',
      help: 'Teiknað lyklaborð fyrir ofan listann sýnir hvað hver lykill gerir. Glugginn þarf að vera að minnsta kosti 1000 × 700 dílar.',
      keywords: 'lyklaborð teikning kort lyklar flýtilyklar',
    },
    'folderMenu.recentOrder': {
      label: 'Nýlegar möppur í möppuvalmyndinni ▾',
      help: 'Í stafrófsröð (möppur á sama stað standa saman) eða þær nýjustu fyrst.',
      keywords: 'mappa valmynd nýlegt ferill röð raða',
    },
    'behavior.deleteToTrash': {
      label: '„Eyða“ færir í ruslakörfuna',
      help: 'Slökkt: „Eyða“ (F8) eyðir varanlega – alltaf er spurt.',
      keywords: 'eyða ruslakarfa rusl varanlega',
    },
    'behavior.confirmTrash': {
      label: 'Spyrja áður en fært er í ruslakörfuna',
      help: 'Alltaf er spurt þegar eytt er varanlega.',
      keywords: 'staðfesta spurning eyða ruslakarfa rusl',
    },
    'behavior.doubleClick': {
      label: 'Tvísmellur á skrá',
      help: 'Möppur opnast alltaf.',
      keywords: 'tvísmellur mús opna skoða',
    },
    'behavior.spaceCalcSize': {
      label: 'Bilslá reiknar möppustærðir',
      help: 'Þegar mappa er merkt með bilslánni er stærð hennar líka reiknuð.',
      keywords: 'bilslá merkja mappa stærð',
    },
    'behavior.propertiesAutoCount': {
      label: 'Telja sjálfkrafa í Eiginleikum',
      help: 'Eiginleikar möppu telja strax skrár hennar, undirmöppur og stærð. Slökkt: aðeins eftir „Reikna“.',
      keywords: 'eiginleikar mappa stærð telja skrár undirmöppur reikna sjálfvirkt',
    },
    'behavior.rememberFolders': {
      label: 'Muna bendil og merkingar fyrir hverja möppu',
      help: 'Hver flipi man bendil, merkingar og skrunstöðu síðustu 50 mappa sinna, líka eftir endurræsingu (folder-memory.json). Þegar slökkt er á þessu gleymist það sem var geymt.',
      keywords: 'muna bendill merkingar val mappa endurræsing minni ferill',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Hreinsa merkingar þegar skipt er um möppu',
      help: 'Þegar farið er í möppu – upp eða niður um eitt stig, til baka/áfram eða á nýja slóð – er byrjað án merkinga, líka þegar þú kemur til baka. Bendillinn og skrunstaðan eru áfram munuð; merkingar haldast þegar skipt er um flipa og við endurræsingu.',
      keywords: 'hreinsa afmerkja merkingar val flakka mappa upp niður til baka',
    },
    'diskUsage.sizeMode': {
      label: 'Disknotkun: stærðir',
      help: '„Á diski“ telur blokkirnar sem skrá tekur (gisnar skrár og skýjaskrár taka lítið); stærðin er það sem skráin gefur upp. Gildir fyrir nýjar skannanir.',
      keywords: 'disknotkun pláss stærð blokkir',
    },
    'diskUsage.crossFilesystems': {
      label: 'Disknotkun: skanna önnur drif í undirmöppum',
      help: 'Slökkt: drif sem eru tengd inni í skönnuðu möppunni eru sýnd en ekki skönnuð.',
      keywords: 'disknotkun tengja drif diskhluti net skráakerfi mount',
    },
    'diskUsage.chart': {
      label: 'Disknotkun: myndrit',
      help: 'Hringir sýna möppustigin, flísar sýna best stórar skrár djúpt inni.',
      keywords: 'disknotkun myndrit graf hringir flísar',
    },
    'watch.pollNetwork': {
      label: 'Fylgjast með netdrifum með reglulegri athugun',
      help: 'Netdrif senda engar tilkynningar um breytingar; regluleg athugun uppfærir þau á nokkurra sekúndna fresti (meira álag).',
      keywords: 'fylgjast uppfæra net nfs smb polling athugun',
    },
    'shell.enabled': {
      label: 'Skeljarstika',
      help: 'Skipanalínan fyrir ofan hnappana (Shift+F11). Hún keyrir aðeins það sem þú slærð inn og staðfestir með Enter.',
      keywords: 'skel skipanalína útstöð cmd shell kvaðning',
    },
    'shell.loginPath': {
      label: 'Forrit úr innskráningarskelinni',
      help: 'Les PATH og tungumál úr innskráningarskelinni þinni svo að forrit úr Homebrew, nvm, pnpm eða cargo finnist. „Með .zshrc/.bashrc“ les líka gagnvirku ræsiskrána þar sem mörg verkfæri bæta við PATH; „Innskráningarskel“ les aðeins .zprofile/.bash_profile – stilltu þá PATH þar.',
      keywords: 'path homebrew brew umhverfi innskráning snið zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Skel á Windows',
      help: 'cmd.exe eins og í Total Commander, eða PowerShell (pwsh ef það er uppsett).',
      keywords: 'windows cmd powershell pwsh skel',
    },
    'terminal.enabled': {
      label: 'Útstöð',
      help: 'Útstöðvarreiturinn neðst í glugganum (Mod+J): raunverulegar skeljar með flipum. Aðeins það sem þú slærð inn þar berst til skeljar. Innflutningur stillinga breytir aldrei þessum rofa.',
      keywords: 'útstöð terminal pty skel zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Leturstærð í útstöð',
      help: 'Í dílum.',
      keywords: 'útstöð letur stærð',
    },
    'terminal.scrollback': {
      label: 'Línur í skrunminni útstöðvar',
      help: 'Hversu margar úttakslínur útstöð geymir til að skruna til baka og leita.',
      keywords: 'útstöð skruna ferill línur biðminni scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Sækja af vefslóðum)',
      help: 'Full slóð yt-dlp-forritsins. Autt: leitað er að því í PATH innskráningarskeljarinnar og á venjulegum stöðum (Homebrew …). Forritið sækir hvorki né uppfærir yt-dlp.',
      keywords: 'sækja niðurhal vefslóð url yt-dlp youtube myndskeið hljóð forrit slóð',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Sækja af vefslóðum)',
      help: 'Full slóð ffmpeg (gert er ráð fyrir ffprobe við hliðina). Autt: leitað er að því. Nauðsynlegt fyrir hljóð eingöngu, mp4/mkv-hylki og innfellingu.',
      keywords: 'sækja niðurhal ffmpeg ffprobe sameina hljóð mp3 forrit slóð',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-keyrsluumhverfi (Sækja af vefslóðum)',
      help: 'Full slóð deno eða node. Autt: leitað er að því (deno fyrst). YouTube þarf slíkt.',
      keywords: 'sækja niðurhal deno node javascript keyrsluumhverfi youtube forrit slóð',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-forrit',
      help: 'Full slóð exiftool-forritsins. Autt: leitað er að því í PATH innskráningarskeljarinnar og á venjulegum stöðum (Homebrew …). Aðeins notað til að lesa lýsigögn; forritið uppfærir það aldrei.',
      keywords: 'lýsigögn exif exiftool ljósmynd tónlist merki forrit slóð metadata',
    },
    'search.recent': {
      label: 'Nýlegar leitir',
      help: 'Síðustu 10 leitir eru geymdar eftir endurræsingu.',
      keywords: 'leita finna ferill nýlegt',
    },
    'search.templates': {
      label: 'Eigin leitarsniðmát',
      help: 'Sniðmát sem voru vistuð í leitarglugganum (allt að 50); þar er hægt að eyða stökum sniðmátum.',
      keywords: 'leita finna sniðmát forstilling eigin',
    },
    'selectIf.templates': {
      label: 'Eigin sniðmát fyrir „Merkja ef“',
      help: 'Sniðmát sem voru vistuð í glugganum „Merkja ef…“ (allt að 50); þar er hægt að eyða stökum sniðmátum.',
      keywords: 'merkja ef velja fylgiskrá sniðmát forstilling eigin',
    },
    'dialogs.recent': {
      label: 'Síðasti innsláttur í verkfæragluggum',
      help: 'Merkja ef, Hópa skrár, Taka til í möppum, Búa til margar möppur og Búa til gátsummur opnast með gildum síðustu keyrslu.',
      keywords: 'muna síðast innsláttur gluggi merkja ef hópa taka til möppur sniðmát',
    },
    'palette.index': {
      label: 'Nafnavísir fyrir pallettuna',
      help: 'Nöfn, stærðir og dagsetningar atriða í leitarmöppunum, byggt í bakgrunni og haldið uppfærðu – aðeins í minni, aldrei á diski, ekkert innihald skráa. Slökkt: pallettan leitar beint í möppunum (hægara).',
      keywords: 'palletta vísir leita finna skrár allt flýtiopnun index',
    },
    'palette.roots': {
      label: 'Leitarmöppur',
      help: 'Ein mappa í hverri línu; autt = heimamappan. Aðeins er leitað í möppum á þjóni og í safnskrám ef þær eru á listanum hér (beint, ekki í vísi).',
      keywords: 'palletta vísir rætur möppur leita hvar',
    },
    'palette.excludes': {
      label: 'Nöfn sem er sleppt',
      help: 'Nöfn eða mynstur aðskilin með „;“ – slíkar skrár og möppur fara ekki í vísinn og ekki er leitað í þeim (t.d. node_modules; .git; *.tmp).',
      keywords: 'palletta vísir útiloka sleppa hunsa node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Minni fyrir vísi (MB)',
      help: 'Efri mörk vísisins í minni (um 50 MB á hverja milljón atriða). Þegar hann er fullur er leitað beint í afganginum.',
      keywords: 'palletta vísir minni ram hámark stærð megabæti',
    },
    'palette.includeHidden': {
      label: 'Falin atriði í pallettunni',
      help: 'Punktaskrár og faldar möppur fara líka í vísinn og finnast.',
      keywords: 'palletta falið punktur skrár vísir',
    },
    'palette.systemSearch': {
      label: 'Nota kerfisleitina',
      help: 'Spyr líka Spotlight (macOS) eða plocate/locate (Linux); hver niðurstaða er athuguð. Ekki tiltækt á Windows.',
      keywords: 'palletta spotlight mdfind locate plocate kerfi leita',
    },
    'palette.maxHits': {
      label: 'Niðurstöður í hverri fyrirspurn',
      help: 'Að hámarki þetta margar skrár og möppur í hverri fyrirspurn (minnisnotkun hverrar fyrirspurnar helst lítil).',
      keywords: 'palletta niðurstöður hámark fjöldi',
    },
    'mcp.enabled': {
      label: 'Leyfa gervigreindarfulltrúum að vinna með þessu forriti (MCP)',
      help: 'Slökkt: ekkert hlustar. Kveikt: MCP-biðlari á þessari tölvu (Claude Desktop, Claude Code) getur séð spjöldin, leitað í leyfðum möppum og lagt til skráaraðgerðir – spurt er um hvern nýjan biðlara og engu er breytt án þess að þú staðfestir það í þessum glugga.',
      keywords: 'mcp model context protocol gervigreind ai fulltrúi claude aðstoð viðmót sökkull',
    },
    'mcp.allowContent': {
      label: 'Leyfa innihald skráa',
      help: 'Fulltrúar mega lesa textaskrár (allt að 256 KiB hverja) og leita inni í skrám. Slökkt: aðeins nöfn, stærðir og dagsetningar. Skrár sem geyma yfirleitt aðgangsupplýsingar (.ssh, .env …) eru aldrei lesnar.',
      keywords: 'mcp innihald lesa texti persónuvernd',
    },
    'mcp.roots': {
      label: 'Möppur sem fulltrúar mega sjá',
      help: 'Ein mappa í hverri línu; autt = heimamappan þín. Öllu utan þeirra er hafnað – líka í gegnum tengil. Möppur þessa forrits (stillingar, tengingar) eru aldrei sýnilegar.',
      keywords: 'mcp rætur möppur svið leyft',
    },
    'mcp.clients': {
      label: 'Biðlarar sem eru alltaf leyfðir',
      help: 'Nöfn sem þú svaraðir með „Leyfa alltaf“, eitt í hverri línu. Eyddu línu til að afturkalla leyfið: biðlarinn er aftengdur og spurt er um hann aftur.',
      keywords: 'mcp biðlarar pörun alltaf afturkalla',
    },
    'imageOverview.tileSize': {
      label: 'Myndayfirlit: stærð flísa',
      help: 'Breidd flísar í dílum (96–640); einnig með sleðanum, Mod+= / Mod+- og Mod+músarhjóli.',
      keywords: 'myndayfirlit smámyndir flísar stærð myndir ljósmyndir',
    },
    'imageOverview.sort': {
      label: 'Myndayfirlit: röð',
      help: 'Röð myndanna í myndayfirlitinu (Mod+Shift+I).',
      keywords: 'myndayfirlit raða röð myndir',
    },
    'imageOverview.tree': {
      label: 'Myndayfirlit: möpputré',
      help: 'Sýnir möppuna og undirmöppur hennar vinstra megin við myndirnar.',
      keywords: 'myndayfirlit tré möppur',
    },
    'imageOverview.treeWidth': {
      label: 'Myndayfirlit: breidd trésins',
      help: 'Í dílum; einnig með því að draga brún þess.',
      keywords: 'myndayfirlit tré breidd',
    },
    'imageOverview.largeMode': {
      label: 'Myndayfirlit: stór sýn',
      help: 'Hvar tvísmellur sýnir mynd; F skiptir á milli á meðan hún er sýnd.',
      keywords: 'myndayfirlit stór sýn allur skjárinn gluggi',
    },
  },
  values: {
    auto: 'Sjálfvirkt',
    system: 'Kerfi',
    session: 'Endurheimta flipana',
    home: 'Heimamappa',
    binary: 'Tvíundakerfi (KB)',
    decimal: 'Tugakerfi (kB)',
    bytes: 'Bæti',
    locale: 'Snið tungumálsins',
    iso: 'áááá-mm-dd kk:mm',
    condensed: 'Þétt',
    normal: 'Venjuleg',
    spacious: 'Rúm',
    open: 'Opna með sjálfgefnu forriti',
    download: 'Sækja',
    view: 'Skoða (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Slökkt',
    login: 'Innskráningarskel (.zprofile)',
    loginInteractive: 'Innskráningarskel með .zshrc/.bashrc',
    allocated: 'Á diski',
    logical: 'Stærð',
    sunburst: 'Hringir',
    treemap: 'Flísar',
    alpha: 'Stafrófsröð',
    recent: 'Nýjast fyrst',
    window: 'Í glugganum',
    screen: 'Allur skjárinn',
    name: 'Nafn',
    date: 'Dagsetning',
    size: 'Stærð',
    keycap: 'Lyklatákn',
    underline: 'Undirstrikaður bókstafur',
    type: 'Tegund',
  } as Readonly<Record<string, string>>,
  on: 'Kveikt',
  clearRecent: 'Hreinsa',
  shellIntro: 'Skeljarferillinn er geymdur í shell-history.json í möppu forritsins (100 skipanir).',
  mcpIntro:
    'MCP gerir gervigreindarfulltrúa kleift að vinna með forritinu á meðan það er í gangi: hann sér það sem þú sérð og leggur til; þú staðfestir. Það er ekkert verkfæri fyrir skelina, til að opna skrár, fyrir lykilorð eða til að tengjast þjónum.',
  mcpSetup:
    'Settu biðlarann upp með skipun þessa forrits og viðfanginu --mcp (docs/mcp.md). Aðeins forrit á notandareikningnum þínum á þessari tölvu geta tengst.',
  mcpShowLog: 'Tengingar og annáll…',
  paletteIntro:
    'Skipanapallettan (Mod+Shift+P) finnur aðgerðir, möppur og skrár. Vísirinn er aðeins til í minni og hverfur þegar forritinu er lokað.',
  indexState: {
    off: 'Slökkt er á vísinum.',
    waiting: 'Vísirinn ræsist eftir andartak.',
    building: 'Verið er að byggja vísinn…',
    ready: 'Vísirinn er tilbúinn.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString(localeFor('is'))} atriði, ${mb} af ${max} MB, byggt á ${(ms / 1000).toFixed(1).replace('.', ',')} sek.`,
  indexFull: 'Minnishámarki náð: ekki eru öll atriði í vísinum.',
  indexProblems: (list: readonly string[]) =>
    `Sleppt (ekki nothæf mappa eða mynstur): ${list.join(', ')}`,
  indexWakesDisks:
    'Þegar vísirinn er byggður er hver mappa lesin og sofandi diskar vaktir. Án hans leitar pallettan jafnóðum og finnur minna.',
  indexNotWatching:
    'Ekki er fylgst með breytingum (of margar möppur) – vísirinn er endurnýjaður á klukkustundar fresti.',
  rebuildIndex: 'Byggja aftur',
  clearIndex: 'Fjarlægja úr minni',
  linesPlaceholder: 'Eitt í hverri línu',
  clearShellHistory: 'Hreinsa skeljarferil',
  shellHistoryCleared: 'Skeljarferillinn var hreinsaður.',
  recentCount: (n: number) => `${n} ${form(n, { one: 'leit munuð', other: 'leitir munaðar' })}`,
  templateCount: (n: number) => `${n} ${form(n, { one: 'eigið sniðmát', other: 'eigin sniðmát' })}`,
  dialogCount: (n: number) =>
    `${n} ${form(n, { one: 'gluggi munaður', other: 'gluggar munaðir' })}`,
  // keyboard
  keyboardIntro: 'Flýtilyklar fyrir hverja aðgerð; breytingarnar þínar eru geymdar í keymap.json.',
  editShortcuts: 'Breyta flýtilyklum…',
  resetShortcuts: 'Endurstilla alla flýtilykla',
  overridden: (n: number) => `${n} ${form(n, { one: 'aðgerð breytt', other: 'aðgerðum breytt' })}`,
  conflicts: (n: number) =>
    n === 0 ? 'Engir árekstrar.' : `${n} ${form(n, { one: 'árekstur', other: 'árekstrar' })}:`,
  // tools
  toolsIntro: 'Utanaðkomandi verkfæri eru stillt í tools.json (engin skel, listar viðfanga).',
  editTools: 'Stillingar verkfæra…',
  toolCount: (n: number) => `${n} verkfæri`,
  // buttons & file types (design 022)
  customizeIntro:
    'Hnapparnir í stikunni neðst (buttons.json) og skráategundir fyrir táknmyndir og merkingar (filetypes.json).',
  editButtons: 'Stillingar hnappa…',
  editFileTypes: 'Skráategundir…',
  editColumns: 'Dálkar…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Hnappar: innbyggðir.'
      : `Hnappar: ${n} ${form(n, { one: 'setti', other: 'settum' })} breytt.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Skráategundir: ${n} ${form(n, { one: 'flokkur', other: 'flokkar' })}${own ? ' (sérsniðið)' : ' (innbyggt)'}.`,
  // data
  dataIntro:
    'Allar stillingar í einni skrá: stillingar, flýtilyklar, litastef, endurnefningarforstillingar, verkfæri, hnappar, skráategundir.',
  exportTo: 'Flytja út í möppu',
  export: 'Flytja út',
  exported: (path: string) => `Flutt út í ${path}`,
  importFrom: 'Flytja inn skrá',
  import: 'Flytja inn',
  importParts: 'Flytja inn',
  parts: {
    settings: 'Stillingar',
    keymap: 'Flýtilyklar',
    themes: 'Litastef',
    renamePresets: 'Endurnefningarforstillingar',
    tools: 'Verkfæri',
    buttons: 'Hnappar',
    fileTypes: 'Skráategundir',
    starter: 'Ræsivalmynd',
    fileActions: 'Aðgerðir við tvísmell',
    urlDownload: 'Niðurhalsforstillingar',
    connections: 'Tengingar við þjóna (án lykilorða)',
  },
  toolsWarning:
    'Verkfæri, atriði í ræsivalmynd og aðgerðir við tvísmell ræsa forrit – flyttu þau aðeins inn úr skrá sem þú treystir.',
  imported: (parts: string) => `Flutt inn: ${parts}.`,
  importedNothing: 'Ekkert var flutt inn.',
  skipped: (part: string) => `${part}: vantar eða er ógilt í skránni – sleppt.`,
  failed: (part: string, path: string) => `${part}: ekki tókst að skrifa (${path}).`,
  resetAll: 'Endurstilla allar stillingar',
  resetAllConfirm:
    'Endurstilla allar stillingar á sjálfgefin gildi? Flýtilyklar, litastef og verkfæri haldast.',
  resetAllTitle: 'Endurstilla stillingar',
  resetAllButton: 'Endurstilla',
  fileHint: 'Stungið er upp á möppu virka spjaldsins og skránni undir bendlinum.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Ekki tókst að hlaða inn tungumálinu ${name} – tungumálið helst óbreytt. Endurlestu síðuna eða ræstu forritið aftur.`,
    broken: (path: string | null) =>
      path
        ? `Stillingaskráin var skemmd; sjálfgefin gildi eru notuð. Gamla skráin var geymd sem ${path}.`
        : 'Stillingaskráin var skemmd; sjálfgefin gildi eru notuð og breytingar eru ekki vistaðar í þessari setu.',
    unreadable: (path: string | null) =>
      `Ekki var hægt að lesa stillingaskrána (${path ?? 'settings.json'}); breytingar eru ekki vistaðar í þessari setu.`,
    newer_version: () =>
      'Stillingaskráin er úr nýrri útgáfu; hún er notuð en ekki er skrifað yfir hana.',
    invalid_value: (key: string | null) =>
      `Stillingin ${key ?? ''} hafði ógilt gildi – sjálfgefið gildi er notað.`,
    unknown_dropped: (key: string | null) => `Óþekktri stillingu ${key ?? ''} var hent (of stór).`,
    not_saved: () => 'Stillingarnar eru ekki vistaðar í þessari setu.',
    other: (code: string) => `Stillingar: ${code}`,
  },
  saveFailed: (msg: string) => `Ekki tókst að vista stillingarnar: ${msg}`,
};
