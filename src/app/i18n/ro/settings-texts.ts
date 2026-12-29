import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, conflicts as countConflicts, entries as countEntries } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Setări',
  search: 'Caută în setări',
  searchPlaceholder: 'Caută în setări…',
  categories: 'Categorii',
  results: (n: number) => counted('setare găsită', 'setări găsite')(n),
  noResults: 'Nicio setare potrivită.',
  resetSection: 'Resetează secțiunea',
  resetSectionOf: (name: string) => `Resetează secțiunea ${name}`,
  close: 'Închide',
  changed: 'modificat',
  restart: 'Se aplică la următoarea pornire.',
  newTabs: 'Se aplică filelor noi.',
  cat: {
    general: 'General',
    view: 'Vizualizare',
    behavior: 'Comportament',
    shell: 'Shell',
    palette: 'Paletă și index',
    mcp: 'MCP (agenți AI)',
    keyboard: 'Tastatură',
    tools: 'Instrumente',
    customize: 'Butoane și tipuri de fișiere',
    data: 'Date',
  },
  items: {
    'general.language': {
      label: 'Limbă',
      help: 'Limba interfeței; datele și numerele se afișează în formatul ei.',
      keywords: 'locale limba română language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'La pornire',
      help: 'Ce afișează ambele panouri când pornește aplicația.',
      keywords: 'pornire start dosar sesiune file acasă personal',
    },
    'general.checkForUpdates': {
      label: 'Caută automat actualizări',
      help: 'O dată pe zi trimite o singură cerere către GitHub (fără date personale) și afișează un anunț când este publicată o versiune mai nouă.',
      keywords: 'actualizare update versiune nouă release github internet rețea',
    },
    'general.diskAccessHint': {
      label: 'Indiciu despre accesul complet la disc (macOS)',
      help: 'Afișează un indiciu cât timp macOS încă întreabă separat pentru fiecare dosar protejat. Indiciul duce la opțiunea din Configurări sistem.',
      keywords:
        'acces complet disc full disk access permisiune intimitate macos documente permite întrebare',
    },
    'view.sizeFormat': {
      label: 'Dimensiunile fișierelor',
      help: 'Binar (1 KB = 1024 de octeți), zecimal (1 kB = 1000 de octeți) sau octeți exacți.',
      keywords: 'dimensiune mărime octeți bytes kb mb unități',
    },
    'view.dateFormat': {
      label: 'Formatul datei',
      help: 'Ca în limba aleasă sau an-lună-zi cu ora (ca în versiunea veche).',
      keywords: 'dată oră iso format',
    },
    'view.density': {
      label: 'Înălțimea rândurilor',
      help: 'Condensat 24 px, normal 30 px, aerisit 34 px (ca în versiunea veche).',
      keywords: 'densitate compact condensat rând înălțime',
    },
    'view.sizeBars': {
      label: 'Bare de dimensiune în listă',
      help: 'O bară discretă în spatele fiecărei dimensiuni, care crește de la dreapta: cel mai mare element afișat umple coloana, celelalte proporțional. Dosarele apar imediat ce li se cunoaște dimensiunea.',
      keywords: 'dimensiune mărime bară bare diagramă grafic proporție cel mai mare coloană',
    },
    'view.downloadRows': {
      label: 'Afișează descărcările ca fișierul final',
      help: 'Cât timp „Descarcă de la URL-uri” scrie un fișier, lista afișează un singur rând cu numele lui viitor și progresul – cu litere cursive; rândul nu poate fi selectat sau folosit. Dezactivat: lista afișează fișierele .part și .ytdl ale yt-dlp așa cum sunt.',
      keywords: 'descărcare download url yt-dlp part ytdl progres bară substituent',
    },
    'view.folderBrackets': {
      label: 'Dosare între paranteze',
      help: 'Afișează dosarele ca [Nume] (versiunea veche).',
      keywords: 'dosar paranteze nume',
    },
    'view.hideExtension': {
      label: 'Nume fără extensie',
      help: 'Extensia rămâne vizibilă în coloana Ext.',
      keywords: 'extensie sufix nume',
    },
    'view.showHidden': {
      label: 'Afișează fișierele ascunse',
      help: 'Valoarea implicită pentru filele noi; comutatorul (Ctrl+H / ⌘⇧.) schimbă fila curentă.',
      keywords: 'ascuns ascunse punct fișiere',
    },
    'view.menuBar': {
      label: 'Bara de meniu',
      help: 'Windows și Linux; fără ea, bara de meniu apare doar cât timp o folosiți (Alt+M).',
      keywords: 'meniu bară',
    },
    'view.dialogKeys': {
      label: 'Scurtături pe butoanele din dialoguri',
      help: 'Tastă: scurtătura după etichetă (⌘D, Enter, Esc). Literă subliniată: Alt (⌥ pe Mac) + litera subliniată, aleasă din eticheta în limba curentă; Enter și Esc funcționează în continuare, iar butoanele ireversibile își păstrează tasta afișată.',
      keywords: 'dialog fereastră buton scurtătură tastă literă subliniată alt mnemonic',
    },
    'view.columns': {
      label: 'Coloanele listei de fișiere',
      help: 'Ce coloane afișează lista și în ce ordine, pentru ambele panouri și toate filele. De asemenea: clic dreapta pe antetul coloanelor sau meniul Vizualizare → Coloane. Lățimile se păstrează pentru fiecare filă.',
      keywords: 'coloane creat accesat permisiuni atribute tip ordine ascunde afișează',
    },
    'view.thumbnailSize': {
      label: 'Vizualizare cu miniaturi: mărimea dalelor',
      help: 'Lățimea unei dale în pixeli (64–320) în vizualizarea cu miniaturi a unei file (Vizualizare → Vizualizare cu miniaturi).',
      keywords:
        'miniaturi dale mărime dimensiune imagini fotografii previzualizare vizualizare mod',
    },
    'keyboard.layout': {
      label: 'Aranjamentul tastaturii',
      help: 'Etichetele tastelor în fereastra „Scurtături de la tastatură”. Automat: se deduce din tastele pe care le apăsați. Dacă tastatura desenată are etichete greșite, alegeți aici aranjamentul dumneavoastră.',
      keywords: 'tastatură aranjament dispunere qwerty qwertz taste etichete',
    },
    'keyboard.showMap': {
      label: 'Afișează tastatura în fereastra de scurtături',
      help: 'O tastatură desenată deasupra listei arată ce face fiecare tastă. Necesită o fereastră de cel puțin 1000 × 700 de pixeli.',
      keywords: 'tastatură desen hartă taste scurtături',
    },
    'folderMenu.recentOrder': {
      label: 'Dosare recente în meniul dosarelor ▾',
      help: 'Alfabetic (dosarele din același loc stau împreună) sau cele mai recente primele.',
      keywords: 'dosar meniu recent istoric ordine sortare',
    },
    'behavior.deleteToTrash': {
      label: 'Ștergerea mută în coșul de gunoi',
      help: 'Dezactivat: Șterge (F8) șterge definitiv – întotdeauna cu o întrebare.',
      keywords: 'șterge ștergere coș de gunoi reciclare definitiv',
    },
    'behavior.confirmTrash': {
      label: 'Întreabă înainte de mutarea în coșul de gunoi',
      help: 'Ștergerea definitivă întreabă întotdeauna.',
      keywords: 'confirmare întrebare șterge coș de gunoi',
    },
    'behavior.doubleClick': {
      label: 'Dublu clic pe un fișier',
      help: 'Dosarele se deschid întotdeauna.',
      keywords: 'dublu clic mouse deschide vizualizează',
    },
    'behavior.spaceCalcSize': {
      label: 'Spațiu calculează dimensiunea dosarelor',
      help: 'Când selectați un dosar cu Spațiu, i se calculează și dimensiunea.',
      keywords: 'spațiu space selectare dosar dimensiune mărime',
    },
    'behavior.propertiesAutoCount': {
      label: 'Numără automat în Proprietăți',
      help: 'Proprietățile unui dosar îi numără imediat fișierele, subdosarele și dimensiunea. Dezactivat: abia după „Calculează”.',
      keywords: 'proprietăți dosar dimensiune numără fișiere subdosare calculează automat',
    },
    'behavior.rememberFolders': {
      label: 'Ține minte cursorul și selecția pentru fiecare dosar',
      help: 'Fiecare filă ține minte cursorul, selecția și poziția de derulare pentru ultimele 50 de dosare, chiar și după repornire (folder-memory.json). Dezactivarea șterge ce s-a memorat.',
      keywords: 'memorează ține minte cursor selecție dosar repornire memorie istoric',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Golește selecția la schimbarea dosarului',
      help: 'Intrarea într-un dosar – un nivel mai sus sau mai jos, înapoi/înainte sau o cale nouă – începe fără selecție, chiar și când reveniți. Cursorul și poziția de derulare se țin minte în continuare; schimbarea filei și repornirea păstrează selecția.',
      keywords: 'golește deselectează selecție navigare dosar sus jos înapoi',
    },
    'diskUsage.sizeMode': {
      label: 'Utilizarea discului: dimensiuni',
      help: '„Pe disc” numără blocurile ocupate de un fișier (fișierele rarefiate și cele din cloud ocupă puțin); „Dimensiune” este valoarea raportată de fișier. Se aplică scanărilor noi.',
      keywords: 'utilizare disc spațiu alocat logic dimensiune mărime blocuri',
    },
    'diskUsage.crossFilesystems': {
      label: 'Utilizarea discului: scanează și alte unități din interior',
      help: 'Dezactivat: unitățile montate în dosarul scanat sunt afișate, dar nu sunt scanate.',
      keywords: 'utilizare disc montare unitate volum rețea sistem de fișiere',
    },
    'diskUsage.chart': {
      label: 'Utilizarea discului: diagramă',
      help: 'Inelele arată nivelurile de dosare; dalele arată cel mai bine fișierele mari aflate în adâncime.',
      keywords: 'utilizare disc diagramă inele dale sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Urmărește unitățile de rețea prin interogare periodică',
      help: 'Unitățile de rețea nu anunță modificările; interogarea le actualizează la fiecare câteva secunde (încărcare mai mare).',
      keywords: 'urmărire actualizare rețea nfs smb polling interogare',
    },
    'shell.enabled': {
      label: 'Bara shell',
      help: 'Linia de comandă de deasupra butoanelor (Shift+F11). Rulează doar ce tastați și confirmați cu Enter.',
      keywords: 'shell linie de comandă terminal consolă cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programe din shell-ul de login',
      help: 'Citește PATH și limba din shell-ul de login, ca să fie găsite programele din Homebrew, nvm, pnpm sau cargo. „Shell de login cu .zshrc/.bashrc” citește și fișierul de pornire interactiv, în care multe instrumente extind PATH; „Shell de login” citește doar .zprofile/.bash_profile – atunci setați PATH acolo.',
      keywords: 'path cale homebrew brew mediu login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell pe Windows',
      help: 'cmd.exe ca în Total Commander sau PowerShell (pwsh, dacă este instalat).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Zona de terminal din partea de jos a ferestrei (Mod+J): shell-uri reale cu file. Doar ce tastați acolo ajunge la un shell. Un import de setări nu schimbă niciodată această opțiune.',
      keywords: 'terminal consolă pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Dimensiunea fontului din terminal',
      help: 'În pixeli.',
      keywords: 'terminal font dimensiune mărime',
    },
    'terminal.scrollback': {
      label: 'Linii păstrate în terminal',
      help: 'Câte linii din ieșire păstrează un terminal pentru derulare înapoi și căutare.',
      keywords: 'terminal derulare istoric linii memorie buffer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Descarcă de la URL-uri)',
      help: 'Calea completă a programului yt-dlp. Gol: se caută în PATH-ul shell-ului de login și în locurile obișnuite (Homebrew …). Aplicația nu descarcă și nu actualizează niciodată yt-dlp.',
      keywords: 'descărcare download url yt-dlp youtube video audio program cale',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Descarcă de la URL-uri)',
      help: 'Calea completă a programului ffmpeg (ffprobe trebuie să fie lângă el). Gol: se caută. Necesar pentru doar audio, containere mp4/mkv și încorporare.',
      keywords: 'descărcare download ffmpeg ffprobe audio mp3 program cale',
    },
    'download.jsRuntimePath': {
      label: 'Mediu JavaScript (Descarcă de la URL-uri)',
      help: 'Calea completă a programului deno sau node. Gol: se caută (mai întâi deno). YouTube are nevoie de unul.',
      keywords: 'descărcare download deno node javascript runtime youtube program cale',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Calea completă a programului exiftool. Gol: se caută în PATH-ul shell-ului de login și în locurile obișnuite (Homebrew …). Se folosește doar pentru citirea metadatelor; aplicația nu îl actualizează niciodată.',
      keywords: 'metadate exif exiftool fotografie muzică etichete program cale',
    },
    'search.recent': {
      label: 'Căutări recente',
      help: 'Ultimele 10 căutări se păstrează și după repornire.',
      keywords: 'căutare caută istoric recent',
    },
    'search.templates': {
      label: 'Șabloane de căutare proprii',
      help: 'Șabloane salvate în fereastra de căutare (cel mult 50); acolo le puteți șterge și individual.',
      keywords: 'căutare caută șablon presetare propriu',
    },
    'selectIf.templates': {
      label: 'Șabloane proprii pentru „Selectează dacă”',
      help: 'Șabloane salvate în fereastra „Selectează dacă…” (cel mult 50); acolo le puteți șterge și individual.',
      keywords: 'selectează dacă selecție însoțitor șablon presetare propriu',
    },
    'dialogs.recent': {
      label: 'Ultimele valori din ferestrele instrumentelor',
      help: '„Selectează dacă”, „Grupează fișierele”, „Curăță dosarele”, „Creează mai multe dosare” și „Creează sume de control” se deschid cu valorile de la ultima folosire.',
      keywords:
        'ține minte ultimele valori fereastră dialog selectează dacă grupează curăță dosare șablon',
    },
    'palette.index': {
      label: 'Index de nume pentru paletă',
      help: 'Numele, dimensiunile și datele elementelor din dosarele de căutare, adunate în fundal și ținute la zi – doar în memorie, niciodată pe disc, fără conținutul fișierelor. Dezactivat: paleta caută direct în dosare (mai lent).',
      keywords: 'paletă index căutare caută fișiere totul deschidere rapidă',
    },
    'palette.roots': {
      label: 'Dosare de căutare',
      help: 'Un dosar pe rând; gol = dosarul personal. În dosarele de pe servere și din arhive se caută doar dacă sunt trecute aici (direct, fără index).',
      keywords: 'paletă index rădăcini dosare căutare unde',
    },
    'palette.excludes': {
      label: 'Nume omise',
      help: 'Nume sau modele separate prin „;” – astfel de fișiere și dosare nu sunt indexate și nici căutate (de ex. node_modules; .git; *.tmp).',
      keywords: 'paletă index exclude omite ignoră node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memoria indexului (MB)',
      help: 'Limita superioară a indexului în memorie (aproximativ 50 MB la un milion de elemente). Când este plin, restul se caută direct.',
      keywords: 'paletă index memorie ram limită dimensiune megaocteți',
    },
    'palette.includeHidden': {
      label: 'Elemente ascunse în paletă',
      help: 'Fișierele cu punct și dosarele ascunse sunt de asemenea indexate și găsite.',
      keywords: 'paletă ascuns ascunse punct fișiere index',
    },
    'palette.systemSearch': {
      label: 'Folosește căutarea sistemului',
      help: 'Întreabă și Spotlight (macOS) sau plocate/locate (Linux); fiecare rezultat este verificat. Indisponibil pe Windows.',
      keywords: 'paletă spotlight mdfind locate plocate căutare sistem',
    },
    'palette.maxHits': {
      label: 'Rezultate per căutare',
      help: 'Cel mult atâtea fișiere și dosare la fiecare căutare (memoria folosită pentru o căutare rămâne mică).',
      keywords: 'paletă rezultate limită număr',
    },
    'mcp.enabled': {
      label: 'Permite agenților AI să lucreze cu această aplicație (MCP)',
      help: 'Dezactivat: nu se acceptă nicio conexiune. Activat: un client MCP de pe acest computer (Claude Desktop, Claude Code) poate vedea panourile, poate căuta în dosarele permise și poate propune operații cu fișiere – pentru fiecare client nou sunteți întrebat, iar nimic nu se modifică fără confirmarea dvs. în această fereastră.',
      keywords: 'mcp model context protocol ai agent claude asistent interfață socket',
    },
    'mcp.allowContent': {
      label: 'Permite conținutul fișierelor',
      help: 'Agenții pot citi fișiere text (cel mult 256 KiB fiecare) și pot căuta în fișiere. Dezactivat: doar nume, dimensiuni și date. Fișierele care conțin de obicei date de autentificare (.ssh, .env …) nu sunt citite niciodată.',
      keywords: 'mcp conținut citire text confidențialitate intimitate',
    },
    'mcp.roots': {
      label: 'Dosare pe care le pot vedea agenții',
      help: 'Un dosar pe rând; gol = dosarul personal. Tot ce este în afara lor este refuzat – și printr-o legătură. Dosarele acestei aplicații (setări, conexiuni) nu sunt vizibile niciodată.',
      keywords: 'mcp rădăcini dosare domeniu permis',
    },
    'mcp.clients': {
      label: 'Clienți permiși întotdeauna',
      help: 'Numele pentru care ați ales „Permite întotdeauna”, câte unul pe rând. Ștergeți un rând pentru a retrage permisiunea: clientul este deconectat și sunteți întrebat din nou.',
      keywords: 'mcp clienți asociere întotdeauna retrage revocă',
    },
    'imageOverview.tileSize': {
      label: 'Galerie de imagini: mărimea dalelor',
      help: 'Lățimea unei dale în pixeli (96–640); și cu glisorul, Mod+= / Mod+- și Mod+rotița mouse-ului.',
      keywords: 'galerie imagini miniaturi dale mărime dimensiune fotografii',
    },
    'imageOverview.sort': {
      label: 'Galerie de imagini: ordine',
      help: 'Ordinea imaginilor în galeria de imagini (Mod+Shift+I).',
      keywords: 'galerie imagini sortare ordine fotografii',
    },
    'imageOverview.tree': {
      label: 'Galerie de imagini: arborele dosarelor',
      help: 'Afișează dosarul și subdosarele lui în stânga imaginilor.',
      keywords: 'galerie imagini arbore dosare',
    },
    'imageOverview.treeWidth': {
      label: 'Galerie de imagini: lățimea arborelui',
      help: 'În pixeli; și prin tragerea marginii.',
      keywords: 'galerie imagini arbore lățime',
    },
    'imageOverview.largeMode': {
      label: 'Galerie de imagini: vizualizare mare',
      help: 'Unde afișează un dublu clic o imagine; F comută cât timp este afișată.',
      keywords: 'galerie imagini vizualizare mare ecran complet fereastră',
    },
  },
  values: {
    auto: 'Automat',
    system: 'Sistem',
    session: 'Restaurează filele',
    home: 'Dosarul personal',
    binary: 'Binar (KB)',
    decimal: 'Zecimal (kB)',
    bytes: 'Octeți',
    locale: 'Formatul limbii',
    iso: 'aaaa-ll-zz hh:mm',
    condensed: 'Condensat',
    normal: 'Normal',
    spacious: 'Aerisit',
    open: 'Deschide cu aplicația implicită',
    download: 'Descarcă',
    view: 'Vizualizează (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Dezactivat',
    login: 'Shell de login (.zprofile)',
    loginInteractive: 'Shell de login cu .zshrc/.bashrc',
    allocated: 'Pe disc',
    logical: 'Dimensiune',
    sunburst: 'Inele',
    treemap: 'Dale',
    alpha: 'Alfabetic',
    recent: 'Cele mai recente primele',
    window: 'În fereastră',
    screen: 'Tot ecranul',
    name: 'Nume',
    date: 'Dată',
    size: 'Dimensiune',
    keycap: 'Tastă',
    underline: 'Literă subliniată',
    type: 'Tip',
  } as Readonly<Record<string, string>>,
  on: 'Activat',
  clearRecent: 'Golește',
  shellIntro:
    'Istoricul shell-ului se păstrează în shell-history.json din dosarul aplicației (100 de comenzi).',
  mcpIntro:
    'MCP permite unui agent AI să lucreze cu aplicația pornită: el vede ce vedeți dvs. și propune; dvs. confirmați. Nu există niciun instrument pentru shell, pentru deschiderea fișierelor, pentru parole sau pentru conectarea la servere.',
  mcpSetup:
    'Configurați clientul cu comanda acestei aplicații și argumentul --mcp (docs/mcp.md). Se pot conecta doar programe ale contului dvs. de utilizator de pe acest computer.',
  mcpShowLog: 'Conexiuni și jurnal…',
  paletteIntro:
    'Paleta de comenzi (Mod+Shift+P) găsește acțiuni, dosare și fișiere. Indexul există doar în memorie și dispare odată cu închiderea aplicației.',
  indexState: {
    off: 'Indexul este dezactivat.',
    waiting: 'Indexarea începe imediat.',
    building: 'Indexul se construiește…',
    ready: 'Indexul este gata.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${countEntries(entries, entries.toLocaleString())}, ${mb} din ${max} MB, construit în ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Limita de memorie a fost atinsă: nu toate elementele se află în index.',
  indexProblems: (list: readonly string[]) =>
    `Omise (nu sunt un dosar sau un model utilizabil): ${list.join(', ')}`,
  indexWakesDisks:
    'Construirea indexului citește toate dosarele și trezește discurile aflate în repaus. Fără index, paleta caută direct și găsește mai puțin.',
  indexNotWatching:
    'Modificările nu sunt urmărite (prea multe dosare) – indexul se reînnoiește în fiecare oră.',
  rebuildIndex: 'Construiește din nou',
  clearIndex: 'Elimină din memorie',
  linesPlaceholder: 'Câte unul pe rând',
  clearShellHistory: 'Golește istoricul shell-ului',
  shellHistoryCleared: 'Istoricul shell-ului a fost golit.',
  recentCount: (n: number) => counted('căutare memorată', 'căutări memorate')(n),
  templateCount: (n: number) => counted('șablon propriu', 'șabloane proprii')(n),
  dialogCount: (n: number) =>
    counted('fereastră de dialog memorată', 'ferestre de dialog memorate')(n),
  keyboardIntro: 'Scurtături pentru fiecare acțiune; modificările se păstrează în keymap.json.',
  editShortcuts: 'Editează scurtăturile…',
  resetShortcuts: 'Resetează toate scurtăturile',
  overridden: (n: number) => counted('acțiune modificată', 'acțiuni modificate')(n),
  conflicts: (n: number) => (n === 0 ? 'Niciun conflict.' : `${countConflicts(n)}:`),
  toolsIntro:
    'Instrumentele externe se configurează în tools.json (fără shell, cu liste de argumente).',
  editTools: 'Configurarea instrumentelor…',
  toolCount: (n: number) => counted('instrument', 'instrumente')(n),
  customizeIntro:
    'Butoanele din bara de jos (buttons.json) și tipurile de fișiere pentru pictograme și selectare (filetypes.json).',
  editButtons: 'Configurarea butoanelor…',
  editFileTypes: 'Tipuri de fișiere…',
  editColumns: 'Coloane…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Butoane: integrate.'
      : `Butoane: ${counted('set modificat', 'seturi modificate')(n)}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipuri de fișiere: ${counted('categorie', 'categorii')(n)}${own ? ' (proprii)' : ' (integrate)'}.`,
  dataIntro:
    'Toate setările într-un singur fișier: setări, scurtături, scheme de culori, presetări de redenumire, instrumente, butoane, tipuri de fișiere.',
  exportTo: 'Exportă în dosarul',
  export: 'Exportă',
  exported: (path: string) => `Exportat în ${path}`,
  importFrom: 'Importă fișierul',
  import: 'Importă',
  importParts: 'Importă',
  parts: {
    settings: 'Setări',
    keymap: 'Scurtături',
    themes: 'Scheme de culori',
    renamePresets: 'Presetări de redenumire',
    tools: 'Instrumente',
    buttons: 'Butoane',
    fileTypes: 'Tipuri de fișiere',
    starter: 'Meniul Start',
    fileActions: 'Acțiuni la dublu clic',
    urlDownload: 'Presetări de descărcare',
    connections: 'Conexiuni la servere (fără parole)',
  },
  toolsWarning:
    'Instrumentele, intrările din meniul Start și acțiunile la dublu clic pornesc programe – importați-le doar dintr-un fișier în care aveți încredere.',
  imported: (parts: string) => `Importat: ${parts}.`,
  importedNothing: 'Nu s-a importat nimic.',
  skipped: (part: string) => `${part}: lipsește din fișier sau nu este valid – omis.`,
  failed: (part: string, path: string) => `${part}: scrierea nu a reușit (${path}).`,
  resetAll: 'Resetează toate setările',
  resetAllConfirm:
    'Resetați toate setările la valorile implicite? Scurtăturile, schemele de culori și instrumentele rămân.',
  resetAllTitle: 'Resetează setările',
  resetAllButton: 'Resetează',
  fileHint: 'Se sugerează dosarul panoului activ și fișierul de sub cursor.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name}: limba nu a putut fi încărcată – limba actuală rămâne. Reîncărcați pagina sau reporniți aplicația.`,
    broken: (path: string | null) =>
      path
        ? `Fișierul de setări era deteriorat; se folosesc valorile implicite. Fișierul vechi a fost păstrat ca ${path}.`
        : 'Fișierul de setări era deteriorat; se folosesc valorile implicite, iar modificările nu se salvează în această sesiune.',
    unreadable: (path: string | null) =>
      `Fișierul de setări nu a putut fi citit (${path ?? 'settings.json'}); modificările nu se salvează în această sesiune.`,
    newer_version: () =>
      'Fișierul de setări provine de la o versiune mai nouă; este folosit, dar nu este suprascris.',
    invalid_value: (key: string | null) =>
      `Setarea ${key ?? ''} avea o valoare nevalidă – se folosește valoarea implicită.`,
    unknown_dropped: (key: string | null) =>
      `Setarea necunoscută ${key ?? ''} a fost eliminată (prea mare).`,
    not_saved: () => 'Setările nu se salvează în această sesiune.',
    other: (code: string) => `Setări: ${code}`,
  },
  saveFailed: (msg: string) => `Setările nu au putut fi salvate: ${msg}`,
};
