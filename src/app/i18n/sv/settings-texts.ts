import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the settings dialog (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Inställningar',
  search: 'Sök inställningar',
  searchPlaceholder: 'Sök inställningar…',
  categories: 'Kategorier',
  results: (n: number) => (n === 1 ? '1 inställning hittades' : `${n} inställningar hittades`),
  noResults: 'Ingen inställning matchar.',
  resetSection: 'Återställ avsnittet',
  resetSectionOf: (name: string) => `Återställ avsnittet ${name}`,
  close: 'Stäng',
  changed: 'ändrad',
  restart: 'Gäller vid nästa start.',
  newTabs: 'Gäller för nya flikar.',
  cat: {
    general: 'Allmänt',
    view: 'Visning',
    behavior: 'Beteende',
    shell: 'Skal',
    palette: 'Palett och index',
    mcp: 'MCP (AI-agenter)',
    keyboard: 'Tangentbord',
    tools: 'Verktyg',
    customize: 'Knappar och filtyper',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Språk',
      help: 'Användargränssnittets språk; datum och tal följer det.',
      keywords: 'locale språk svenska deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Vid start',
      help: 'Vad båda panelerna visar när appen startar.',
      keywords: 'start mapp session flikar hem',
    },
    'general.checkForUpdates': {
      label: 'Sök efter uppdateringar automatiskt',
      help: 'Skickar en förfrågan om dagen till GitHub (inga personuppgifter) och visar ett meddelande när en nyare version har publicerats.',
      keywords: 'uppdatering uppdatera version ny github internet nätverk',
    },
    'general.diskAccessHint': {
      label: 'Tips om full skivtillgång (macOS)',
      help: 'Visar ett tips så länge macOS fortfarande frågar separat för varje skyddad mapp. Tipset leder till reglaget i Systeminställningar.',
      keywords: 'full skivtillgång behörighet integritet macos dokument tillåt fråga',
    },
    'view.sizeFormat': {
      label: 'Filstorlekar',
      help: 'Binärt (1 KB = 1024 byte), decimalt (1 kB = 1000 byte) eller exakt antal byte.',
      keywords: 'storlek byte kb mb enheter',
    },
    'view.dateFormat': {
      label: 'Datumformat',
      help: 'Som i ditt språk, eller år-månad-dag med tid (som i den gamla versionen).',
      keywords: 'datum tid klockslag iso format',
    },
    'view.density': {
      label: 'Radhöjd',
      help: 'Kompakt 24 px, normal 30 px, luftig 34 px (som i den gamla versionen).',
      keywords: 'täthet kompakt rad höjd',
    },
    'view.sizeBars': {
      label: 'Storleksstaplar i listan',
      help: 'En diskret stapel bakom varje storlek som växer från höger: det största objekt som visas fyller kolumnen, de andra i proportion till det. Mappar tas med när deras storlek är känd.',
      keywords: 'storlek stapel staplar diagram andel största kolumn',
    },
    'view.downloadRows': {
      label: 'Visa hämtningar som den fil de blir',
      help: 'Medan ”Hämta från URL:er” skriver en fil visar listan en rad med filens blivande namn och förloppet – i kursiv stil, den kan inte markeras eller användas. Av: listan visar yt-dlps .part- och .ytdl-filer som de är.',
      keywords: 'hämta ladda ner url yt-dlp part ytdl förlopp stapel platshållare',
    },
    'view.folderBrackets': {
      label: 'Mappar inom hakparenteser',
      help: 'Visar mappar som [Namn] (gamla versionen).',
      keywords: 'mapp hakparentes parentes namn',
    },
    'view.hideExtension': {
      label: 'Namn utan filtillägg',
      help: 'Filtillägget visas fortfarande i kolumnen Ext.',
      keywords: 'filtillägg filändelse suffix namn',
    },
    'view.showHidden': {
      label: 'Visa dolda filer',
      help: 'Standard för nya flikar; växlingen (Ctrl+H / ⌘⇧.) ändrar den aktuella fliken.',
      keywords: 'dold dolda punkt filer',
    },
    'view.menuBar': {
      label: 'Menyrad',
      help: 'Windows och Linux; utan den visas menyraden bara medan du använder den (Alt+M).',
      keywords: 'meny rad',
    },
    'view.dialogKeys': {
      label: 'Kortkommandon på knappar i dialogrutor',
      help: 'Tangentsymbol: kortkommandot efter texten (⌘D, Enter, Esc). Understruken bokstav: Alt (⌥ på Mac) + den understrukna bokstaven, vald ur texten på det aktuella språket; Enter och Esc fungerar fortfarande, knappar vars åtgärd inte kan ångras behåller sin tangentsymbol.',
      keywords: 'dialogruta knapp kortkommando tangent understruken bokstav alt tangentsymbol',
    },
    'view.columns': {
      label: 'Fillistans kolumner',
      help: 'Vilka kolumner listan visar och i vilken ordning, för båda panelerna och alla flikar. Finns även via högerklick på kolumnrubriken och menyn Visa → Kolumner. Bredderna sparas per flik.',
      keywords: 'kolumner skapad åtkomst behörigheter attribut typ ordning dölj visa',
    },
    'view.thumbnailSize': {
      label: 'Miniatyrvy: rutstorlek',
      help: 'En rutas bredd i pixlar (64–320) i en fliks miniatyrvy (Visa → Miniatyrer).',
      keywords: 'miniatyrer rutor storlek bilder foton förhandsgranskning vy läge',
    },
    'keyboard.layout': {
      label: 'Tangentbordslayout',
      help: 'Tecknen på tangenterna i dialogrutan ”Kortkommandon”. Automatiskt: avgörs av tangenterna du trycker på. Om tecknen på det ritade tangentbordet är fel kan du välja din egen layout här.',
      keywords: 'tangentbord layout qwerty qwertz tangenter tecken',
    },
    'keyboard.showMap': {
      label: 'Visa tangentbordet i dialogrutan för kortkommandon',
      help: 'Ett ritat tangentbord ovanför listan visar vad varje tangent gör. Fönstret måste vara minst 1000 × 700 pixlar.',
      keywords: 'tangentbord ritning karta tangenter kortkommandon',
    },
    'folderMenu.recentOrder': {
      label: 'Senaste mappar i mappmenyn ▾',
      help: 'Alfabetiskt (mappar på samma plats står tillsammans) eller de senaste först.',
      keywords: 'mappmeny senaste historik ordning sortera',
    },
    'behavior.deleteToTrash': {
      label: '”Ta bort” flyttar till papperskorgen',
      help: 'Av: ”Ta bort” (F8) tar bort permanent – alltid efter en fråga.',
      keywords: 'ta bort radera papperskorg permanent',
    },
    'behavior.confirmTrash': {
      label: 'Fråga före flytt till papperskorgen',
      help: 'Vid permanent borttagning visas alltid en fråga.',
      keywords: 'bekräfta fråga ta bort radera papperskorg',
    },
    'behavior.doubleClick': {
      label: 'Dubbelklick på en fil',
      help: 'Mappar öppnas alltid.',
      keywords: 'dubbelklick mus öppna visa',
    },
    'behavior.spaceCalcSize': {
      label: 'Mellanslag beräknar mappstorlekar',
      help: 'När du markerar en mapp med mellanslag beräknas även dess storlek.',
      keywords: 'mellanslag markera mapp storlek',
    },
    'behavior.propertiesAutoCount': {
      label: 'Räkna automatiskt i Egenskaper',
      help: 'I en mapps egenskaper räknas filer, undermappar och storlek direkt. Av: först efter ”Beräkna”.',
      keywords: 'egenskaper mapp storlek räkna filer undermappar beräkna automatiskt',
    },
    'behavior.rememberFolders': {
      label: 'Kom ihåg markör och markeringar per mapp',
      help: 'Varje flik kommer ihåg markör, markeringar och rullningsläge för sina senaste 50 mappar, även efter omstart (folder-memory.json). Om du stänger av det glöms det som har sparats.',
      keywords: 'kom ihåg markör markeringar urval mapp omstart minne historik',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Rensa markeringar vid mappbyte',
      help: 'När du går till en mapp – en nivå upp eller ner, bakåt/framåt eller en ny sökväg – börjar du utan markeringar, även när du kommer tillbaka. Markör och rullningsläge sparas fortfarande; vid flikbyte och omstart behålls markeringarna.',
      keywords: 'rensa avmarkera markeringar urval navigera mapp upp ner tillbaka',
    },
    'diskUsage.sizeMode': {
      label: 'Diskanvändning: storlekar',
      help: 'På disken räknar de block som en fil tar upp (glesa filer och molnfiler tar lite); storleken är det som filen anger. Gäller för nya genomsökningar.',
      keywords: 'diskanvändning utrymme allokerat logisk storlek block',
    },
    'diskUsage.crossFilesystems': {
      label: 'Diskanvändning: sök igenom andra enheter under mappen',
      help: 'Av: enheter som är monterade i den genomsökta mappen visas men söks inte igenom.',
      keywords: 'diskanvändning montering enhet volym nätverk filsystem',
    },
    'diskUsage.chart': {
      label: 'Diskanvändning: diagram',
      help: 'Ringar visar mappnivåerna, rutor visar bäst stora filer djupt inne.',
      keywords: 'diskanvändning diagram sunburst treemap ringar rutor',
    },
    'watch.pollNetwork': {
      label: 'Övervaka nätverksenheter genom avsökning',
      help: 'Nätverksenheter skickar inga ändringshändelser; med avsökning uppdateras de med några sekunders mellanrum (mer belastning).',
      keywords: 'övervaka uppdatera nätverk nfs smb avsökning polling',
    },
    'shell.enabled': {
      label: 'Skalrad',
      help: 'Kommandoraden ovanför knapparna (Shift+F11). Den kör bara det du skriver och bekräftar med Enter.',
      keywords: 'skal shell kommandorad terminal konsol cmd prompt',
    },
    'shell.loginPath': {
      label: 'Program från inloggningsskalet',
      help: 'Läser PATH och språk från ditt inloggningsskal så att program från Homebrew, nvm, pnpm eller cargo hittas. ”Med .zshrc/.bashrc” läser även den interaktiva startfilen, där många verktyg utökar PATH; ”Inloggningsskal” läser bara .zprofile/.bash_profile – ange då PATH där.',
      keywords: 'path homebrew brew miljö inloggning profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Skal i Windows',
      help: 'cmd.exe som i Total Commander, eller PowerShell (pwsh om det är installerat).',
      keywords: 'windows cmd powershell pwsh skal',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Terminalfältet längst ner i fönstret (Mod+J): riktiga skal med flikar. Bara det du skriver där når ett skal. En import av inställningar ändrar aldrig det här valet.',
      keywords: 'terminal konsol pty skal zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminalens teckenstorlek',
      help: 'I pixlar.',
      keywords: 'terminal typsnitt teckensnitt storlek',
    },
    'terminal.scrollback': {
      label: 'Rader i terminalens historik',
      help: 'Hur många rader utdata en terminal behåller för att rulla tillbaka och söka i.',
      keywords: 'terminal rulla tillbaka historik rader buffert',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Hämta från URL:er)',
      help: 'Fullständig sökväg till programmet yt-dlp. Tomt: det söks i ditt inloggningsskals PATH och på de vanliga platserna (Homebrew …). Appen hämtar eller uppdaterar aldrig yt-dlp.',
      keywords: 'hämta ladda ner url yt-dlp youtube video ljud program sökväg',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Hämta från URL:er)',
      help: 'Fullständig sökväg till ffmpeg (ffprobe förväntas ligga bredvid). Tomt: det söks. Behövs för enbart ljud, mp4-/mkv-containrar och inbäddning.',
      keywords: 'hämta ffmpeg ffprobe slå samman ljud mp3 program sökväg',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-miljö (Hämta från URL:er)',
      help: 'Fullständig sökväg till deno eller node. Tomt: den söks (deno först). YouTube kräver en.',
      keywords: 'hämta deno node javascript körmiljö runtime youtube program sökväg',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-program',
      help: 'Fullständig sökväg till programmet exiftool. Tomt: det söks i ditt inloggningsskals PATH och på de vanliga platserna (Homebrew …). Används bara för att läsa metadata; appen uppdaterar det aldrig.',
      keywords: 'metadata exif exiftool foto musik taggar program sökväg',
    },
    'search.recent': {
      label: 'Senaste sökningar',
      help: 'De senaste 10 sökningarna behålls efter omstart.',
      keywords: 'sök hitta historik senaste',
    },
    'search.templates': {
      label: 'Egna sökmallar',
      help: 'Mallar som har sparats i sökdialogrutan (högst 50); ta bort enskilda där.',
      keywords: 'sök hitta mall förinställning egen',
    },
    'selectIf.templates': {
      label: 'Egna mallar för ”Markera med villkor”',
      help: 'Mallar som har sparats i dialogrutan ”Markera med villkor…” (högst 50); ta bort enskilda där.',
      keywords: 'markera villkor om följefil mall förinställning egen',
    },
    'dialogs.recent': {
      label: 'Senaste inmatningar i verktygsdialogrutorna',
      help: 'Markera med villkor, Gruppera filer, Städa mappar, Skapa flera mappar och Skapa kontrollsummor öppnas med värdena från den senaste körningen.',
      keywords: 'kom ihåg senaste inmatning dialogruta markera villkor gruppera städa mappar mall',
    },
    'palette.index': {
      label: 'Namnindex för paletten',
      help: 'Namn, storlekar och datum för objekten under sökmapparna, skapas i bakgrunden och hålls aktuellt – bara i minnet, aldrig på disk, inget filinnehåll. Av: paletten söker direkt i mapparna (långsammare).',
      keywords: 'palett index sök hitta filer allt snabbt öppna',
    },
    'palette.roots': {
      label: 'Sökmappar',
      help: 'En mapp per rad; tomt = hemmappen. Server- och arkivmappar genomsöks bara om de står här (direkt, inte indexerat).',
      keywords: 'palett index rötter mappar sök var',
    },
    'palette.excludes': {
      label: 'Namn som hoppas över',
      help: 'Namn eller mönster åtskilda av ”;” – sådana filer och mappar indexeras eller genomsöks inte (t.ex. node_modules; .git; *.tmp).',
      keywords: 'palett index uteslut hoppa över ignorera node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indexminne (MB)',
      help: 'Övre gräns för indexet i minnet (ungefär 50 MB per miljon objekt). När det är fullt söks resten igenom direkt.',
      keywords: 'palett index minne ram gräns storlek megabyte',
    },
    'palette.includeHidden': {
      label: 'Dolda objekt i paletten',
      help: 'Punktfiler och dolda mappar indexeras och hittas också.',
      keywords: 'palett dolda punkt filer index',
    },
    'palette.systemSearch': {
      label: 'Använd systemsökningen',
      help: 'Frågar även Spotlight (macOS) eller plocate/locate (Linux); varje resultat kontrolleras. Inte tillgängligt i Windows.',
      keywords: 'palett spotlight mdfind locate plocate system sökning',
    },
    'palette.maxHits': {
      label: 'Träffar per sökning',
      help: 'Högst så här många filer och mappar per sökning (minnet per sökning förblir litet).',
      keywords: 'palett träffar gräns resultat antal',
    },
    'mcp.enabled': {
      label: 'Låt AI-agenter arbeta med den här appen (MCP)',
      help: 'Av: inget lyssnar. På: en MCP-klient på den här datorn (Claude Desktop, Claude Code) kan se panelerna, söka i de tillåtna mapparna och föreslå filåtgärder – du tillfrågas om varje ny klient, och inget ändras utan att du bekräftar det i det här fönstret.',
      keywords: 'mcp model context protocol ai agent claude assistent gränssnitt socket',
    },
    'mcp.allowContent': {
      label: 'Tillåt filinnehåll',
      help: 'Agenter får läsa textfiler (högst 256 KiB vardera) och söka i filer. Av: bara namn, storlekar och datum. Filer som brukar innehålla inloggningsuppgifter (.ssh, .env …) läses aldrig.',
      keywords: 'mcp innehåll läsa text integritet',
    },
    'mcp.roots': {
      label: 'Mappar som agenter får se',
      help: 'En mapp per rad; tomt = din hemmapp. Allt utanför nekas – även via en länk. Den här appens mappar (inställningar, anslutningar) är aldrig synliga.',
      keywords: 'mcp rötter mappar omfattning tillåtna',
    },
    'mcp.clients': {
      label: 'Klienter som alltid tillåts',
      help: 'Namn som du har svarat ”Tillåt alltid” på, ett per rad. Ta bort en rad för att återkalla det: klienten kopplas från och du tillfrågas på nytt.',
      keywords: 'mcp klienter parkoppling alltid återkalla',
    },
    'imageOverview.tileSize': {
      label: 'Bildöversikt: rutstorlek',
      help: 'En rutas bredd i pixlar (96–640); även med reglaget, Mod+= / Mod+- och Mod+mushjul.',
      keywords: 'bildöversikt miniatyrer rutor storlek bilder foton',
    },
    'imageOverview.sort': {
      label: 'Bildöversikt: ordning',
      help: 'Bildernas ordning i bildöversikten (Mod+Shift+I).',
      keywords: 'bildöversikt sortera ordning bilder',
    },
    'imageOverview.tree': {
      label: 'Bildöversikt: mappträd',
      help: 'Visar mappen och dess undermappar till vänster om bilderna.',
      keywords: 'bildöversikt träd mappar',
    },
    'imageOverview.treeWidth': {
      label: 'Bildöversikt: trädets bredd',
      help: 'I pixlar; även genom att dra i kanten.',
      keywords: 'bildöversikt träd bredd',
    },
    'imageOverview.largeMode': {
      label: 'Bildöversikt: stor visning',
      help: 'Var ett dubbelklick visar en bild; F växlar medan den visas.',
      keywords: 'bildöversikt stor visning helskärm fönster',
    },
  },
  values: {
    auto: 'Automatiskt',
    system: 'System',
    session: 'Återställ flikarna',
    home: 'Hemmapp',
    binary: 'Binärt (KB)',
    decimal: 'Decimalt (kB)',
    bytes: 'Byte',
    locale: 'Språkets format',
    iso: 'åååå-mm-dd tt:mm',
    condensed: 'Kompakt',
    normal: 'Normal',
    spacious: 'Luftig',
    open: 'Öppna med standardappen',
    download: 'Hämta',
    view: 'Visa (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Av',
    login: 'Inloggningsskal (.zprofile)',
    loginInteractive: 'Inloggningsskal med .zshrc/.bashrc',
    allocated: 'På disken',
    logical: 'Storlek',
    sunburst: 'Ringar',
    treemap: 'Rutor',
    alpha: 'Alfabetiskt',
    recent: 'Senaste först',
    window: 'I fönstret',
    screen: 'Hela skärmen',
    name: 'Namn',
    date: 'Datum',
    size: 'Storlek',
    keycap: 'Tangentsymbol',
    underline: 'Understruken bokstav',
    type: 'Typ',
  } as Readonly<Record<string, string>>,
  on: 'På',
  clearRecent: 'Rensa',
  shellIntro: 'Skalets historik sparas i shell-history.json i appens mapp (100 kommandon).',
  mcpIntro:
    'Med MCP kan en AI-agent arbeta med appen medan den är igång: den ser det du ser och ger förslag; du bekräftar. Det finns inget verktyg för skalet, för att öppna filer, för lösenord eller för att ansluta till servrar.',
  mcpSetup:
    'Konfigurera klienten med den här appens kommando och argumentet --mcp (docs/mcp.md). Bara program i ditt användarkonto på den här datorn kan ansluta.',
  mcpShowLog: 'Anslutningar och logg…',
  paletteIntro:
    'Kommandopaletten (Mod+Shift+P) hittar åtgärder, mappar och filer. Indexet finns bara i minnet och försvinner när appen avslutas.',
  indexState: {
    off: 'Indexet är av.',
    waiting: 'Indexeringen startar strax.',
    building: 'Indexet skapas…',
    ready: 'Indexet är klart.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} objekt, ${mb} av ${max} MB, skapat på ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Minnesgränsen är nådd: alla objekt finns inte i indexet.',
  indexProblems: (list: readonly string[]) =>
    `Utelämnat (ingen användbar mapp eller inget användbart mönster): ${list.join(', ')}`,
  indexWakesDisks:
    'När indexet skapas läses varje mapp och vilande diskar väcks. Utan det söker paletten direkt och hittar mindre.',
  indexNotWatching: 'Ändringar övervakas inte (för många mappar) – indexet förnyas varje timme.',
  rebuildIndex: 'Skapa på nytt',
  clearIndex: 'Ta bort från minnet',
  linesPlaceholder: 'En per rad',
  clearShellHistory: 'Rensa skalets historik',
  shellHistoryCleared: 'Skalets historik har rensats.',
  recentCount: (n: number) => (n === 1 ? '1 sparad sökning' : `${n} sparade sökningar`),
  templateCount: (n: number) => (n === 1 ? '1 egen mall' : `${n} egna mallar`),
  dialogCount: (n: number) => (n === 1 ? '1 dialogruta sparad' : `${n} dialogrutor sparade`),
  // keyboard
  keyboardIntro: 'Kortkommandon per åtgärd; dina ändringar sparas i keymap.json.',
  editShortcuts: 'Redigera kortkommandon…',
  resetShortcuts: 'Återställ alla kortkommandon',
  overridden: (n: number) => (n === 1 ? '1 åtgärd ändrad' : `${n} åtgärder ändrade`),
  conflicts: (n: number) =>
    n === 0 ? 'Inga konflikter.' : n === 1 ? '1 konflikt:' : `${n} konflikter:`,
  // tools
  toolsIntro: 'Externa verktyg konfigureras i tools.json (inget skal, argumentlistor).',
  editTools: 'Konfigurera verktyg…',
  toolCount: (n: number) => `${n} verktyg`,
  // buttons & file types (design 022)
  customizeIntro:
    'Knapparna i den nedre knappraden (buttons.json) och filtyperna för ikoner och markering (filetypes.json).',
  editButtons: 'Konfigurera knappar…',
  editFileTypes: 'Filtyper…',
  editColumns: 'Kolumner…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Knappar: inbyggda.'
      : n === 1
        ? 'Knappar: 1 uppsättning ändrad.'
        : `Knappar: ${n} uppsättningar ändrade.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Filtyper: ${n} ${n === 1 ? 'kategori' : 'kategorier'}${own ? ' (egna)' : ' (inbyggda)'}.`,
  // data
  dataIntro:
    'Alla inställningar i en fil: inställningar, kortkommandon, färgscheman, förinställningar för namnbyte, verktyg, knappar, filtyper.',
  exportTo: 'Exportera till mapp',
  export: 'Exportera',
  exported: (path: string) => `Har exporterats till ${path}`,
  importFrom: 'Importera fil',
  import: 'Importera',
  importParts: 'Importera',
  parts: {
    settings: 'Inställningar',
    keymap: 'Kortkommandon',
    themes: 'Färgscheman',
    renamePresets: 'Förinställningar för namnbyte',
    tools: 'Verktyg',
    buttons: 'Knappar',
    fileTypes: 'Filtyper',
    starter: 'Startmeny',
    fileActions: 'Dubbelklicksåtgärder',
    urlDownload: 'Förinställningar för hämtning',
    connections: 'Serveranslutningar (utan lösenord)',
  },
  toolsWarning:
    'Verktyg, poster i startmenyn och dubbelklicksåtgärder startar program – importera dem bara från en fil du litar på.',
  imported: (parts: string) => `Importerat: ${parts}.`,
  importedNothing: 'Inget har importerats.',
  skipped: (part: string) => `${part}: saknas eller är ogiltigt i filen – hoppades över.`,
  failed: (part: string, path: string) => `${part}: kunde inte skrivas (${path}).`,
  resetAll: 'Återställ alla inställningar',
  resetAllConfirm:
    'Vill du återställa alla inställningar till standardvärdena? Kortkommandon, färgscheman och verktyg behålls.',
  resetAllTitle: 'Återställ inställningar',
  resetAllButton: 'Återställ',
  fileHint: 'Den aktiva panelens mapp och filen vid markören föreslås.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} kunde inte läsas in – språket förblir som det är. Läs in sidan igen eller starta om appen.`,
    broken: (path: string | null) =>
      path
        ? `Inställningsfilen var skadad; standardvärdena används. Den gamla filen har behållits som ${path}.`
        : 'Inställningsfilen var skadad; standardvärdena används och ändringar sparas inte under den här sessionen.',
    unreadable: (path: string | null) =>
      `Inställningsfilen gick inte att läsa (${path ?? 'settings.json'}); ändringar sparas inte under den här sessionen.`,
    newer_version: () =>
      'Inställningsfilen kommer från en nyare version; den används men skrivs inte över.',
    invalid_value: (key: string | null) =>
      `Inställningen ${key ?? ''} hade ett ogiltigt värde – standardvärdet används.`,
    unknown_dropped: (key: string | null) =>
      `Den okända inställningen ${key ?? ''} har utelämnats (för stor).`,
    not_saved: () => 'Inställningarna sparas inte under den här sessionen.',
    other: (code: string) => `Inställningar: ${code}`,
  },
  saveFailed: (msg: string) => `Det gick inte att spara inställningarna: ${msg}`,
};
