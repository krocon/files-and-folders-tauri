import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Innstillinger',
  search: 'Søk i innstillingene',
  searchPlaceholder: 'Søk i innstillingene…',
  categories: 'Kategorier',
  results: (n: number) => (n === 1 ? '1 innstilling funnet' : `${n} innstillinger funnet`),
  noResults: 'Ingen innstilling passer.',
  resetSection: 'Tilbakestill delen',
  resetSectionOf: (name: string) => `Tilbakestill delen ${name}`,
  close: 'Lukk',
  changed: 'endret',
  restart: 'Gjelder fra neste start.',
  newTabs: 'Gjelder for nye faner.',
  cat: {
    general: 'Generelt',
    view: 'Visning',
    behavior: 'Oppførsel',
    shell: 'Skall',
    palette: 'Palett og indeks',
    mcp: 'MCP (KI-agenter)',
    keyboard: 'Tastatur',
    tools: 'Verktøy',
    customize: 'Knapper og filtyper',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Språk',
      help: 'Språket i brukergrensesnittet; datoer og tall følger det.',
      keywords:
        'språk norsk bokmål locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Ved start',
      help: 'Hva begge panelene viser når appen starter.',
      keywords: 'start mappe økt faner hjem hjemmemappe',
    },
    'general.checkForUpdates': {
      label: 'Se etter oppdateringer automatisk',
      help: 'Sender én forespørsel til GitHub om dagen (ingen personopplysninger) og viser et hint når en nyere versjon er publisert.',
      keywords: 'oppdatering oppdatere versjon utgivelse ny github internett nettverk',
    },
    'general.diskAccessHint': {
      label: 'Hint om full disktilgang (macOS)',
      help: 'Viser et hint så lenge macOS fortsatt spør separat for hver beskyttet mappe. Hintet fører til bryteren i Systeminnstillinger.',
      keywords: 'full disktilgang tillatelse rettighet personvern macos dokumenter tillat spørsmål',
    },
    'view.sizeFormat': {
      label: 'Filstørrelser',
      help: 'Binær (1 KB = 1024 byte), desimal (1 kB = 1000 byte) eller nøyaktig antall byte.',
      keywords: 'størrelse byte kb mb enheter',
    },
    'view.dateFormat': {
      label: 'Datoformat',
      help: 'Som i språket ditt, eller år-måned-dag med klokkeslett (som i den gamle versjonen).',
      keywords: 'dato tid klokkeslett iso format',
    },
    'view.density': {
      label: 'Radhøyde',
      help: 'Tett 24 px, normal 30 px, romslig 34 px (som i den gamle versjonen).',
      keywords: 'tetthet kompakt tett romslig rad høyde',
    },
    'view.sizeBars': {
      label: 'Størrelsesstolper i listen',
      help: 'En dempet stolpe bak hver størrelse som vokser fra høyre: det største viste elementet fyller kolonnen, de andre vises i forhold til det. Mapper er med så snart størrelsen er kjent.',
      keywords: 'størrelse stolpe stolper søyle diagram graf forhold størst kolonne',
    },
    'view.downloadRows': {
      label: 'Vis nedlastinger som filen de blir til',
      help: 'Mens «Last ned fra URL-er» skriver en fil, viser listen én rad med det framtidige navnet og framdriften – i kursiv, den kan ikke merkes eller brukes. Av: listen viser .part- og .ytdl-filene til yt-dlp som de er.',
      keywords: 'last ned nedlasting url yt-dlp part ytdl framdrift stolpe plassholder',
    },
    'view.folderBrackets': {
      label: 'Mapper i hakeparenteser',
      help: 'Viser mapper som [Navn] (gammel versjon).',
      keywords: 'mappe hakeparenteser klammer navn',
    },
    'view.hideExtension': {
      label: 'Navn uten filendelse',
      help: 'Filendelsen er fortsatt synlig i kolonnen Endelse.',
      keywords: 'filendelse endelse filetternavn navn',
    },
    'view.showHidden': {
      label: 'Vis skjulte filer',
      help: 'Standard for nye faner; bryteren (Ctrl+H / ⌘⇧.) endrer den gjeldende fanen.',
      keywords: 'skjult skjulte punktum filer',
    },
    'view.menuBar': {
      label: 'Menylinje',
      help: 'Windows og Linux; når den er av, dukker menylinjen opp mens du bruker den (Alt+M).',
      keywords: 'meny linje menylinje',
    },
    'view.dialogKeys': {
      label: 'Hurtigtaster på dialogknapper',
      help: 'Tastesymbol: hurtigtasten etter teksten (⌘D, Enter, Esc). Understreket bokstav: Alt (⌥ på Mac) + den understrekede bokstaven, valgt fra teksten på det gjeldende språket; Enter og Esc virker fortsatt, og knapper som ikke kan angres, beholder tastesymbolet.',
      keywords: 'dialog knapp hurtigtast tast huskebokstav understreking alt tastesymbol',
    },
    'view.columns': {
      label: 'Kolonner i fillisten',
      help: 'Hvilke kolonner listen viser og i hvilken rekkefølge, for begge paneler og alle faner. Også: høyreklikk på kolonneoverskriften, menyen Vis → Kolonner. Breddene lagres per fane.',
      keywords: 'kolonner opprettet åpnet rettigheter attributter type rekkefølge skjul vis',
    },
    'view.thumbnailSize': {
      label: 'Miniatyrvisning: flisstørrelse',
      help: 'Bredden på en flis i piksler (64–320) i miniatyrvisningen av en fane (Vis → Miniatyrvisning).',
      keywords: 'miniatyrbilder miniatyrer fliser størrelse bilder foto forhåndsvisning visning',
    },
    'keyboard.layout': {
      label: 'Tastaturoppsett',
      help: 'Teksten på tastene i dialogen «Hurtigtaster». Automatisk: bestemmes ut fra tastene du trykker på. Hvis teksten på det tegnede tastaturet er feil, kan du velge ditt eget oppsett her.',
      keywords: 'tastatur tastaturoppsett layout qwerty qwertz taster tekst',
    },
    'keyboard.showMap': {
      label: 'Vis tastaturet i dialogen for hurtigtaster',
      help: 'Et tegnet tastatur over listen viser hva hver tast gjør. Det krever et vindu på minst 1000 × 700 piksler.',
      keywords: 'tastatur tegning oversikt taster hurtigtaster',
    },
    'folderMenu.recentOrder': {
      label: 'Nylig brukte mapper i mappemenyen ▾',
      help: 'Alfabetisk (mapper fra samme sted står sammen) eller de siste først.',
      keywords: 'mappemeny nylig siste historikk rekkefølge sortering',
    },
    'behavior.deleteToTrash': {
      label: 'Slett flytter til papirkurven',
      help: 'Av: Slett (F8) sletter permanent – alltid med et spørsmål.',
      keywords: 'slett slette papirkurv permanent',
    },
    'behavior.confirmTrash': {
      label: 'Spør før flytting til papirkurven',
      help: 'Permanent sletting spør alltid.',
      keywords: 'bekreft spørsmål slett papirkurv',
    },
    'behavior.doubleClick': {
      label: 'Dobbeltklikk på en fil',
      help: 'Mapper åpnes alltid.',
      keywords: 'dobbeltklikk mus åpne vis',
    },
    'behavior.spaceCalcSize': {
      label: 'Mellomrom beregner mappestørrelser',
      help: 'Når en mappe merkes med mellomrom, beregnes også størrelsen.',
      keywords: 'mellomrom merk mappe størrelse',
    },
    'behavior.propertiesAutoCount': {
      label: 'Tell automatisk i Egenskaper',
      help: 'Egenskapene for en mappe teller filer, undermapper og størrelse med en gang. Av: bare etter «Beregn».',
      keywords: 'egenskaper mappe størrelse telle filer undermapper beregn automatisk',
    },
    'behavior.rememberFolders': {
      label: 'Husk markør og merking per mappe',
      help: 'Hver fane husker markør, merking og rulleposisjon for de siste 50 mappene sine, også etter en omstart (folder-memory.json). Når dette slås av, glemmes det som er lagret.',
      keywords: 'husk markør merking utvalg mappe omstart minne historikk',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Fjern merking ved bytte av mappe',
      help: 'Når du går inn i en mappe – ett nivå opp eller ned, tilbake/fram eller en ny bane – starter den uten merking, også når du kommer tilbake. Markør og rulleposisjon huskes fortsatt; bytte av fane og omstart beholder merkingen.',
      keywords: 'fjern merking utvalg naviger mappe opp ned tilbake',
    },
    'diskUsage.sizeMode': {
      label: 'Diskbruk: størrelser',
      help: '«På disk» teller blokkene en fil opptar (glisne filer og skyfiler opptar lite); størrelsen er det filen oppgir. Gjelder nye skanninger.',
      keywords: 'diskbruk plass tildelt logisk størrelse blokker',
    },
    'diskUsage.crossFilesystems': {
      label: 'Diskbruk: skann andre stasjoner under mappen',
      help: 'Av: stasjoner som er montert inne i den skannede mappen, vises, men skannes ikke.',
      keywords: 'diskbruk montert stasjon volum nettverk filsystem',
    },
    'diskUsage.chart': {
      label: 'Diskbruk: diagram',
      help: 'Ringer viser mappenivåene, fliser viser best store filer langt nede.',
      keywords: 'diskbruk diagram sunburst treemap ringer fliser',
    },
    'watch.pollNetwork': {
      label: 'Overvåk nettverksstasjoner med gjentatte spørringer',
      help: 'Nettverksstasjoner sender ingen meldinger om endringer; gjentatte spørringer oppdaterer dem med noen sekunders mellomrom (mer belastning).',
      keywords: 'overvåk oppdater nettverk nfs smb polling spørring',
    },
    'shell.enabled': {
      label: 'Kommandolinje',
      help: 'Kommandolinjen over knappene (Shift+F11). Den kjører bare det du skriver og bekrefter med Enter.',
      keywords: 'skall shell kommandolinje terminal konsoll cmd ledetekst',
    },
    'shell.loginPath': {
      label: 'Programmer fra innloggingsskallet',
      help: 'Leser PATH og språk fra innloggingsskallet ditt, slik at programmer fra Homebrew, nvm, pnpm eller cargo blir funnet. «Med .zshrc/.bashrc» leser også den interaktive startfilen, der mange verktøy utvider PATH; «Innloggingsskall» leser bare .zprofile/.bash_profile – angi da PATH der.',
      keywords: 'path homebrew brew miljø innlogging profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Skall på Windows',
      help: 'cmd.exe som i Total Commander, eller PowerShell (pwsh hvis det er installert).',
      keywords: 'windows cmd powershell pwsh skall',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Terminalfeltet nederst i vinduet (Mod+J): ekte skall med faner. Bare det du skriver der, når et skall. Import av innstillinger endrer aldri denne bryteren.',
      keywords: 'terminal konsoll pty skall zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Skriftstørrelse i terminalen',
      help: 'I piksler.',
      keywords: 'terminal skrift størrelse',
    },
    'terminal.scrollback': {
      label: 'Antall linjer i terminalhistorikken',
      help: 'Hvor mange linjer utdata en terminal beholder for å rulle tilbake og søke.',
      keywords: 'terminal rulle tilbake historikk linjer buffer',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Last ned fra URL-er)',
      help: 'Fullstendig bane til programmet yt-dlp. Tomt: det søkes etter i PATH fra innloggingsskallet ditt og på de vanlige stedene (Homebrew …). Appen laster aldri ned eller oppdaterer yt-dlp.',
      keywords: 'last ned nedlasting url yt-dlp youtube video lyd program bane',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Last ned fra URL-er)',
      help: 'Fullstendig bane til ffmpeg (ffprobe forventes ved siden av). Tomt: det søkes etter. Trengs for bare lyd, mp4-/mkv-containere og innbygging.',
      keywords: 'last ned nedlasting ffmpeg ffprobe slå sammen lyd mp3 program bane',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-kjøremiljø (Last ned fra URL-er)',
      help: 'Fullstendig bane til deno eller node. Tomt: det søkes etter (deno først). YouTube trenger et.',
      keywords: 'last ned nedlasting deno node javascript kjøremiljø youtube program bane',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-program',
      help: 'Fullstendig bane til programmet exiftool. Tomt: det søkes etter i PATH fra innloggingsskallet ditt og på de vanlige stedene (Homebrew …). Brukes bare til å lese metadata; appen oppdaterer det aldri.',
      keywords: 'metadata exif exiftool foto bilde musikk tagger program bane',
    },
    'search.recent': {
      label: 'Siste søk',
      help: 'De siste 10 søkene beholdes etter en omstart.',
      keywords: 'søk finn historikk siste nylig',
    },
    'search.templates': {
      label: 'Egne søkemaler',
      help: 'Maler lagret i søkedialogen (opptil 50); enkeltmaler slettes der.',
      keywords: 'søk finn mal maler egne',
    },
    'selectIf.templates': {
      label: 'Egne maler for «Merk hvis»',
      help: 'Maler lagret i dialogen «Merk hvis…» (opptil 50); enkeltmaler slettes der.',
      keywords: 'merk hvis velg følgefil mal maler forhåndsvalg egne',
    },
    'dialogs.recent': {
      label: 'Siste inndata i verktøydialogene',
      help: 'Merk hvis, Grupper filer, Rydd i mapper, Opprett flere mapper og Opprett kontrollsummer åpnes med verdiene fra forrige kjøring.',
      keywords: 'husk siste inndata dialog merk hvis grupper rydd mapper opprett mal',
    },
    'palette.index': {
      label: 'Navneindeks for paletten',
      help: 'Navn, størrelser og datoer for elementene under søkemappene, bygd i bakgrunnen og holdt oppdatert – bare i minnet, aldri på disk, ikke noe filinnhold. Av: paletten søker direkte i mappene (langsommere).',
      keywords: 'palett indeks søk finn filer alt hurtig åpne',
    },
    'palette.roots': {
      label: 'Søkemapper',
      help: 'Én mappe per linje; tomt = hjemmemappen. Server- og arkivmapper gjennomsøkes bare når de står her (direkte, ikke indeksert).',
      keywords: 'palett indeks røtter mapper søk hvor',
    },
    'palette.excludes': {
      label: 'Navn som hoppes over',
      help: 'Navn eller mønstre skilt med «;» – slike filer og mapper indekseres og gjennomsøkes ikke (f.eks. node_modules; .git; *.tmp).',
      keywords: 'palett indeks utelat hopp over ignorer node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indeksminne (MB)',
      help: 'Øvre grense for indeksen i minnet (omtrent 50 MB per million elementer). Når den er full, søkes resten direkte.',
      keywords: 'palett indeks minne ram grense størrelse megabyte',
    },
    'palette.includeHidden': {
      label: 'Skjulte elementer i paletten',
      help: 'Punktumfiler og skjulte mapper blir også indeksert og funnet.',
      keywords: 'palett skjult skjulte punktum filer indeks',
    },
    'palette.systemSearch': {
      label: 'Bruk systemsøket',
      help: 'Spør også Spotlight (macOS) eller plocate/locate (Linux); hvert resultat kontrolleres. Ikke tilgjengelig på Windows.',
      keywords: 'palett spotlight mdfind locate plocate system søk',
    },
    'palette.maxHits': {
      label: 'Treff per søk',
      help: 'Høyst så mange filer og mapper per søk (minnet per søk forblir lite).',
      keywords: 'palett treff grense resultater antall',
    },
    'mcp.enabled': {
      label: 'La KI-agenter arbeide med denne appen (MCP)',
      help: 'Av: ingenting lytter. På: en MCP-klient på denne datamaskinen (Claude Desktop, Claude Code) kan se panelene, søke i de tillatte mappene og foreslå filoperasjoner – du blir spurt om hver nye klient, og ingenting endres uten at du bekrefter det i dette vinduet.',
      keywords: 'mcp model context protocol ki ai agent claude assistent grensesnitt socket',
    },
    'mcp.allowContent': {
      label: 'Tillat filinnhold',
      help: 'Agenter kan lese tekstfiler (opptil 256 KiB hver) og søke inne i filer. Av: bare navn, størrelser og datoer. Filer som vanligvis inneholder påloggingsopplysninger (.ssh, .env …), leses aldri.',
      keywords: 'mcp innhold lese tekst personvern',
    },
    'mcp.roots': {
      label: 'Mapper agenter kan se',
      help: 'Én mappe per linje; tomt = hjemmemappen din. Alt utenfor avvises – også via en lenke. Mappene til denne appen (innstillinger, tilkoblinger) er aldri synlige.',
      keywords: 'mcp røtter mapper omfang tillatt',
    },
    'mcp.clients': {
      label: 'Klienter som alltid er tillatt',
      help: 'Navn du har svart «Tillat alltid» på, ett per linje. Slett en linje for å trekke tillatelsen tilbake: klienten kobles fra, og du blir spurt om den på nytt.',
      keywords: 'mcp klienter paring alltid trekk tilbake',
    },
    'imageOverview.tileSize': {
      label: 'Bildeoversikt: flisstørrelse',
      help: 'Bredden på en flis i piksler (96–640); også med glidebryteren, Mod+= / Mod+- og Mod+musehjul.',
      keywords: 'bildeoversikt miniatyrbilder fliser størrelse bilder foto',
    },
    'imageOverview.sort': {
      label: 'Bildeoversikt: rekkefølge',
      help: 'Rekkefølgen på bildene i bildeoversikten (Mod+Shift+I).',
      keywords: 'bildeoversikt sorter rekkefølge bilder',
    },
    'imageOverview.tree': {
      label: 'Bildeoversikt: mappetre',
      help: 'Viser mappen og undermappene til venstre for bildene.',
      keywords: 'bildeoversikt tre mapper',
    },
    'imageOverview.treeWidth': {
      label: 'Bildeoversikt: bredde på treet',
      help: 'I piksler; også ved å dra i kanten.',
      keywords: 'bildeoversikt tre bredde',
    },
    'imageOverview.largeMode': {
      label: 'Bildeoversikt: stor visning',
      help: 'Hvor et dobbeltklikk viser et bilde; F bytter mens det vises.',
      keywords: 'bildeoversikt stor visning fullskjerm vindu',
    },
  },
  values: {
    auto: 'Automatisk',
    system: 'System',
    session: 'Gjenopprett fanene',
    home: 'Hjemmemappen',
    binary: 'Binær (KB)',
    decimal: 'Desimal (kB)',
    bytes: 'Byte',
    locale: 'Språkets format',
    iso: 'åååå-mm-dd tt:mm',
    condensed: 'Tett',
    normal: 'Normal',
    spacious: 'Romslig',
    open: 'Åpne med standardappen',
    download: 'Last ned',
    view: 'Vis (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Av',
    login: 'Innloggingsskall (.zprofile)',
    loginInteractive: 'Innloggingsskall med .zshrc/.bashrc',
    allocated: 'På disk',
    logical: 'Størrelse',
    sunburst: 'Ringer',
    treemap: 'Fliser',
    alpha: 'Alfabetisk',
    recent: 'De siste først',
    window: 'I vinduet',
    screen: 'Hele skjermen',
    name: 'Navn',
    date: 'Dato',
    size: 'Størrelse',
    keycap: 'Tastesymbol',
    underline: 'Understreket bokstav',
    type: 'Type',
  } as Readonly<Record<string, string>>,
  on: 'På',
  clearRecent: 'Tøm',
  shellIntro: 'Skallhistorikken lagres i shell-history.json i appmappen (100 kommandoer).',
  mcpIntro:
    'Med MCP kan en KI-agent arbeide med appen mens den kjører: den ser det du ser, og foreslår; du bekrefter. Det finnes ikke noe verktøy for skallet, for å åpne filer, for passord eller for å koble til servere.',
  mcpSetup:
    'Sett opp klienten med kommandoen til denne appen og argumentet --mcp (docs/mcp.md). Bare programmer som kjører under brukerkontoen din på denne datamaskinen, kan koble seg til.',
  mcpShowLog: 'Tilkoblinger og logg…',
  paletteIntro:
    'Kommandopaletten (Mod+Shift+P) finner handlinger, mapper og filer. Indeksen ligger bare i minnet og forsvinner når appen avsluttes.',
  indexState: {
    off: 'Indeksen er av.',
    waiting: 'Indeksen starter om et øyeblikk.',
    building: 'Indeksen bygges…',
    ready: 'Indeksen er klar.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('nb-NO')} ${entries === 1 ? 'element' : 'elementer'}, ${mb} av ${max} MB, bygd på ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  indexFull: 'Minnegrensen er nådd: ikke alle elementer er i indeksen.',
  indexProblems: (list: readonly string[]) =>
    `Utelatt (ikke en brukbar mappe eller et brukbart mønster): ${list.join(', ')}`,
  indexWakesDisks:
    'Når indeksen bygges, leses alle mapper, og disker i dvale vekkes. Uten den søker paletten direkte og finner mindre.',
  indexNotWatching: 'Endringer overvåkes ikke (for mange mapper) – indeksen fornyes hver time.',
  rebuildIndex: 'Bygg på nytt',
  clearIndex: 'Fjern fra minnet',
  linesPlaceholder: 'Én per linje',
  clearShellHistory: 'Tøm skallhistorikken',
  shellHistoryCleared: 'Skallhistorikken er tømt.',
  recentCount: (n: number) => (n === 1 ? '1 søk huskes' : `${n} søk huskes`),
  templateCount: (n: number) => (n === 1 ? '1 egen mal' : `${n} egne maler`),
  dialogCount: (n: number) => (n === 1 ? '1 dialog huskes' : `${n} dialoger huskes`),
  // keyboard
  keyboardIntro: 'Hurtigtaster per handling; endringene dine lagres i keymap.json.',
  editShortcuts: 'Rediger hurtigtaster…',
  resetShortcuts: 'Tilbakestill alle hurtigtaster',
  overridden: (n: number) => (n === 1 ? '1 handling er endret' : `${n} handlinger er endret`),
  conflicts: (n: number) =>
    n === 0 ? 'Ingen konflikter.' : n === 1 ? '1 konflikt:' : `${n} konflikter:`,
  // tools
  toolsIntro: 'Eksterne verktøy konfigureres i tools.json (uten skall, argumentlister).',
  editTools: 'Konfigurer verktøy…',
  toolCount: (n: number) => `${n} verktøy`,
  // buttons & file types (design 022)
  customizeIntro:
    'Knappene i knapperaden nederst (buttons.json) og filtypene for ikoner og merking (filetypes.json).',
  editButtons: 'Konfigurer knapper…',
  editFileTypes: 'Filtyper…',
  editColumns: 'Kolonner…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Knapper: innebygd.'
      : n === 1
        ? 'Knapper: 1 sett er endret.'
        : `Knapper: ${n} sett er endret.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Filtyper: ${n} ${n === 1 ? 'kategori' : 'kategorier'}${own ? ' (dine egne)' : ' (innebygd)'}.`,
  // data
  dataIntro:
    'Alle innstillinger i én fil: innstillinger, hurtigtaster, fargetemaer, forhåndsvalg for navneendring, verktøy, knapper, filtyper.',
  exportTo: 'Eksporter til mappe',
  export: 'Eksporter',
  exported: (path: string) => `Eksportert til ${path}`,
  importFrom: 'Importer fil',
  import: 'Importer',
  importParts: 'Importer',
  parts: {
    settings: 'Innstillinger',
    keymap: 'Hurtigtaster',
    themes: 'Fargetemaer',
    renamePresets: 'Forhåndsvalg for navneendring',
    tools: 'Verktøy',
    buttons: 'Knapper',
    fileTypes: 'Filtyper',
    starter: 'Startmeny',
    fileActions: 'Dobbeltklikkhandlinger',
    urlDownload: 'Forhåndsvalg for nedlasting',
    connections: 'Servertilkoblinger (uten passord)',
  },
  toolsWarning:
    'Verktøy, elementer i startmenyen og dobbeltklikkhandlinger starter programmer – importer dem bare fra en fil du stoler på.',
  imported: (parts: string) => `Importert: ${parts}.`,
  importedNothing: 'Ingenting ble importert.',
  skipped: (part: string) => `${part}: mangler eller er ugyldig i filen – hoppet over.`,
  failed: (part: string, path: string) => `${part}: kunne ikke skrives (${path}).`,
  resetAll: 'Tilbakestill alle innstillinger',
  resetAllConfirm:
    'Vil du tilbakestille alle innstillinger til standardverdiene? Hurtigtaster, fargetemaer og verktøy beholdes.',
  resetAllTitle: 'Tilbakestill innstillingene',
  resetAllButton: 'Tilbakestill',
  fileHint: 'Mappen i det aktive panelet og filen under markøren foreslås.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} kunne ikke lastes inn – språket forblir som det er. Last inn siden på nytt eller start appen igjen.`,
    broken: (path: string | null) =>
      path
        ? `Innstillingsfilen var skadet; standardverdiene brukes. Den gamle filen er beholdt som ${path}.`
        : 'Innstillingsfilen var skadet; standardverdiene brukes, og endringer lagres ikke i denne økten.',
    unreadable: (path: string | null) =>
      `Innstillingsfilen kunne ikke leses (${path ?? 'settings.json'}); endringer lagres ikke i denne økten.`,
    newer_version: () =>
      'Innstillingsfilen kommer fra en nyere versjon; den brukes, men overskrives ikke.',
    invalid_value: (key: string | null) =>
      `Innstillingen ${key ?? ''} hadde en ugyldig verdi – standardverdien brukes.`,
    unknown_dropped: (key: string | null) =>
      `Den ukjente innstillingen ${key ?? ''} er fjernet (for stor).`,
    not_saved: () => 'Innstillingene lagres ikke i denne økten.',
    other: (code: string) => `Innstillinger: ${code}`,
  },
  saveFailed: (msg: string) => `Kunne ikke lagre innstillingene: ${msg}`,
};
