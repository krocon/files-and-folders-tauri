import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Podešavanja',
  search: 'Pretraži podešavanja',
  searchPlaceholder: 'Pretraži podešavanja…',
  categories: 'Kategorije',
  results: (n: number) =>
    form(n, {
      one: `Pronađeno je ${n} podešavanje`,
      few: `Pronađena su ${n} podešavanja`,
      other: `Pronađeno je ${n} podešavanja`,
    }),
  noResults: 'Nijedno podešavanje ne odgovara.',
  resetSection: 'Resetuj odjeljak',
  resetSectionOf: (name: string) => `Resetuj odjeljak ${name}`,
  close: 'Zatvori',
  changed: 'izmijenjeno',
  restart: 'Primjenjuje se pri sljedećem pokretanju.',
  newTabs: 'Primjenjuje se na nove kartice.',
  cat: {
    general: 'Opšte',
    view: 'Prikaz',
    behavior: 'Ponašanje',
    shell: 'Ljuska',
    palette: 'Paleta i indeks',
    mcp: 'MCP (AI agenti)',
    keyboard: 'Tastatura',
    tools: 'Alatke',
    customize: 'Dugmad i tipovi datoteka',
    data: 'Podaci',
  },
  items: {
    'general.language': {
      label: 'Jezik',
      help: 'Jezik korisničkog okruženja; datumi i brojevi ga prate.',
      keywords: 'locale deutsch english français español polski русский crnogorski jezik',
    },
    'general.startFolder': {
      label: 'Pri pokretanju',
      help: 'Šta oba panela prikazuju kada se aplikacija pokrene.',
      keywords: 'pokretanje početak fascikla sesija kartice lična home',
    },
    'general.checkForUpdates': {
      label: 'Automatski traži ažuriranja',
      help: 'Jednom dnevno šalje jedan zahtjev servisu GitHub (bez ličnih podataka) i prikazuje napomenu kada je objavljena novija verzija.',
      keywords: 'ažuriranje verzija izdanje novo github internet mreža update',
    },
    'general.diskAccessHint': {
      label: 'Napomena za potpun pristup disku (macOS)',
      help: 'Prikazuje napomenu dok macOS još posebno pita za svaku zaštićenu fasciklu. Napomena vodi do prekidača u podešavanjima sistema.',
      keywords: 'potpun pristup disk dozvola privatnost macos dokumenti full disk access',
    },
    'view.sizeFormat': {
      label: 'Veličine datoteka',
      help: 'Binarno (1 KB = 1024 bajta), decimalno (1 kB = 1000 bajtova) ili tačan broj bajtova.',
      keywords: 'veličina bajtovi kb mb jedinice',
    },
    'view.dateFormat': {
      label: 'Format datuma',
      help: 'Kao u vašem jeziku ili godina-mjesec-dan sa vremenom (kao u staroj verziji).',
      keywords: 'datum vrijeme iso format',
    },
    'view.density': {
      label: 'Visina reda',
      help: 'Zbijeno 24 px, normalno 30 px, prostrano 34 px (kao u staroj verziji).',
      keywords: 'gustina zbijeno kompaktno visina red',
    },
    'view.sizeBars': {
      label: 'Trake veličine u spisku',
      help: 'Diskretna traka iza svake veličine koja raste zdesna: najveća prikazana stavka ispunjava kolonu, ostale srazmjerno. Fascikle učestvuju kada je njihova veličina poznata.',
      keywords: 'veličina traka grafikon srazmjera najveća kolona',
    },
    'view.downloadRows': {
      label: 'Prikazuj preuzimanja kao datoteku koja nastaje',
      help: 'Dok „Preuzmi sa URL adresa“ upisuje datoteku, spisak prikazuje jedan red sa njenim budućim imenom i napretkom – kurzivom, ne može se označiti ni koristiti. Isključeno: spisak prikazuje datoteke .part i .ytdl programa yt-dlp takve kakve su.',
      keywords: 'preuzimanje url yt-dlp part ytdl napredak traka download',
    },
    'view.folderBrackets': {
      label: 'Fascikle u zagradama',
      help: 'Prikazuje fascikle kao [Ime] (stara verzija).',
      keywords: 'fascikla zagrade ime',
    },
    'view.hideExtension': {
      label: 'Imena bez ekstenzije',
      help: 'Ekstenzija ostaje vidljiva u koloni „Ekst.“.',
      keywords: 'ekstenzija sufiks ime',
    },
    'view.showHidden': {
      label: 'Prikazuj skrivene datoteke',
      help: 'Podrazumijevano za nove kartice; prečica (Ctrl+H / ⌘⇧.) mijenja trenutnu karticu.',
      keywords: 'skriveno tačka datoteke',
    },
    'view.menuBar': {
      label: 'Traka menija',
      help: 'Windows i Linux; kada je isključena, traka menija se pojavljuje dok je koristite (Alt+M).',
      keywords: 'meni traka',
    },
    'view.dialogKeys': {
      label: 'Prečice na dugmadima dijaloga',
      help: 'Taster: prečica iza natpisa (⌘D, Enter, Esc). Podvučeno slovo: Alt (⌥ na Mac računaru) + podvučeno slovo, izabrano iz natpisa na trenutnom jeziku; Enter i Esc i dalje rade, a nepovratna dugmad zadržavaju prikaz tastera.',
      keywords: 'dijalog dugme prečica taster podvučeno slovo alt',
    },
    'view.columns': {
      label: 'Kolone spiska datoteka',
      help: 'Koje kolone spisak prikazuje i kojim redom, za oba panela i sve kartice. Takođe: desni klik na zaglavlje kolone, meni Prikaz → Kolone. Širine se čuvaju za svaku karticu posebno.',
      keywords: 'kolone napravljeno pristupljeno dozvole atributi tip redosljed sakrij prikaži',
    },
    'view.thumbnailSize': {
      label: 'Prikaz sličica: veličina pločice',
      help: 'Širina pločice u pikselima (64–320) u prikazu sličica u kartici (Prikaz → Prikaz sličica).',
      keywords: 'sličice pločice veličina slike fotografije pregled prikaz',
    },
    'keyboard.layout': {
      label: 'Raspored tastature',
      help: 'Oznake tastera u dijalogu „Tasterske prečice“. Automatski: raspored se prepoznaje po tasterima koje pritiskate. Ako su oznake na nacrtanoj tastaturi pogrešne, ovdje izaberite svoj raspored.',
      keywords: 'tastatura raspored qwerty qwertz tasteri oznake',
    },
    'keyboard.showMap': {
      label: 'Prikazuj tastaturu u dijalogu sa prečicama',
      help: 'Nacrtana tastatura iznad spiska pokazuje šta radi svaki taster. Potreban je prozor od najmanje 1000 × 700 piksela.',
      keywords: 'tastatura crtež mapa tasteri prečice',
    },
    'folderMenu.recentOrder': {
      label: 'Nedavne fascikle u meniju fascikli ▾',
      help: 'Abecedno (fascikle sa istog mjesta stoje zajedno) ili najprije najnovije.',
      keywords: 'fascikla meni nedavno istorija redosljed sortiranje',
    },
    'behavior.deleteToTrash': {
      label: 'Brisanje premješta u korpu za otpatke',
      help: 'Isključeno: „Izbriši“ (F8) briše trajno – uvijek uz pitanje.',
      keywords: 'izbriši brisanje korpa za otpatke trajno trash',
    },
    'behavior.confirmTrash': {
      label: 'Pitaj prije premještanja u korpu za otpatke',
      help: 'Za trajno brisanje se uvijek pita.',
      keywords: 'potvrda pitanje izbriši korpa za otpatke',
    },
    'behavior.doubleClick': {
      label: 'Dvoklik na datoteku',
      help: 'Fascikle se uvijek otvaraju.',
      keywords: 'dvoklik miš otvori prikaži',
    },
    'behavior.spaceCalcSize': {
      label: 'Razmaknica izračunava veličine fascikli',
      help: 'Označavanje fascikle razmaknicom ujedno izračunava njenu veličinu.',
      keywords: 'razmaknica označi fascikla veličina',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatski brojaj u svojstvima',
      help: 'Svojstva fascikle odmah broje njene datoteke, potfascikle i veličinu. Isključeno: tek poslije „Izračunaj“.',
      keywords: 'svojstva fascikla veličina broj datoteke potfascikle izračunaj automatski',
    },
    'behavior.rememberFolders': {
      label: 'Pamti kursor i oznake za svaku fasciklu',
      help: 'Svaka kartica pamti kursor, oznake i položaj u spisku za svojih posljednjih 50 fascikli, i poslije ponovnog pokretanja (folder-memory.json). Isključivanjem se zaboravlja ono što je zapamćeno.',
      keywords: 'pamti kursor oznake izbor fascikla ponovno pokretanje memorija istorija',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Poništi oznake pri promjeni fascikle',
      help: 'Ulazak u fasciklu – nivo nagore ili nadole, nazad/naprijed ili nova putanja – počinje bez oznaka, i kada se vratite. Kursor i položaj u spisku se i dalje pamte; pri promjeni kartice i ponovnom pokretanju oznake ostaju.',
      keywords: 'poništi oznake izbor navigacija fascikla nagore nadole nazad',
    },
    'diskUsage.sizeMode': {
      label: 'Zauzeće diska: veličine',
      help: '„Na disku“ broji blokove koje datoteka zauzima (razrijeđene datoteke i datoteke u oblaku zauzimaju malo); „Veličina“ je ono što datoteka prijavljuje. Primjenjuje se na nova skeniranja.',
      keywords: 'zauzeće diska prostor veličina blokovi',
    },
    'diskUsage.crossFilesystems': {
      label: 'Zauzeće diska: skeniraj i druge diskove ispod',
      help: 'Isključeno: diskovi montirani unutar skenirane fascikle se prikazuju, ali se ne skeniraju.',
      keywords: 'zauzeće diska montiranje disk volumen mreža sistem datoteka',
    },
    'diskUsage.chart': {
      label: 'Zauzeće diska: grafikon',
      help: 'Prstenovi prikazuju nivoe fascikli, a pločice najbolje pokazuju velike datoteke duboko unutra.',
      keywords: 'zauzeće diska grafikon prstenovi pločice',
    },
    'watch.pollNetwork': {
      label: 'Prati mrežne diskove periodičnom provjerom',
      help: 'Mrežni diskovi ne javljaju promjene; periodična provjera ih osvježava na svakih nekoliko sekundi (veće opterećenje).',
      keywords: 'praćenje osvježi mreža nfs smb provjera polling',
    },
    'shell.enabled': {
      label: 'Traka ljuske',
      help: 'Komandna linija iznad dugmadi (Shift+F11). Pokreće samo ono što ukucate i potvrdite tasterom Enter.',
      keywords: 'ljuska komandna linija terminal konzola cmd shell',
    },
    'shell.loginPath': {
      label: 'Programi iz ljuske za prijavu',
      help: 'Čita PATH i jezik iz vaše ljuske za prijavu, tako da se pronalaze programi koje su instalirali Homebrew, nvm, pnpm ili cargo. „Ljuska za prijavu sa .zshrc/.bashrc“ čita i datoteku za interaktivno pokretanje, u kojoj mnoge alatke dopunjuju PATH; „Ljuska za prijavu“ čita samo .zprofile/.bash_profile – tada PATH zadajte tamo.',
      keywords: 'path homebrew brew okruženje prijava profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Ljuska na sistemu Windows',
      help: 'cmd.exe kao Total Commander, ili PowerShell (pwsh ako je instaliran).',
      keywords: 'windows cmd powershell pwsh ljuska',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Polje terminala na dnu prozora (Mod+J): prave ljuske sa karticama. Do ljuske stiže samo ono što tamo ukucate. Uvoz podešavanja nikada ne mijenja ovaj prekidač.',
      keywords: 'terminal konzola pty ljuska zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Veličina fonta u terminalu',
      help: 'U pikselima.',
      keywords: 'terminal font veličina',
    },
    'terminal.scrollback': {
      label: 'Broj zapamćenih redova u terminalu',
      help: 'Koliko redova izlaza terminal čuva za pomjeranje unazad i pretragu.',
      keywords: 'terminal pomjeranje istorija redovi scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (preuzimanje sa URL adresa)',
      help: 'Puna putanja programa yt-dlp. Prazno: traži se u promjenljivoj PATH vaše ljuske za prijavu i na uobičajenim mjestima (Homebrew …). Aplikacija nikada ne preuzima i ne ažurira yt-dlp.',
      keywords: 'preuzimanje url yt-dlp youtube video audio program putanja download',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (preuzimanje sa URL adresa)',
      help: 'Puna putanja programa ffmpeg (ffprobe se očekuje pored njega). Prazno: traži se. Potreban je za preuzimanje samo zvuka, za mp4/mkv kontejnere i za ugrađivanje.',
      keywords: 'preuzimanje ffmpeg ffprobe spajanje audio mp3 program putanja',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript okruženje (preuzimanje sa URL adresa)',
      help: 'Puna putanja programa deno ili node. Prazno: traži se (najprije deno). YouTube ga zahtijeva.',
      keywords: 'preuzimanje deno node javascript okruženje youtube program putanja',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Puna putanja programa exiftool. Prazno: traži se u promjenljivoj PATH vaše ljuske za prijavu i na uobičajenim mjestima (Homebrew …). Koristi se samo za čitanje metapodataka; aplikacija ga nikada ne ažurira.',
      keywords: 'metapodaci exif exiftool fotografija muzika tagovi program putanja',
    },
    'search.recent': {
      label: 'Nedavne pretrage',
      help: 'Posljednjih 10 pretraga se čuva i poslije ponovnog pokretanja.',
      keywords: 'pretraga pronađi istorija nedavno',
    },
    'search.templates': {
      label: 'Sopstveni šabloni pretrage',
      help: 'Šabloni sačuvani u dijalogu za pretragu (do 50); pojedinačne brišite tamo.',
      keywords: 'pretraga pronađi šablon pretpodešavanje sopstveno',
    },
    'selectIf.templates': {
      label: 'Sopstveni šabloni za „Označi ako“',
      help: 'Šabloni sačuvani u dijalogu „Označi ako…“ (do 50); pojedinačne brišite tamo.',
      keywords: 'označi ako prateća datoteka šablon pretpodešavanje sopstveno',
    },
    'dialogs.recent': {
      label: 'Posljednji unosi u dijalozima alatki',
      help: '„Označi ako“, „Grupiši datoteke“, „Počisti fascikle“, „Napravi više fascikli“ i „Napravi kontrolne sume“ otvaraju se sa vrijednostima posljednjeg pokretanja.',
      keywords: 'pamti posljednji unosi dijalog označi ako grupiši počisti fascikle šablon',
    },
    'palette.index': {
      label: 'Indeks imena za paletu',
      help: 'Imena, veličine i datumi stavki ispod fascikli za pretragu; pravi se u pozadini i održava se ažurnim – samo u memoriji, nikada na disku, bez sadržaja datoteka. Isključeno: paleta direktno pretražuje fascikle (sporije).',
      keywords: 'paleta indeks pretraga pronađi datoteke sve brzo otvori',
    },
    'palette.roots': {
      label: 'Fascikle za pretragu',
      help: 'Jedna fascikla po redu; prazno = lična fascikla. Fascikle na serveru i u arhivama pretražuju se samo kada su ovdje navedene (direktno, bez indeksa).',
      keywords: 'paleta indeks fascikle pretraga gdje',
    },
    'palette.excludes': {
      label: 'Preskočena imena',
      help: 'Imena ili obrasci razdvojeni znakom „;“ – takve datoteke i fascikle se ne indeksiraju i ne pretražuju (npr. node_modules; .git; *.tmp).',
      keywords: 'paleta indeks izuzmi preskoči zanemari node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memorija indeksa (MB)',
      help: 'Gornja granica indeksa u memoriji (oko 50 MB na milion stavki). Kada se popuni, ostatak se pretražuje direktno.',
      keywords: 'paleta indeks memorija ram ograničenje veličina',
    },
    'palette.includeHidden': {
      label: 'Skrivene stavke u paleti',
      help: 'I datoteke sa tačkom na početku i skrivene fascikle se indeksiraju i pronalaze.',
      keywords: 'paleta skriveno tačka datoteke indeks',
    },
    'palette.systemSearch': {
      label: 'Koristi sistemsku pretragu',
      help: 'Pita i Spotlight (macOS) ili plocate/locate (Linux); svaki rezultat se provjerava. Nije dostupno na sistemu Windows.',
      keywords: 'paleta spotlight mdfind locate plocate sistemska pretraga',
    },
    'palette.maxHits': {
      label: 'Pogodaka po upitu',
      help: 'Najviše ovoliko datoteka i fascikli po upitu (memorija po upitu ostaje mala).',
      keywords: 'paleta pogoci ograničenje rezultati broj',
    },
    'mcp.enabled': {
      label: 'Dozvoli AI agentima da rade sa ovom aplikacijom (MCP)',
      help: 'Isključeno: ništa ne osluškuje. Uključeno: MCP klijent na ovom računaru (Claude Desktop, Claude Code) može vidjeti panele, pretraživati dozvoljene fascikle i predlagati radnje sa datotekama – za svakog novog klijenta se pita, a ništa se ne mijenja bez vaše potvrde u ovom prozoru.',
      keywords: 'mcp model context protocol ai agent claude asistent interfejs socket',
    },
    'mcp.allowContent': {
      label: 'Dozvoli sadržaj datoteka',
      help: 'Agenti smiju čitati tekstualne datoteke (do 256 KiB svaka) i pretraživati sadržaj datoteka. Isključeno: samo imena, veličine i datumi. Datoteke u kojima se obično čuvaju pristupni podaci (.ssh, .env …) nikada se ne čitaju.',
      keywords: 'mcp sadržaj čitanje tekst privatnost',
    },
    'mcp.roots': {
      label: 'Fascikle koje agenti smiju vidjeti',
      help: 'Jedna fascikla po redu; prazno = vaša lična fascikla. Sve izvan njih se odbija – i preko veze. Fascikle ove aplikacije (podešavanja, veze sa serverima) nikada nisu vidljive.',
      keywords: 'mcp fascikle opseg dozvoljeno',
    },
    'mcp.clients': {
      label: 'Klijenti koji su uvijek dozvoljeni',
      help: 'Imena na koja ste odgovorili sa „Uvijek dozvoli“, jedno po redu. Izbrišite red da biste to povukli: veza sa klijentom se prekida i za njega se ponovo pita.',
      keywords: 'mcp klijenti uparivanje uvijek opozovi',
    },
    'imageOverview.tileSize': {
      label: 'Pregled slika: veličina pločice',
      help: 'Širina pločice u pikselima (96–640); takođe klizačem, sa Mod+= / Mod+- i Mod+točkić miša.',
      keywords: 'pregled slika sličice pločice veličina fotografije',
    },
    'imageOverview.sort': {
      label: 'Pregled slika: redosljed',
      help: 'Redosljed slika u pregledu slika (Mod+Shift+I).',
      keywords: 'pregled slika sortiranje redosljed',
    },
    'imageOverview.tree': {
      label: 'Pregled slika: stablo fascikli',
      help: 'Prikazuje fasciklu i njene potfascikle lijevo od slika.',
      keywords: 'pregled slika stablo fascikle',
    },
    'imageOverview.treeWidth': {
      label: 'Pregled slika: širina stabla',
      help: 'U pikselima; takođe prevlačenjem njegove ivice.',
      keywords: 'pregled slika stablo širina',
    },
    'imageOverview.largeMode': {
      label: 'Pregled slika: veliki prikaz',
      help: 'Gdje dvoklik prikazuje sliku; F prebacuje dok je slika prikazana.',
      keywords: 'pregled slika veliki prikaz cijeli ekran prozor',
    },
  },
  values: {
    auto: 'Automatski',
    system: 'Kao u sistemu',
    session: 'Vrati kartice',
    home: 'Lična fascikla',
    binary: 'Binarno (KB)',
    decimal: 'Decimalno (kB)',
    bytes: 'Bajtovi',
    locale: 'Format jezika',
    iso: 'gggg-mm-dd čč:mm',
    condensed: 'Zbijeno',
    normal: 'Normalno',
    spacious: 'Prostrano',
    open: 'Otvori podrazumijevanom aplikacijom',
    download: 'Preuzmi',
    view: 'Prikaži (F3)',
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
    recent: 'Najprije najnovije',
    window: 'U prozoru',
    screen: 'Cijeli ekran',
    name: 'Ime',
    date: 'Datum',
    size: 'Veličina',
    keycap: 'Taster',
    underline: 'Podvučeno slovo',
    type: 'Tip',
  } as Readonly<Record<string, string>>,
  on: 'Uključeno',
  clearRecent: 'Obriši',
  shellIntro:
    'Istorija ljuske se čuva u datoteci shell-history.json u fascikli aplikacije (100 komandi).',
  mcpIntro:
    'MCP omogućava AI agentu da radi sa pokrenutom aplikacijom: vidi ono što i vi vidite i predlaže; vi potvrđujete. Nema alatke za ljusku, za otvaranje datoteka, za lozinke ni za povezivanje sa serverima.',
  mcpSetup:
    'Podesite klijent pomoću komande ove aplikacije i argumenta --mcp (docs/mcp.md). Mogu se povezati samo programi vašeg korisničkog naloga na ovom računaru.',
  mcpShowLog: 'Veze i dnevnik…',
  paletteIntro:
    'Paleta komandi (Mod+Shift+P) pronalazi radnje, fascikle i datoteke. Indeks postoji samo u memoriji i nestaje kada se aplikacija zatvori.',
  indexState: {
    off: 'Indeks je isključen.',
    waiting: 'Indeks počinje za trenutak.',
    building: 'Indeks se pravi…',
    ready: 'Indeks je spreman.',
  } as Readonly<Record<string, string>>,
  indexInfo: (n: number, mb: number, max: number, ms: number) =>
    `${entries(n, n.toLocaleString())}, ${mb} od ${max} MB, napravljeno za ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Dostignuto je ograničenje memorije: nisu sve stavke u indeksu.',
  indexProblems: (list: readonly string[]) =>
    `Izostavljeno (nije upotrebljiva fascikla ili obrazac): ${list.join(', ')}`,
  indexWakesDisks:
    'Pravljenje indeksa čita svaku fasciklu i budi diskove u stanju spavanja. Bez njega paleta pretražuje uživo i pronalazi manje.',
  indexNotWatching: 'Promjene se ne prate (previše fascikli) – indeks se obnavlja svakog sata.',
  rebuildIndex: 'Napravi ponovo',
  clearIndex: 'Ukloni iz memorije',
  linesPlaceholder: 'Po jedan u redu',
  clearShellHistory: 'Obriši istoriju ljuske',
  shellHistoryCleared: 'Istorija ljuske je obrisana.',
  recentCount: (n: number) =>
    `${n} ${form(n, {
      one: 'zapamćena pretraga',
      few: 'zapamćene pretrage',
      other: 'zapamćenih pretraga',
    })}`,
  templateCount: (n: number) =>
    `${n} ${form(n, {
      one: 'sopstveni šablon',
      few: 'sopstvena šablona',
      other: 'sopstvenih šablona',
    })}`,
  dialogCount: (n: number) =>
    `${n} ${form(n, {
      one: 'zapamćen dijalog',
      few: 'zapamćena dijaloga',
      other: 'zapamćenih dijaloga',
    })}`,
  keyboardIntro: 'Prečice po radnjama; vaše izmjene se čuvaju u datoteci keymap.json.',
  editShortcuts: 'Uredi prečice…',
  resetShortcuts: 'Resetuj sve prečice',
  overridden: (n: number) =>
    `${n} ${form(n, {
      one: 'izmijenjena radnja',
      few: 'izmijenjene radnje',
      other: 'izmijenjenih radnji',
    })}`,
  conflicts: (n: number) =>
    n === 0 ? 'Nema sukoba.' : `${n} ${form(n, { one: 'sukob', few: 'sukoba', other: 'sukoba' })}:`,
  toolsIntro: 'Spoljne alatke se konfigurišu u datoteci tools.json (bez ljuske, liste argumenata).',
  editTools: 'Konfiguracija alatki…',
  toolCount: (n: number) => `${n} ${form(n, { one: 'alatka', few: 'alatke', other: 'alatki' })}`,
  customizeIntro:
    'Dugmad donje trake (buttons.json) i tipovi datoteka za ikonice i označavanje (filetypes.json).',
  editButtons: 'Konfiguracija dugmadi…',
  editFileTypes: 'Tipovi datoteka…',
  editColumns: 'Kolone…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Dugmad: ugrađeno.'
      : `Dugmad: ${n} ${form(n, {
          one: 'izmijenjen skup',
          few: 'izmijenjena skupa',
          other: 'izmijenjenih skupova',
        })}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipovi datoteka: ${n} ${form(n, {
      one: 'kategorija',
      few: 'kategorije',
      other: 'kategorija',
    })}${own ? ' (vaše)' : ' (ugrađeno)'}.`,
  dataIntro:
    'Sva podešavanja u jednoj datoteci: podešavanja, prečice, šeme boja, pretpodešavanja preimenovanja, alatke, dugmad, tipovi datoteka.',
  exportTo: 'Izvezi u fasciklu',
  export: 'Izvezi',
  exported: (path: string) => `Izvezeno u ${path}`,
  importFrom: 'Uvezi datoteku',
  import: 'Uvezi',
  importParts: 'Uvezi',
  parts: {
    settings: 'Podešavanja',
    keymap: 'Prečice',
    themes: 'Šeme boja',
    renamePresets: 'Pretpodešavanja preimenovanja',
    tools: 'Alatke',
    buttons: 'Dugmad',
    fileTypes: 'Tipovi datoteka',
    starter: 'Startni meni',
    fileActions: 'Radnje za dvoklik',
    urlDownload: 'Pretpodešavanja preuzimanja',
    connections: 'Veze sa serverima (bez lozinki)',
  },
  toolsWarning:
    'Alatke, stavke startnog menija i radnje za dvoklik pokreću programe – uvozite ih samo iz datoteke kojoj vjerujete.',
  imported: (parts: string) => `Uvezeno: ${parts}.`,
  importedNothing: 'Ništa nije uvezeno.',
  skipped: (part: string) => `${part}: nedostaje ili nije ispravno u datoteci – preskočeno.`,
  failed: (part: string, path: string) => `${part}: upisivanje nije uspjelo (${path}).`,
  resetAll: 'Resetuj sva podešavanja',
  resetAllConfirm:
    'Vratiti sva podešavanja na podrazumijevane vrijednosti? Prečice, šeme boja i alatke ostaju.',
  resetAllTitle: 'Resetovanje podešavanja',
  resetAllButton: 'Resetuj',
  fileHint: 'Predlažu se fascikla aktivnog panela i datoteka pod kursorom.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name}: učitavanje jezika nije uspjelo – jezik ostaje kako jeste. Ponovo učitajte stranicu ili ponovo pokrenite aplikaciju.`,
    broken: (path: string | null) =>
      path
        ? `Datoteka sa podešavanjima je bila oštećena; koriste se podrazumijevane vrijednosti. Stara datoteka je sačuvana kao ${path}.`
        : 'Datoteka sa podešavanjima je bila oštećena; koriste se podrazumijevane vrijednosti, a izmjene se ne čuvaju u ovoj sesiji.',
    unreadable: (path: string | null) =>
      `Datoteku sa podešavanjima nije bilo moguće pročitati (${path ?? 'settings.json'}); izmjene se ne čuvaju u ovoj sesiji.`,
    newer_version: () =>
      'Datoteka sa podešavanjima potiče iz novije verzije; koristi se, ali se ne zamjenjuje.',
    invalid_value: (key: string | null) =>
      `Podešavanje ${key ?? ''} je imalo neispravnu vrijednost – koristi se podrazumijevana.`,
    unknown_dropped: (key: string | null) =>
      `Nepoznato podešavanje ${key ?? ''} je odbačeno (preveliko).`,
    not_saved: () => 'Podešavanja se ne čuvaju u ovoj sesiji.',
    other: (code: string) => `Podešavanja: ${code}`,
  },
  saveFailed: (msg: string) => `Čuvanje podešavanja nije uspjelo: ${msg}`,
};
