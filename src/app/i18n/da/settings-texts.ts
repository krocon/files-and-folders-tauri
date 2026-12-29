import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Indstillinger',
  search: 'Søg i indstillinger',
  searchPlaceholder: 'Søg i indstillinger…',
  categories: 'Kategorier',
  results: (n: number) => (n === 1 ? '1 indstilling fundet' : `${n} indstillinger fundet`),
  noResults: 'Ingen indstilling passer.',
  resetSection: 'Nulstil afsnit',
  resetSectionOf: (name: string) => `Nulstil afsnittet ${name}`,
  close: 'Luk',
  changed: 'ændret',
  restart: 'Gælder fra næste start.',
  newTabs: 'Gælder for nye faner.',
  cat: {
    general: 'Generelt',
    view: 'Visning',
    behavior: 'Adfærd',
    shell: 'Shell',
    palette: 'Palet og indeks',
    mcp: 'MCP (AI-agenter)',
    keyboard: 'Tastatur',
    tools: 'Værktøjer',
    customize: 'Knapper og filtyper',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Sprog',
      help: 'Brugerfladens sprog; datoer og tal følger det.',
      keywords: 'sprog language locale dansk deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Ved start',
      help: 'Hvad begge paneler viser, når appen starter.',
      keywords: 'start mappe session faner hjem',
    },
    'general.checkForUpdates': {
      label: 'Søg automatisk efter opdateringer',
      help: 'Sender én forespørgsel til GitHub om dagen (ingen personlige data) og viser et tip, når en nyere version er offentliggjort.',
      keywords: 'opdatering version udgivelse ny github internet netværk update',
    },
    'general.diskAccessHint': {
      label: 'Tip om Fuld adgang til disk (macOS)',
      help: 'Viser et tip, så længe macOS stadig spørger særskilt om hver beskyttet mappe. Tippet fører til kontakten i Systemindstillinger.',
      keywords:
        'fuld adgang til disk diskadgang tilladelse anonymitet macos dokumenter tillad spørgsmål',
    },
    'view.sizeFormat': {
      label: 'Filstørrelser',
      help: 'Binært (1 KB = 1024 byte), decimalt (1 kB = 1000 byte) eller nøjagtigt antal byte.',
      keywords: 'størrelse byte kb mb enheder',
    },
    'view.dateFormat': {
      label: 'Datoformat',
      help: 'Som i dit sprog eller år-måned-dag med klokkeslæt (som i den gamle version).',
      keywords: 'dato klokkeslæt tid iso format',
    },
    'view.density': {
      label: 'Rækkehøjde',
      help: 'Tæt 24 px, normal 30 px, luftig 34 px (som i den gamle version).',
      keywords: 'tæthed kompakt tæt række højde',
    },
    'view.sizeBars': {
      label: 'Størrelsesbjælker i listen',
      help: 'En diskret bjælke bag hver størrelse, der vokser fra højre: Det største viste element fylder kolonnen, de andre i forhold til det. Mapper er med, så snart deres størrelse er kendt.',
      keywords: 'størrelse bjælke bjælker diagram graf forhold største kolonne',
    },
    'view.downloadRows': {
      label: 'Vis downloads som den fil, de bliver til',
      help: 'Mens ”Download fra URL’er” skriver en fil, viser listen én række med dens kommende navn og fremdriften – i kursiv; den kan ikke markeres eller bruges. Fra: Listen viser .part- og .ytdl-filerne fra yt-dlp, som de er.',
      keywords: 'download hent url yt-dlp part ytdl fremdrift bjælke pladsholder',
    },
    'view.folderBrackets': {
      label: 'Mapper i kantede parenteser',
      help: 'Viser mapper som [Navn] (gammel version).',
      keywords: 'mappe parenteser navn',
    },
    'view.hideExtension': {
      label: 'Navne uden filtypenavn',
      help: 'Filtypenavnet kan stadig ses i kolonnen ”Endelse”.',
      keywords: 'filtypenavn endelse suffiks navn',
    },
    'view.showHidden': {
      label: 'Vis skjulte filer',
      help: 'Standard for nye faner; genvejen (Ctrl+H / ⌘⇧.) skifter i den aktuelle fane.',
      keywords: 'skjulte punktum filer',
    },
    'view.menuBar': {
      label: 'Menulinje',
      help: 'Windows og Linux; uden den vises menulinjen, mens du bruger den (Alt+M).',
      keywords: 'menulinje menu',
    },
    'view.dialogKeys': {
      label: 'Genveje på knapper i dialoger',
      help: 'Tastesymbol: genvejen efter teksten (⌘D, Enter, Esc). Understreget bogstav: Alt (⌥ på Mac) + det understregede bogstav, valgt ud fra teksten på det aktuelle sprog; Enter og Esc virker stadig, og knapper, der ikke kan fortrydes, beholder deres tastesymbol.',
      keywords: 'dialog knap genvej tast bogstav understreget alt',
    },
    'view.columns': {
      label: 'Fillistens kolonner',
      help: 'Hvilke kolonner listen viser og i hvilken rækkefølge, for begge paneler og alle faner. Også: højreklik på kolonneoverskriften, menuen Vis → Kolonner. Bredderne huskes for hver fane.',
      keywords: 'kolonner oprettet åbnet rettigheder attributter type rækkefølge skjul vis',
    },
    'view.thumbnailSize': {
      label: 'Miniaturevisning: feltstørrelse',
      help: 'Et felts bredde i pixels (64–320) i en fanes miniaturevisning (Vis → Miniaturevisning).',
      keywords: 'miniaturer felter størrelse billeder fotos forhåndsvisning visning',
    },
    'keyboard.layout': {
      label: 'Tastaturlayout',
      help: 'Teksten på tasterne i dialogen ”Tastaturgenveje”. Automatisk: udledes af de taster, du trykker på. Hvis teksten på det tegnede tastatur er forkert, kan du vælge dit layout her.',
      keywords: 'tastatur tastaturlayout layout qwerty qwertz taster tekst',
    },
    'keyboard.showMap': {
      label: 'Vis tastaturet i dialogen med genveje',
      help: 'Et tegnet tastatur over listen viser, hvad hver tast gør. Det kræver et vindue på mindst 1000 × 700 pixels.',
      keywords: 'tastatur tegning oversigt taster genveje',
    },
    'folderMenu.recentOrder': {
      label: 'Seneste mapper i mappemenuen ▾',
      help: 'Alfabetisk (mapper fra samme sted står sammen) eller de seneste først.',
      keywords: 'mappemenu seneste historik rækkefølge sortering',
    },
    'behavior.deleteToTrash': {
      label: 'Slet flytter til papirkurven',
      help: 'Fra: Slet (F8) sletter permanent – altid med et spørgsmål.',
      keywords: 'slet papirkurv permanent',
    },
    'behavior.confirmTrash': {
      label: 'Spørg før flytning til papirkurven',
      help: 'Der spørges altid, før noget slettes permanent.',
      keywords: 'bekræft spørgsmål slet papirkurv',
    },
    'behavior.doubleClick': {
      label: 'Dobbeltklik på en fil',
      help: 'Mapper åbnes altid.',
      keywords: 'dobbeltklik mus åbn vis',
    },
    'behavior.spaceCalcSize': {
      label: 'Mellemrum beregner mappestørrelser',
      help: 'Når en mappe markeres med mellemrum, beregnes også dens størrelse.',
      keywords: 'mellemrum markér mappe størrelse',
    },
    'behavior.propertiesAutoCount': {
      label: 'Tæl automatisk i Egenskaber',
      help: 'En mappes egenskaber tæller straks dens filer, undermapper og størrelse. Fra: først efter ”Beregn”.',
      keywords: 'egenskaber mappe størrelse tæl filer undermapper beregn automatisk',
    },
    'behavior.rememberFolders': {
      label: 'Husk markør og markeringer for hver mappe',
      help: 'Hver fane husker markør, markeringer og rulleposition for sine seneste 50 mapper, også efter genstart (folder-memory.json). Slås det fra, glemmes det, der var gemt.',
      keywords: 'husk markør markeringer mappe genstart hukommelse historik',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Fjern markeringer ved mappeskift',
      help: 'Når du går ind i en mappe – et niveau op eller ned, tilbage/frem eller en ny sti – begynder den uden markeringer, også når du kommer tilbage. Markør og rulleposition huskes stadig; ved faneskift og genstart bevares markeringerne.',
      keywords: 'fjern ryd markeringer markering navigér mappe op ned tilbage',
    },
    'diskUsage.sizeMode': {
      label: 'Diskforbrug: størrelser',
      help: 'På disken tæller de blokke, en fil optager (sparse-filer og cloud-filer optager lidt); størrelsen er det, filen selv oplyser. Gælder for nye scanninger.',
      keywords: 'diskforbrug plads optaget logisk størrelse blokke',
    },
    'diskUsage.crossFilesystems': {
      label: 'Diskforbrug: scan andre drev herunder',
      help: 'Fra: Drev, der er monteret inde i den scannede mappe, vises, men scannes ikke.',
      keywords: 'diskforbrug monteret drev diskenhed netværk filsystem',
    },
    'diskUsage.chart': {
      label: 'Diskforbrug: diagram',
      help: 'Ringe viser mappeniveauerne, felter viser bedst store filer dybt nede.',
      keywords: 'diskforbrug diagram sunburst treemap ringe felter',
    },
    'watch.pollNetwork': {
      label: 'Overvåg netværksdrev med forespørgsler',
      help: 'Netværksdrev melder ikke om ændringer; med forespørgsler opdateres de med få sekunders mellemrum (mere belastning).',
      keywords: 'overvåg opdatér netværk nfs smb polling',
    },
    'shell.enabled': {
      label: 'Shell-linje',
      help: 'Kommandolinjen over knapperne (Shift+F11). Den kører kun det, du skriver og bekræfter med Enter.',
      keywords: 'shell kommandolinje terminal konsol cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programmer fra login-shellen',
      help: 'Læser PATH og sprog fra din login-shell, så programmer fra Homebrew, nvm, pnpm eller cargo bliver fundet. ”Med .zshrc/.bashrc” læser også den interaktive startfil, hvor mange værktøjer udvider PATH; ”Login-shell” læser kun .zprofile/.bash_profile – så skal PATH sættes dér.',
      keywords: 'path homebrew brew miljø login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell på Windows',
      help: 'cmd.exe som i Total Commander eller PowerShell (pwsh, hvis installeret).',
      keywords: 'windows cmd powershell pwsh kommandoprompt',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Terminalfeltet nederst i vinduet (Mod+J): rigtige shells med faner. Kun det, du skriver dér, når frem til en shell. En import af indstillinger ændrer aldrig denne kontakt.',
      keywords: 'terminal konsol pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminalens skriftstørrelse',
      help: 'I pixels.',
      keywords: 'terminal skrift størrelse',
    },
    'terminal.scrollback': {
      label: 'Linjer, terminalen husker',
      help: 'Hvor mange linjer output en terminal gemmer til at rulle tilbage og søge i.',
      keywords: 'terminal rul tilbage historik linjer buffer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Download fra URL’er)',
      help: 'Fuld sti til programmet yt-dlp. Tom: Det søges i PATH fra din login-shell og de sædvanlige steder (Homebrew …). Appen downloader eller opdaterer aldrig yt-dlp.',
      keywords: 'download hent url yt-dlp youtube video lyd program sti',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Download fra URL’er)',
      help: 'Fuld sti til ffmpeg (ffprobe forventes ved siden af). Tom: Der søges efter det. Kræves til kun lyd, mp4-/mkv-containere og indlejring.',
      keywords: 'download ffmpeg ffprobe flet lyd mp3 program sti',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-runtime (Download fra URL’er)',
      help: 'Fuld sti til deno eller node. Tom: Der søges efter det (deno først). YouTube kræver en.',
      keywords: 'download deno node javascript runtime youtube program sti',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-program',
      help: 'Fuld sti til programmet exiftool. Tom: Det søges i PATH fra din login-shell og de sædvanlige steder (Homebrew …). Bruges kun til at læse metadata; appen opdaterer det aldrig.',
      keywords: 'metadata exif exiftool foto musik tags program sti',
    },
    'search.recent': {
      label: 'Seneste søgninger',
      help: 'De seneste 10 søgninger huskes, også efter genstart.',
      keywords: 'søg find historik seneste',
    },
    'search.templates': {
      label: 'Egne søgeskabeloner',
      help: 'Skabeloner gemt i søgedialogen (op til 50); enkelte slettes dér.',
      keywords: 'søg find skabelon forudindstilling egne',
    },
    'selectIf.templates': {
      label: 'Egne skabeloner til ”Markér hvis”',
      help: 'Skabeloner gemt i dialogen ”Markér hvis…” (op til 50); enkelte slettes dér.',
      keywords: 'markér hvis ledsagefil skabelon forudindstilling egne',
    },
    'dialogs.recent': {
      label: 'Seneste indtastninger i værktøjsdialogerne',
      help: 'Markér hvis, Gruppér filer, Ryd op i mapper, Opret flere mapper og Opret kontrolsummer åbnes med værdierne fra seneste kørsel.',
      keywords: 'husk seneste indtastninger dialog markér hvis gruppér ryd op mapper skabelon',
    },
    'palette.index': {
      label: 'Navneindeks til paletten',
      help: 'Navne, størrelser og datoer for elementerne under søgemapperne, opbygget i baggrunden og holdt ajour – kun i hukommelsen, aldrig på disken, intet filindhold. Fra: Paletten gennemsøger mapperne direkte (langsommere).',
      keywords: 'palet indeks søg find filer alt hurtig åbning',
    },
    'palette.roots': {
      label: 'Søgemapper',
      help: 'Én mappe pr. linje; tom = hjemmemappen. Server- og arkivmapper gennemsøges kun, når de står her (direkte, ikke indekseret).',
      keywords: 'palet indeks rødder mapper søg hvor',
    },
    'palette.excludes': {
      label: 'Navne, der springes over',
      help: 'Navne eller mønstre adskilt af ”;” – sådanne filer og mapper indekseres og gennemsøges ikke (f.eks. node_modules; .git; *.tmp).',
      keywords: 'palet indeks udeluk spring over ignorér node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indeksets hukommelse (MB)',
      help: 'Øvre grænse for indekset i hukommelsen (ca. 50 MB pr. million elementer). Når den er nået, gennemsøges resten direkte.',
      keywords: 'palet indeks hukommelse ram grænse størrelse megabyte',
    },
    'palette.includeHidden': {
      label: 'Skjulte elementer i paletten',
      help: 'Punktumfiler og skjulte mapper indekseres og findes også.',
      keywords: 'palet skjulte punktum filer indeks',
    },
    'palette.systemSearch': {
      label: 'Brug systemets søgning',
      help: 'Spørger også Spotlight (macOS) eller plocate/locate (Linux); hvert resultat kontrolleres. Ikke tilgængeligt på Windows.',
      keywords: 'palet spotlight mdfind locate plocate systemsøgning',
    },
    'palette.maxHits': {
      label: 'Resultater pr. forespørgsel',
      help: 'Højst så mange filer og mapper pr. forespørgsel (hukommelsen pr. forespørgsel forbliver lille).',
      keywords: 'palet resultater grænse antal',
    },
    'mcp.enabled': {
      label: 'Lad AI-agenter arbejde med denne app (MCP)',
      help: 'Fra: Intet lytter. Til: En MCP-klient på denne computer (Claude Desktop, Claude Code) kan se panelerne, søge i de tilladte mapper og foreslå filhandlinger – der spørges om hver ny klient, og intet ændres uden din bekræftelse i dette vindue.',
      keywords: 'mcp model context protocol ai agent claude assistent grænseflade socket',
    },
    'mcp.allowContent': {
      label: 'Tillad filindhold',
      help: 'Agenter må læse tekstfiler (op til 256 KiB hver) og søge inde i filer. Fra: kun navne, størrelser og datoer. Filer, der normalt indeholder adgangsoplysninger (.ssh, .env …), læses aldrig.',
      keywords: 'mcp indhold læs tekst privatliv',
    },
    'mcp.roots': {
      label: 'Mapper, agenter må se',
      help: 'Én mappe pr. linje; tom = din hjemmemappe. Alt udenfor afvises – også via et link. Denne apps mapper (indstillinger, forbindelser) er aldrig synlige.',
      keywords: 'mcp rødder mapper omfang tilladt',
    },
    'mcp.clients': {
      label: 'Klienter, der altid er tilladt',
      help: 'Navne, du har svaret ”Tillad altid” til, ét pr. linje. Slet en linje for at trække det tilbage: Klientens forbindelse afbrydes, og der spørges igen.',
      keywords: 'mcp klienter parring altid tilbagekald',
    },
    'imageOverview.tileSize': {
      label: 'Billedoversigt: feltstørrelse',
      help: 'Et felts bredde i pixels (96–640); også med skyderen, Mod+= / Mod+- og Mod+musehjul.',
      keywords: 'billedoversigt miniaturer felter størrelse billeder fotos',
    },
    'imageOverview.sort': {
      label: 'Billedoversigt: rækkefølge',
      help: 'Billedernes rækkefølge i billedoversigten (Mod+Shift+I).',
      keywords: 'billedoversigt sortering rækkefølge billeder',
    },
    'imageOverview.tree': {
      label: 'Billedoversigt: mappetræ',
      help: 'Viser mappen og dens undermapper til venstre for billederne.',
      keywords: 'billedoversigt træ mapper',
    },
    'imageOverview.treeWidth': {
      label: 'Billedoversigt: træets bredde',
      help: 'I pixels; også ved at trække i kanten.',
      keywords: 'billedoversigt træ bredde',
    },
    'imageOverview.largeMode': {
      label: 'Billedoversigt: stor visning',
      help: 'Hvor et dobbeltklik viser et billede; F skifter, mens det vises.',
      keywords: 'billedoversigt stor visning fuld skærm vindue',
    },
  },
  values: {
    auto: 'Automatisk',
    system: 'System',
    session: 'Gendan fanerne',
    home: 'Hjemmemappe',
    binary: 'Binært (KB)',
    decimal: 'Decimalt (kB)',
    bytes: 'Byte',
    locale: 'Sprogets format',
    iso: 'åååå-mm-dd tt:mm',
    condensed: 'Tæt',
    normal: 'Normal',
    spacious: 'Luftig',
    open: 'Åbn med standardappen',
    download: 'Download',
    view: 'Vis (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Fra',
    login: 'Login-shell (.zprofile)',
    loginInteractive: 'Login-shell med .zshrc/.bashrc',
    allocated: 'På disken',
    logical: 'Størrelse',
    sunburst: 'Ringe',
    treemap: 'Felter',
    alpha: 'Alfabetisk',
    recent: 'Seneste først',
    window: 'I vinduet',
    screen: 'Hele skærmen',
    name: 'Navn',
    date: 'Dato',
    size: 'Størrelse',
    keycap: 'Tastesymbol',
    underline: 'Understreget bogstav',
    type: 'Type',
  } as Readonly<Record<string, string>>,
  on: 'Til',
  clearRecent: 'Ryd',
  shellIntro: 'Shell-historikken gemmes i shell-history.json i appens mappe (100 kommandoer).',
  mcpIntro:
    'MCP lader en AI-agent arbejde med den kørende app: Den ser det, du ser, og foreslår; du bekræfter. Der er intet værktøj til shellen, til at åbne filer, til adgangskoder eller til at oprette forbindelse til servere.',
  mcpSetup:
    'Konfigurér klienten med denne apps kommando og argumentet --mcp (docs/mcp.md). Kun programmer fra din brugerkonto på denne computer kan oprette forbindelse.',
  mcpShowLog: 'Forbindelser og log…',
  paletteIntro:
    'Kommandopaletten (Mod+Shift+P) finder handlinger, mapper og filer. Indekset findes kun i hukommelsen og forsvinder med appen.',
  indexState: {
    off: 'Indekset er slået fra.',
    waiting: 'Indekset starter om et øjeblik.',
    building: 'Indekset opbygges…',
    ready: 'Indekset er klar.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} elementer, ${mb} af ${max} MB, opbygget på ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  indexFull: 'Hukommelsesgrænsen er nået: Ikke alle elementer er i indekset.',
  indexProblems: (list: readonly string[]) =>
    `Udeladt (ikke en brugbar mappe eller et brugbart mønster): ${list.join(', ')}`,
  indexWakesDisks:
    'Når indekset opbygges, læses alle mapper, og sovende diske vækkes. Uden det søger paletten direkte og finder mindre.',
  indexNotWatching: 'Ændringer overvåges ikke (for mange mapper) – indekset fornyes hver time.',
  rebuildIndex: 'Opbyg igen',
  clearIndex: 'Fjern fra hukommelsen',
  linesPlaceholder: 'Én pr. linje',
  clearShellHistory: 'Ryd shell-historik',
  shellHistoryCleared: 'Shell-historikken er ryddet.',
  recentCount: (n: number) => (n === 1 ? '1 søgning husket' : `${n} søgninger husket`),
  templateCount: (n: number) => (n === 1 ? '1 egen skabelon' : `${n} egne skabeloner`),
  dialogCount: (n: number) => (n === 1 ? '1 dialog husket' : `${n} dialoger husket`),
  // keyboard
  keyboardIntro: 'Genveje for hver handling; dine ændringer gemmes i keymap.json.',
  editShortcuts: 'Redigér genveje…',
  resetShortcuts: 'Nulstil alle genveje',
  overridden: (n: number) => (n === 1 ? '1 handling ændret' : `${n} handlinger ændret`),
  conflicts: (n: number) =>
    n === 0 ? 'Ingen konflikter.' : n === 1 ? '1 konflikt:' : `${n} konflikter:`,
  // tools
  toolsIntro: 'Eksterne værktøjer konfigureres i tools.json (ingen shell, argumentlister).',
  editTools: 'Konfiguration af værktøjer…',
  toolCount: (n: number) => (n === 1 ? '1 værktøj' : `${n} værktøjer`),
  // buttons & file types (design 022)
  customizeIntro:
    'Knapperne i den nederste linje (buttons.json) og filtyperne til ikoner og markering (filetypes.json).',
  editButtons: 'Konfiguration af knapper…',
  editFileTypes: 'Filtyper…',
  editColumns: 'Kolonner…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Knapper: indbyggede.'
      : n === 1
        ? 'Knapper: 1 sæt ændret.'
        : `Knapper: ${n} sæt ændret.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Filtyper: ${n} ${n === 1 ? 'kategori' : 'kategorier'}${own ? ' (dine egne)' : ' (indbyggede)'}.`,
  // data
  dataIntro:
    'Alle indstillinger i én fil: indstillinger, genveje, farveskemaer, forudindstillinger til omdøbning, værktøjer, knapper, filtyper.',
  exportTo: 'Eksportér til mappe',
  export: 'Eksportér',
  exported: (path: string) => `Eksporteret til ${path}`,
  importFrom: 'Importér fil',
  import: 'Importér',
  importParts: 'Importér',
  parts: {
    settings: 'Indstillinger',
    keymap: 'Genveje',
    themes: 'Farveskemaer',
    renamePresets: 'Forudindstillinger til omdøbning',
    tools: 'Værktøjer',
    buttons: 'Knapper',
    fileTypes: 'Filtyper',
    starter: 'Startmenu',
    fileActions: 'Dobbeltklikshandlinger',
    urlDownload: 'Forudindstillinger til download',
    connections: 'Serverforbindelser (uden adgangskoder)',
  },
  toolsWarning:
    'Værktøjer, punkter i startmenuen og dobbeltklikshandlinger starter programmer – importér dem kun fra en fil, du har tillid til.',
  imported: (parts: string) => `Importeret: ${parts}.`,
  importedNothing: 'Intet blev importeret.',
  skipped: (part: string) => `${part}: mangler eller er ugyldig i filen – sprunget over.`,
  failed: (part: string, path: string) => `${part}: kunne ikke skrives (${path}).`,
  resetAll: 'Nulstil alle indstillinger',
  resetAllConfirm:
    'Vil du nulstille alle indstillinger til standard? Genveje, farveskemaer og værktøjer bevares.',
  resetAllTitle: 'Nulstil indstillinger',
  resetAllButton: 'Nulstil',
  fileHint: 'Det aktive panels mappe og filen under markøren foreslås.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} kunne ikke indlæses – sproget forbliver, som det er. Genindlæs siden, eller start appen igen.`,
    broken: (path: string | null) =>
      path
        ? `Indstillingsfilen var beskadiget; standarderne bruges. Den gamle fil er bevaret som ${path}.`
        : 'Indstillingsfilen var beskadiget; standarderne bruges, og ændringer gemmes ikke i denne session.',
    unreadable: (path: string | null) =>
      `Indstillingsfilen kunne ikke læses (${path ?? 'settings.json'}); ændringer gemmes ikke i denne session.`,
    newer_version: () =>
      'Indstillingsfilen kommer fra en nyere version; den bruges, men overskrives ikke.',
    invalid_value: (key: string | null) =>
      `Indstillingen ${key ?? ''} havde en ugyldig værdi – standarden bruges.`,
    unknown_dropped: (key: string | null) =>
      `Den ukendte indstilling ${key ?? ''} blev fjernet (for stor).`,
    not_saved: () => 'Indstillingerne gemmes ikke i denne session.',
    other: (code: string) => `Indstillinger: ${code}`,
  },
  saveFailed: (msg: string) => `Indstillingerne kunne ikke gemmes: ${msg}`,
};
