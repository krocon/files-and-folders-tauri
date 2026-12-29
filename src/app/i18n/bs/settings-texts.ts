import { formatCount } from '../../shared/format';
import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts as conflictWord, entries, form } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Postavke',
  search: 'Pretraži postavke',
  searchPlaceholder: 'Pretraži postavke…',
  categories: 'Kategorije',
  results: (n: number) =>
    `${n} ${form(n, {
      one: 'postavka pronađena',
      few: 'postavke pronađene',
      other: 'postavki pronađeno',
    })}`,
  noResults: 'Nijedna postavka ne odgovara.',
  resetSection: 'Resetiraj odjeljak',
  resetSectionOf: (name: string) => `Resetiraj odjeljak ${name}`,
  close: 'Zatvori',
  changed: 'izmijenjeno',
  restart: 'Važi od sljedećeg pokretanja.',
  newTabs: 'Važi za nove kartice.',
  cat: {
    general: 'Općenito',
    view: 'Prikaz',
    behavior: 'Ponašanje',
    shell: 'Shell',
    palette: 'Paleta i indeks',
    mcp: 'MCP (AI agenti)',
    keyboard: 'Tastatura',
    tools: 'Alati',
    customize: 'Dugmad i vrste datoteka',
    data: 'Podaci',
  },
  items: {
    'general.language': {
      label: 'Jezik',
      help: 'Jezik korisničkog sučelja; po njemu se ravnaju datumi i brojevi.',
      keywords: 'locale jezik language bosanski deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Pri pokretanju',
      help: 'Šta oba panela prikazuju kad se aplikacija pokrene.',
      keywords: 'pokretanje početak fascikla sesija kartice lična home start',
    },
    'general.checkForUpdates': {
      label: 'Automatski provjeravaj ažuriranja',
      help: 'Jednom dnevno šalje jedan zahtjev GitHubu (bez ličnih podataka) i prikazuje obavijest kad je objavljena novija verzija.',
      keywords: 'ažuriranje verzija izdanje novo github internet mreža update',
    },
    'general.diskAccessHint': {
      label: 'Obavijest o potpunom pristupu disku (macOS)',
      help: 'Prikazuje obavijest dok macOS još traži dozvolu za svaku zaštićenu fasciklu posebno. Obavijest vodi do prekidača u postavkama sistema.',
      keywords: 'potpuni pristup disku dozvola privatnost macos dokumenti full disk access',
    },
    'view.sizeFormat': {
      label: 'Veličine datoteka',
      help: 'Binarno (1 KB = 1024 bajta), decimalno (1 kB = 1000 bajtova) ili tačan broj bajtova.',
      keywords: 'veličina bajtovi kb mb jedinice',
    },
    'view.dateFormat': {
      label: 'Format datuma',
      help: 'Kao u vašem jeziku ili godina-mjesec-dan s vremenom (kao u staroj verziji).',
      keywords: 'datum vrijeme iso format',
    },
    'view.density': {
      label: 'Visina reda',
      help: 'Zbijeno 24 px, normalno 30 px, prostrano 34 px (kao u staroj verziji).',
      keywords: 'gustoća zbijeno kompaktno visina red',
    },
    'view.sizeBars': {
      label: 'Trake veličine u listi',
      help: 'Blaga traka iza svake veličine, koja raste zdesna: najveća prikazana stavka ispunjava kolonu, ostale srazmjerno. Fascikle učestvuju čim je njihova veličina poznata.',
      keywords: 'veličina traka trake grafikon srazmjer najveća kolona',
    },
    'view.downloadRows': {
      label: 'Prikaži preuzimanja kao datoteku koja nastaje',
      help: 'Dok „Preuzmi sa URL-ova” zapisuje datoteku, lista prikazuje jedan red s njenim budućim imenom i napretkom – kurzivom; ne može se označiti ni koristiti. Isključeno: lista prikazuje .part i .ytdl datoteke programa yt-dlp onakve kakve jesu.',
      keywords: 'preuzimanje url yt-dlp part ytdl napredak traka',
    },
    'view.folderBrackets': {
      label: 'Fascikle u zagradama',
      help: 'Prikazuje fascikle kao [Ime] (stara verzija).',
      keywords: 'fascikla zagrade ime',
    },
    'view.hideExtension': {
      label: 'Imena bez ekstenzije',
      help: 'Ekstenzija ostaje vidljiva u koloni „Ekst.”.',
      keywords: 'ekstenzija nastavak ime',
    },
    'view.showHidden': {
      label: 'Prikaži skrivene datoteke',
      help: 'Zadano za nove kartice; prekidač (Ctrl+H / ⌘⇧.) mijenja trenutnu karticu.',
      keywords: 'skriveno tačka datoteke hidden',
    },
    'view.menuBar': {
      label: 'Traka menija',
      help: 'Windows i Linux; bez nje se traka menija pojavljuje samo dok je koristite (Alt+M).',
      keywords: 'meni traka',
    },
    'view.dialogKeys': {
      label: 'Prečice na dugmadi dijaloga',
      help: 'Oznaka tipke: prečica iza natpisa (⌘D, Enter, Esc). Podvučeno slovo: Alt (⌥ na Macu) + podvučeno slovo, izabrano iz natpisa na trenutnom jeziku; Enter i Esc i dalje rade, a dugmad za nepovratne radnje zadržavaju oznaku tipke.',
      keywords: 'dijalog dugme prečica tipka slovo podvučeno alt',
    },
    'view.columns': {
      label: 'Kolone liste datoteka',
      help: 'Koje kolone lista prikazuje i kojim redom, za oba panela i sve kartice. Također: desni klik na zaglavlje kolona, meni Prikaz → Kolone. Širine se čuvaju za svaku karticu.',
      keywords: 'kolone kreirano pristup dozvole atributi vrsta redoslijed sakrij prikaži',
    },
    'view.thumbnailSize': {
      label: 'Prikaz minijatura: veličina pločica',
      help: 'Širina pločice u pikselima (64–320) u prikazu minijatura jedne kartice (Prikaz → Minijature).',
      keywords: 'minijature pločice veličina slike fotografije pregled prikaz',
    },
    'keyboard.layout': {
      label: 'Raspored tastature',
      help: 'Oznake tipki u dijalogu „Prečice na tastaturi”. Automatski: raspored se prepoznaje po tipkama koje pritiskate. Ako su oznake na nacrtanoj tastaturi pogrešne, ovdje izaberite svoj raspored.',
      keywords: 'tastatura raspored qwerty qwertz tipke oznake',
    },
    'keyboard.showMap': {
      label: 'Prikaži tastaturu u dijalogu s prečicama',
      help: 'Nacrtana tastatura iznad liste pokazuje šta radi svaka tipka. Potreban je prozor od najmanje 1000 × 700 piksela.',
      keywords: 'tastatura crtež mapa tipke prečice',
    },
    'folderMenu.recentOrder': {
      label: 'Nedavne fascikle u meniju fascikli ▾',
      help: 'Po abecedi (fascikle s istog mjesta stoje zajedno) ili najnovije prvo.',
      keywords: 'fascikla meni nedavno historija redoslijed sortiranje',
    },
    'behavior.deleteToTrash': {
      label: 'Brisanje premješta u smeće',
      help: 'Isključeno: Izbriši (F8) briše trajno – uvijek uz pitanje.',
      keywords: 'brisanje smeće korpa trajno',
    },
    'behavior.confirmTrash': {
      label: 'Pitaj prije premještanja u smeće',
      help: 'Trajno brisanje uvijek pita.',
      keywords: 'potvrda pitanje brisanje smeće',
    },
    'behavior.doubleClick': {
      label: 'Dvostruki klik na datoteku',
      help: 'Fascikle se uvijek otvaraju.',
      keywords: 'dvostruki klik miš otvori prikaži',
    },
    'behavior.spaceCalcSize': {
      label: 'Space izračunava veličine fascikli',
      help: 'Označavanje fascikle tipkom Space izračunava i njenu veličinu.',
      keywords: 'space razmaknica oznaka fascikla veličina',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatski broji u svojstvima',
      help: 'Svojstva fascikle odmah broje njene datoteke, podfascikle i veličinu. Isključeno: tek nakon „Izračunaj”.',
      keywords: 'svojstva fascikla veličina brojanje datoteke podfascikle izračunaj automatski',
    },
    'behavior.rememberFolders': {
      label: 'Pamti kursor i oznake po fascikli',
      help: 'Svaka kartica pamti kursor, oznake i položaj klizanja za svojih posljednjih 50 fascikli, i nakon ponovnog pokretanja (folder-memory.json). Isključivanjem se zaboravlja ono što je sačuvano.',
      keywords: 'pamćenje kursor oznake izbor fascikla pokretanje memorija historija',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Skini oznake pri promjeni fascikle',
      help: 'Ulazak u fasciklu – nivo gore ili dolje, nazad/naprijed ili nova putanja – počinje bez oznaka, i kad se vratite. Kursor i položaj klizanja i dalje se pamte; prebacivanje kartica i ponovno pokretanje zadržavaju oznake.',
      keywords: 'očisti skini oznake izbor navigacija fascikla gore dolje nazad',
    },
    'diskUsage.sizeMode': {
      label: 'Zauzeće diska: veličine',
      help: '„Na disku” broji blokove koje datoteka zauzima (rijetke datoteke i datoteke u oblaku zauzimaju malo); veličina je ono što datoteka navodi. Važi za nova skeniranja.',
      keywords: 'zauzeće diska prostor alocirano logička veličina blokovi',
    },
    'diskUsage.crossFilesystems': {
      label: 'Zauzeće diska: skeniraj i druge diskove ispod',
      help: 'Isključeno: diskovi montirani unutar skenirane fascikle prikazuju se, ali se ne skeniraju.',
      keywords: 'zauzeće disk montiranje volumen mreža sistem datoteka',
    },
    'diskUsage.chart': {
      label: 'Zauzeće diska: grafikon',
      help: 'Prstenovi prikazuju nivoe fascikli, a pločice najbolje prikazuju velike datoteke duboko unutra.',
      keywords: 'zauzeće diska grafikon prstenovi pločice',
    },
    'watch.pollNetwork': {
      label: 'Prati mrežne diskove redovnim provjeravanjem',
      help: 'Mrežni diskovi ne javljaju promjene; redovno provjeravanje osvježava ih svakih nekoliko sekundi (veće opterećenje).',
      keywords: 'praćenje osvježavanje mreža nfs smb polling',
    },
    'shell.enabled': {
      label: 'Traka shella',
      help: 'Komandna linija iznad dugmadi (Shift+F11). Izvršava samo ono što upišete i potvrdite tipkom Enter.',
      keywords: 'shell komandna linija naredba terminal konzola cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programi iz prijavnog shella',
      help: 'Čita PATH i jezik iz vašeg prijavnog shella, tako da se pronalaze programi iz alata Homebrew, nvm, pnpm ili cargo. „Sa .zshrc/.bashrc” čita i interaktivnu početnu datoteku, u kojoj mnogi alati proširuju PATH; „Prijavni shell” čita samo .zprofile/.bash_profile – tada PATH postavite tamo.',
      keywords: 'path homebrew brew okruženje prijava login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell na Windowsu',
      help: 'cmd.exe kao u programu Total Commander ili PowerShell (pwsh, ako je instaliran).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Polje terminala na dnu prozora (Mod+J): pravi shellovi s karticama. Do shella stiže samo ono što tamo upišete. Uvoz postavki nikada ne mijenja ovaj prekidač.',
      keywords: 'terminal konzola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Veličina fonta terminala',
      help: 'U pikselima.',
      keywords: 'terminal font veličina',
    },
    'terminal.scrollback': {
      label: 'Redovi historije terminala',
      help: 'Koliko redova izlaza terminal čuva za klizanje unazad i pretragu.',
      keywords: 'terminal klizanje historija redovi bafer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Preuzmi sa URL-ova)',
      help: 'Puna putanja programa yt-dlp. Prazno: traži se u PATH-u vašeg prijavnog shella i na uobičajenim mjestima (Homebrew …). Aplikacija nikada ne preuzima i ne ažurira yt-dlp.',
      keywords: 'preuzimanje url yt-dlp youtube video zvuk program putanja',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Preuzmi sa URL-ova)',
      help: 'Puna putanja programa ffmpeg (ffprobe se očekuje pored njega). Prazno: traži se. Potreban je za preuzimanje samo zvuka, za kontejnere mp4/mkv i za ugrađivanje.',
      keywords: 'preuzimanje ffmpeg ffprobe spajanje zvuk mp3 program putanja',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript okruženje (Preuzmi sa URL-ova)',
      help: 'Puna putanja programa deno ili node. Prazno: traži se (prvo deno). Potrebno je za YouTube.',
      keywords: 'preuzimanje deno node javascript okruženje runtime youtube program putanja',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Puna putanja programa exiftool. Prazno: traži se u PATH-u vašeg prijavnog shella i na uobičajenim mjestima (Homebrew …). Koristi se samo za čitanje metapodataka; aplikacija ga nikada ne ažurira.',
      keywords: 'metapodaci exif exiftool fotografija muzika tagovi program putanja',
    },
    'search.recent': {
      label: 'Nedavne pretrage',
      help: 'Posljednjih 10 pretraga čuva se i nakon ponovnog pokretanja.',
      keywords: 'pretraga pronađi historija nedavno',
    },
    'search.templates': {
      label: 'Vlastiti šabloni pretrage',
      help: 'Šabloni sačuvani u dijalogu za pretragu (najviše 50); pojedinačne brišete tamo.',
      keywords: 'pretraga pronađi šablon predložak vlastiti',
    },
    'selectIf.templates': {
      label: 'Vlastiti šabloni za „Označi ako”',
      help: 'Šabloni sačuvani u dijalogu „Označi ako…” (najviše 50); pojedinačne brišete tamo.',
      keywords: 'označi ako prateća datoteka šablon predložak vlastiti select if',
    },
    'dialogs.recent': {
      label: 'Posljednji unosi u dijalozima alata',
      help: 'Označi ako, Grupiraj datoteke, Očisti fascikle, Kreiraj više fascikli i Kreiraj kontrolne sume otvaraju se s vrijednostima posljednjeg pokretanja.',
      keywords: 'pamćenje posljednji unosi dijalog označi ako grupiraj očisti fascikle šablon',
    },
    'palette.index': {
      label: 'Indeks imena za paletu',
      help: 'Imena, veličine i datumi stavki ispod fascikli za pretragu, izrađeni u pozadini i stalno ažurirani – samo u memoriji, nikada na disku, bez sadržaja datoteka. Isključeno: paleta pretražuje fascikle direktno (sporije).',
      keywords: 'paleta indeks pretraga pronađi datoteke sve brzo otvaranje',
    },
    'palette.roots': {
      label: 'Fascikle za pretragu',
      help: 'Jedna fascikla po redu; prazno = lična fascikla. Fascikle na serveru i u arhivama pretražuju se samo ako su ovdje navedene (direktno, bez indeksa).',
      keywords: 'paleta indeks korijen fascikle pretraga gdje',
    },
    'palette.excludes': {
      label: 'Preskočena imena',
      help: 'Imena ili uzorci odvojeni znakom „;” – takve datoteke i fascikle se ne indeksiraju i ne pretražuju (npr. node_modules; .git; *.tmp).',
      keywords: 'paleta indeks izuzmi preskoči zanemari node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memorija indeksa (MB)',
      help: 'Gornja granica indeksa u memoriji (oko 50 MB na milion stavki). Kad je pun, ostatak se pretražuje direktno.',
      keywords: 'paleta indeks memorija ram granica veličina megabajti',
    },
    'palette.includeHidden': {
      label: 'Skrivene stavke u paleti',
      help: 'Indeksiraju se i pronalaze i datoteke s tačkom na početku imena i skrivene fascikle.',
      keywords: 'paleta skriveno tačka datoteke indeks',
    },
    'palette.systemSearch': {
      label: 'Koristi sistemsku pretragu',
      help: 'Pita i Spotlight (macOS) ili plocate/locate (Linux); svaki rezultat se provjerava. Nije dostupno na Windowsu.',
      keywords: 'paleta spotlight mdfind locate plocate sistem pretraga',
    },
    'palette.maxHits': {
      label: 'Rezultati po upitu',
      help: 'Najviše toliko datoteka i fascikli po upitu (memorija po upitu ostaje mala).',
      keywords: 'paleta rezultati granica broj',
    },
    'mcp.enabled': {
      label: 'Dozvoli AI agentima rad s ovom aplikacijom (MCP)',
      help: 'Isključeno: ništa ne osluškuje. Uključeno: MCP klijent na ovom računaru (Claude Desktop, Claude Code) može vidjeti panele, tražiti u dozvoljenim fasciklama i predlagati radnje s datotekama – za svakog novog klijenta traži se dozvola i ništa se ne mijenja bez vaše potvrde u ovom prozoru.',
      keywords: 'mcp model context protocol ai agent claude asistent sučelje socket',
    },
    'mcp.allowContent': {
      label: 'Dozvoli sadržaj datoteka',
      help: 'Agenti smiju čitati tekstualne datoteke (najviše 256 KiB svaka) i tražiti unutar datoteka. Isključeno: samo imena, veličine i datumi. Datoteke koje obično sadrže pristupne podatke (.ssh, .env …) nikada se ne čitaju.',
      keywords: 'mcp sadržaj čitanje tekst privatnost',
    },
    'mcp.roots': {
      label: 'Fascikle koje agenti smiju vidjeti',
      help: 'Jedna fascikla po redu; prazno = vaša lična fascikla. Sve izvan toga se odbija – i preko linka. Fascikle ove aplikacije (postavke, veze) nikada nisu vidljive.',
      keywords: 'mcp korijen fascikle područje dozvoljeno',
    },
    'mcp.clients': {
      label: 'Klijenti koji su uvijek dozvoljeni',
      help: 'Imena kojima ste odgovorili sa „Uvijek dozvoli”, jedno po redu. Izbrišite red da povučete dozvolu: klijentu se prekida veza i za njega se ponovo traži dozvola.',
      keywords: 'mcp klijenti povezivanje uvijek opozovi',
    },
    'imageOverview.tileSize': {
      label: 'Pregled slika: veličina pločica',
      help: 'Širina pločice u pikselima (96–640); i klizačem, tipkama Mod+= / Mod+- i Mod+točkić miša.',
      keywords: 'pregled slika minijature pločice veličina fotografije',
    },
    'imageOverview.sort': {
      label: 'Pregled slika: redoslijed',
      help: 'Redoslijed slika u pregledu slika (Mod+Shift+I).',
      keywords: 'pregled slika sortiranje redoslijed',
    },
    'imageOverview.tree': {
      label: 'Pregled slika: stablo fascikli',
      help: 'Prikazuje fasciklu i njene podfascikle lijevo od slika.',
      keywords: 'pregled slika stablo fascikle',
    },
    'imageOverview.treeWidth': {
      label: 'Pregled slika: širina stabla',
      help: 'U pikselima; i prevlačenjem ruba.',
      keywords: 'pregled slika stablo širina',
    },
    'imageOverview.largeMode': {
      label: 'Pregled slika: veliki prikaz',
      help: 'Gdje dvostruki klik prikazuje sliku; F mijenja način dok je slika prikazana.',
      keywords: 'pregled slika veliki prikaz cijeli ekran prozor',
    },
  },
  values: {
    auto: 'Automatski',
    system: 'Sistem',
    session: 'Vrati kartice',
    home: 'Lična fascikla',
    binary: 'Binarno (KB)',
    decimal: 'Decimalno (kB)',
    bytes: 'Bajtovi',
    locale: 'Format jezika',
    iso: 'gggg-mm-dd hh:mm',
    condensed: 'Zbijeno',
    normal: 'Normalno',
    spacious: 'Prostrano',
    open: 'Otvori zadanom aplikacijom',
    download: 'Preuzmi',
    view: 'Prikaži (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Isključeno',
    login: 'Prijavni shell (.zprofile)',
    loginInteractive: 'Prijavni shell sa .zshrc/.bashrc',
    allocated: 'Na disku',
    logical: 'Veličina',
    sunburst: 'Prstenovi',
    treemap: 'Pločice',
    alpha: 'Po abecedi',
    recent: 'Najnovije prvo',
    window: 'U prozoru',
    screen: 'Cijeli ekran',
    name: 'Ime',
    date: 'Datum',
    size: 'Veličina',
    keycap: 'Oznaka tipke',
    underline: 'Podvučeno slovo',
    type: 'Vrsta',
  } as Readonly<Record<string, string>>,
  on: 'Uključeno',
  clearRecent: 'Očisti',
  shellIntro: 'Historija shella čuva se u shell-history.json u fascikli aplikacije (100 naredbi).',
  mcpIntro:
    'MCP omogućava AI agentu rad s pokrenutom aplikacijom: vidi ono što vidite vi i predlaže; vi potvrđujete. Ne postoji alat za shell, za otvaranje datoteka, za lozinke niti za povezivanje sa serverima.',
  mcpSetup:
    'Klijenta podesite naredbom ove aplikacije i argumentom --mcp (docs/mcp.md). Povezati se mogu samo programi vašeg korisničkog računa na ovom računaru.',
  mcpShowLog: 'Veze i dnevnik…',
  paletteIntro:
    'Paleta naredbi (Mod+Shift+P) pronalazi akcije, fascikle i datoteke. Indeks postoji samo u memoriji i nestaje sa zatvaranjem aplikacije.',
  indexState: {
    off: 'Indeks je isključen.',
    waiting: 'Indeks počinje za trenutak.',
    building: 'Indeks se izrađuje…',
    ready: 'Indeks je spreman.',
  } as Readonly<Record<string, string>>,
  indexInfo: (n: number, mb: number, max: number, ms: number) =>
    `${entries(n, formatCount(n))}, ${mb} od ${max} MB, izrađeno za ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  indexFull: 'Dostignuta je granica memorije: nisu sve stavke u indeksu.',
  indexProblems: (list: readonly string[]) =>
    `Izostavljeno (nije upotrebljiva fascikla ili uzorak): ${list.join(', ')}`,
  indexWakesDisks:
    'Izrada indeksa čita svaku fasciklu i budi uspavane diskove. Bez indeksa paleta traži uživo i pronalazi manje.',
  indexNotWatching: 'Promjene se ne prate (previše fascikli) – indeks se obnavlja svakog sata.',
  rebuildIndex: 'Izradi ponovo',
  clearIndex: 'Ukloni iz memorije',
  linesPlaceholder: 'Jedno po redu',
  clearShellHistory: 'Očisti historiju shella',
  shellHistoryCleared: 'Historija shella je očišćena.',
  recentCount: (n: number) =>
    `${n} ${form(n, {
      one: 'zapamćena pretraga',
      few: 'zapamćene pretrage',
      other: 'zapamćenih pretraga',
    })}`,
  templateCount: (n: number) =>
    `${n} ${form(n, {
      one: 'vlastiti šablon',
      few: 'vlastita šablona',
      other: 'vlastitih šablona',
    })}`,
  dialogCount: (n: number) =>
    `${n} ${form(n, {
      one: 'zapamćen dijalog',
      few: 'zapamćena dijaloga',
      other: 'zapamćenih dijaloga',
    })}`,
  // keyboard
  keyboardIntro: 'Prečice po akciji; vaše promjene čuvaju se u keymap.json.',
  editShortcuts: 'Uredi prečice…',
  resetShortcuts: 'Resetiraj sve prečice',
  overridden: (n: number) =>
    `${n} ${form(n, {
      one: 'akcija izmijenjena',
      few: 'akcije izmijenjene',
      other: 'akcija izmijenjeno',
    })}`,
  conflicts: (n: number) => (n === 0 ? 'Nema sukoba.' : `${conflictWord(n)}:`),
  // tools
  toolsIntro: 'Vanjski alati se konfiguriraju u tools.json (bez shella, liste argumenata).',
  editTools: 'Konfiguracija alata…',
  toolCount: (n: number) => `${n} ${form(n, { one: 'alat', few: 'alata', other: 'alata' })}`,
  // buttons & file types (design 022)
  customizeIntro:
    'Dugmad donje trake (buttons.json) i vrste datoteka za ikone i označavanje (filetypes.json).',
  editButtons: 'Konfiguracija dugmadi…',
  editFileTypes: 'Vrste datoteka…',
  editColumns: 'Kolone…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Dugmad: ugrađena.'
      : `Dugmad: ${n} ${form(n, {
          one: 'skup izmijenjen',
          few: 'skupa izmijenjena',
          other: 'skupova izmijenjeno',
        })}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Vrste datoteka: ${n} ${form(n, {
      one: 'kategorija',
      few: 'kategorije',
      other: 'kategorija',
    })}${own ? ' (vaše vlastite)' : ' (ugrađene)'}.`,
  // data
  dataIntro:
    'Sve postavke u jednoj datoteci: postavke, prečice, šeme boja, predlošci za preimenovanje, alati, dugmad, vrste datoteka.',
  exportTo: 'Izvezi u fasciklu',
  export: 'Izvezi',
  exported: (path: string) => `Izvezeno u ${path}`,
  importFrom: 'Uvezi datoteku',
  import: 'Uvezi',
  importParts: 'Uvezi',
  parts: {
    settings: 'Postavke',
    keymap: 'Prečice',
    themes: 'Šeme boja',
    renamePresets: 'Predlošci za preimenovanje',
    tools: 'Alati',
    buttons: 'Dugmad',
    fileTypes: 'Vrste datoteka',
    starter: 'Meni za pokretanje',
    fileActions: 'Akcije dvostrukog klika',
    urlDownload: 'Predlošci za preuzimanje',
    connections: 'Veze sa serverima (bez lozinki)',
  },
  toolsWarning:
    'Alati, stavke menija za pokretanje i akcije dvostrukog klika pokreću programe – uvezite ih samo iz datoteke kojoj vjerujete.',
  imported: (parts: string) => `Uvezeno: ${parts}.`,
  importedNothing: 'Ništa nije uvezeno.',
  skipped: (part: string) => `${part}: nedostaje ili nije ispravno u datoteci – preskočeno.`,
  failed: (part: string, path: string) => `${part}: zapisivanje nije uspjelo (${path}).`,
  resetAll: 'Resetiraj sve postavke',
  resetAllConfirm: 'Vratiti sve postavke na zadane vrijednosti? Prečice, šeme boja i alati ostaju.',
  resetAllTitle: 'Resetiranje postavki',
  resetAllButton: 'Resetiraj',
  fileHint: 'Predlažu se fascikla aktivnog panela i datoteka na kojoj je kursor.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} – jezik nije moguće učitati; ostaje dosadašnji. Ponovo učitajte stranicu ili pokrenite aplikaciju.`,
    broken: (path: string | null) =>
      path
        ? `Datoteka s postavkama bila je oštećena; koriste se zadane vrijednosti. Stara datoteka je sačuvana kao ${path}.`
        : 'Datoteka s postavkama bila je oštećena; koriste se zadane vrijednosti, a promjene se u ovoj sesiji ne čuvaju.',
    unreadable: (path: string | null) =>
      `Datoteku s postavkama nije moguće pročitati (${path ?? 'settings.json'}); promjene se u ovoj sesiji ne čuvaju.`,
    newer_version: () =>
      'Datoteka s postavkama potiče iz novije verzije; koristi se, ali se ne prepisuje.',
    invalid_value: (key: string | null) =>
      `Postavka ${key ?? ''} imala je neispravnu vrijednost – koristi se zadana.`,
    unknown_dropped: (key: string | null) =>
      `Nepoznata postavka ${key ?? ''} je odbačena (prevelika).`,
    not_saved: () => 'Postavke se u ovoj sesiji ne čuvaju.',
    other: (code: string) => `Postavke: ${code}`,
  },
  saveFailed: (msg: string) => `Postavke nije moguće sačuvati: ${msg}`,
};
