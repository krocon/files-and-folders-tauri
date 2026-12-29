import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, form } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Gosodiadau',
  search: 'Chwilio’r gosodiadau',
  searchPlaceholder: 'Chwilio’r gosodiadau…',
  categories: 'Categorïau',
  results: (n: number) => `Canfuwyd ${n} ${form(n, { two: 'osodiad', other: 'gosodiad' })}`,
  noResults: 'Nid oes gosodiad yn cyfateb.',
  resetSection: 'Ailosod yr adran',
  resetSectionOf: (name: string) => `Ailosod yr adran ${name}`,
  close: 'Cau',
  changed: 'wedi’i newid',
  restart: 'Yn dod i rym wrth gychwyn nesaf.',
  newTabs: 'Yn berthnasol i dabiau newydd.',
  cat: {
    general: 'Cyffredinol',
    view: 'Golwg',
    behavior: 'Ymddygiad',
    shell: 'Cragen',
    palette: 'Palet a mynegai',
    mcp: 'MCP (asiantau AI)',
    keyboard: 'Bysellfwrdd',
    tools: 'Offer',
    customize: 'Botymau a mathau o ffeiliau',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Iaith',
      help: 'Iaith y rhyngwyneb defnyddiwr; mae dyddiadau a rhifau’n ei dilyn.',
      keywords: 'iaith cymraeg locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Wrth gychwyn',
      help: 'Beth mae’r ddau banel yn ei ddangos pan fydd yr ap yn cychwyn.',
      keywords: 'cychwyn ffolder sesiwn tabiau cartref start session',
    },
    'general.checkForUpdates': {
      label: 'Chwilio am ddiweddariadau yn awtomatig',
      help: 'Unwaith y dydd, mae’n anfon un cais at GitHub (dim data personol) ac yn dangos hysbysiad pan fydd fersiwn mwy newydd wedi’i gyhoeddi.',
      keywords: 'diweddariad fersiwn rhyddhad newydd github rhyngrwyd rhwydwaith update',
    },
    'general.diskAccessHint': {
      label: 'Awgrym ar gyfer mynediad llawn i’r ddisg (macOS)',
      help: 'Yn dangos awgrym tra bo macOS yn dal i ofyn am bob ffolder warchodedig ar wahân. Mae’r awgrym yn arwain at y switsh yn System Settings.',
      keywords: 'mynediad llawn disg caniatâd preifatrwydd macos dogfennau full disk access',
    },
    'view.sizeFormat': {
      label: 'Meintiau ffeiliau',
      help: 'Deuaidd (1 KB = 1024 beit), degol (1 kB = 1000 beit) neu union nifer y beitiau.',
      keywords: 'maint beitiau kb mb unedau size',
    },
    'view.dateFormat': {
      label: 'Fformat dyddiad',
      help: 'Fel yn eich iaith, neu flwyddyn-mis-diwrnod gydag amser (fel yn yr hen fersiwn).',
      keywords: 'dyddiad amser iso fformat date',
    },
    'view.density': {
      label: 'Uchder y rhesi',
      help: 'Cryno 24 px, arferol 30 px, eang 34 px (fel yn yr hen fersiwn).',
      keywords: 'dwysedd cryno rhes uchder density',
    },
    'view.sizeBars': {
      label: 'Barrau maint yn y rhestr',
      help: 'Bar ysgafn y tu ôl i bob maint, yn tyfu o’r dde: mae’r cofnod mwyaf a ddangosir yn llenwi’r golofn, a’r lleill mewn cyfrannedd. Mae ffolderi’n cymryd rhan unwaith y bydd eu maint yn hysbys.',
      keywords: 'maint bar barrau siart graff cyfran mwyaf colofn',
    },
    'view.downloadRows': {
      label: 'Dangos lawrlwythiadau fel y ffeil y byddant',
      help: 'Tra bo “Lawrlwytho o URLau” yn ysgrifennu ffeil, mae’r rhestr yn dangos un rhes gyda’i henw terfynol a’r cynnydd – mewn italig; nid oes modd ei marcio na’i defnyddio. I ffwrdd: mae’r rhestr yn dangos ffeiliau .part a .ytdl yt-dlp fel y maent.',
      keywords: 'lawrlwytho url yt-dlp part ytdl cynnydd bar dalfan download',
    },
    'view.folderBrackets': {
      label: 'Ffolderi mewn cromfachau',
      help: 'Yn dangos ffolderi fel [Enw] (hen fersiwn).',
      keywords: 'ffolder cromfachau enw',
    },
    'view.hideExtension': {
      label: 'Enwau heb estyniad',
      help: 'Mae’r estyniad yn aros yn weladwy yn y golofn Est.',
      keywords: 'estyniad ôl-ddodiad enw extension',
    },
    'view.showHidden': {
      label: 'Dangos ffeiliau cudd',
      help: 'Y rhagosodiad ar gyfer tabiau newydd; mae toglo (Ctrl+H / ⌘⇧.) yn newid y tab cyfredol.',
      keywords: 'cudd dot ffeiliau hidden',
    },
    'view.menuBar': {
      label: 'Bar dewislen',
      help: 'Windows a Linux; hebddo mae’r bar dewislen yn ymddangos tra byddwch yn ei ddefnyddio (Alt+M).',
      keywords: 'bar dewislen menu',
    },
    'view.dialogKeys': {
      label: 'Llwybrau byr ar fotymau deialog',
      help: 'Cap bysell: y llwybr byr ar ôl y label (⌘D, Enter, Esc). Llythyren wedi’i thanlinellu: Alt (⌥ ar y Mac) + y llythyren wedi’i thanlinellu, a ddewisir o’r label yn yr iaith gyfredol; mae Enter ac Esc yn dal i weithio, ac mae botymau na ellir eu dadwneud yn cadw eu cap bysell.',
      keywords: 'deialog botwm llwybr byr bysell tanlinellu alt cap',
    },
    'view.columns': {
      label: 'Colofnau’r rhestr ffeiliau',
      help: 'Pa golofnau mae’r rhestr yn eu dangos ac ym mha drefn, ar gyfer y ddau banel a phob tab. Hefyd: clic de ar bennyn y colofnau, dewislen Golwg → Colofnau. Cedwir y lledau fesul tab.',
      keywords: 'colofnau crëwyd cyrchwyd caniatadau priodoleddau math trefn cuddio dangos columns',
    },
    'view.thumbnailSize': {
      label: 'Golwg mân-luniau: maint y teils',
      help: 'Lled teilsen mewn picseli (64–320) yng ngolwg mân-luniau tab (Golwg → Mân-luniau).',
      keywords: 'mân-luniau teils maint lluniau rhagolwg golwg modd thumbnails',
    },
    'keyboard.layout': {
      label: 'Cynllun y bysellfwrdd',
      help: 'Labeli’r bysellau yn y deialog “Llwybrau byr bysellfwrdd”. Awtomatig: fe’i canfyddir o’r bysellau rydych yn eu teipio. Os yw’r labeli yn y llun o’r bysellfwrdd yn anghywir, dewiswch eich cynllun chi yma.',
      keywords: 'bysellfwrdd cynllun qwerty qwertz bysellau labeli keyboard layout',
    },
    'keyboard.showMap': {
      label: 'Dangos y bysellfwrdd yn y deialog llwybrau byr',
      help: 'Mae llun o fysellfwrdd uwchben y rhestr yn dangos beth mae pob bysell yn ei wneud. Mae angen ffenestr o 1000 × 700 picsel o leiaf.',
      keywords: 'bysellfwrdd llun map bysellau llwybrau byr',
    },
    'folderMenu.recentOrder': {
      label: 'Ffolderi diweddar yn y ddewislen ffolderi ▾',
      help: 'Yn nhrefn yr wyddor (mae ffolderi o’r un lle’n sefyll gyda’i gilydd) neu’r diweddaraf yn gyntaf.',
      keywords: 'ffolder dewislen diweddar hanes trefn didoli',
    },
    'behavior.deleteToTrash': {
      label: 'Mae Dileu’n symud i’r sbwriel',
      help: 'I ffwrdd: mae Dileu (F8) yn dileu’n barhaol – bob amser gyda chwestiwn.',
      keywords: 'dileu sbwriel bin ailgylchu parhaol delete trash',
    },
    'behavior.confirmTrash': {
      label: 'Gofyn cyn symud i’r sbwriel',
      help: 'Mae dileu’n barhaol bob amser yn gofyn.',
      keywords: 'cadarnhau cwestiwn dileu sbwriel',
    },
    'behavior.doubleClick': {
      label: 'Clic dwbl ar ffeil',
      help: 'Mae ffolderi bob amser yn agor.',
      keywords: 'clic dwbl llygoden agor gweld double click',
    },
    'behavior.spaceCalcSize': {
      label: 'Mae’r bylchwr yn cyfrifo maint ffolderi',
      help: 'Mae marcio ffolder â’r bylchwr hefyd yn cyfrifo ei maint.',
      keywords: 'bylchwr marcio ffolder maint space',
    },
    'behavior.propertiesAutoCount': {
      label: 'Cyfrif yn awtomatig yn Priodweddau',
      help: 'Mae priodweddau ffolder yn cyfrif ei ffeiliau, ei his-ffolderi a’i maint ar unwaith. I ffwrdd: dim ond ar ôl “Cyfrifo”.',
      keywords: 'priodweddau ffolder maint cyfrif ffeiliau is-ffolderi cyfrifo awtomatig',
    },
    'behavior.rememberFolders': {
      label: 'Cofio’r cyrchwr a’r marciau fesul ffolder',
      help: 'Mae pob tab yn cofio cyrchwr, marciau a safle sgrolio ei 50 ffolder ddiwethaf, hefyd ar draws ailgychwyn (folder-memory.json). Mae ei ddiffodd yn anghofio’r hyn a gadwyd.',
      keywords: 'cofio cyrchwr marciau dewis ffolder ailgychwyn cof hanes',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Clirio’r marciau wrth newid ffolder',
      help: 'Mae mynd i mewn i ffolder – un lefel i fyny neu i lawr, yn ôl/ymlaen neu lwybr newydd – yn dechrau heb farciau, hefyd pan ddewch yn ôl. Cofir y cyrchwr a’r safle sgrolio o hyd; mae newid tab ac ailgychwyn yn cadw’r marciau.',
      keywords: 'clirio dad-farcio marciau dewis llywio ffolder i fyny i lawr yn ôl',
    },
    'diskUsage.sizeMode': {
      label: 'Defnydd disg: meintiau',
      help: 'Mae “Ar y ddisg” yn cyfrif y blociau y mae ffeil yn eu cymryd (ychydig y mae ffeiliau gwasgarog a ffeiliau cwmwl yn eu cymryd); y maint yw’r hyn y mae’r ffeil yn ei adrodd. Yn berthnasol i sganiau newydd.',
      keywords: 'defnydd disg lle dyranedig rhesymegol maint blociau',
    },
    'diskUsage.crossFilesystems': {
      label: 'Defnydd disg: sganio gyriannau eraill islaw',
      help: 'I ffwrdd: dangosir gyriannau sydd wedi’u gosod y tu mewn i’r ffolder a sganir, ond ni chânt eu sganio.',
      keywords: 'defnydd disg mount gyriant cyfrol rhwydwaith system ffeiliau',
    },
    'diskUsage.chart': {
      label: 'Defnydd disg: siart',
      help: 'Mae cylchoedd yn dangos lefelau’r ffolderi, teils sydd orau i ddangos ffeiliau mawr yn ddwfn y tu mewn.',
      keywords: 'defnydd disg siart sunburst treemap cylchoedd teils',
    },
    'watch.pollNetwork': {
      label: 'Gwylio gyriannau rhwydwaith drwy bolio',
      help: 'Nid yw gyriannau rhwydwaith yn anfon hysbysiadau newid; mae polio yn eu hadnewyddu bob ychydig eiliadau (mwy o lwyth).',
      keywords: 'gwylio adnewyddu rhwydwaith nfs smb polio polling',
    },
    'shell.enabled': {
      label: 'Bar cragen',
      help: 'Y llinell orchymyn uwchben y botymau (Shift+F11). Dim ond yr hyn rydych yn ei deipio ac yn ei gadarnhau ag Enter y mae’n ei redeg.',
      keywords: 'cragen llinell orchymyn terfynell consol shell cmd prompt',
    },
    'shell.loginPath': {
      label: 'Rhaglenni o’r gragen fewngofnodi',
      help: 'Yn darllen PATH a’r iaith o’ch cragen fewngofnodi, fel y canfyddir rhaglenni o Homebrew, nvm, pnpm neu cargo. Mae “gyda .zshrc/.bashrc” hefyd yn darllen y ffeil gychwyn ryngweithiol, lle mae llawer o offer yn ymestyn PATH; dim ond .zprofile/.bash_profile y mae “Cragen fewngofnodi” yn eu darllen – gosodwch PATH yno felly.',
      keywords: 'path homebrew brew amgylchedd mewngofnodi proffil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Cragen ar Windows',
      help: 'cmd.exe fel Total Commander, neu PowerShell (pwsh os yw wedi’i osod).',
      keywords: 'windows cmd powershell pwsh cragen',
    },
    'terminal.enabled': {
      label: 'Terfynell',
      help: 'Y maes terfynell ar waelod y ffenestr (Mod+J): cregyn go iawn gyda thabiau. Dim ond yr hyn rydych yn ei deipio yno sy’n cyrraedd cragen. Nid yw mewnforio gosodiadau byth yn newid y switsh hwn.',
      keywords: 'terfynell consol pty cragen zsh bash powershell xterm terminal',
    },
    'terminal.fontSize': {
      label: 'Maint ffont y derfynell',
      help: 'Mewn picseli.',
      keywords: 'terfynell ffont maint',
    },
    'terminal.scrollback': {
      label: 'Llinellau sgrolio’n ôl y derfynell',
      help: 'Sawl llinell o allbwn y mae terfynell yn ei chadw ar gyfer sgrolio’n ôl a chwilio.',
      keywords: 'terfynell sgrolio hanes llinellau byffer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Lawrlwytho o URLau)',
      help: 'Llwybr llawn y rhaglen yt-dlp. Gwag: chwilir amdani yn PATH eich cragen fewngofnodi a’r mannau arferol (Homebrew …). Nid yw’r ap byth yn lawrlwytho nac yn diweddaru yt-dlp.',
      keywords: 'lawrlwytho url yt-dlp youtube fideo sain rhaglen llwybr download',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Lawrlwytho o URLau)',
      help: 'Llwybr llawn ffmpeg (disgwylir ffprobe wrth ei ochr). Gwag: chwilir amdano. Mae ei angen ar gyfer sain yn unig, cynwysyddion mp4/mkv a mewnblannu.',
      keywords: 'lawrlwytho ffmpeg ffprobe cyfuno sain mp3 rhaglen llwybr',
    },
    'download.jsRuntimePath': {
      label: 'Amgylchedd rhedeg JavaScript (Lawrlwytho o URLau)',
      help: 'Llwybr llawn deno neu node. Gwag: chwilir amdano (deno yn gyntaf). Mae angen un ar YouTube.',
      keywords: 'lawrlwytho deno node javascript runtime youtube rhaglen llwybr',
    },
    'metadata.exiftoolPath': {
      label: 'Rhaglen ExifTool',
      help: 'Llwybr llawn y rhaglen exiftool. Gwag: chwilir amdani yn PATH eich cragen fewngofnodi a’r mannau arferol (Homebrew …). Fe’i defnyddir i ddarllen metadata yn unig; nid yw’r ap byth yn ei diweddaru.',
      keywords: 'metadata exif exiftool llun cerddoriaeth tagiau rhaglen llwybr',
    },
    'search.recent': {
      label: 'Chwiliadau diweddar',
      help: 'Cedwir y 10 chwiliad diwethaf ar draws ailgychwyn.',
      keywords: 'chwilio canfod hanes diweddar',
    },
    'search.templates': {
      label: 'Eich templedi chwilio eich hun',
      help: 'Templedi a gadwyd yn y deialog canfod (hyd at 50); dilëwch rai unigol yno.',
      keywords: 'chwilio canfod templed eich hun',
    },
    'selectIf.templates': {
      label: 'Eich templedi “Marcio os” eich hun',
      help: 'Templedi a gadwyd yn y deialog “Marcio os…” (hyd at 50); dilëwch rai unigol yno.',
      keywords: 'marcio os cydymaith sidecar templed eich hun select if',
    },
    'dialogs.recent': {
      label: 'Mewnbynnau diwethaf y deialogau offer',
      help: 'Mae Marcio os, Grwpio ffeiliau, Glanhau ffolderi, Creu sawl ffolder a Creu symiau gwirio yn agor gyda gwerthoedd eu rhediad diwethaf.',
      keywords: 'cofio diwethaf mewnbynnau deialog marcio os grwpio glanhau ffolderi mkdir templed',
    },
    'palette.index': {
      label: 'Mynegai enwau ar gyfer y palet',
      help: 'Enwau, meintiau a dyddiadau’r cofnodion o dan y ffolderi chwilio, wedi’u casglu yn y cefndir a’u cadw’n gyfredol – yn y cof yn unig, byth ar ddisg, heb gynnwys ffeiliau. I ffwrdd: mae’r palet yn chwilio’r ffolderi’n uniongyrchol (arafach).',
      keywords: 'palet mynegai chwilio canfod ffeiliau popeth agor yn gyflym index',
    },
    'palette.roots': {
      label: 'Ffolderi chwilio',
      help: 'Un ffolder i bob llinell; gwag = y ffolder gartref. Dim ond pan restrir ffolderi gweinydd ac archif yma y caiff y rheini eu chwilio (yn uniongyrchol, heb eu mynegeio).',
      keywords: 'palet mynegai gwreiddiau ffolderi chwilio ble',
    },
    'palette.excludes': {
      label: 'Enwau a hepgorir',
      help: 'Enwau neu batrymau wedi’u gwahanu â “;” – ni chaiff ffeiliau a ffolderi o’r fath eu mynegeio na’u chwilio (e.e. node_modules; .git; *.tmp).',
      keywords: 'palet mynegai eithrio hepgor anwybyddu node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Cof y mynegai (MB)',
      help: 'Terfyn uchaf y mynegai yn y cof (tua 50 MB am bob miliwn o gofnodion). Pan fydd yn llawn, chwilir y gweddill yn uniongyrchol.',
      keywords: 'palet mynegai cof ram terfyn maint megabeitiau',
    },
    'palette.includeHidden': {
      label: 'Cofnodion cudd yn y palet',
      help: 'Caiff ffeiliau dot a ffolderi cudd eu mynegeio a’u canfod hefyd.',
      keywords: 'palet cudd dot ffeiliau mynegai',
    },
    'palette.systemSearch': {
      label: 'Defnyddio chwiliad y system',
      help: 'Yn holi Spotlight (macOS) neu plocate/locate (Linux) hefyd; gwirir pob canlyniad. Nid yw ar gael ar Windows.',
      keywords: 'palet spotlight mdfind locate plocate system chwilio',
    },
    'palette.maxHits': {
      label: 'Canlyniadau fesul ymholiad',
      help: 'Dim mwy na hyn o ffeiliau a ffolderi fesul ymholiad (mae’r cof fesul ymholiad yn aros yn fach).',
      keywords: 'palet canlyniadau terfyn nifer',
    },
    'mcp.enabled': {
      label: 'Gadael i asiantau AI weithio gyda’r ap hwn (MCP)',
      help: 'I ffwrdd: nid oes dim yn gwrando. Ymlaen: gall cleient MCP ar y cyfrifiadur hwn (Claude Desktop, Claude Code) weld y paneli, chwilio yn y ffolderi a ganiateir a chynnig gweithrediadau ffeil – gofynnir i chi am bob cleient newydd, ac ni chaiff dim ei newid heb eich cadarnhad yn y ffenestr hon.',
      keywords: 'mcp model context protocol ai asiant claude cynorthwyydd rhyngwyneb soced',
    },
    'mcp.allowContent': {
      label: 'Caniatáu cynnwys ffeiliau',
      help: 'Caiff asiantau ddarllen ffeiliau testun (hyd at 256 KiB yr un) a chwilio y tu mewn i ffeiliau. I ffwrdd: enwau, meintiau a dyddiadau yn unig. Ni ddarllenir byth ffeiliau sydd fel arfer yn dal manylion mewngofnodi (.ssh, .env …).',
      keywords: 'mcp cynnwys darllen testun preifatrwydd',
    },
    'mcp.roots': {
      label: 'Ffolderi y caiff asiantau eu gweld',
      help: 'Un ffolder i bob llinell; gwag = eich ffolder gartref. Gwrthodir popeth y tu allan – hefyd drwy ddolen. Nid yw ffolderi’r ap hwn (gosodiadau, cysylltiadau) byth yn weladwy.',
      keywords: 'mcp gwreiddiau ffolderi cwmpas caniateir',
    },
    'mcp.clients': {
      label: 'Cleientiaid a ganiateir bob amser',
      help: 'Enwau yr atebasoch “Caniatáu bob amser” iddynt, un i bob llinell. Dilëwch linell i’w dynnu’n ôl: datgysylltir y cleient a gofynnir amdano eto.',
      keywords: 'mcp cleientiaid paru bob amser dirymu',
    },
    'imageOverview.tileSize': {
      label: 'Trosolwg delweddau: maint y teils',
      help: 'Lled teilsen mewn picseli (96–640); hefyd â’r llithrydd, Mod+= / Mod+- a Mod+olwyn y llygoden.',
      keywords: 'trosolwg delweddau mân-luniau teils maint lluniau',
    },
    'imageOverview.sort': {
      label: 'Trosolwg delweddau: trefn',
      help: 'Trefn y delweddau yn y trosolwg delweddau (Mod+Shift+I).',
      keywords: 'trosolwg delweddau didoli trefn lluniau',
    },
    'imageOverview.tree': {
      label: 'Trosolwg delweddau: coeden ffolderi',
      help: 'Yn dangos y ffolder a’i his-ffolderi i’r chwith o’r delweddau.',
      keywords: 'trosolwg delweddau coeden ffolderi',
    },
    'imageOverview.treeWidth': {
      label: 'Trosolwg delweddau: lled y goeden',
      help: 'Mewn picseli; hefyd drwy lusgo ei hymyl.',
      keywords: 'trosolwg delweddau coeden lled',
    },
    'imageOverview.largeMode': {
      label: 'Trosolwg delweddau: golwg fawr',
      help: 'Ble mae clic dwbl yn dangos delwedd; mae F yn newid tra caiff ei dangos.',
      keywords: 'trosolwg delweddau golwg fawr sgrin lawn ffenestr',
    },
  },
  values: {
    auto: 'Awtomatig',
    system: 'System',
    session: 'Adfer y tabiau',
    home: 'Ffolder gartref',
    binary: 'Deuaidd (KB)',
    decimal: 'Degol (kB)',
    bytes: 'Beitiau',
    locale: 'Fformat yr iaith',
    iso: 'bbbb-mm-dd aa:mm',
    condensed: 'Cryno',
    normal: 'Arferol',
    spacious: 'Eang',
    open: 'Agor â’r ap rhagosodedig',
    download: 'Lawrlwytho',
    view: 'Gweld (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'I ffwrdd',
    login: 'Cragen fewngofnodi (.zprofile)',
    loginInteractive: 'Cragen fewngofnodi gyda .zshrc/.bashrc',
    allocated: 'Ar y ddisg',
    logical: 'Maint',
    sunburst: 'Cylchoedd',
    treemap: 'Teils',
    alpha: 'Yn nhrefn yr wyddor',
    recent: 'Y diweddaraf yn gyntaf',
    window: 'Yn y ffenestr',
    screen: 'Sgrin gyfan',
    name: 'Enw',
    date: 'Dyddiad',
    size: 'Maint',
    keycap: 'Cap bysell',
    underline: 'Llythyren wedi’i thanlinellu',
    type: 'Math',
  } as Readonly<Record<string, string>>,
  on: 'Ymlaen',
  clearRecent: 'Clirio',
  shellIntro: 'Cedwir hanes y gragen yn shell-history.json yn ffolder yr ap (100 gorchymyn).',
  mcpIntro:
    'Mae MCP yn gadael i asiant AI weithio gyda’r ap sy’n rhedeg: mae’n gweld yr hyn a welwch chi ac yn cynnig; chi sy’n cadarnhau. Nid oes offeryn ar gyfer y gragen, ar gyfer agor ffeiliau, ar gyfer cyfrineiriau nac ar gyfer cysylltu â gweinyddion.',
  mcpSetup:
    'Gosodwch y cleient â gorchymyn yr ap hwn a’r argument --mcp (docs/mcp.md). Dim ond rhaglenni eich cyfrif defnyddiwr chi ar y cyfrifiadur hwn all gysylltu.',
  mcpShowLog: 'Cysylltiadau a log…',
  paletteIntro:
    'Mae’r palet gorchmynion (Mod+Shift+P) yn canfod gweithredoedd, ffolderi a ffeiliau. Dim ond yn y cof y mae’r mynegai’n byw, ac mae’n diflannu gyda’r ap.',
  indexState: {
    off: 'Mae’r mynegai i ffwrdd.',
    waiting: 'Bydd y mynegai’n cychwyn ymhen eiliad.',
    building: 'Mae’r mynegai’n cael ei adeiladu…',
    ready: 'Mae’r mynegai’n barod.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('cy-GB')} ${entryWord(entries)}, ${mb} o ${max} MB, adeiladwyd mewn ${(ms / 1000).toFixed(1)} e`,
  indexFull: 'Cyrhaeddwyd y terfyn cof: nid yw pob cofnod yn y mynegai.',
  indexProblems: (list: readonly string[]) =>
    `Hepgorwyd (nid ffolder na phatrwm y gellir ei ddefnyddio): ${list.join(', ')}`,
  indexWakesDisks:
    'Mae adeiladu’r mynegai’n darllen pob ffolder ac yn deffro disgiau sy’n cysgu. Hebddo, mae’r palet yn chwilio’n fyw ac yn canfod llai.',
  indexNotWatching:
    'Ni wylir newidiadau (gormod o ffolderi) – caiff y mynegai ei adnewyddu bob awr.',
  rebuildIndex: 'Adeiladu eto',
  clearIndex: 'Tynnu o’r cof',
  linesPlaceholder: 'Un i bob llinell',
  clearShellHistory: 'Clirio hanes y gragen',
  shellHistoryCleared: 'Cliriwyd hanes y gragen.',
  recentCount: (n: number) => `Cofir ${n} chwiliad`,
  templateCount: (n: number) => `${n} o’ch templedi eich hun`,
  dialogCount: (n: number) => `Cofir ${n} ${form(n, { two: 'ddeialog', other: 'deialog' })}`,
  // keyboard
  keyboardIntro: 'Llwybrau byr fesul gweithred; cedwir eich newidiadau yn keymap.json.',
  editShortcuts: 'Golygu’r llwybrau byr…',
  resetShortcuts: 'Ailosod pob llwybr byr',
  overridden: (n: number) =>
    `Newidiwyd ${n} ${form(n, { one: 'weithred', two: 'weithred', other: 'gweithred' })}`,
  conflicts: (n: number) =>
    n === 0 ? 'Dim gwrthdaro.' : `${n} ${form(n, { two: 'wrthdaro', other: 'gwrthdaro' })}:`,
  // tools
  toolsIntro: 'Ffurfweddir offer allanol yn tools.json (dim cragen, rhestrau argumentau).',
  editTools: 'Ffurfweddu offer…',
  toolCount: (n: number) => `${n} offeryn`,
  // buttons & file types (design 022)
  customizeIntro:
    'Botymau’r bar gwaelod (buttons.json) a’r mathau o ffeiliau ar gyfer eiconau a marcio (filetypes.json).',
  editButtons: 'Ffurfweddu botymau…',
  editFileTypes: 'Mathau o ffeiliau…',
  editColumns: 'Colofnau…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Botymau: rhai mewnol.' : `Botymau: newidiwyd ${n} set.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Mathau o ffeiliau: ${n} ${form(n, { two: 'gategori', few: 'chategori', many: 'chategori', other: 'categori' })}${own ? ' (eich rhai eich hun)' : ' (rhai mewnol)'}.`,
  // data
  dataIntro:
    'Pob gosodiad mewn un ffeil: gosodiadau, llwybrau byr, cynlluniau lliw, templedi ailenwi, offer, botymau, mathau o ffeiliau.',
  exportTo: 'Allforio i ffolder',
  export: 'Allforio',
  exported: (path: string) => `Allforiwyd i ${path}`,
  importFrom: 'Mewnforio ffeil',
  import: 'Mewnforio',
  importParts: 'Mewnforio',
  parts: {
    settings: 'Gosodiadau',
    keymap: 'Llwybrau byr',
    themes: 'Cynlluniau lliw',
    renamePresets: 'Templedi ailenwi',
    tools: 'Offer',
    buttons: 'Botymau',
    fileTypes: 'Mathau o ffeiliau',
    starter: 'Dewislen gychwyn',
    fileActions: 'Gweithredoedd clic dwbl',
    urlDownload: 'Templedi lawrlwytho',
    connections: 'Cysylltiadau gweinydd (heb gyfrineiriau)',
  },
  toolsWarning:
    'Mae offer, cofnodion y ddewislen gychwyn a gweithredoedd clic dwbl yn cychwyn rhaglenni – peidiwch â’u mewnforio ond o ffeil yr ydych yn ymddiried ynddi.',
  imported: (parts: string) => `Mewnforiwyd: ${parts}.`,
  importedNothing: 'Ni fewnforiwyd dim.',
  skipped: (part: string) => `${part}: ar goll neu’n annilys yn y ffeil – hepgorwyd.`,
  failed: (part: string, path: string) => `${part}: methwyd ysgrifennu (${path}).`,
  resetAll: 'Ailosod pob gosodiad',
  resetAllConfirm:
    'Ailosod pob gosodiad i’r rhagosodiadau? Mae llwybrau byr, cynlluniau lliw ac offer yn aros.',
  resetAllTitle: 'Ailosod y gosodiadau',
  resetAllButton: 'Ailosod',
  fileHint: 'Awgrymir ffolder y panel gweithredol a’r ffeil dan y cyrchwr.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Methwyd llwytho ${name} – mae’r iaith yn aros fel y mae. Ail-lwythwch y dudalen neu ailgychwynnwch yr ap.`,
    broken: (path: string | null) =>
      path
        ? `Roedd y ffeil gosodiadau wedi’i difrodi; defnyddir y rhagosodiadau. Cadwyd yr hen ffeil fel ${path}.`
        : 'Roedd y ffeil gosodiadau wedi’i difrodi; defnyddir y rhagosodiadau ac ni chedwir newidiadau yn y sesiwn hon.',
    unreadable: (path: string | null) =>
      `Methwyd darllen y ffeil gosodiadau (${path ?? 'settings.json'}); ni chedwir newidiadau yn y sesiwn hon.`,
    newer_version: () =>
      'Daw’r ffeil gosodiadau o fersiwn mwy newydd; fe’i defnyddir ond ni chaiff ei throsysgrifo.',
    invalid_value: (key: string | null) =>
      `Roedd gan y gosodiad ${key ?? ''} werth annilys – defnyddiwyd y rhagosodiad.`,
    unknown_dropped: (key: string | null) =>
      `Gollyngwyd y gosodiad anhysbys ${key ?? ''} (rhy fawr).`,
    not_saved: () => 'Ni chedwir y gosodiadau yn y sesiwn hon.',
    other: (code: string) => `Gosodiadau: ${code}`,
  },
  saveFailed: (msg: string) => `Methwyd cadw’r gosodiadau: ${msg}`,
};
