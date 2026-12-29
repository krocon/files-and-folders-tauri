import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts as conflictCount, entries as entryCount, form } from './words';

/** Texts of the settings dialog (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Postavke',
  search: 'Traži postavke',
  searchPlaceholder: 'Traži postavke…',
  categories: 'Kategorije',
  results: (n) =>
    `${n} ${form(n, { one: 'postavka pronađena', few: 'postavke pronađene', other: 'postavki pronađeno' })}`,
  noResults: 'Nijedna postavka ne odgovara.',
  resetSection: 'Vrati zadano za odjeljak',
  resetSectionOf: (name) => `Vrati zadano za odjeljak ${name}`,
  close: 'Zatvori',
  changed: 'promijenjeno',
  restart: 'Primjenjuje se pri sljedećem pokretanju.',
  newTabs: 'Primjenjuje se na nove kartice.',
  cat: {
    general: 'Općenito',
    view: 'Prikaz',
    behavior: 'Ponašanje',
    shell: 'Ljuska',
    palette: 'Paleta i indeks',
    mcp: 'MCP (AI agenti)',
    keyboard: 'Tipkovnica',
    tools: 'Alati',
    customize: 'Gumbi i vrste datoteka',
    data: 'Podaci',
  },
  items: {
    'general.language': {
      label: 'Jezik',
      help: 'Jezik korisničkog sučelja; prema njemu se prikazuju datumi i brojevi.',
      keywords: 'jezik language locale hrvatski deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Pri pokretanju',
      help: 'Što oba panela prikazuju kada se aplikacija pokrene.',
      keywords: 'pokretanje početak mapa sesija kartice osobna start',
    },
    'general.checkForUpdates': {
      label: 'Automatski provjeravaj ažuriranja',
      help: 'Jednom dnevno šalje jedan zahtjev GitHubu (bez osobnih podataka) i prikazuje obavijest kada je objavljena novija verzija.',
      keywords: 'ažuriranje verzija izdanje novo github internet mreža update',
    },
    'general.diskAccessHint': {
      label: 'Obavijest o punom pristupu disku (macOS)',
      help: 'Prikazuje obavijest dok macOS još zasebno pita za svaku zaštićenu mapu. Obavijest vodi do prekidača u Postavkama sustava.',
      keywords: 'puni pristup disku dopuštenje privatnost macos dokumenti dopusti upit',
    },
    'view.sizeFormat': {
      label: 'Veličine datoteka',
      help: 'Binarno (1 KB = 1024 bajta), decimalno (1 kB = 1000 bajtova) ili točan broj bajtova.',
      keywords: 'veličina bajtovi kb mb jedinice',
    },
    'view.dateFormat': {
      label: 'Oblik datuma',
      help: 'Kao u vašem jeziku ili godina-mjesec-dan s vremenom (kao u staroj verziji).',
      keywords: 'datum vrijeme iso oblik format',
    },
    'view.density': {
      label: 'Visina retka',
      help: 'Zbijeno 24 px, uobičajeno 30 px, prostrano 34 px (kao u staroj verziji).',
      keywords: 'gustoća zbijeno kompaktno redak visina',
    },
    'view.sizeBars': {
      label: 'Trake veličine u popisu',
      help: 'Blaga traka iza svake veličine koja raste zdesna: najveća prikazana stavka ispunjava stupac, ostale razmjerno. Mape se uključuju čim je poznata njihova veličina.',
      keywords: 'veličina traka trake grafikon razmjer najveće stupac',
    },
    'view.downloadRows': {
      label: 'Prikazuj preuzimanja kao datoteku koja nastaje',
      help: 'Dok „Preuzmi s URL-ova” zapisuje datoteku, popis prikazuje jedan redak s njezinim budućim nazivom i napretkom – kurzivom, ne može se označiti ni upotrijebiti. Isključeno: popis prikazuje datoteke .part i .ytdl programa yt-dlp takve kakve jesu.',
      keywords: 'preuzimanje download url yt-dlp part ytdl napredak traka dolazi',
    },
    'view.folderBrackets': {
      label: 'Mape u zagradama',
      help: 'Prikazuje mape kao [Naziv] (stara verzija).',
      keywords: 'mapa zagrade naziv',
    },
    'view.hideExtension': {
      label: 'Nazivi bez nastavka',
      help: 'Nastavak ostaje vidljiv u stupcu Nast.',
      keywords: 'nastavak ekstenzija proširenje sufiks naziv',
    },
    'view.showHidden': {
      label: 'Prikaži skrivene datoteke',
      help: 'Zadano za nove kartice; prekidač (Ctrl+H / ⌘⇧.) mijenja trenutačnu karticu.',
      keywords: 'skriveno skrivene datoteke točka',
    },
    'view.menuBar': {
      label: 'Traka izbornika',
      help: 'Windows i Linux; bez nje se traka izbornika pojavljuje samo dok je upotrebljavate (Alt+M).',
      keywords: 'traka izbornika izbornik',
    },
    'view.dialogKeys': {
      label: 'Prečaci na gumbima dijaloga',
      help: 'Oznaka tipke: prečac iza natpisa (⌘D, Enter, Esc). Podcrtano slovo: Alt (⌥ na Macu) + podcrtano slovo, odabrano iz natpisa na trenutačnom jeziku; Enter i Esc i dalje rade, a nepovratni gumbi zadržavaju oznaku tipke.',
      keywords: 'dijalog gumb prečac tipka podcrtano alt mnemonik',
    },
    'view.columns': {
      label: 'Stupci popisa datoteka',
      help: 'Koje stupce popis prikazuje i kojim redoslijedom, za oba panela i sve kartice. Također: desni klik na zaglavlje stupca, izbornik Prikaz → Stupci. Širine se čuvaju po kartici.',
      keywords: 'stupci stvoreno pristupljeno dopuštenja atributi vrsta redoslijed sakrij prikaži',
    },
    'view.thumbnailSize': {
      label: 'Prikaz minijatura: veličina pločica',
      help: 'Širina pločice u pikselima (64–320) u prikazu minijatura kartice (Prikaz → Prikaz minijatura).',
      keywords: 'minijature pločice veličina slike fotografije pretpregled prikaz način',
    },
    'keyboard.layout': {
      label: 'Raspored tipkovnice',
      help: 'Oznake tipki u dijalogu „Tipkovnički prečaci”. Automatski: raspored se prepoznaje prema tipkama koje pritišćete. Ako su oznake na nacrtanoj tipkovnici pogrešne, ovdje odaberite svoj raspored.',
      keywords: 'tipkovnica raspored qwerty qwertz tipke oznake',
    },
    'keyboard.showMap': {
      label: 'Prikaži tipkovnicu u dijalogu prečaca',
      help: 'Nacrtana tipkovnica iznad popisa pokazuje što radi koja tipka. Potreban je prozor od najmanje 1000 × 700 piksela.',
      keywords: 'tipkovnica crtež prikaz tipke prečaci',
    },
    'folderMenu.recentOrder': {
      label: 'Nedavne mape u izborniku mapa ▾',
      help: 'Abecedno (mape istog mjesta stoje zajedno) ili najnovije najprije.',
      keywords: 'izbornik mapa nedavno povijest redoslijed sortiranje',
    },
    'behavior.deleteToTrash': {
      label: 'Brisanje premješta u smeće',
      help: 'Isključeno: Izbriši (F8) briše trajno – uvijek uz pitanje.',
      keywords: 'izbriši brisanje smeće koš trajno',
    },
    'behavior.confirmTrash': {
      label: 'Pitaj prije premještanja u smeće',
      help: 'Pri trajnom brisanju uvijek se pita.',
      keywords: 'potvrda pitanje brisanje smeće',
    },
    'behavior.doubleClick': {
      label: 'Dvostruki klik na datoteku',
      help: 'Mape se uvijek otvaraju.',
      keywords: 'dvostruki klik miš otvori pregledaj',
    },
    'behavior.spaceCalcSize': {
      label: 'Razmaknica izračunava veličine mapa',
      help: 'Označavanje mape razmaknicom izračunava i njezinu veličinu.',
      keywords: 'razmaknica označi mapa veličina space',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatski prebroji u Svojstvima',
      help: 'Svojstva mape odmah broje njezine datoteke, podmape i veličinu. Isključeno: tek nakon „Izračunaj”.',
      keywords: 'svojstva mapa veličina broji datoteke podmape izračunaj automatski',
    },
    'behavior.rememberFolders': {
      label: 'Zapamti kursor i oznake za svaku mapu',
      help: 'Svaka kartica pamti kursor, oznake i položaj pomicanja svojih posljednjih 50 mapa, i nakon ponovnog pokretanja (folder-memory.json). Isključivanjem se zaboravlja sve zapamćeno.',
      keywords: 'pamti kursor oznake odabir mapa ponovno pokretanje memorija povijest',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Ukloni oznake pri promjeni mape',
      help: 'Ulazak u mapu – razinu više ili niže, natrag/naprijed ili nova putanja – počinje bez oznaka, i kad se vratite. Kursor i položaj pomicanja i dalje se pamte; prelazak na drugu karticu i ponovno pokretanje zadržavaju oznake.',
      keywords: 'ukloni odznači oznake odabir navigacija mapa gore dolje natrag',
    },
    'diskUsage.sizeMode': {
      label: 'Zauzeće diska: veličine',
      help: 'Na disku broji blokove koje datoteka zauzima (rijetko popunjene datoteke i datoteke u oblaku zauzimaju malo); veličina je ono što datoteka prijavljuje. Vrijedi za nova skeniranja.',
      keywords: 'zauzeće diska prostor dodijeljeno logička veličina blokovi',
    },
    'diskUsage.crossFilesystems': {
      label: 'Zauzeće diska: skeniraj i druge pogone ispod',
      help: 'Isključeno: pogoni montirani unutar skenirane mape prikazuju se, ali se ne skeniraju.',
      keywords: 'zauzeće diska montiranje pogon volumen mreža datotečni sustav',
    },
    'diskUsage.chart': {
      label: 'Zauzeće diska: grafikon',
      help: 'Prstenovi prikazuju razine mapa, a pločice najbolje prikazuju velike datoteke duboko u strukturi.',
      keywords: 'zauzeće diska grafikon sunburst treemap prstenovi pločice',
    },
    'watch.pollNetwork': {
      label: 'Prati mrežne pogone povremenim provjerama',
      help: 'Mrežni pogoni ne javljaju promjene; povremena provjera osvježava ih svakih nekoliko sekundi (veće opterećenje).',
      keywords: 'praćenje osvježavanje mreža nfs smb provjera polling',
    },
    'shell.enabled': {
      label: 'Traka ljuske',
      help: 'Naredbeni redak iznad gumba (Shift+F11). Izvodi samo ono što upišete i potvrdite tipkom Enter.',
      keywords: 'ljuska shell naredbeni redak terminal konzola cmd odzivnik',
    },
    'shell.loginPath': {
      label: 'Programi iz ljuske za prijavu',
      help: 'Čita PATH i jezik iz vaše ljuske za prijavu, tako da se pronalaze programi iz Homebrewa, nvm-a, pnpm-a ili carga. „Sa .zshrc/.bashrc” čita i interaktivnu početnu datoteku, u kojoj mnogi alati proširuju PATH; „Ljuska za prijavu” čita samo .zprofile/.bash_profile – tada PATH postavite ondje.',
      keywords: 'path homebrew brew okruženje prijava login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Ljuska u sustavu Windows',
      help: 'cmd.exe kao Total Commander ili PowerShell (pwsh ako je instaliran).',
      keywords: 'windows cmd powershell pwsh ljuska',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Polje terminala na dnu prozora (Mod+J): prave ljuske s karticama. Do ljuske dolazi samo ono što ondje upišete. Uvoz postavki nikad ne mijenja ovaj prekidač.',
      keywords: 'terminal konzola pty ljuska zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Veličina fonta terminala',
      help: 'U pikselima.',
      keywords: 'terminal font veličina slova',
    },
    'terminal.scrollback': {
      label: 'Broj redaka u povijesti terminala',
      help: 'Koliko redaka ispisa terminal čuva za pomicanje unatrag i traženje.',
      keywords: 'terminal pomicanje povijest redci međuspremnik scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Preuzmi s URL-ova)',
      help: 'Puna putanja programa yt-dlp. Prazno: traži se u PATH-u vaše ljuske za prijavu i na uobičajenim mjestima (Homebrew …). Aplikacija nikad ne preuzima i ne ažurira yt-dlp.',
      keywords: 'preuzimanje download url yt-dlp youtube video zvuk program putanja',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Preuzmi s URL-ova)',
      help: 'Puna putanja programa ffmpeg (ffprobe se očekuje pokraj njega). Prazno: traži se. Potreban je za samo zvuk, spremnike mp4/mkv i ugrađivanje.',
      keywords: 'preuzimanje download ffmpeg ffprobe spajanje zvuk mp3 program putanja',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript okruženje (Preuzmi s URL-ova)',
      help: 'Puna putanja programa deno ili node. Prazno: traži se (najprije deno). YouTube ga treba.',
      keywords: 'preuzimanje download deno node javascript okruženje youtube program putanja',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Puna putanja programa exiftool. Prazno: traži se u PATH-u vaše ljuske za prijavu i na uobičajenim mjestima (Homebrew …). Upotrebljava se samo za čitanje metapodataka; aplikacija ga nikad ne ažurira.',
      keywords: 'metapodaci exif exiftool fotografija glazba oznake program putanja',
    },
    'search.recent': {
      label: 'Nedavna pretraživanja',
      help: 'Posljednjih 10 pretraživanja čuva se i nakon ponovnog pokretanja.',
      keywords: 'traži pretraživanje povijest nedavno',
    },
    'search.templates': {
      label: 'Vlastiti predlošci pretraživanja',
      help: 'Predlošci spremljeni u dijalogu za traženje (do 50); pojedine izbrišite ondje.',
      keywords: 'traži pretraživanje predložak vlastiti',
    },
    'selectIf.templates': {
      label: 'Vlastiti predlošci za „Označi ako”',
      help: 'Predlošci spremljeni u dijalogu „Označi ako…” (do 50); pojedine izbrišite ondje.',
      keywords: 'označi ako popratna datoteka predložak vlastiti select if',
    },
    'dialogs.recent': {
      label: 'Posljednji unosi u dijalozima alata',
      help: 'Označi ako, Grupiraj datoteke, Očisti mape, Stvori više mapa i Stvori kontrolne zbrojeve otvaraju se s vrijednostima posljednjeg pokretanja.',
      keywords: 'pamti posljednji unosi dijalog označi ako grupiraj očisti mape predložak',
    },
    'palette.index': {
      label: 'Indeks naziva za paletu',
      help: 'Nazivi, veličine i datumi stavki ispod mapa za pretraživanje, izrađuje se u pozadini i održava ažurnim – samo u memoriji, nikad na disku, bez sadržaja datoteka. Isključeno: paleta pretražuje mape izravno (sporije).',
      keywords: 'paleta indeks traži datoteke sve brzo otvaranje',
    },
    'palette.roots': {
      label: 'Mape za pretraživanje',
      help: 'Po jedna mapa u retku; prazno = osobna mapa. Mape na poslužiteljima i u arhivama pretražuju se samo ako su ovdje navedene (izravno, bez indeksa).',
      keywords: 'paleta indeks korijeni mape traži gdje',
    },
    'palette.excludes': {
      label: 'Preskočeni nazivi',
      help: 'Nazivi ili uzorci odvojeni znakom „;” – takve se datoteke i mape ne indeksiraju i ne pretražuju (npr. node_modules; .git; *.tmp).',
      keywords: 'paleta indeks izostavi preskoči zanemari node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memorija indeksa (MB)',
      help: 'Gornja granica indeksa u memoriji (približno 50 MB na milijun stavki). Kad je pun, ostatak se pretražuje izravno.',
      keywords: 'paleta indeks memorija ram ograničenje veličina megabajti',
    },
    'palette.includeHidden': {
      label: 'Skrivene stavke u paleti',
      help: 'Indeksiraju se i pronalaze i datoteke s točkom na početku i skrivene mape.',
      keywords: 'paleta skriveno datoteke točka indeks',
    },
    'palette.systemSearch': {
      label: 'Upotrijebi pretraživanje sustava',
      help: 'Pita i Spotlight (macOS) ili plocate/locate (Linux); svaki se rezultat provjerava. Nije dostupno u sustavu Windows.',
      keywords: 'paleta spotlight mdfind locate plocate sustav pretraživanje',
    },
    'palette.maxHits': {
      label: 'Rezultata po upitu',
      help: 'Najviše toliko datoteka i mapa po upitu (memorija po upitu ostaje mala).',
      keywords: 'paleta rezultati ograničenje broj',
    },
    'mcp.enabled': {
      label: 'Dopusti AI agentima rad s ovom aplikacijom (MCP)',
      help: 'Isključeno: ništa ne osluškuje. Uključeno: MCP klijent na ovom računalu (Claude Desktop, Claude Code) može vidjeti panele, tražiti u dopuštenim mapama i predlagati radnje s datotekama – za svakog se novog klijenta pita i ništa se ne mijenja bez vaše potvrde u ovom prozoru.',
      keywords: 'mcp model context protocol ai agent claude asistent sučelje socket',
    },
    'mcp.allowContent': {
      label: 'Dopusti sadržaj datoteka',
      help: 'Agenti smiju čitati tekstne datoteke (svaku do 256 KiB) i tražiti u datotekama. Isključeno: samo nazivi, veličine i datumi. Datoteke koje obično sadrže pristupne podatke (.ssh, .env …) nikad se ne čitaju.',
      keywords: 'mcp sadržaj čitanje tekst privatnost',
    },
    'mcp.roots': {
      label: 'Mape koje agenti smiju vidjeti',
      help: 'Po jedna mapa u retku; prazno = vaša osobna mapa. Sve izvan toga odbija se – i putem poveznice. Mape ove aplikacije (postavke, veze) nikad nisu vidljive.',
      keywords: 'mcp korijeni mape opseg dopušteno',
    },
    'mcp.clients': {
      label: 'Klijenti koji su uvijek dopušteni',
      help: 'Nazivi na koje ste odgovorili s „Uvijek dopusti”, po jedan u retku. Izbrišite redak da biste to opozvali: veza s klijentom se prekida i za njega se ponovno pita.',
      keywords: 'mcp klijenti uparivanje uvijek opozovi',
    },
    'imageOverview.tileSize': {
      label: 'Pregled slika: veličina pločica',
      help: 'Širina pločice u pikselima (96–640); također klizačem, tipkama Mod+= / Mod+- i s Mod+kotačić miša.',
      keywords: 'pregled slika minijature pločice veličina slike fotografije',
    },
    'imageOverview.sort': {
      label: 'Pregled slika: redoslijed',
      help: 'Redoslijed slika u pregledu slika (Mod+Shift+I).',
      keywords: 'pregled slika sortiranje redoslijed slike',
    },
    'imageOverview.tree': {
      label: 'Pregled slika: stablo mapa',
      help: 'Prikazuje mapu i njezine podmape lijevo od slika.',
      keywords: 'pregled slika stablo mape',
    },
    'imageOverview.treeWidth': {
      label: 'Pregled slika: širina stabla',
      help: 'U pikselima; također povlačenjem ruba.',
      keywords: 'pregled slika stablo širina',
    },
    'imageOverview.largeMode': {
      label: 'Pregled slika: veliki prikaz',
      help: 'Gdje dvostruki klik prikazuje sliku; F prebacuje dok je slika prikazana.',
      keywords: 'pregled slika veliki prikaz cijeli zaslon prozor',
    },
  },
  values: {
    auto: 'Automatski',
    system: 'Sustav',
    session: 'Vrati kartice',
    home: 'Osobna mapa',
    binary: 'Binarno (KB)',
    decimal: 'Decimalno (kB)',
    bytes: 'Bajtovi',
    locale: 'Oblik jezika',
    iso: 'gggg-mm-dd hh:mm',
    condensed: 'Zbijeno',
    normal: 'Uobičajeno',
    spacious: 'Prostrano',
    open: 'Otvori zadanom aplikacijom',
    download: 'Preuzmi',
    view: 'Pregledaj (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Isključeno',
    login: 'Ljuska za prijavu (.zprofile)',
    loginInteractive: 'Ljuska za prijavu sa .zshrc/.bashrc',
    allocated: 'Na disku',
    logical: 'Veličina',
    sunburst: 'Prstenovi',
    treemap: 'Pločice',
    alpha: 'Abecedno',
    recent: 'Najnovije najprije',
    window: 'U prozoru',
    screen: 'Cijeli zaslon',
    name: 'Naziv',
    date: 'Datum',
    size: 'Veličina',
    keycap: 'Oznaka tipke',
    underline: 'Podcrtano slovo',
    type: 'Vrsta',
  } as Readonly<Record<string, string>>,
  on: 'Uključeno',
  clearRecent: 'Očisti',
  shellIntro: 'Povijest ljuske čuva se u shell-history.json u mapi aplikacije (100 naredbi).',
  mcpIntro:
    'MCP omogućuje AI agentu rad s pokrenutom aplikacijom: vidi ono što i vi i predlaže; vi potvrđujete. Nema alata za ljusku, za otvaranje datoteka, za lozinke ni za povezivanje s poslužiteljima.',
  mcpSetup:
    'Klijent postavite naredbom ove aplikacije i argumentom --mcp (docs/mcp.md). Povezati se mogu samo programi vašeg korisničkog računa na ovom računalu.',
  mcpShowLog: 'Veze i zapisnik…',
  paletteIntro:
    'Paleta naredbi (Mod+Shift+P) pronalazi radnje, mape i datoteke. Indeks postoji samo u memoriji i nestaje sa zatvaranjem aplikacije.',
  indexState: {
    off: 'Indeks je isključen.',
    waiting: 'Indeks počinje za koji trenutak.',
    building: 'Indeks se izrađuje…',
    ready: 'Indeks je spreman.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries, mb, max, ms) =>
    `${entryCount(entries, entries.toLocaleString('hr-HR'))}, ${mb} od ${max} MB, izrađeno za ${(ms / 1000).toLocaleString('hr-HR', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Dosegnuto je ograničenje memorije: nisu sve stavke u indeksu.',
  indexProblems: (list) => `Izostavljeno (mapa ili uzorak nisu upotrebljivi): ${list.join(', ')}`,
  indexWakesDisks:
    'Izrada indeksa čita svaku mapu i budi diskove u mirovanju. Bez indeksa paleta pretražuje uživo i pronalazi manje.',
  indexNotWatching: 'Promjene se ne prate (previše mapa) – indeks se obnavlja svakih sat vremena.',
  rebuildIndex: 'Izradi ponovno',
  clearIndex: 'Ukloni iz memorije',
  linesPlaceholder: 'Po jedno u retku',
  clearShellHistory: 'Očisti povijest ljuske',
  shellHistoryCleared: 'Povijest ljuske je očišćena.',
  recentCount: (n) =>
    `${n} ${form(n, { one: 'pretraživanje zapamćeno', few: 'pretraživanja zapamćena', other: 'pretraživanja zapamćeno' })}`,
  templateCount: (n) =>
    `${n} ${form(n, { one: 'vlastiti predložak', few: 'vlastita predloška', other: 'vlastitih predložaka' })}`,
  dialogCount: (n) =>
    `${n} ${form(n, { one: 'dijalog zapamćen', few: 'dijaloga zapamćena', other: 'dijaloga zapamćeno' })}`,
  // keyboard
  keyboardIntro: 'Prečaci po radnji; vaše se promjene čuvaju u keymap.json.',
  editShortcuts: 'Uredi prečace…',
  resetShortcuts: 'Vrati zadano za sve prečace',
  overridden: (n) =>
    `${n} ${form(n, { one: 'radnja promijenjena', few: 'radnje promijenjene', other: 'radnji promijenjeno' })}`,
  conflicts: (n) => (n === 0 ? 'Nema sukoba.' : `${conflictCount(n)}:`),
  // tools
  toolsIntro: 'Vanjski alati konfiguriraju se u tools.json (bez ljuske, popisi argumenata).',
  editTools: 'Konfiguracija alata…',
  toolCount: (n) => `${n} ${form(n, { one: 'alat', few: 'alata', other: 'alata' })}`,
  // buttons & file types (design 022)
  customizeIntro:
    'Gumbi donje trake (buttons.json) i vrste datoteka za ikone i označavanje (filetypes.json).',
  editButtons: 'Konfiguracija gumba…',
  editFileTypes: 'Vrste datoteka…',
  editColumns: 'Stupci…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Gumbi: ugrađeno.'
      : `Gumbi: ${n} ${form(n, { one: 'skup promijenjen', few: 'skupa promijenjena', other: 'skupova promijenjeno' })}.`,
  fileTypesInfo: (n, own) =>
    `Vrste datoteka: ${n} ${form(n, { one: 'kategorija', few: 'kategorije', other: 'kategorija' })}${own ? ' (vlastito)' : ' (ugrađeno)'}.`,
  // data
  dataIntro:
    'Sve postavke u jednoj datoteci: postavke, prečaci, sheme boja, predlošci preimenovanja, alati, gumbi, vrste datoteka.',
  exportTo: 'Izvezi u mapu',
  export: 'Izvezi',
  exported: (path) => `Izvezeno u ${path}`,
  importFrom: 'Uvezi datoteku',
  import: 'Uvezi',
  importParts: 'Uvezi',
  parts: {
    settings: 'Postavke',
    keymap: 'Prečaci',
    themes: 'Sheme boja',
    renamePresets: 'Predlošci preimenovanja',
    tools: 'Alati',
    buttons: 'Gumbi',
    fileTypes: 'Vrste datoteka',
    starter: 'Izbornik Start',
    fileActions: 'Radnje dvostrukog klika',
    urlDownload: 'Predlošci preuzimanja',
    connections: 'Veze s poslužiteljima (bez lozinki)',
  },
  toolsWarning:
    'Alati, stavke izbornika Start i radnje dvostrukog klika pokreću programe – uvozite ih samo iz datoteke kojoj vjerujete.',
  imported: (parts) => `Uvezeno: ${parts}.`,
  importedNothing: 'Ništa nije uvezeno.',
  skipped: (part) => `${part}: nedostaje u datoteci ili nije valjano – preskočeno.`,
  failed: (part, path) => `${part}: nije se moglo zapisati (${path}).`,
  resetAll: 'Vrati zadano za sve postavke',
  resetAllConfirm:
    'Vratiti sve postavke na zadane vrijednosti? Prečaci, sheme boja i alati ostaju.',
  resetAllTitle: 'Vrati zadane postavke',
  resetAllButton: 'Vrati zadano',
  fileHint: 'Predlažu se mapa aktivnog panela i datoteka pod kursorom.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name) =>
      `${name}: jezik se nije mogao učitati – ostaje dosadašnji jezik. Ponovno učitajte stranicu ili ponovno pokrenite aplikaciju.`,
    broken: (path) =>
      path
        ? `Datoteka postavki bila je oštećena; upotrebljavaju se zadane vrijednosti. Stara je datoteka sačuvana kao ${path}.`
        : 'Datoteka postavki bila je oštećena; upotrebljavaju se zadane vrijednosti, a promjene se u ovoj sesiji ne spremaju.',
    unreadable: (path) =>
      `Datoteka postavki nije se mogla pročitati (${path ?? 'settings.json'}); promjene se u ovoj sesiji ne spremaju.`,
    newer_version: () =>
      'Datoteka postavki potječe iz novije verzije; upotrebljava se, ali se ne prebrisuje.',
    invalid_value: (key) =>
      `Postavka ${key ?? ''} imala je nevaljanu vrijednost – upotrijebljena je zadana.`,
    unknown_dropped: (key) => `Nepoznata postavka ${key ?? ''} je odbačena (prevelika).`,
    not_saved: () => 'Postavke se u ovoj sesiji ne spremaju.',
    other: (code) => `Postavke: ${code}`,
  },
  saveFailed: (msg) => `Postavke se nisu mogle spremiti: ${msg}`,
};
