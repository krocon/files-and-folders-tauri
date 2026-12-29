import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  categories,
  conflicts as countConflicts,
  entries as countEntries,
  noun,
  templates,
  tools,
} from './words';

const settingsFound = noun('socrú', 'shocrú', 'socrú', 'socrú');
const searches = noun('chuardach', 'chuardach', 'gcuardach', 'cuardach');
const dialogs = noun('dialóg', 'dhialóg', 'ndialóg', 'dialóg');
const actions = noun('ghníomh', 'ghníomh', 'ngníomh', 'gníomh');
const sets = noun('tacar', 'thacar', 'dtacar', 'tacar');

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Socruithe',
  search: 'Cuardaigh socruithe',
  searchPlaceholder: 'Cuardaigh socruithe…',
  categories: 'Catagóirí',
  results: (n: number) => `Aimsíodh ${settingsFound(n)}`,
  noResults: 'Níl aon socrú ann a mheaitseálann.',
  resetSection: 'Athshocraigh an rannán',
  resetSectionOf: (name: string) => `Athshocraigh an rannán ${name}`,
  close: 'Dún',
  changed: 'athraithe',
  restart: 'I bhfeidhm ón gcéad tosú eile.',
  newTabs: 'I bhfeidhm ar chluaisíní nua.',
  cat: {
    general: 'Ginearálta',
    view: 'Amharc',
    behavior: 'Iompar',
    shell: 'Blaosc',
    palette: 'Pailéad agus innéacs',
    mcp: 'MCP (gníomhairí IS)',
    keyboard: 'Méarchlár',
    tools: 'Uirlisí',
    customize: 'Cnaipí agus cineálacha comhad',
    data: 'Sonraí',
  },
  items: {
    'general.language': {
      label: 'Teanga',
      help: 'Teanga an chomhéadain; leanann dátaí agus uimhreacha í.',
      keywords: 'locale teanga gaeilge english deutsch français español polski русский',
    },
    'general.startFolder': {
      label: 'Ag an tosú',
      help: 'An méid a thaispeánann an dá phainéal nuair a thosaíonn an aip.',
      keywords: 'tosú tosaigh fillteán seisiún cluaisíní baile',
    },
    'general.checkForUpdates': {
      label: 'Lorg nuashonruithe go huathoibríoch',
      help: 'Uair sa lá, seolann sé iarratas amháin chuig GitHub (gan sonraí pearsanta) agus taispeánann sé leid nuair a fhoilsítear leagan níos nuaí.',
      keywords: 'nuashonrú leagan eisiúint nua github idirlíon líonra',
    },
    'general.diskAccessHint': {
      label: 'Leid faoi rochtain iomlán ar an diosca (macOS)',
      help: 'Taispeánann sé leid fad is a chuireann macOS ceist fós faoi gach fillteán cosanta ar leith. Treoraíonn an leid chuig an lasc in System Settings thú.',
      keywords: 'rochtain iomlán diosca cead príobháideachas macos full disk access',
    },
    'view.sizeFormat': {
      label: 'Méideanna comhad',
      help: 'Dénártha (1 KB = 1024 beart), deachúlach (1 kB = 1000 beart) nó bearta beachta.',
      keywords: 'méid bearta kb mb aonaid bytes',
    },
    'view.dateFormat': {
      label: 'Formáid an dáta',
      help: 'Mar atá i do theanga, nó bliain-mí-lá leis an am (mar a bhí sa seanleagan).',
      keywords: 'dáta am iso formáid',
    },
    'view.density': {
      label: 'Airde na rónna',
      help: 'Dlúth 24 px, gnáth 30 px, fairsing 34 px (mar a bhí sa seanleagan).',
      keywords: 'dlús dlúth ró airde fairsing',
    },
    'view.sizeBars': {
      label: 'Barraí méide sa liosta',
      help: 'Barra bog taobh thiar de gach méid, ag fás ón taobh deas: líonann an iontráil is mó atá ar taispeáint an colún, agus na cinn eile i gcomhréir. Tá fillteáin páirteach ann a luaithe is eol a méid.',
      keywords: 'méid barra barraí cairt graf comhréir is mó colún',
    },
    'view.downloadRows': {
      label: 'Taispeáin íoslódálacha mar an comhad a bheidh iontu',
      help: 'Fad is atá “Íoslódáil ó URLanna” ag scríobh comhaid, taispeánann an liosta ró amháin leis an ainm a bheidh air agus an dul chun cinn – i gcló iodálach, ní féidir é a mharcáil ná a úsáid. As: taispeánann an liosta comhaid .part agus .ytdl de chuid yt-dlp mar atá siad.',
      keywords: 'íoslódáil url yt-dlp part ytdl dul chun cinn barra download',
    },
    'view.folderBrackets': {
      label: 'Fillteáin idir lúibíní',
      help: 'Taispeánann sé fillteáin mar [Ainm] (seanleagan).',
      keywords: 'fillteán lúibíní ainm',
    },
    'view.hideExtension': {
      label: 'Ainmneacha gan iarmhír',
      help: 'Fanann an iarmhír le feiceáil sa cholún “Iarm.”.',
      keywords: 'iarmhír ainm extension',
    },
    'view.showHidden': {
      label: 'Taispeáin comhaid fholaithe',
      help: 'Réamhshocrú do chluaisíní nua; athraíonn an lasc (Ctrl+H / ⌘⇧.) an cluaisín reatha.',
      keywords: 'folaithe ponc comhaid hidden',
    },
    'view.menuBar': {
      label: 'Barra roghchláir',
      help: 'Windows agus Linux; gan é seo, ní fheictear an barra roghchláir ach fad is atá tú á úsáid (Alt+M).',
      keywords: 'roghchlár barra',
    },
    'view.dialogKeys': {
      label: 'Aicearraí ar chnaipí dialóg',
      help: 'Eochairchaipín: an t-aicearra i ndiaidh an lipéid (⌘D, Enter, Esc). Litir faoi líne: Alt (⌥ ar an Mac) + an litir a bhfuil líne fúithi, roghnaithe ón lipéad sa teanga reatha; oibríonn Enter agus Esc i gcónaí, agus coinníonn cnaipí nach féidir a ngníomh a chur ar ceal a n-eochairchaipín.',
      keywords: 'dialóg cnaipe aicearra eochair litir líne alt',
    },
    'view.columns': {
      label: 'Colúin an liosta comhad',
      help: 'Cé na colúin a thaispeánann an liosta agus cén t-ord ina bhfuil siad, don dá phainéal agus do gach cluaisín. Freisin: deaschliceáil ar cheanntásc na gcolún, roghchlár Amharc → Colúin. Coinnítear leithid in aghaidh an chluaisín.',
      keywords: 'colúin cruthaithe rochtain ceadanna tréithe cineál ord folaigh taispeáin',
    },
    'view.thumbnailSize': {
      label: 'Amharc mionsamhlacha: méid na dtíleanna',
      help: 'Leithead tíle ina picteilíní (64–320) in amharc mionsamhlacha cluaisín (Amharc → Mionsamhlacha).',
      keywords: 'mionsamhlacha tíleanna méid pictiúir grianghraif réamhamharc amharc',
    },
    'keyboard.layout': {
      label: 'Leagan amach an mhéarchláir',
      help: 'Lipéid na n-eochracha sa dialóg “Aicearraí méarchláir”. Uathoibríoch: aithnítear é ó na heochracha a chlóscríobhann tú. Má tá na lipéid mícheart sa phictiúr den mhéarchlár, roghnaigh do leagan amach féin anseo.',
      keywords: 'méarchlár leagan amach qwerty qwertz eochracha lipéid',
    },
    'keyboard.showMap': {
      label: 'Taispeáin an méarchlár sa dialóg aicearraí',
      help: 'Léiríonn pictiúr de mhéarchlár os cionn an liosta cad a dhéanann gach eochair. Teastaíonn fuinneog 1000 × 700 picteilín ar a laghad.',
      keywords: 'méarchlár pictiúr léarscáil eochracha aicearraí',
    },
    'folderMenu.recentOrder': {
      label: 'Fillteáin le déanaí i roghchlár na bhfillteán ▾',
      help: 'In ord aibítre (bíonn fillteáin ón áit chéanna le chéile) nó an ceann is déanaí ar dtús.',
      keywords: 'fillteán roghchlár déanaí stair ord sórtáil',
    },
    'behavior.deleteToTrash': {
      label: 'Bogann “Scrios” go dtí an bruscar',
      help: 'As: scriosann “Scrios” (F8) go buan – i gcónaí le ceist.',
      keywords: 'scrios bruscar go buan delete trash',
    },
    'behavior.confirmTrash': {
      label: 'Fiafraigh díom roimh bhogadh go dtí an bruscar',
      help: 'Cuirtear ceist i gcónaí roimh scriosadh go buan.',
      keywords: 'deimhnigh ceist scrios bruscar',
    },
    'behavior.doubleClick': {
      label: 'Déchliceáil ar chomhad',
      help: 'Osclaítear fillteáin i gcónaí.',
      keywords: 'déchliceáil luch oscail amharc',
    },
    'behavior.spaceCalcSize': {
      label: 'Ríomhann an spásbharra méideanna fillteán',
      help: 'Nuair a mharcáiltear fillteán leis an spásbharra, ríomhtar a mhéid freisin.',
      keywords: 'spás spásbharra marcáil fillteán méid',
    },
    'behavior.propertiesAutoCount': {
      label: 'Comhairigh go huathoibríoch in “Airíonna”',
      help: 'Comhaireann airíonna fillteáin a chomhaid, a fhofhillteáin agus a mhéid láithreach. As: i ndiaidh “Ríomh” amháin.',
      keywords: 'airíonna fillteán méid comhair comhaid fofhillteáin ríomh uathoibríoch',
    },
    'behavior.rememberFolders': {
      label: 'Meabhraigh cúrsóir agus marcanna in aghaidh an fhillteáin',
      help: 'Meabhraíonn gach cluaisín cúrsóir, marcanna agus suíomh scrollaithe an 50 fillteán is déanaí, fiú tar éis atosú (folder-memory.json). Má chastar as é, déantar dearmad ar an méid a coinníodh.',
      keywords: 'meabhraigh cúrsóir marcanna roghnú fillteán atosú cuimhne stair',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Glan marcanna agus fillteán á athrú',
      help: 'Nuair a théann tú isteach i bhfillteán – leibhéal suas nó síos, siar/ar aghaidh nó conair nua – tosaíonn tú gan mharcanna, fiú nuair a fhilleann tú. Meabhraítear cúrsóir agus suíomh scrollaithe fós; coinnítear na marcanna nuair a athraíonn tú cluaisín nó nuair a atosaíonn tú.',
      keywords: 'glan dímharcáil marcanna roghnú nascleanúint fillteán suas síos siar',
    },
    'diskUsage.sizeMode': {
      label: 'Úsáid diosca: méideanna',
      help: 'Comhaireann “Ar an diosca” na bloic a ghlacann comhad (ní ghlacann comhaid thanaí ná comhaid néil ach beagán); ciallaíonn “Méid” an líon beart a thuairiscíonn an comhad. I bhfeidhm ar scanadh nua.',
      keywords: 'diosca úsáid spás leithdháilte loighciúil méid bloic',
    },
    'diskUsage.crossFilesystems': {
      label: 'Úsáid diosca: scan tiomántáin eile thíos faoi',
      help: 'As: taispeántar tiomántáin atá gléasta laistigh den fhillteán scanta ach ní scantar iad.',
      keywords: 'diosca úsáid gléasadh tiomántán imleabhar líonra córas comhad mount',
    },
    'diskUsage.chart': {
      label: 'Úsáid diosca: cairt',
      help: 'Taispeánann fáinní leibhéil na bhfillteán; is iad tíleanna is fearr chun comhaid mhóra go domhain istigh a thaispeáint.',
      keywords: 'diosca úsáid cairt fáinní tíleanna sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Faire ar thiomántáin líonra trí phobalbhreith',
      help: 'Ní chuireann tiomántáin líonra athruithe in iúl; le pobalbhreith athnuaitear iad gach cúpla soicind (níos mó ualaigh).',
      keywords: 'faire athnuaigh líonra nfs smb pobalbhreith polling',
    },
    'shell.enabled': {
      label: 'Barra na blaoisce',
      help: 'An líne ordaithe os cionn na gcnaipí (Shift+F11). Ní ritheann sí ach an rud a chlóscríobhann tú agus a dheimhníonn tú le Enter.',
      keywords: 'blaosc líne ordaithe teirminéal consól shell cmd',
    },
    'shell.loginPath': {
      label: 'Cláir ón mblaosc logála isteach',
      help: 'Léann sé PATH agus an teanga ó do bhlaosc logála isteach, ionas go n-aimsítear cláir ó Homebrew, nvm, pnpm nó cargo. Léann “Le .zshrc/.bashrc” an comhad tosaithe idirghníomhach freisin, áit a gcuireann go leor uirlisí le PATH; ní léann “Blaosc logála isteach” ach .zprofile/.bash_profile – socraigh PATH ansin sa chás sin.',
      keywords: 'path homebrew brew timpeallacht logáil isteach próifíl zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Blaosc ar Windows',
      help: 'cmd.exe, cosúil le Total Commander, nó PowerShell (pwsh má tá sé suiteáilte).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Teirminéal',
      help: 'Réimse an teirminéil ag bun na fuinneoige (Mod+J): fíorbhlaoscanna le cluaisíní. Ní shroicheann blaosc ach an méid a chlóscríobhann tú ansin. Ní athraíonn iompórtáil socruithe an lasc seo choíche.',
      keywords: 'teirminéal consól pty blaosc zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Clómhéid an teirminéil',
      help: 'I bpicteilíní.',
      keywords: 'teirminéal cló méid clómhéid',
    },
    'terminal.scrollback': {
      label: 'Línte siarscrollaithe an teirminéil',
      help: 'Cé mhéad líne aschuir a choinníonn teirminéal le haghaidh scrolláil siar agus cuardach.',
      keywords: 'teirminéal siarscrollú stair línte maolán scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Íoslódáil ó URLanna)',
      help: 'Conair iomlán an chláir yt-dlp. Folamh: cuardaítear é sa PATH ó do bhlaosc logála isteach agus sna gnátháiteanna (Homebrew …). Ní íoslódálann ná ní nuashonraíonn an aip yt-dlp choíche.',
      keywords: 'íoslódáil url yt-dlp youtube físeán fuaim clár conair',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Íoslódáil ó URLanna)',
      help: 'Conair iomlán ffmpeg (glactar leis go bhfuil ffprobe in aice leis). Folamh: cuardaítear é. Riachtanach le haghaidh fuaime amháin, gabhdán mp4/mkv agus leabú.',
      keywords: 'íoslódáil ffmpeg ffprobe cumasc fuaim mp3 clár conair',
    },
    'download.jsRuntimePath': {
      label: 'Am rite JavaScript (Íoslódáil ó URLanna)',
      help: 'Conair iomlán deno nó node. Folamh: cuardaítear é (deno ar dtús). Tá ceann de dhíth ar YouTube.',
      keywords: 'íoslódáil deno node javascript am rite youtube clár conair',
    },
    'metadata.exiftoolPath': {
      label: 'Clár ExifTool',
      help: 'Conair iomlán an chláir exiftool. Folamh: cuardaítear é sa PATH ó do bhlaosc logála isteach agus sna gnátháiteanna (Homebrew …). Úsáidtear é chun meiteashonraí a léamh amháin; ní nuashonraíonn an aip choíche é.',
      keywords: 'meiteashonraí exif exiftool grianghraf ceol clibeanna clár conair',
    },
    'search.recent': {
      label: 'Cuardaigh le déanaí',
      help: 'Coinnítear na 10 gcuardach dheireanacha tar éis atosú.',
      keywords: 'cuardach aimsigh stair déanaí',
    },
    'search.templates': {
      label: 'Do theimpléid chuardaigh féin',
      help: 'Teimpléid a sábháladh sa dialóg cuardaigh (suas le 50); scrios cinn aonair ansin.',
      keywords: 'cuardach aimsigh teimpléad',
    },
    'selectIf.templates': {
      label: 'Do theimpléid “Marcáil má” féin',
      help: 'Teimpléid a sábháladh sa dialóg “Marcáil má…” (suas le 50); scrios cinn aonair ansin.',
      keywords: 'marcáil má roghnaigh gaolmhar teimpléad',
    },
    'dialogs.recent': {
      label: 'Ionchuir dheireanacha na ndialóg uirlise',
      help: 'Osclaítear “Marcáil má”, “Grúpáil comhaid”, “Glan fillteáin”, “Cruthaigh roinnt fillteán” agus “Cruthaigh suimeanna seiceála” le luachanna an ritheadh dheireanaigh.',
      keywords: 'meabhraigh deireanach ionchur dialóg marcáil grúpáil glan fillteáin teimpléad',
    },
    'palette.index': {
      label: 'Innéacs ainmneacha don phailéad',
      help: 'Ainmneacha, méideanna agus dátaí na n-iontrálacha faoi na fillteáin chuardaigh, tógtha sa chúlra agus coinnithe cothrom le dáta – sa chuimhne amháin, ní ar an diosca choíche, gan ábhar comhad. As: cuardaíonn an pailéad na fillteáin go díreach (níos moille).',
      keywords: 'pailéad innéacs cuardaigh aimsigh comhaid gach rud tapa oscail',
    },
    'palette.roots': {
      label: 'Fillteáin chuardaigh',
      help: 'Fillteán amháin in aghaidh na líne; folamh = an fillteán baile. Ní chuardaítear fillteáin freastalaí ná cartlainne ach amháin má tá siad liostaithe anseo (go díreach, gan innéacsú).',
      keywords: 'pailéad innéacs fillteáin cuardach cá háit',
    },
    'palette.excludes': {
      label: 'Ainmneacha a scipeáiltear',
      help: 'Ainmneacha nó patrúin scartha le “;” – ní innéacsaítear ná ní chuardaítear na comhaid ná na fillteáin sin (m.sh. node_modules; .git; *.tmp).',
      keywords: 'pailéad innéacs eisiamh scipeáil neamhaird node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Cuimhne an innéacs (MB)',
      help: 'Uasteorainn an innéacs sa chuimhne (thart ar 50 MB in aghaidh an mhilliúin iontrálacha). Nuair a bhíonn sé lán, cuardaítear an chuid eile go díreach.',
      keywords: 'pailéad innéacs cuimhne ram teorainn méid meigibhearta',
    },
    'palette.includeHidden': {
      label: 'Iontrálacha folaithe sa phailéad',
      help: 'Innéacsaítear agus aimsítear comhaid ponc agus fillteáin fholaithe freisin.',
      keywords: 'pailéad folaithe ponc comhaid innéacs',
    },
    'palette.systemSearch': {
      label: 'Úsáid cuardach an chórais',
      help: 'Cuireann sé ceist freisin ar Spotlight (macOS) nó plocate/locate (Linux); seiceáiltear gach toradh. Níl sé ar fáil ar Windows.',
      keywords: 'pailéad spotlight mdfind locate plocate córas cuardach',
    },
    'palette.maxHits': {
      label: 'Torthaí in aghaidh an iarratais',
      help: 'An líon seo comhad agus fillteán ar a mhéad in aghaidh an iarratais (fanann an chuimhne in aghaidh an iarratais beag).',
      keywords: 'pailéad torthaí teorainn líon',
    },
    'mcp.enabled': {
      label: 'Lig do ghníomhairí IS oibriú leis an aip seo (MCP)',
      help: 'As: níl aon rud ag éisteacht. Air: is féidir le cliant MCP ar an ríomhaire seo (Claude Desktop, Claude Code) na painéil a fheiceáil, cuardach sna fillteáin cheadaithe agus oibríochtaí comhad a mholadh – cuirtear ceist faoi gach cliant nua, agus ní athraítear aon rud gan do dheimhniú san fhuinneog seo.',
      keywords: 'mcp model context protocol is ai gníomhaire claude cúntóir comhéadan soicéad',
    },
    'mcp.allowContent': {
      label: 'Ceadaigh ábhar comhad',
      help: 'Tá cead ag gníomhairí comhaid téacs a léamh (suas le 256 KiB an ceann) agus cuardach taobh istigh de chomhaid. As: ainmneacha, méideanna agus dátaí amháin. Ní léitear choíche comhaid ina mbíonn dintiúir de ghnáth (.ssh, .env …).',
      keywords: 'mcp ábhar léigh téacs príobháideachas',
    },
    'mcp.roots': {
      label: 'Fillteáin is féidir le gníomhairí a fheiceáil',
      help: 'Fillteán amháin in aghaidh na líne; folamh = d’fhillteán baile. Diúltaítear do gach rud lasmuigh díobh – trí nasc freisin. Ní bhíonn fillteáin na haipe seo (socruithe, ceangail) le feiceáil choíche.',
      keywords: 'mcp fréamhacha fillteáin raon ceadaithe',
    },
    'mcp.clients': {
      label: 'Cliaint a cheadaítear i gcónaí',
      help: 'Ainmneacha ar fhreagair tú “Ceadaigh i gcónaí” ina leith, ceann amháin in aghaidh na líne. Scrios líne chun é a tharraingt siar: dícheanglaítear an cliant agus cuirtear ceist faoi arís.',
      keywords: 'mcp cliaint péireáil i gcónaí cúlghair',
    },
    'imageOverview.tileSize': {
      label: 'Forbhreathnú íomhánna: méid na dtíleanna',
      help: 'Leithead tíle ina picteilíní (96–640); leis an sleamhnán, Mod+= / Mod+- agus Mod+roth na luiche freisin.',
      keywords: 'íomhá forbhreathnú mionsamhlacha tíleanna méid pictiúir grianghraif',
    },
    'imageOverview.sort': {
      label: 'Forbhreathnú íomhánna: ord',
      help: 'Ord na n-íomhánna san fhorbhreathnú íomhánna (Mod+Shift+I).',
      keywords: 'íomhá forbhreathnú sórtáil ord pictiúir',
    },
    'imageOverview.tree': {
      label: 'Forbhreathnú íomhánna: crann fillteán',
      help: 'Taispeánann sé an fillteán agus a fhofhillteáin ar chlé ó na híomhánna.',
      keywords: 'íomhá forbhreathnú crann fillteáin',
    },
    'imageOverview.treeWidth': {
      label: 'Forbhreathnú íomhánna: leithead an chrainn',
      help: 'I bpicteilíní; trína imeall a tharraingt freisin.',
      keywords: 'íomhá forbhreathnú crann leithead',
    },
    'imageOverview.largeMode': {
      label: 'Forbhreathnú íomhánna: amharc mór',
      help: 'An áit a dtaispeánann déchliceáil íomhá; athraíonn F é fad is atá sí ar taispeáint.',
      keywords: 'íomhá forbhreathnú mór amharc lánscáileán fuinneog',
    },
  },
  values: {
    auto: 'Uathoibríoch',
    system: 'An córas',
    session: 'Aischuir na cluaisíní',
    home: 'Fillteán baile',
    binary: 'Dénártha (KB)',
    decimal: 'Deachúlach (kB)',
    bytes: 'Bearta',
    locale: 'Formáid na teanga',
    iso: 'bbbb-mm-ll uu:nn',
    condensed: 'Dlúth',
    normal: 'Gnáth',
    spacious: 'Fairsing',
    open: 'Oscail leis an aip réamhshocraithe',
    download: 'Íoslódáil',
    view: 'Amharc (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'As',
    login: 'Blaosc logála isteach (.zprofile)',
    loginInteractive: 'Blaosc logála isteach le .zshrc/.bashrc',
    allocated: 'Ar an diosca',
    logical: 'Méid',
    sunburst: 'Fáinní',
    treemap: 'Tíleanna',
    alpha: 'In ord aibítre',
    recent: 'An ceann is déanaí ar dtús',
    window: 'San fhuinneog',
    screen: 'An scáileán iomlán',
    name: 'Ainm',
    date: 'Dáta',
    size: 'Méid',
    keycap: 'Eochairchaipín',
    underline: 'Litir faoi líne',
    type: 'Cineál',
  } as Readonly<Record<string, string>>,
  on: 'Air',
  clearRecent: 'Glan',
  shellIntro:
    'Coinnítear stair na blaoisce sa chomhad shell-history.json i bhfillteán na haipe (100 ordú).',
  mcpIntro:
    'Ligeann MCP do ghníomhaire IS oibriú leis an aip atá ag rith: feiceann sé an rud a fheiceann tusa agus déanann sé moltaí; deimhníonn tusa iad. Níl aon uirlis ann don bhlaosc, d’oscailt comhad, do phasfhocail ná do cheangal le freastalaithe.',
  mcpSetup:
    'Socraigh an cliant le hordú na haipe seo agus an argóint --mcp (docs/mcp.md). Ní féidir ach le cláir ó do chuntas úsáideora féin ar an ríomhaire seo ceangal.',
  mcpShowLog: 'Ceangail agus loga…',
  paletteIntro:
    'Aimsíonn an pailéad orduithe (Mod+Shift+P) gníomhartha, fillteáin agus comhaid. Níl an t-innéacs ann ach sa chuimhne agus imíonn sé nuair a dhúntar an aip.',
  indexState: {
    off: 'Tá an t-innéacs casta as.',
    waiting: 'Tosóidh an t-innéacs ar ball beag.',
    building: 'Tá an t-innéacs á thógáil…',
    ready: 'Tá an t-innéacs réidh.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${countEntries(entries, entries.toLocaleString())}, ${mb} as ${max} MB, tógtha i ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Baineadh teorainn na cuimhne amach: níl gach iontráil san innéacs.',
  indexProblems: (list: readonly string[]) =>
    `Fágtha ar lár (ní fillteán ná patrún inúsáidte é): ${list.join(', ')}`,
  indexWakesDisks:
    'Agus an t-innéacs á thógáil, léitear gach fillteán agus dúisítear dioscaí atá ina gcodladh. Gan é, cuardaíonn an pailéad beo agus aimsíonn sé níos lú.',
  indexNotWatching:
    'Níltear ag faire ar athruithe (an iomarca fillteán) – déantar an t-innéacs a athnuachan gach uair an chloig.',
  rebuildIndex: 'Tóg arís',
  clearIndex: 'Bain ón gcuimhne',
  linesPlaceholder: 'Ceann amháin in aghaidh na líne',
  clearShellHistory: 'Glan stair na blaoisce',
  shellHistoryCleared: 'Glanadh stair na blaoisce.',
  recentCount: (n: number) => `${searches(n)} i gcuimhne`,
  templateCount: (n: number) => `${templates(n)} de do chuid féin`,
  dialogCount: (n: number) => `${dialogs(n)} i gcuimhne`,
  keyboardIntro: 'Aicearraí in aghaidh an ghnímh; coinnítear d’athruithe sa chomhad keymap.json.',
  editShortcuts: 'Cuir aicearraí in eagar…',
  resetShortcuts: 'Athshocraigh gach aicearra',
  overridden: (n: number) => `Athraíodh ${actions(n)}`,
  conflicts: (n: number) => (n === 0 ? 'Níl aon choimhlint ann.' : `${countConflicts(n)}:`),
  toolsIntro:
    'Cumraítear uirlisí seachtracha sa chomhad tools.json (gan bhlaosc, liostaí argóintí).',
  editTools: 'Cumraíocht uirlisí…',
  toolCount: (n: number) => tools(n),
  customizeIntro:
    'Cnaipí an bharra ag an mbun (buttons.json) agus na cineálacha comhad le haghaidh deilbhíní agus marcála (filetypes.json).',
  editButtons: 'Cumraíocht cnaipí…',
  editFileTypes: 'Cineálacha comhad…',
  editColumns: 'Colúin…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Cnaipí: ionsuite.' : `Cnaipí: athraíodh ${sets(n)}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Cineálacha comhad: ${categories(n)}${own ? ' (do chuid féin)' : ' (ionsuite)'}.`,
  dataIntro:
    'Na socruithe go léir in aon chomhad amháin: socruithe, aicearraí, scéimeanna dathanna, teimpléid athainmnithe, uirlisí, cnaipí, cineálacha comhad.',
  exportTo: 'Easpórtáil go fillteán',
  export: 'Easpórtáil',
  exported: (path: string) => `Easpórtáladh go ${path}`,
  importFrom: 'Iompórtáil comhad',
  import: 'Iompórtáil',
  importParts: 'Iompórtáil',
  parts: {
    settings: 'Socruithe',
    keymap: 'Aicearraí',
    themes: 'Scéimeanna dathanna',
    renamePresets: 'Teimpléid athainmnithe',
    tools: 'Uirlisí',
    buttons: 'Cnaipí',
    fileTypes: 'Cineálacha comhad',
    starter: 'Roghchlár tosaithe',
    fileActions: 'Gníomhartha déchliceála',
    urlDownload: 'Teimpléid íoslódála',
    connections: 'Ceangail freastalaí (gan phasfhocail)',
  },
  toolsWarning:
    'Tosaíonn uirlisí, iontrálacha an roghchláir tosaithe agus gníomhartha déchliceála cláir – ná hiompórtáil iad ach ó chomhad a bhfuil muinín agat as.',
  imported: (parts: string) => `Iompórtáladh: ${parts}.`,
  importedNothing: 'Níor iompórtáladh aon rud.',
  skipped: (part: string) => `${part}: ar iarraidh nó neamhbhailí sa chomhad – scipeáladh é.`,
  failed: (part: string, path: string) => `${part}: níorbh fhéidir é a scríobh (${path}).`,
  resetAll: 'Athshocraigh na socruithe go léir',
  resetAllConfirm:
    'Na socruithe go léir a athshocrú go dtí na réamhshocruithe? Fanann aicearraí, scéimeanna dathanna agus uirlisí.',
  resetAllTitle: 'Athshocraigh na socruithe',
  resetAllButton: 'Athshocraigh',
  fileHint: 'Moltar fillteán an phainéil ghníomhaigh agus an comhad faoin gcúrsóir.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Níorbh fhéidir ${name} a lódáil – fanann an teanga mar atá. Athlódáil an leathanach nó tosaigh an aip arís.`,
    broken: (path: string | null) =>
      path
        ? `Bhí an comhad socruithe damáistithe; tá na réamhshocruithe in úsáid. Coinníodh an seanchomhad mar ${path}.`
        : 'Bhí an comhad socruithe damáistithe; tá na réamhshocruithe in úsáid agus ní shábháilfear athruithe sa seisiún seo.',
    unreadable: (path: string | null) =>
      `Níorbh fhéidir an comhad socruithe a léamh (${path ?? 'settings.json'}); ní shábháilfear athruithe sa seisiún seo.`,
    newer_version: () =>
      'Is ó leagan níos nuaí an comhad socruithe; úsáidtear é ach ní fhorscríobhtar é.',
    invalid_value: (key: string | null) =>
      `Bhí luach neamhbhailí ag an socrú ${key ?? ''} – tá an réamhshocrú in úsáid.`,
    unknown_dropped: (key: string | null) =>
      `Caitheadh amach an socrú anaithnid ${key ?? ''} (rómhór).`,
    not_saved: () => 'Ní shábháiltear na socruithe sa seisiún seo.',
    other: (code: string) => `Socruithe: ${code}`,
  },
  saveFailed: (msg: string) => `Níorbh fhéidir na socruithe a shábháil: ${msg}`,
};
