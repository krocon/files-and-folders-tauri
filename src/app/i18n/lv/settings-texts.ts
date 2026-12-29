import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries, form } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Iestatījumi',
  search: 'Meklēt iestatījumos',
  searchPlaceholder: 'Meklēt iestatījumos…',
  categories: 'Kategorijas',
  results: (n: number) =>
    form(n, { one: `Atrasts ${n} iestatījums`, other: `Atrasti ${n} iestatījumi` }),
  noResults: 'Neatbilst neviens iestatījums.',
  resetSection: 'Atiestatīt sadaļu',
  resetSectionOf: (name: string) => `Atiestatīt sadaļu ${name}`,
  close: 'Aizvērt',
  changed: 'mainīts',
  restart: 'Stāsies spēkā nākamajā palaišanas reizē.',
  newTabs: 'Attiecas uz jaunām cilnēm.',
  cat: {
    general: 'Vispārīgi',
    view: 'Skats',
    behavior: 'Darbība',
    shell: 'Čaula',
    palette: 'Palete un indekss',
    mcp: 'MCP (MI aģenti)',
    keyboard: 'Tastatūra',
    tools: 'Rīki',
    customize: 'Pogas un failu tipi',
    data: 'Dati',
  },
  items: {
    'general.language': {
      label: 'Valoda',
      help: 'Lietotāja saskarnes valoda; tai pielāgojas arī datumi un skaitļi.',
      keywords: 'valoda lokāle language latviešu deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Startējot',
      help: 'Ko rāda abi paneļi, kad lietotne tiek palaista.',
      keywords: 'palaišana sākums mape sesija cilnes mājas start',
    },
    'general.checkForUpdates': {
      label: 'Automātiski meklēt atjauninājumus',
      help: 'Reizi dienā nosūta vienu pieprasījumu uz GitHub (bez personas datiem) un parāda norādi, ja ir publicēta jaunāka versija.',
      keywords: 'atjauninājums versija laidiens jauns github internets tīkls update',
    },
    'general.diskAccessHint': {
      label: 'Norāde par pilnu piekļuvi diskam (macOS)',
      help: 'Rāda norādi, kamēr macOS vēl jautā par katru aizsargāto mapi atsevišķi. Norāde ved uz slēdzi lietotnē System Settings.',
      keywords: 'pilna piekļuve disks atļauja privātums macos dokumenti atļaut full disk access',
    },
    'view.sizeFormat': {
      label: 'Failu lielums',
      help: 'Bināri (1 KB = 1024 baiti), decimāli (1 kB = 1000 baiti) vai precīzi baitos.',
      keywords: 'lielums izmērs baiti kb mb mērvienības',
    },
    'view.dateFormat': {
      label: 'Datuma formāts',
      help: 'Kā jūsu valodā vai gads-mēnesis-diena ar laiku (kā vecajā versijā).',
      keywords: 'datums laiks iso formāts',
    },
    'view.density': {
      label: 'Rindu augstums',
      help: 'Blīvs 24 px, parasts 30 px, plašs 34 px (kā vecajā versijā).',
      keywords: 'blīvums kompakts blīvs rinda augstums',
    },
    'view.sizeBars': {
      label: 'Lieluma joslas sarakstā',
      help: 'Neuzkrītoša josla aiz katra lieluma, kas aug no labās puses: lielākais parādītais vienums aizpilda kolonnu, pārējie – proporcionāli. Mapes tiek iekļautas, tiklīdz ir zināms to lielums.',
      keywords: 'lielums josla joslas diagramma grafiks proporcija lielākais kolonna',
    },
    'view.downloadRows': {
      label: 'Rādīt lejupielādes kā failu, par ko tās kļūs',
      help: 'Kamēr „Lejupielādēt no URL” raksta failu, sarakstā ir viena rinda ar tā gala nosaukumu un norisi – slīprakstā; to nevar atzīmēt vai izmantot. Izslēgts: sarakstā ir yt-dlp faili .part un .ytdl tādi, kādi tie ir.',
      keywords: 'lejupielāde lejupielādēt url yt-dlp part ytdl norise josla vietturis',
    },
    'view.folderBrackets': {
      label: 'Mapes iekavās',
      help: 'Rāda mapes kā [Nosaukums] (vecā versija).',
      keywords: 'mape iekavas nosaukums',
    },
    'view.hideExtension': {
      label: 'Nosaukumi bez paplašinājuma',
      help: 'Paplašinājums joprojām ir redzams kolonnā „Papl.”.',
      keywords: 'paplašinājums sufikss nosaukums',
    },
    'view.showHidden': {
      label: 'Rādīt slēptos failus',
      help: 'Noklusējums jaunām cilnēm; pārslēgšana (Ctrl+H / ⌘⇧.) maina pašreizējo cilni.',
      keywords: 'slēpts slēptie faili ar punktu',
    },
    'view.menuBar': {
      label: 'Izvēļņu josla',
      help: 'Windows un Linux; ja tā ir izslēgta, izvēļņu josla parādās, kamēr to lietojat (Alt+M).',
      keywords: 'izvēlne izvēļņu josla',
    },
    'view.dialogKeys': {
      label: 'Īsinājumtaustiņi uz dialoglodziņu pogām',
      help: 'Taustiņa zīme: īsinājumtaustiņš aiz uzraksta (⌘D, Enter, Esc). Pasvītrots burts: Alt (Mac datorā ⌥) + pasvītrotais burts, kas izvēlēts no uzraksta pašreizējā valodā; Enter un Esc darbojas tāpat, un neatgriezenisku darbību pogas patur taustiņa zīmi.',
      keywords: 'dialoglodziņš poga īsinājumtaustiņš taustiņš pasvītrots burts alt',
    },
    'view.columns': {
      label: 'Failu saraksta kolonnas',
      help: 'Kuras kolonnas saraksts rāda un kādā secībā, abiem paneļiem un visām cilnēm. Arī: labais klikšķis uz kolonnas virsraksta, izvēlne Skats → Kolonnas. Platums katrai cilnei ir savs.',
      keywords: 'kolonnas izveidots piekļuve atļaujas atribūti tips secība paslēpt rādīt',
    },
    'view.thumbnailSize': {
      label: 'Sīktēlu skats: sīktēlu izmērs',
      help: 'Sīktēla platums pikseļos (64–320) cilnes sīktēlu skatā (Skats → Sīktēli).',
      keywords: 'sīktēli izmērs attēli fotoattēli priekšskatījums skats režīms',
    },
    'keyboard.layout': {
      label: 'Tastatūras izkārtojums',
      help: 'Taustiņu uzraksti dialoglodziņā „Īsinājumtaustiņi”. Automātiski: tiek noteikts pēc taustiņiem, kurus spiežat. Ja uzzīmētās tastatūras uzraksti nav pareizi, izvēlieties savu izkārtojumu šeit.',
      keywords: 'tastatūra izkārtojums qwerty qwertz taustiņi uzraksti',
    },
    'keyboard.showMap': {
      label: 'Rādīt tastatūru īsinājumtaustiņu dialoglodziņā',
      help: 'Virs saraksta uzzīmētā tastatūra rāda, ko dara katrs taustiņš. Vajadzīgs vismaz 1000 × 700 pikseļu logs.',
      keywords: 'tastatūra zīmējums karte taustiņi īsinājumtaustiņi',
    },
    'folderMenu.recentOrder': {
      label: 'Nesenās mapes mapju izvēlnē ▾',
      help: 'Alfabētiski (vienas vietas mapes ir blakus) vai vispirms pēdējās lietotās.',
      keywords: 'mape izvēlne nesenās vēsture secība kārtot',
    },
    'behavior.deleteToTrash': {
      label: 'Dzēšana pārvieto uz atkritni',
      help: 'Izslēgts: „Dzēst” (F8) dzēš neatgriezeniski – vienmēr ar jautājumu.',
      keywords: 'dzēst atkritne neatgriezeniski',
    },
    'behavior.confirmTrash': {
      label: 'Jautāt pirms pārvietošanas uz atkritni',
      help: 'Pirms neatgriezeniskas dzēšanas vienmēr tiek jautāts.',
      keywords: 'apstiprināt jautājums dzēst atkritne',
    },
    'behavior.doubleClick': {
      label: 'Dubultklikšķis uz faila',
      help: 'Mapes vienmēr tiek atvērtas.',
      keywords: 'dubultklikšķis pele atvērt skatīt',
    },
    'behavior.spaceCalcSize': {
      label: 'Atstarpe aprēķina mapju lielumu',
      help: 'Atzīmējot mapi ar atstarpi, tiek aprēķināts arī tās lielums.',
      keywords: 'atstarpe atzīmēt mape lielums',
    },
    'behavior.propertiesAutoCount': {
      label: 'Rekvizītos skaitīt automātiski',
      help: 'Mapes rekvizīti uzreiz saskaita tās failus, apakšmapes un lielumu. Izslēgts: tikai pēc „Aprēķināt”.',
      keywords: 'rekvizīti mape lielums skaits faili apakšmapes aprēķināt automātiski',
    },
    'behavior.rememberFolders': {
      label: 'Atcerēties kursoru un atzīmes katrai mapei',
      help: 'Katra cilne atceras kursoru, atzīmes un ritināšanas vietu pēdējām 50 mapēm, arī pēc restartēšanas (folder-memory.json). Izslēdzot saglabātais tiek aizmirsts.',
      keywords: 'atcerēties kursors atzīmes mape restartēt atmiņa vēsture',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Mainot mapi, noņemt atzīmes',
      help: 'Atverot mapi – vienu līmeni augstāk vai zemāk, atpakaļ/uz priekšu vai pēc jauna ceļa –, atzīmju nav, arī tad, ja atgriežaties. Kursora un ritināšanas vieta joprojām tiek atcerēta; pārslēdzot cilnes un restartējot, atzīmes saglabājas.',
      keywords: 'noņemt atzīmes atzīmēšana navigācija mape augšup lejup atpakaļ',
    },
    'diskUsage.sizeMode': {
      label: 'Diska lietojums: lielumi',
      help: '„Diskā” skaita blokus, ko fails aizņem (retinātie un mākoņa faili aizņem maz); „Lielums” ir tas, ko norāda pats fails. Attiecas uz jauniem skenējumiem.',
      keywords: 'diska lietojums vieta aizņemts loģiskais lielums bloki',
    },
    'diskUsage.crossFilesystems': {
      label: 'Diska lietojums: skenēt arī citus iekļautos diskus',
      help: 'Izslēgts: skenētajā mapē pievienotie diski tiek parādīti, bet netiek skenēti.',
      keywords: 'diska lietojums pievienots disks sējums tīkls failu sistēma',
    },
    'diskUsage.chart': {
      label: 'Diska lietojums: diagramma',
      help: 'Gredzeni rāda mapju līmeņus, taisnstūri vislabāk parāda lielus, dziļi esošus failus.',
      keywords: 'diska lietojums diagramma gredzeni taisnstūri sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Vērot tīkla diskus ar regulāru pārbaudi',
      help: 'Tīkla diski neziņo par izmaiņām; regulāra pārbaude tos atsvaidzina ik pēc dažām sekundēm (lielāka noslodze).',
      keywords: 'vērot atsvaidzināt tīkls nfs smb pārbaude',
    },
    'shell.enabled': {
      label: 'Čaulas josla',
      help: 'Komandrinda virs pogām (Shift+F11). Tā izpilda tikai to, ko ierakstāt un apstiprināt ar Enter.',
      keywords: 'čaula komandrinda terminālis konsole cmd uzvedne shell',
    },
    'shell.loginPath': {
      label: 'Programmas no pieteikšanās čaulas',
      help: 'Nolasa PATH un valodu no jūsu pieteikšanās čaulas, lai tiktu atrastas programmas no Homebrew, nvm, pnpm vai cargo. „Ar .zshrc/.bashrc” nolasa arī interaktīvo palaišanas failu, kurā daudzi rīki papildina PATH; „Pieteikšanās čaula” nolasa tikai .zprofile/.bash_profile – tad iestatiet PATH tur.',
      keywords: 'path homebrew brew vide pieteikšanās profils zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Čaula sistēmā Windows',
      help: 'cmd.exe kā Total Commander vai PowerShell (pwsh, ja instalēts).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminālis',
      help: 'Termināļa lauks loga apakšā (Mod+J): īstas čaulas ar cilnēm. Čaulu sasniedz tikai tas, ko tur ierakstāt. Iestatījumu importēšana šo slēdzi nekad nemaina.',
      keywords: 'terminālis konsole pty čaula zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Termināļa fonta lielums',
      help: 'Pikseļos.',
      keywords: 'terminālis fonts lielums',
    },
    'terminal.scrollback': {
      label: 'Termināļa vēstures rindas',
      help: 'Cik izvades rindu terminālis patur ritināšanai atpakaļ un meklēšanai.',
      keywords: 'terminālis ritināšana vēsture rindas buferis',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Lejupielādēt no URL)',
      help: 'Pilns ceļš uz programmu yt-dlp. Tukšs: tā tiek meklēta jūsu pieteikšanās čaulas PATH un parastajās vietās (Homebrew …). Lietotne nekad nelejupielādē un neatjaunina yt-dlp.',
      keywords: 'lejupielādēt url yt-dlp youtube video audio programma ceļš',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Lejupielādēt no URL)',
      help: 'Pilns ceļš uz ffmpeg (ffprobe jābūt tam blakus). Tukšs: tiek meklēts. Vajadzīgs tikai audio lejupielādei, mp4/mkv konteineriem un iegulšanai.',
      keywords: 'lejupielādēt ffmpeg ffprobe apvienot audio mp3 programma ceļš',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript izpildvide (Lejupielādēt no URL)',
      help: 'Pilns ceļš uz deno vai node. Tukšs: tiek meklēts (vispirms deno). YouTube to prasa.',
      keywords: 'lejupielādēt deno node javascript izpildvide youtube programma ceļš',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool programma',
      help: 'Pilns ceļš uz programmu exiftool. Tukšs: tā tiek meklēta jūsu pieteikšanās čaulas PATH un parastajās vietās (Homebrew …). Tiek izmantota tikai metadatu lasīšanai; lietotne to nekad neatjaunina.',
      keywords: 'metadati exif exiftool foto mūzika tagi programma ceļš',
    },
    'search.recent': {
      label: 'Nesenās meklēšanas',
      help: 'Pēdējās 10 meklēšanas saglabājas arī pēc restartēšanas.',
      keywords: 'meklēt atrast vēsture nesenās',
    },
    'search.templates': {
      label: 'Savas meklēšanas veidnes',
      help: 'Meklēšanas dialoglodziņā saglabātās veidnes (līdz 50); atsevišķas dzēsiet tur.',
      keywords: 'meklēt atrast veidne sagatave savas',
    },
    'selectIf.templates': {
      label: 'Savas „Atzīmēt, ja” veidnes',
      help: 'Dialoglodziņā „Atzīmēt, ja…” saglabātās veidnes (līdz 50); atsevišķas dzēsiet tur.',
      keywords: 'atzīmēt ja pavadfails veidne sagatave savas',
    },
    'dialogs.recent': {
      label: 'Pēdējās ievades rīku dialoglodziņos',
      help: '„Atzīmēt, ja”, „Grupēt failus”, „Sakopt mapes”, „Izveidot vairākas mapes” un „Izveidot kontrolsummas” atveras ar pēdējās reizes vērtībām.',
      keywords: 'atcerēties pēdējās ievades dialoglodziņš atzīmēt ja grupēt sakopt mapes veidne',
    },
    'palette.index': {
      label: 'Nosaukumu indekss paletei',
      help: 'Meklēšanas mapju vienumu nosaukumi, lielumi un datumi; tiek veidots fonā un uzturēts aktuāls – tikai atmiņā, nekad diskā, bez failu satura. Izslēgts: palete meklē tieši mapēs (lēnāk).',
      keywords: 'palete indekss meklēt atrast faili viss ātri atvērt',
    },
    'palette.roots': {
      label: 'Meklēšanas mapes',
      help: 'Viena mape katrā rindā; tukšs = mājas mape. Serveru un arhīvu mapēs meklē tikai tad, ja tās ir norādītas šeit (tieši, bez indeksa).',
      keywords: 'palete indekss saknes mapes meklēt kur',
    },
    'palette.excludes': {
      label: 'Izlaistie nosaukumi',
      help: 'Nosaukumi vai šabloni, atdalīti ar „;” – šādi faili un mapes netiek indeksēti un tajos nemeklē (piem., node_modules; .git; *.tmp).',
      keywords: 'palete indekss izslēgt izlaist ignorēt node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indeksa atmiņa (MB)',
      help: 'Indeksa augšējā robeža atmiņā (aptuveni 50 MB uz miljonu vienumu). Kad tā sasniegta, pārējo meklē tieši.',
      keywords: 'palete indekss atmiņa ram ierobežojums lielums megabaiti',
    },
    'palette.includeHidden': {
      label: 'Slēptie vienumi paletē',
      help: 'Tiek indeksēti un atrasti arī faili ar punktu nosaukuma sākumā un slēptās mapes.',
      keywords: 'palete slēptie faili ar punktu indekss',
    },
    'palette.systemSearch': {
      label: 'Izmantot sistēmas meklēšanu',
      help: 'Papildus vaicā Spotlight (macOS) vai plocate/locate (Linux); katrs rezultāts tiek pārbaudīts. Sistēmā Windows nav pieejams.',
      keywords: 'palete spotlight mdfind locate plocate sistēmas meklēšana',
    },
    'palette.maxHits': {
      label: 'Rezultāti vienā vaicājumā',
      help: 'Ne vairāk kā tik failu un mapju vienā vaicājumā (vaicājums aizņem maz atmiņas).',
      keywords: 'palete rezultāti ierobežojums skaits',
    },
    'mcp.enabled': {
      label: 'Ļaut MI aģentiem strādāt ar šo lietotni (MCP)',
      help: 'Izslēgts: nekas netiek klausīts. Ieslēgts: MCP klients šajā datorā (Claude Desktop, Claude Code) var redzēt paneļus, meklēt atļautajās mapēs un ierosināt darbības ar failiem – par katru jaunu klientu tiek jautāts, un nekas netiek mainīts bez jūsu apstiprinājuma šajā logā.',
      keywords: 'mcp model context protocol mi mākslīgais intelekts aģents claude saskarne ligzda',
    },
    'mcp.allowContent': {
      label: 'Atļaut failu saturu',
      help: 'Aģenti drīkst lasīt teksta failus (katru līdz 256 KiB) un meklēt failu saturā. Izslēgts: tikai nosaukumi, lielumi un datumi. Faili, kuros parasti glabājas pieteikšanās dati (.ssh, .env …), nekad netiek lasīti.',
      keywords: 'mcp saturs lasīt teksts privātums',
    },
    'mcp.roots': {
      label: 'Mapes, ko aģenti drīkst redzēt',
      help: 'Viena mape katrā rindā; tukšs = jūsu mājas mape. Viss ārpus tām tiek noraidīts – arī caur saiti. Šīs lietotnes mapes (iestatījumi, savienojumi) nekad nav redzamas.',
      keywords: 'mcp saknes mapes tvērums atļauts',
    },
    'mcp.clients': {
      label: 'Vienmēr atļautie klienti',
      help: 'Nosaukumi, kuriem atbildējāt „Vienmēr atļaut”, viens katrā rindā. Lai to atsauktu, izdzēsiet rindu: klients tiek atvienots, un par to atkal tiek jautāts.',
      keywords: 'mcp klienti savienošana vienmēr atsaukt',
    },
    'imageOverview.tileSize': {
      label: 'Attēlu pārskats: sīktēlu izmērs',
      help: 'Sīktēla platums pikseļos (96–640); arī ar slīdni, Mod+= / Mod+- un Mod+peles ritenīti.',
      keywords: 'attēlu pārskats sīktēli izmērs attēli fotoattēli',
    },
    'imageOverview.sort': {
      label: 'Attēlu pārskats: secība',
      help: 'Attēlu secība attēlu pārskatā (Mod+Shift+I).',
      keywords: 'attēlu pārskats kārtot secība attēli',
    },
    'imageOverview.tree': {
      label: 'Attēlu pārskats: mapju koks',
      help: 'Rāda mapi un tās apakšmapes pa kreisi no attēliem.',
      keywords: 'attēlu pārskats koks mapes',
    },
    'imageOverview.treeWidth': {
      label: 'Attēlu pārskats: koka platums',
      help: 'Pikseļos; arī velkot tā malu.',
      keywords: 'attēlu pārskats koks platums',
    },
    'imageOverview.largeMode': {
      label: 'Attēlu pārskats: lielais skats',
      help: 'Kur dubultklikšķis parāda attēlu; kamēr tas ir redzams, F pārslēdz.',
      keywords: 'attēlu pārskats lielais skats pilnekrāns logs',
    },
  },
  values: {
    auto: 'Automātiski',
    system: 'Atbilstoši sistēmai',
    session: 'Atjaunot cilnes',
    home: 'Mājas mape',
    binary: 'Bināri (KB)',
    decimal: 'Decimāli (kB)',
    bytes: 'Baiti',
    locale: 'Valodas formāts',
    iso: 'gggg-mm-dd hh:mm',
    condensed: 'Blīvs',
    normal: 'Parasts',
    spacious: 'Plašs',
    open: 'Atvērt ar noklusējuma lietotni',
    download: 'Lejupielādēt',
    view: 'Skatīt (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Izslēgts',
    login: 'Pieteikšanās čaula (.zprofile)',
    loginInteractive: 'Pieteikšanās čaula ar .zshrc/.bashrc',
    allocated: 'Diskā',
    logical: 'Lielums',
    sunburst: 'Gredzeni',
    treemap: 'Taisnstūri',
    alpha: 'Alfabētiski',
    recent: 'Vispirms pēdējās lietotās',
    window: 'Logā',
    screen: 'Viss ekrāns',
    name: 'Nosaukums',
    date: 'Datums',
    size: 'Lielums',
    keycap: 'Taustiņa zīme',
    underline: 'Pasvītrots burts',
    type: 'Tips',
  } as Readonly<Record<string, string>>,
  on: 'Ieslēgts',
  clearRecent: 'Notīrīt',
  shellIntro: 'Čaulas vēsture glabājas failā shell-history.json lietotnes mapē (100 komandas).',
  mcpIntro:
    'MCP ļauj MI aģentam strādāt ar palaisto lietotni: tas redz to pašu, ko jūs, un ierosina; jūs apstiprināt. Nav rīka čaulai, failu atvēršanai, parolēm vai savienojumiem ar serveriem.',
  mcpSetup:
    'Iestatiet klientu ar šīs lietotnes komandu un argumentu --mcp (docs/mcp.md). Savienojumu var izveidot tikai jūsu lietotāja konta programmas šajā datorā.',
  mcpShowLog: 'Savienojumi un žurnāls…',
  paletteIntro:
    'Komandu palete (Mod+Shift+P) atrod darbības, mapes un failus. Indekss pastāv tikai atmiņā un pazūd, kad lietotne tiek aizvērta.',
  indexState: {
    off: 'Indekss ir izslēgts.',
    waiting: 'Indeksēšana sāksies pēc brīža.',
    building: 'Indekss tiek veidots…',
    ready: 'Indekss ir gatavs.',
  } as Readonly<Record<string, string>>,
  indexInfo: (n: number, mb: number, max: number, ms: number) =>
    `${countEntries(n, n.toLocaleString())}, ${mb} no ${max} MB, izveidots ${(ms / 1000).toFixed(1)} s laikā`,
  indexFull: 'Sasniegts atmiņas ierobežojums: indeksā nav visu vienumu.',
  indexProblems: (list: readonly string[]) =>
    `Izlaists (nav izmantojama mape vai šablons): ${list.join(', ')}`,
  indexWakesDisks:
    'Veidojot indeksu, tiek nolasīta katra mape un pamodināti snaudošie diski. Bez tā palete meklē tieši un atrod mazāk.',
  indexNotWatching:
    'Izmaiņas netiek vērotas (pārāk daudz mapju) – indekss tiek atjaunots reizi stundā.',
  rebuildIndex: 'Izveidot no jauna',
  clearIndex: 'Izņemt no atmiņas',
  linesPlaceholder: 'Pa vienam katrā rindā',
  clearShellHistory: 'Notīrīt čaulas vēsturi',
  shellHistoryCleared: 'Čaulas vēsture ir notīrīta.',
  recentCount: (n: number) =>
    form(n, { one: `Iegaumēta ${n} meklēšana`, other: `Iegaumētas ${n} meklēšanas` }),
  templateCount: (n: number) =>
    `${n} ${form(n, { zero: 'savu veidņu', one: 'sava veidne', other: 'savas veidnes' })}`,
  dialogCount: (n: number) =>
    form(n, {
      one: `Iegaumēts ${n} dialoglodziņš`,
      other: `Iegaumēti ${n} dialoglodziņi`,
    }),
  // keyboard
  keyboardIntro: 'Darbību īsinājumtaustiņi; jūsu izmaiņas glabājas failā keymap.json.',
  editShortcuts: 'Rediģēt īsinājumtaustiņus…',
  resetShortcuts: 'Atiestatīt visus īsinājumtaustiņus',
  overridden: (n: number) =>
    form(n, { one: `Mainīta ${n} darbība`, other: `Mainītas ${n} darbības` }),
  conflicts: (n: number) =>
    n === 0
      ? 'Nav konfliktu.'
      : `${n} ${form(n, { zero: 'konfliktu', one: 'konflikts', other: 'konflikti' })}:`,
  // tools
  toolsIntro: 'Ārējos rīkus konfigurē failā tools.json (bez čaulas, argumentu saraksti).',
  editTools: 'Rīku konfigurācija…',
  toolCount: (n: number) => `${n} ${form(n, { zero: 'rīku', one: 'rīks', other: 'rīki' })}`,
  // buttons & file types (design 022)
  customizeIntro:
    'Apakšējās joslas pogas (buttons.json) un failu tipi ikonām un atzīmēšanai (filetypes.json).',
  editButtons: 'Pogu konfigurācija…',
  editFileTypes: 'Failu tipi…',
  editColumns: 'Kolonnas…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Pogas: iebūvētās.'
      : form(n, { one: `Pogas: mainīta ${n} kopa.`, other: `Pogas: mainītas ${n} kopas.` }),
  fileTypesInfo: (n: number, own: boolean) =>
    `Failu tipi: ${n} ${form(n, {
      zero: 'kategoriju',
      one: 'kategorija',
      other: 'kategorijas',
    })}${own ? ' (jūsu)' : ' (iebūvētās)'}.`,
  // data
  dataIntro:
    'Visi iestatījumi vienā failā: iestatījumi, īsinājumtaustiņi, krāsu shēmas, pārdēvēšanas sagataves, rīki, pogas, failu tipi.',
  exportTo: 'Eksportēt uz mapi',
  export: 'Eksportēt',
  exported: (path: string) => `Eksportēts: ${path}`,
  importFrom: 'Importēt failu',
  import: 'Importēt',
  importParts: 'Importēt',
  parts: {
    settings: 'Iestatījumi',
    keymap: 'Īsinājumtaustiņi',
    themes: 'Krāsu shēmas',
    renamePresets: 'Pārdēvēšanas sagataves',
    tools: 'Rīki',
    buttons: 'Pogas',
    fileTypes: 'Failu tipi',
    starter: 'Palaišanas izvēlne',
    fileActions: 'Dubultklikšķa darbības',
    urlDownload: 'Lejupielādes sagataves',
    connections: 'Serveru savienojumi (bez parolēm)',
  },
  toolsWarning:
    'Rīki, palaišanas izvēlnes ieraksti un dubultklikšķa darbības palaiž programmas – importējiet tos tikai no faila, kuram uzticaties.',
  imported: (parts: string) => `Importēts: ${parts}.`,
  importedNothing: 'Nekas netika importēts.',
  skipped: (part: string) => `${part}: failā trūkst vai nav derīgs – izlaists.`,
  failed: (part: string, path: string) => `${part}: nevarēja ierakstīt (${path}).`,
  resetAll: 'Atiestatīt visus iestatījumus',
  resetAllConfirm:
    'Vai atjaunot visu iestatījumu noklusējuma vērtības? Īsinājumtaustiņi, krāsu shēmas un rīki paliek.',
  resetAllTitle: 'Atiestatīt iestatījumus',
  resetAllButton: 'Atiestatīt',
  fileHint: 'Tiek ieteikta aktīvā paneļa mape un fails zem kursora.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} nevarēja ielādēt – valoda netiek mainīta. Pārlādējiet lapu vai palaidiet lietotni vēlreiz.`,
    broken: (path: string | null) =>
      path
        ? `Iestatījumu fails bija bojāts; tiek lietotas noklusējuma vērtības. Vecais fails ir saglabāts kā ${path}.`
        : 'Iestatījumu fails bija bojāts; tiek lietotas noklusējuma vērtības, un izmaiņas šajā sesijā netiek saglabātas.',
    unreadable: (path: string | null) =>
      `Iestatījumu failu nevarēja nolasīt (${path ?? 'settings.json'}); izmaiņas šajā sesijā netiek saglabātas.`,
    newer_version: () =>
      'Iestatījumu fails ir no jaunākas versijas; tas tiek izmantots, bet netiek pārrakstīts.',
    invalid_value: (key: string | null) =>
      `Iestatījumam ${key ?? ''} bija nederīga vērtība – izmantots noklusējums.`,
    unknown_dropped: (key: string | null) =>
      `Nezināmais iestatījums ${key ?? ''} tika atmests (pārāk liels).`,
    not_saved: () => 'Iestatījumi šajā sesijā netiek saglabāti.',
    other: (code: string) => `Iestatījumi: ${code}`,
  },
  saveFailed: (msg: string) => `Iestatījumus nevarēja saglabāt: ${msg}`,
};
