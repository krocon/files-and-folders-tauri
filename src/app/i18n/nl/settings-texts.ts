import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Instellingen',
  search: 'Instellingen zoeken',
  searchPlaceholder: 'Instellingen zoeken…',
  categories: 'Categorieën',
  results: (n: number) => (n === 1 ? '1 instelling gevonden' : `${n} instellingen gevonden`),
  noResults: 'Geen passende instelling.',
  resetSection: 'Sectie terugzetten',
  resetSectionOf: (name: string) => `Sectie ${name} terugzetten`,
  close: 'Sluiten',
  changed: 'gewijzigd',
  restart: 'Geldt vanaf de volgende start.',
  newTabs: 'Geldt voor nieuwe tabbladen.',
  cat: {
    general: 'Algemeen',
    view: 'Weergave',
    behavior: 'Gedrag',
    shell: 'Shell',
    palette: 'Palet en index',
    mcp: 'MCP (AI-agenten)',
    keyboard: 'Toetsenbord',
    tools: 'Hulpprogramma’s',
    customize: 'Knoppen en bestandstypen',
    data: 'Gegevens',
  },
  items: {
    'general.language': {
      label: 'Taal',
      help: 'Taal van de gebruikersinterface; datums en getallen passen zich aan.',
      keywords: 'taal nederlands locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Bij het starten',
      help: 'Wat beide panelen tonen wanneer de app start.',
      keywords: 'start map sessie tabbladen thuismap',
    },
    'general.checkForUpdates': {
      label: 'Automatisch zoeken naar updates',
      help: 'Stuurt één keer per dag één verzoek naar GitHub (geen persoonlijke gegevens) en toont een melding wanneer er een nieuwere versie is gepubliceerd.',
      keywords: 'update bijwerken versie release nieuw github internet netwerk',
    },
    'general.diskAccessHint': {
      label: 'Hint voor volledige schijftoegang (macOS)',
      help: 'Toont een hint zolang macOS nog voor elke beveiligde map apart toestemming vraagt. De hint leidt naar de schakelaar in Systeeminstellingen.',
      keywords: 'volledige schijftoegang toestemming rechten privacy macos documenten vraag',
    },
    'view.sizeFormat': {
      label: 'Bestandsgroottes',
      help: 'Binair (1 KB = 1024 bytes), decimaal (1 kB = 1000 bytes) of exacte bytes.',
      keywords: 'grootte bytes kb mb eenheden',
    },
    'view.dateFormat': {
      label: 'Datumnotatie',
      help: 'Zoals in je taal, of jaar-maand-dag met tijd (zoals in de oude versie).',
      keywords: 'datum tijd iso notatie formaat',
    },
    'view.density': {
      label: 'Rijhoogte',
      help: 'Compact 24 px, normaal 30 px, ruim 34 px (zoals in de oude versie).',
      keywords: 'dichtheid compact ruim rij hoogte',
    },
    'view.sizeBars': {
      label: 'Groottebalken in de lijst',
      help: 'Een zachte balk achter elke grootte, die van rechts groeit: het grootste getoonde item vult de kolom, de andere naar verhouding. Mappen doen mee zodra hun grootte bekend is.',
      keywords: 'grootte balk balken diagram grafiek verhouding grootste kolom',
    },
    'view.downloadRows': {
      label: 'Downloads tonen als het bestand dat ze worden',
      help: 'Terwijl “Downloaden van URL’s” een bestand schrijft, toont de lijst één rij met de toekomstige naam en de voortgang – cursief, niet te markeren of te gebruiken. Uit: de lijst toont de .part- en .ytdl-bestanden van yt-dlp zoals ze zijn.',
      keywords: 'download downloaden url yt-dlp part ytdl voortgang balk plaatsaanduiding',
    },
    'view.folderBrackets': {
      label: 'Mappen tussen haken',
      help: 'Toont mappen als [Naam] (oude versie).',
      keywords: 'map haken naam',
    },
    'view.hideExtension': {
      label: 'Namen zonder extensie',
      help: 'De extensie blijft zichtbaar in de kolom Ext.',
      keywords: 'extensie achtervoegsel naam',
    },
    'view.showHidden': {
      label: 'Verborgen bestanden tonen',
      help: 'Standaard voor nieuwe tabbladen; de schakelaar (Ctrl+H / ⌘⇧.) wijzigt het huidige tabblad.',
      keywords: 'verborgen punt bestanden',
    },
    'view.menuBar': {
      label: 'Menubalk',
      help: 'Windows en Linux; zonder deze optie verschijnt de menubalk zolang je hem gebruikt (Alt+M).',
      keywords: 'menu balk',
    },
    'view.dialogKeys': {
      label: 'Sneltoetsen op knoppen in dialoogvensters',
      help: 'Toetsaanduiding: de sneltoets na het opschrift (⌘D, Enter, Esc). Onderstreepte letter: Alt (⌥ op de Mac) + de onderstreepte letter, gekozen uit het opschrift in de huidige taal; Enter en Esc blijven werken, onomkeerbare knoppen houden hun toetsaanduiding.',
      keywords: 'dialoogvenster knop sneltoets toets letter onderstreept alt',
    },
    'view.columns': {
      label: 'Kolommen van de bestandslijst',
      help: 'Welke kolommen de lijst toont en in welke volgorde, voor beide panelen en alle tabbladen. Ook via: rechtsklik op de kolomkop, menu Weergave → Kolommen. Breedtes worden per tabblad bewaard.',
      keywords: 'kolommen aangemaakt geopend rechten kenmerken type volgorde verbergen tonen',
    },
    'view.thumbnailSize': {
      label: 'Miniatuurweergave: tegelgrootte',
      help: 'Breedte van een tegel in pixels (64–320) in de miniatuurweergave van een tabblad (Weergave → Miniatuurweergave).',
      keywords: 'miniaturen tegels grootte afbeeldingen foto weergave modus',
    },
    'keyboard.layout': {
      label: 'Toetsenbordindeling',
      help: 'Opschriften van de toetsen in het dialoogvenster “Sneltoetsen”. Automatisch: afgeleid van de toetsen die je typt. Kloppen de opschriften van het getekende toetsenbord niet, kies dan hier je eigen indeling.',
      keywords: 'toetsenbord indeling qwerty qwertz toetsen opschrift',
    },
    'keyboard.showMap': {
      label: 'Toetsenbord tonen in het dialoogvenster met sneltoetsen',
      help: 'Een getekend toetsenbord boven de lijst laat zien wat elke toets doet. Het venster moet daarvoor minstens 1000 × 700 pixels groot zijn.',
      keywords: 'toetsenbord tekening overzicht toetsen sneltoetsen',
    },
    'folderMenu.recentOrder': {
      label: 'Recente mappen in het mappenmenu ▾',
      help: 'Alfabetisch (mappen van dezelfde plek staan bij elkaar) of de meest recente eerst.',
      keywords: 'mappenmenu recent geschiedenis volgorde sorteren',
    },
    'behavior.deleteToTrash': {
      label: 'Verwijderen verplaatst naar de prullenbak',
      help: 'Uit: Verwijderen (F8) verwijdert definitief – altijd met een vraag vooraf.',
      keywords: 'verwijderen wissen prullenbak definitief',
    },
    'behavior.confirmTrash': {
      label: 'Vragen vóór het verplaatsen naar de prullenbak',
      help: 'Bij definitief verwijderen wordt altijd om bevestiging gevraagd.',
      keywords: 'bevestigen vraag verwijderen prullenbak',
    },
    'behavior.doubleClick': {
      label: 'Dubbelklikken op een bestand',
      help: 'Mappen worden altijd geopend.',
      keywords: 'dubbelklik muis openen bekijken',
    },
    'behavior.spaceCalcSize': {
      label: 'Spatie berekent mapgroottes',
      help: 'Als je een map met spatie markeert, wordt ook de grootte berekend.',
      keywords: 'spatie spatiebalk markeren map grootte',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatisch tellen in Eigenschappen',
      help: 'De eigenschappen van een map tellen meteen de bestanden, submappen en grootte. Uit: pas na “Berekenen”.',
      keywords: 'eigenschappen map grootte tellen bestanden submappen berekenen automatisch',
    },
    'behavior.rememberFolders': {
      label: 'Cursor en markeringen per map onthouden',
      help: 'Elk tabblad onthoudt cursor, markeringen en schuifpositie van zijn laatste 50 mappen, ook na opnieuw starten (folder-memory.json). Als je dit uitschakelt, wordt het bewaarde vergeten.',
      keywords: 'onthouden cursor markeringen selectie map herstart geheugen geschiedenis',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Markeringen opheffen bij wisselen van map',
      help: 'Een map openen – een niveau omhoog of omlaag, terug/vooruit of een nieuw pad – begint zonder markeringen, ook als je terugkomt. Cursor en schuifpositie worden wel onthouden; bij wisselen van tabblad en opnieuw starten blijven de markeringen.',
      keywords: 'wissen opheffen markeringen selectie navigeren map omhoog omlaag terug',
    },
    'diskUsage.sizeMode': {
      label: 'Schijfgebruik: groottes',
      help: 'Op schijf telt de blokken die een bestand inneemt (sparse- en cloudbestanden nemen weinig in); de grootte is wat het bestand opgeeft. Geldt voor nieuwe scans.',
      keywords: 'schijfgebruik ruimte toegewezen logische grootte blokken',
    },
    'diskUsage.crossFilesystems': {
      label: 'Schijfgebruik: andere schijven eronder scannen',
      help: 'Uit: schijven die in de gescande map zijn gekoppeld, worden getoond maar niet gescand.',
      keywords: 'schijfgebruik koppelen schijf volume netwerk bestandssysteem',
    },
    'diskUsage.chart': {
      label: 'Schijfgebruik: diagram',
      help: 'Ringen tonen de mapniveaus, tegels tonen grote, diep geneste bestanden het best.',
      keywords: 'schijfgebruik diagram grafiek sunburst treemap ringen tegels',
    },
    'watch.pollNetwork': {
      label: 'Netwerkschijven bewaken door pollen',
      help: 'Netwerkschijven melden geen wijzigingen; pollen vernieuwt ze om de paar seconden (meer belasting).',
      keywords: 'bewaken vernieuwen netwerk nfs smb pollen polling',
    },
    'shell.enabled': {
      label: 'Shellbalk',
      help: 'De opdrachtregel boven de knoppen (Shift+F11). Hij voert alleen uit wat je typt en met Enter bevestigt.',
      keywords: 'shell opdrachtregel terminal console cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programma’s uit de login-shell',
      help: 'Leest PATH en taal uit je login-shell, zodat programma’s van Homebrew, nvm, pnpm of cargo worden gevonden. “Met .zshrc/.bashrc” leest ook het interactieve startbestand, waarin veel hulpprogramma’s PATH uitbreiden; “Login-shell” leest alleen .zprofile/.bash_profile – stel PATH dan daar in.',
      keywords: 'pad path homebrew brew omgeving login profiel zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell op Windows',
      help: 'cmd.exe zoals Total Commander, of PowerShell (pwsh indien geïnstalleerd).',
      keywords: 'windows cmd powershell pwsh opdrachtprompt',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Het terminalveld onder in het venster (Mod+J): echte shells met tabbladen. Alleen wat je daar typt, bereikt een shell. Bij het importeren van instellingen verandert deze schakelaar nooit.',
      keywords: 'terminal console pty shell zsh bash powershell xterm opdrachtregel',
    },
    'terminal.fontSize': {
      label: 'Lettergrootte van de terminal',
      help: 'In pixels.',
      keywords: 'terminal lettertype grootte',
    },
    'terminal.scrollback': {
      label: 'Terugschuifregels van de terminal',
      help: 'Hoeveel regels uitvoer een terminal bewaart om terug te schuiven en te zoeken.',
      keywords: 'terminal terugschuiven scrollen geschiedenis regels buffer',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Downloaden van URL’s)',
      help: 'Volledig pad van het programma yt-dlp. Leeg: het wordt gezocht in het PATH van je login-shell en op de gebruikelijke plekken (Homebrew …). De app downloadt yt-dlp nooit en werkt het nooit bij.',
      keywords: 'download downloaden url yt-dlp youtube video audio programma pad',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Downloaden van URL’s)',
      help: 'Volledig pad van ffmpeg (ffprobe wordt ernaast verwacht). Leeg: wordt gezocht. Nodig voor alleen audio, mp4-/mkv-containers en insluiten.',
      keywords: 'download ffmpeg ffprobe samenvoegen audio mp3 programma pad',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-runtime (Downloaden van URL’s)',
      help: 'Volledig pad van deno of node. Leeg: wordt gezocht (deno eerst). YouTube heeft er een nodig.',
      keywords: 'download deno node javascript runtime youtube programma pad',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-programma',
      help: 'Volledig pad van het programma exiftool. Leeg: het wordt gezocht in het PATH van je login-shell en op de gebruikelijke plekken (Homebrew …). Wordt alleen gebruikt om metagegevens te lezen; de app werkt het nooit bij.',
      keywords: 'metagegevens metadata exif exiftool foto muziek tags programma pad',
    },
    'search.recent': {
      label: 'Recente zoekopdrachten',
      help: 'De laatste 10 zoekopdrachten blijven bewaard na opnieuw starten.',
      keywords: 'zoeken geschiedenis recent',
    },
    'search.templates': {
      label: 'Eigen zoeksjablonen',
      help: 'Sjablonen die in het zoekvenster zijn opgeslagen (maximaal 50); afzonderlijke sjablonen verwijder je daar.',
      keywords: 'zoeken sjabloon voorinstelling eigen',
    },
    'selectIf.templates': {
      label: 'Eigen sjablonen voor “Markeren indien”',
      help: 'Sjablonen die in het dialoogvenster “Markeren indien…” zijn opgeslagen (maximaal 50); afzonderlijke sjablonen verwijder je daar.',
      keywords: 'markeren indien selecteren als bijbehorend sidecar sjabloon voorinstelling eigen',
    },
    'dialogs.recent': {
      label: 'Laatste invoer van de hulpvensters',
      help: 'Markeren indien, Bestanden groeperen, Mappen opschonen, Meerdere mappen maken en Controlesommen maken openen met de waarden van de laatste keer.',
      keywords:
        'onthouden laatste invoer dialoogvenster markeren groeperen opschonen mappen sjabloon',
    },
    'palette.index': {
      label: 'Naamindex voor het palet',
      help: 'Namen, groottes en datums van de items onder de zoekmappen, op de achtergrond opgebouwd en bijgehouden – alleen in het geheugen, nooit op schijf, geen bestandsinhoud. Uit: het palet doorzoekt de mappen rechtstreeks (langzamer).',
      keywords: 'palet index zoeken bestanden alles snel openen',
    },
    'palette.roots': {
      label: 'Zoekmappen',
      help: 'Eén map per regel; leeg = de thuismap. Server- en archiefmappen worden alleen doorzocht als ze hier staan (rechtstreeks, niet geïndexeerd).',
      keywords: 'palet index hoofdmappen mappen zoeken waar',
    },
    'palette.excludes': {
      label: 'Overgeslagen namen',
      help: 'Namen of patronen gescheiden door “;” – zulke bestanden en mappen worden niet geïndexeerd of doorzocht (bijv. node_modules; .git; *.tmp).',
      keywords: 'palet index uitsluiten overslaan negeren node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Geheugen voor de index (MB)',
      help: 'Bovengrens van de index in het geheugen (ongeveer 50 MB per miljoen items). Is die vol, dan wordt de rest rechtstreeks doorzocht.',
      keywords: 'palet index geheugen ram limiet grootte megabytes',
    },
    'palette.includeHidden': {
      label: 'Verborgen items in het palet',
      help: 'Ook puntbestanden en verborgen mappen worden geïndexeerd en gevonden.',
      keywords: 'palet verborgen punt bestanden index',
    },
    'palette.systemSearch': {
      label: 'Zoekfunctie van het systeem gebruiken',
      help: 'Raadpleegt ook Spotlight (macOS) of plocate/locate (Linux); elk resultaat wordt gecontroleerd. Niet beschikbaar op Windows.',
      keywords: 'palet spotlight mdfind locate plocate systeem zoeken',
    },
    'palette.maxHits': {
      label: 'Treffers per zoekopdracht',
      help: 'Hoogstens zoveel bestanden en mappen per zoekopdracht (het geheugen per zoekopdracht blijft klein).',
      keywords: 'palet treffers limiet resultaten aantal',
    },
    'mcp.enabled': {
      label: 'AI-agenten met deze app laten werken (MCP)',
      help: 'Uit: er wordt niets ontvangen. Aan: een MCP-client op deze computer (Claude Desktop, Claude Code) kan de panelen zien, in de toegestane mappen zoeken en bestandsbewerkingen voorstellen – voor elke nieuwe client wordt je toestemming gevraagd, en er wordt niets gewijzigd zonder jouw bevestiging in dit venster.',
      keywords: 'mcp model context protocol ai agent claude assistent interface socket',
    },
    'mcp.allowContent': {
      label: 'Bestandsinhoud toestaan',
      help: 'Agenten mogen tekstbestanden lezen (elk tot 256 KiB) en in bestanden zoeken. Uit: alleen namen, groottes en datums. Bestanden die gewoonlijk inloggegevens bevatten (.ssh, .env …) worden nooit gelezen.',
      keywords: 'mcp inhoud lezen tekst privacy',
    },
    'mcp.roots': {
      label: 'Mappen die agenten mogen zien',
      help: 'Eén map per regel; leeg = je thuismap. Alles daarbuiten wordt geweigerd – ook via een koppeling. De mappen van deze app (instellingen, verbindingen) zijn nooit zichtbaar.',
      keywords: 'mcp hoofdmappen mappen bereik toegestaan',
    },
    'mcp.clients': {
      label: 'Clients die altijd zijn toegestaan',
      help: 'Namen waarbij je “Altijd toestaan” hebt gekozen, één per regel. Verwijder een regel om dat in te trekken: de verbinding met de client wordt verbroken en je wordt opnieuw om toestemming gevraagd.',
      keywords: 'mcp clients koppelen altijd intrekken',
    },
    'imageOverview.tileSize': {
      label: 'Afbeeldingenoverzicht: tegelgrootte',
      help: 'Breedte van een tegel in pixels (96–640); ook met de schuifregelaar, Mod+= / Mod+- en Mod+muiswiel.',
      keywords: 'afbeeldingenoverzicht miniaturen tegels grootte afbeeldingen foto',
    },
    'imageOverview.sort': {
      label: 'Afbeeldingenoverzicht: volgorde',
      help: 'Volgorde van de afbeeldingen in het afbeeldingenoverzicht (Mod+Shift+I).',
      keywords: 'afbeeldingenoverzicht sorteren volgorde afbeeldingen',
    },
    'imageOverview.tree': {
      label: 'Afbeeldingenoverzicht: mappenstructuur',
      help: 'Toont de map en de submappen links van de afbeeldingen.',
      keywords: 'afbeeldingenoverzicht structuur boom mappen',
    },
    'imageOverview.treeWidth': {
      label: 'Afbeeldingenoverzicht: breedte van de mappenstructuur',
      help: 'In pixels; ook door de rand te slepen.',
      keywords: 'afbeeldingenoverzicht structuur boom breedte',
    },
    'imageOverview.largeMode': {
      label: 'Afbeeldingenoverzicht: grote weergave',
      help: 'Waar een dubbelklik een afbeelding toont; F wisselt terwijl de afbeelding wordt getoond.',
      keywords: 'afbeeldingenoverzicht grote weergave volledig scherm venster',
    },
  },
  values: {
    auto: 'Automatisch',
    system: 'Systeem',
    session: 'Tabbladen herstellen',
    home: 'Thuismap',
    binary: 'Binair (KB)',
    decimal: 'Decimaal (kB)',
    bytes: 'Bytes',
    locale: 'Notatie van de taal',
    iso: 'jjjj-mm-dd uu:mm',
    condensed: 'Compact',
    normal: 'Normaal',
    spacious: 'Ruim',
    open: 'Openen met de standaardapp',
    download: 'Downloaden',
    view: 'Bekijken (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Uit',
    login: 'Login-shell (.zprofile)',
    loginInteractive: 'Login-shell met .zshrc/.bashrc',
    allocated: 'Op schijf',
    logical: 'Grootte',
    sunburst: 'Ringen',
    treemap: 'Tegels',
    alpha: 'Alfabetisch',
    recent: 'Meest recente eerst',
    window: 'In het venster',
    screen: 'Hele scherm',
    name: 'Naam',
    date: 'Datum',
    size: 'Grootte',
    keycap: 'Toetsaanduiding',
    underline: 'Onderstreepte letter',
    type: 'Type',
  } as Readonly<Record<string, string>>,
  on: 'Aan',
  clearRecent: 'Wissen',
  shellIntro:
    'De shellgeschiedenis wordt bewaard in shell-history.json in de map van de app (100 opdrachten).',
  mcpIntro:
    'Met MCP kan een AI-agent met de geopende app werken: hij ziet wat jij ziet en doet voorstellen; jij bevestigt. Er is geen functie voor de shell, voor het openen van bestanden, voor wachtwoorden of voor verbinding maken met servers.',
  mcpSetup:
    'Stel de client in met de opdracht van deze app en het argument --mcp (docs/mcp.md). Alleen programma’s van je gebruikersaccount op deze computer kunnen verbinding maken.',
  mcpShowLog: 'Verbindingen en logboek…',
  paletteIntro:
    'Het opdrachtenpalet (Mod+Shift+P) vindt acties, mappen en bestanden. De index bestaat alleen in het geheugen en verdwijnt met de app.',
  indexState: {
    off: 'De index is uit.',
    waiting: 'De index begint zo.',
    building: 'De index wordt opgebouwd…',
    ready: 'De index is gereed.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('nl-NL')} ${entries === 1 ? 'item' : 'items'}, ${mb} van ${max} MB, opgebouwd in ${(ms / 1000).toLocaleString('nl-NL', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Geheugenlimiet bereikt: niet elk item staat in de index.',
  indexProblems: (list: readonly string[]) =>
    `Weggelaten (geen bruikbare map of geen bruikbaar patroon): ${list.join(', ')}`,
  indexWakesDisks:
    'Bij het opbouwen van de index wordt elke map gelezen en worden slapende schijven gewekt. Zonder index zoekt het palet live en vindt het minder.',
  indexNotWatching:
    'Wijzigingen worden niet bewaakt (te veel mappen) – de index wordt elk uur vernieuwd.',
  rebuildIndex: 'Opnieuw opbouwen',
  clearIndex: 'Uit geheugen verwijderen',
  linesPlaceholder: 'Eén per regel',
  clearShellHistory: 'Shellgeschiedenis wissen',
  shellHistoryCleared: 'De shellgeschiedenis is gewist.',
  recentCount: (n: number) =>
    n === 1 ? '1 zoekopdracht onthouden' : `${n} zoekopdrachten onthouden`,
  templateCount: (n: number) => (n === 1 ? '1 eigen sjabloon' : `${n} eigen sjablonen`),
  dialogCount: (n: number) =>
    n === 1 ? '1 dialoogvenster onthouden' : `${n} dialoogvensters onthouden`,
  keyboardIntro: 'Sneltoetsen per actie; je wijzigingen worden bewaard in keymap.json.',
  editShortcuts: 'Sneltoetsen bewerken…',
  resetShortcuts: 'Alle sneltoetsen terugzetten',
  overridden: (n: number) => (n === 1 ? '1 actie gewijzigd' : `${n} acties gewijzigd`),
  conflicts: (n: number) =>
    n === 0 ? 'Geen conflicten.' : n === 1 ? '1 conflict:' : `${n} conflicten:`,
  toolsIntro:
    'Externe hulpprogramma’s worden geconfigureerd in tools.json (geen shell, lijsten met argumenten).',
  editTools: 'Hulpprogramma’s configureren…',
  toolCount: (n: number) => (n === 1 ? '1 hulpprogramma' : `${n} hulpprogramma’s`),
  customizeIntro:
    'De knoppen van de balk onderaan (buttons.json) en de bestandstypen voor pictogrammen en markeren (filetypes.json).',
  editButtons: 'Knoppen configureren…',
  editFileTypes: 'Bestandstypen…',
  editColumns: 'Kolommen…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Knoppen: ingebouwd.'
      : n === 1
        ? 'Knoppen: 1 set gewijzigd.'
        : `Knoppen: ${n} sets gewijzigd.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Bestandstypen: ${n} ${n === 1 ? 'categorie' : 'categorieën'}${own ? ' (je eigen)' : ' (ingebouwd)'}.`,
  dataIntro:
    'Alle instellingen in één bestand: instellingen, sneltoetsen, kleurenschema’s, voorinstellingen voor hernoemen, hulpprogramma’s, knoppen, bestandstypen.',
  exportTo: 'Exporteren naar map',
  export: 'Exporteren',
  exported: (path: string) => `Geëxporteerd naar ${path}`,
  importFrom: 'Bestand importeren',
  import: 'Importeren',
  importParts: 'Importeren',
  parts: {
    settings: 'Instellingen',
    keymap: 'Sneltoetsen',
    themes: 'Kleurenschema’s',
    renamePresets: 'Voorinstellingen voor hernoemen',
    tools: 'Hulpprogramma’s',
    buttons: 'Knoppen',
    fileTypes: 'Bestandstypen',
    starter: 'Snelstartmenu',
    fileActions: 'Dubbelklikacties',
    urlDownload: 'Voorinstellingen voor downloads',
    connections: 'Serververbindingen (zonder wachtwoorden)',
  },
  toolsWarning:
    'Hulpprogramma’s, items van het snelstartmenu en dubbelklikacties starten programma’s – importeer ze alleen uit een bestand dat je vertrouwt.',
  imported: (parts: string) => `Geïmporteerd: ${parts}.`,
  importedNothing: 'Er is niets geïmporteerd.',
  skipped: (part: string) => `${part}: ontbreekt of is ongeldig in het bestand – overgeslagen.`,
  failed: (part: string, path: string) => `${part}: schrijven niet mogelijk (${path}).`,
  resetAll: 'Alle instellingen terugzetten',
  resetAllConfirm:
    'Alle instellingen terugzetten naar de standaardwaarden? Sneltoetsen, kleurenschema’s en hulpprogramma’s blijven behouden.',
  resetAllTitle: 'Instellingen terugzetten',
  resetAllButton: 'Terugzetten',
  fileHint: 'De map van het actieve paneel en het bestand onder de cursor worden voorgesteld.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} kan niet worden geladen – de taal blijft zoals die is. Laad de pagina opnieuw of start de app opnieuw.`,
    broken: (path: string | null) =>
      path
        ? `Het instellingenbestand was beschadigd; de standaardwaarden worden gebruikt. Het oude bestand is bewaard als ${path}.`
        : 'Het instellingenbestand was beschadigd; de standaardwaarden worden gebruikt en wijzigingen worden in deze sessie niet opgeslagen.',
    unreadable: (path: string | null) =>
      `Het instellingenbestand kan niet worden gelezen (${path ?? 'settings.json'}); wijzigingen worden in deze sessie niet opgeslagen.`,
    newer_version: () =>
      'Het instellingenbestand komt van een nieuwere versie; het wordt gebruikt maar niet overschreven.',
    invalid_value: (key: string | null) =>
      `Instelling ${key ?? ''} had een ongeldige waarde – de standaardwaarde wordt gebruikt.`,
    unknown_dropped: (key: string | null) =>
      `Onbekende instelling ${key ?? ''} is weggelaten (te groot).`,
    not_saved: () => 'De instellingen worden in deze sessie niet opgeslagen.',
    other: (code: string) => `Instellingen: ${code}`,
  },
  saveFailed: (msg: string) => `De instellingen kunnen niet worden opgeslagen: ${msg}`,
};
