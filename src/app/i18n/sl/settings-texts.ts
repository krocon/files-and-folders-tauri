import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import { formatCount } from '../../shared/format';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts, counted, entries as entryCount } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Nastavitve',
  search: 'Išči po nastavitvah',
  searchPlaceholder: 'Išči po nastavitvah…',
  categories: 'Kategorije',
  results: (n) =>
    counted({
      one: 'nastavitev najdena',
      two: 'nastavitvi najdeni',
      few: 'nastavitve najdene',
      other: 'nastavitev najdenih',
    })(n),
  noResults: 'Ne ustreza nobena nastavitev.',
  resetSection: 'Ponastavi razdelek',
  resetSectionOf: (name) => `Ponastavi razdelek ${name}`,
  close: 'Zapri',
  changed: 'spremenjeno',
  restart: 'Velja ob naslednjem zagonu.',
  newTabs: 'Velja za nove zavihke.',
  cat: {
    general: 'Splošno',
    view: 'Pogled',
    behavior: 'Obnašanje',
    shell: 'Lupina',
    palette: 'Paleta in indeks',
    mcp: 'MCP (agenti UI)',
    keyboard: 'Tipkovnica',
    tools: 'Orodja',
    customize: 'Gumbi in vrste datotek',
    data: 'Podatki',
  },
  items: {
    'general.language': {
      label: 'Jezik',
      help: 'Jezik uporabniškega vmesnika; datumi in številke mu sledijo.',
      keywords: 'locale deutsch english français español polski русский slovenščina jezik',
    },
    'general.startFolder': {
      label: 'Ob zagonu',
      help: 'Kaj prikažeta podokni ob zagonu aplikacije.',
      keywords: 'zagon start mapa seja zavihki domov home',
    },
    'general.checkForUpdates': {
      label: 'Samodejno preverjaj posodobitve',
      help: 'Enkrat na dan pošlje eno zahtevo strežniku GitHub (brez osebnih podatkov) in pokaže obvestilo, ko je objavljena novejša različica.',
      keywords: 'posodobitev update različica izdaja nova github internet omrežje',
    },
    'general.diskAccessHint': {
      label: 'Namig za poln dostop do diska (macOS)',
      help: 'Pokaže namig, dokler macOS še sprašuje za vsako zaščiteno mapo posebej. Namig vodi do stikala v Nastavitvah sistema.',
      keywords:
        'poln dostop disk full disk access dovoljenje zasebnost macos dokumenti dovoli vprašanje',
    },
    'view.sizeFormat': {
      label: 'Velikosti datotek',
      help: 'Dvojiško (1 KB = 1024 bajtov), desetiško (1 kB = 1000 bajtov) ali natančno v bajtih.',
      keywords: 'velikost bajti bytes kb mb enote',
    },
    'view.dateFormat': {
      label: 'Oblika datuma',
      help: 'Kot v vašem jeziku ali leto-mesec-dan z uro (kot v stari različici).',
      keywords: 'datum čas ura iso oblika',
    },
    'view.density': {
      label: 'Višina vrstic',
      help: 'Zgoščeno 24 px, običajno 30 px, razmaknjeno 34 px (kot v stari različici).',
      keywords: 'gostota zgoščeno kompaktno vrstica višina',
    },
    'view.sizeBars': {
      label: 'Črte velikosti v seznamu',
      help: 'Nežna črta za vsako velikostjo, ki raste z desne: največji prikazani element zapolni stolpec, drugi v sorazmerju z njim. Mape so vključene, ko je njihova velikost znana.',
      keywords: 'velikost črta stolpec grafikon razmerje največji',
    },
    'view.downloadRows': {
      label: 'Prikaži prenose kot bodočo datoteko',
      help: 'Medtem ko »Prenos z naslovov URL« zapisuje datoteko, seznam prikazuje eno vrstico z njenim bodočim imenom in napredkom – v ležeči pisavi, ni je mogoče označiti ali uporabiti. Izklopljeno: seznam prikazuje datoteke .part in .ytdl programa yt-dlp takšne, kot so.',
      keywords: 'prenos download url yt-dlp part ytdl napredek črta',
    },
    'view.folderBrackets': {
      label: 'Mape v oklepajih',
      help: 'Prikaže mape kot [Ime] (stara različica).',
      keywords: 'mapa oklepaji ime',
    },
    'view.hideExtension': {
      label: 'Imena brez končnice',
      help: 'Končnica ostane vidna v stolpcu Konč.',
      keywords: 'končnica pripona ime',
    },
    'view.showHidden': {
      label: 'Pokaži skrite datoteke',
      help: 'Privzeto za nove zavihke; preklop (Ctrl+H / ⌘⇧.) spremeni trenutni zavihek.',
      keywords: 'skrite pika datoteke',
    },
    'view.menuBar': {
      label: 'Menijska vrstica',
      help: 'Windows in Linux; brez nje se menijska vrstica pokaže samo med uporabo (Alt+M).',
      keywords: 'meni vrstica',
    },
    'view.dialogKeys': {
      label: 'Bližnjice na gumbih pogovornih oken',
      help: 'Tipka: bližnjica za napisom (⌘D, Enter, Esc). Podčrtana črka: Alt (⌥ na Macu) + podčrtana črka, izbrana iz napisa v trenutnem jeziku; Enter in Esc še naprej delujeta, nepovratni gumbi ohranijo prikaz tipke.',
      keywords: 'pogovorno okno gumb bližnjica tipka podčrtano črka alt',
    },
    'view.columns': {
      label: 'Stolpci seznama datotek',
      help: 'Katere stolpce prikazuje seznam in v kakšnem vrstnem redu, za obe podokni in vse zavihke. Tudi: desni klik na glavo stolpca, meni Pogled → Stolpci. Širine se ohranijo za vsak zavihek posebej.',
      keywords: 'stolpci ustvarjeno dostop dovoljenja atributi vrsta vrstni red skrij pokaži',
    },
    'view.thumbnailSize': {
      label: 'Pogled s sličicami: velikost ploščic',
      help: 'Širina ploščice v slikovnih pikah (64–320) v pogledu s sličicami (Pogled → Sličice).',
      keywords: 'sličice ploščice velikost slike fotografije predogled pogled način',
    },
    'keyboard.layout': {
      label: 'Razporeditev tipkovnice',
      help: 'Oznake tipk v oknu »Bližnjice na tipkovnici«. Samodejno: razporeditev se prepozna po tipkah, ki jih pritiskate. Če so oznake na narisani tipkovnici napačne, tukaj izberite svojo razporeditev.',
      keywords: 'tipkovnica razporeditev qwerty qwertz tipke oznake',
    },
    'keyboard.showMap': {
      label: 'Pokaži tipkovnico v oknu z bližnjicami',
      help: 'Narisana tipkovnica nad seznamom pokaže, kaj naredi posamezna tipka. Potrebno je okno velikosti vsaj 1000 × 700 slikovnih pik.',
      keywords: 'tipkovnica risba prikaz tipke bližnjice',
    },
    'folderMenu.recentOrder': {
      label: 'Nedavne mape v meniju map ▾',
      help: 'Po abecedi (mape istega mesta so skupaj) ali najprej najnovejše.',
      keywords: 'mapa meni nedavno zgodovina vrstni red razvrsti',
    },
    'behavior.deleteToTrash': {
      label: 'Brisanje premakne v koš',
      help: 'Izklopljeno: Izbriši (F8) briše trajno – vedno z vprašanjem.',
      keywords: 'izbriši brisanje koš smeti trajno',
    },
    'behavior.confirmTrash': {
      label: 'Vprašaj pred premikom v koš',
      help: 'Pred trajnim brisanjem je vprašanje vedno prikazano.',
      keywords: 'potrdi vprašanje izbriši koš',
    },
    'behavior.doubleClick': {
      label: 'Dvoklik na datoteko',
      help: 'Mape se vedno odprejo.',
      keywords: 'dvoklik klik miška odpri ogled',
    },
    'behavior.spaceCalcSize': {
      label: 'Preslednica izračuna velikosti map',
      help: 'Če mapo označite s preslednico, se izračuna tudi njena velikost.',
      keywords: 'preslednica označi mapa velikost',
    },
    'behavior.propertiesAutoCount': {
      label: 'Samodejno štetje v Lastnostih',
      help: 'Lastnosti mape takoj preštejejo njene datoteke, podmape in velikost. Izklopljeno: šele po kliku »Izračunaj«.',
      keywords: 'lastnosti mapa velikost preštej datoteke podmape izračunaj samodejno',
    },
    'behavior.rememberFolders': {
      label: 'Zapomni si kazalec in označitve za vsako mapo',
      help: 'Vsak zavihek si zapomni kazalec, označitve in položaj drsenja za zadnjih 50 map, tudi po ponovnem zagonu (folder-memory.json). Ob izklopu se shranjeno pozabi.',
      keywords: 'zapomni kazalec oznake izbor mapa ponovni zagon pomnilnik zgodovina',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Počisti označitve ob menjavi mape',
      help: 'Vstop v mapo – raven višje ali nižje, nazaj/naprej ali nova pot – se začne brez označitev, tudi ko se vrnete. Kazalec in položaj drsenja se še vedno ohranita; ob preklopu zavihkov in ponovnem zagonu označitve ostanejo.',
      keywords: 'počisti odznači oznake izbor krmarjenje mapa gor dol nazaj',
    },
    'diskUsage.sizeMode': {
      label: 'Zasedenost diska: velikosti',
      help: '»Na disku« šteje bloke, ki jih datoteka zasede (redke datoteke in datoteke v oblaku zasedejo malo); »Velikost« je podatek, ki ga sporoči datoteka. Velja za nove preglede.',
      keywords: 'zasedenost disk prostor velikost bloki',
    },
    'diskUsage.crossFilesystems': {
      label: 'Zasedenost diska: preglej tudi druge pogone v mapi',
      help: 'Izklopljeno: pogoni, priklopljeni v pregledani mapi, so prikazani, vendar niso pregledani.',
      keywords: 'zasedenost disk priklop pogon nosilec omrežje datotečni sistem',
    },
    'diskUsage.chart': {
      label: 'Zasedenost diska: grafikon',
      help: 'Obroči pokažejo ravni map, ploščice pa najbolje pokažejo velike datoteke globoko v mapah.',
      keywords: 'zasedenost disk grafikon obroči ploščice sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Spremljaj omrežne pogone s poizvedovanjem',
      help: 'Omrežni pogoni ne sporočajo sprememb; poizvedovanje jih osveži vsakih nekaj sekund (večja obremenitev).',
      keywords: 'spremljanje osveži omrežje nfs smb poizvedovanje polling',
    },
    'shell.enabled': {
      label: 'Vrstica lupine',
      help: 'Ukazna vrstica nad gumbi (Shift+F11). Izvede samo to, kar vnesete in potrdite z Enter.',
      keywords: 'lupina shell ukazna vrstica terminal konzola cmd',
    },
    'shell.loginPath': {
      label: 'Programi iz prijavne lupine',
      help: 'Prebere PATH in jezik iz vaše prijavne lupine, tako da so najdeni programi iz Homebrew, nvm, pnpm ali cargo. »Z .zshrc/.bashrc« prebere tudi interaktivno zagonsko datoteko, v kateri številna orodja razširijo PATH; »Prijavna lupina« prebere samo .zprofile/.bash_profile – takrat PATH nastavite tam.',
      keywords: 'path homebrew brew okolje prijava profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Lupina v sistemu Windows',
      help: 'cmd.exe kot Total Commander ali PowerShell (pwsh, če je nameščen).',
      keywords: 'windows cmd powershell pwsh lupina',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Polje terminala na dnu okna (Mod+J): prave lupine z zavihki. Lupino doseže samo to, kar vnesete tam. Uvoz nastavitev tega stikala nikoli ne spremeni.',
      keywords: 'terminal konzola pty lupina zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Velikost pisave v terminalu',
      help: 'V slikovnih pikah.',
      keywords: 'terminal pisava velikost',
    },
    'terminal.scrollback': {
      label: 'Shranjene vrstice terminala',
      help: 'Koliko vrstic izpisa terminal ohrani za drsenje nazaj in iskanje.',
      keywords: 'terminal drsenje zgodovina vrstice medpomnilnik scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Prenos z naslovov URL)',
      help: 'Polna pot programa yt-dlp. Prazno: poišče se v PATH vaše prijavne lupine in na običajnih mestih (Homebrew …). Aplikacija nikoli ne prenese ali posodobi programa yt-dlp.',
      keywords: 'prenos download url yt-dlp youtube video zvok program pot',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Prenos z naslovov URL)',
      help: 'Polna pot programa ffmpeg (ffprobe mora biti poleg njega). Prazno: poišče se. Potreben je za prenos samo zvoka, vsebnike mp4/mkv in vdelavo.',
      keywords: 'prenos ffmpeg ffprobe združi zvok mp3 program pot',
    },
    'download.jsRuntimePath': {
      label: 'Izvajalno okolje JavaScript (Prenos z naslovov URL)',
      help: 'Polna pot programa deno ali node. Prazno: poišče se (najprej deno). YouTube ga potrebuje.',
      keywords: 'prenos deno node javascript izvajalno okolje youtube program pot',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Polna pot programa exiftool. Prazno: poišče se v PATH vaše prijavne lupine in na običajnih mestih (Homebrew …). Uporablja se samo za branje metapodatkov; aplikacija ga nikoli ne posodobi.',
      keywords: 'metapodatki exif exiftool fotografija glasba oznake program pot',
    },
    'search.recent': {
      label: 'Nedavna iskanja',
      help: 'Zadnjih 10 iskanj se ohrani tudi po ponovnem zagonu.',
      keywords: 'iskanje najdi zgodovina nedavno',
    },
    'search.templates': {
      label: 'Lastne predloge iskanja',
      help: 'Predloge, shranjene v oknu za iskanje (največ 50); posamezne izbrišete tam.',
      keywords: 'iskanje najdi predloga lastno',
    },
    'selectIf.templates': {
      label: 'Lastne predloge »Označi, če«',
      help: 'Predloge, shranjene v oknu »Označi, če…« (največ 50); posamezne izbrišete tam.',
      keywords: 'označi če izberi spremna datoteka predloga lastno',
    },
    'dialogs.recent': {
      label: 'Zadnji vnosi v oknih orodij',
      help: 'Označi, če, Razporedi datoteke, Počisti mape, Ustvari več map in Ustvari kontrolne vsote se odprejo z vrednostmi zadnje izvedbe.',
      keywords: 'zapomni zadnji vnosi pogovorno okno označi razporedi počisti mape predloga',
    },
    'palette.index': {
      label: 'Indeks imen za paleto',
      help: 'Imena, velikosti in datumi elementov v iskalnih mapah; gradi se v ozadju in se sproti posodablja – samo v pomnilniku, nikoli na disku, brez vsebine datotek. Izklopljeno: paleta mape preiskuje neposredno (počasneje).',
      keywords: 'paleta indeks iskanje najdi datoteke vse hitro odpri',
    },
    'palette.roots': {
      label: 'Iskalne mape',
      help: 'Ena mapa na vrstico; prazno = domača mapa. Mape na strežnikih in v arhivih se preiščejo samo, če so navedene tukaj (neposredno, brez indeksa).',
      keywords: 'paleta indeks koren mape iskanje kje',
    },
    'palette.excludes': {
      label: 'Preskočena imena',
      help: 'Imena ali vzorci, ločeni s »;« – takšne datoteke in mape se ne indeksirajo in ne preiskujejo (npr. node_modules; .git; *.tmp).',
      keywords: 'paleta indeks izključi preskoči prezri node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Pomnilnik indeksa (MB)',
      help: 'Zgornja meja indeksa v pomnilniku (približno 50 MB na milijon elementov). Ko je poln, se preostanek preiskuje neposredno.',
      keywords: 'paleta indeks pomnilnik ram omejitev velikost megabajti',
    },
    'palette.includeHidden': {
      label: 'Skriti elementi v paleti',
      help: 'Indeksirajo in najdejo se tudi datoteke s piko in skrite mape.',
      keywords: 'paleta skrite pika datoteke indeks',
    },
    'palette.systemSearch': {
      label: 'Uporabi sistemsko iskanje',
      help: 'Vpraša tudi Spotlight (macOS) ali plocate/locate (Linux); vsak rezultat se preveri. V sistemu Windows ni na voljo.',
      keywords: 'paleta spotlight mdfind locate plocate sistemsko iskanje',
    },
    'palette.maxHits': {
      label: 'Zadetki na poizvedbo',
      help: 'Največ toliko datotek in map na poizvedbo (poraba pomnilnika ostane majhna).',
      keywords: 'paleta zadetki omejitev rezultati število',
    },
    'mcp.enabled': {
      label: 'Dovoli agentom UI delo s to aplikacijo (MCP)',
      help: 'Izklopljeno: nič ne posluša. Vklopljeno: odjemalec MCP v tem računalniku (Claude Desktop, Claude Code) lahko vidi podokni, išče v dovoljenih mapah in predlaga operacije z datotekami – za vsakega novega odjemalca ste vprašani in nič se ne spremeni brez vaše potrditve v tem oknu.',
      keywords: 'mcp model context protocol ai ui agent claude pomočnik vmesnik',
    },
    'mcp.allowContent': {
      label: 'Dovoli vsebino datotek',
      help: 'Agenti smejo brati besedilne datoteke (vsako do 256 KiB) in iskati v datotekah. Izklopljeno: samo imena, velikosti in datumi. Datoteke, ki običajno vsebujejo poverilnice (.ssh, .env …), se nikoli ne preberejo.',
      keywords: 'mcp vsebina branje besedilo zasebnost',
    },
    'mcp.roots': {
      label: 'Mape, ki jih agenti smejo videti',
      help: 'Ena mapa na vrstico; prazno = vaša domača mapa. Vse zunaj njih je zavrnjeno – tudi prek povezave. Mape te aplikacije (nastavitve, povezave) niso nikoli vidne.',
      keywords: 'mcp koren mape obseg dovoljeno',
    },
    'mcp.clients': {
      label: 'Odjemalci, ki so vedno dovoljeni',
      help: 'Imena, pri katerih ste izbrali »Vedno dovoli«, eno na vrstico. Če vrstico izbrišete, dovoljenje prekličete: povezava odjemalca se prekine in znova ste vprašani.',
      keywords: 'mcp odjemalci seznanitev vedno prekliči',
    },
    'imageOverview.tileSize': {
      label: 'Pregled slik: velikost ploščic',
      help: 'Širina ploščice v slikovnih pikah (96–640); tudi z drsnikom, Mod+= / Mod+- in Mod+kolesce miške.',
      keywords: 'pregled slik sličice ploščice velikost slike fotografije',
    },
    'imageOverview.sort': {
      label: 'Pregled slik: vrstni red',
      help: 'Vrstni red slik v pregledu slik (Mod+Shift+I).',
      keywords: 'pregled slik razvrsti vrstni red slike',
    },
    'imageOverview.tree': {
      label: 'Pregled slik: drevo map',
      help: 'Levo od slik prikaže mapo in njene podmape.',
      keywords: 'pregled slik drevo mape',
    },
    'imageOverview.treeWidth': {
      label: 'Pregled slik: širina drevesa',
      help: 'V slikovnih pikah; tudi z vlečenjem roba.',
      keywords: 'pregled slik drevo širina',
    },
    'imageOverview.largeMode': {
      label: 'Pregled slik: veliki prikaz',
      help: 'Kje dvoklik prikaže sliko; F preklopi, medtem ko je prikazana.',
      keywords: 'pregled slik velik prikaz celoten zaslon okno',
    },
  },
  values: {
    auto: 'Samodejno',
    system: 'Sistemski',
    session: 'Obnovi zavihke',
    home: 'Domača mapa',
    binary: 'Dvojiško (KB)',
    decimal: 'Desetiško (kB)',
    bytes: 'Bajti',
    locale: 'Oblika jezika',
    iso: 'llll-mm-dd uu:mm',
    condensed: 'Zgoščeno',
    normal: 'Običajno',
    spacious: 'Razmaknjeno',
    open: 'Odpri s privzeto aplikacijo',
    download: 'Prenesi',
    view: 'Ogled (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Izklopljeno',
    login: 'Prijavna lupina (.zprofile)',
    loginInteractive: 'Prijavna lupina z .zshrc/.bashrc',
    allocated: 'Na disku',
    logical: 'Velikost',
    sunburst: 'Obroči',
    treemap: 'Ploščice',
    alpha: 'Po abecedi',
    recent: 'Najprej najnovejše',
    window: 'V oknu',
    screen: 'Celoten zaslon',
    name: 'Ime',
    date: 'Datum',
    size: 'Velikost',
    keycap: 'Tipka',
    underline: 'Podčrtana črka',
    type: 'Vrsta',
  },
  on: 'Vklopljeno',
  clearRecent: 'Počisti',
  shellIntro: 'Zgodovina lupine je shranjena v shell-history.json v mapi aplikacije (100 ukazov).',
  mcpIntro:
    'MCP omogoča agentu UI delo z zagnano aplikacijo: vidi, kar vidite vi, in predlaga; vi potrdite. Orodja za lupino, odpiranje datotek, gesla ali povezovanje s strežniki ni.',
  mcpSetup:
    'Odjemalca nastavite z ukazom te aplikacije in argumentom --mcp (docs/mcp.md). Povežejo se lahko samo programi vašega uporabniškega računa v tem računalniku.',
  mcpShowLog: 'Povezave in dnevnik…',
  paletteIntro:
    'Paleta ukazov (Mod+Shift+P) najde dejanja, mape in datoteke. Indeks obstaja samo v pomnilniku in izgine, ko se aplikacija konča.',
  indexState: {
    off: 'Indeks je izklopljen.',
    waiting: 'Indeks se bo zagnal čez trenutek.',
    building: 'Indeks se gradi…',
    ready: 'Indeks je pripravljen.',
  },
  indexInfo: (entries, mb, max, ms) =>
    `${entryCount(entries, formatCount(entries))}, ${mb} od ${max} MB, zgrajen v ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  indexFull: 'Omejitev pomnilnika je dosežena: v indeksu niso vsi elementi.',
  indexProblems: (list) => `Izpuščeno (ni uporabna mapa ali vzorec): ${list.join(', ')}`,
  indexWakesDisks:
    'Gradnja indeksa prebere vse mape in zbudi mirujoče diske. Brez indeksa paleta išče sproti in najde manj.',
  indexNotWatching: 'Spremembe se ne spremljajo (preveč map) – indeks se obnovi vsako uro.',
  rebuildIndex: 'Zgradi znova',
  clearIndex: 'Odstrani iz pomnilnika',
  linesPlaceholder: 'Eno na vrstico',
  clearShellHistory: 'Počisti zgodovino lupine',
  shellHistoryCleared: 'Zgodovina lupine je počiščena.',
  recentCount: (n) =>
    counted({
      one: 'iskanje shranjeno',
      two: 'iskanji shranjeni',
      few: 'iskanja shranjena',
      other: 'iskanj shranjenih',
    })(n),
  templateCount: (n) =>
    counted({
      one: 'lastna predloga',
      two: 'lastni predlogi',
      few: 'lastne predloge',
      other: 'lastnih predlog',
    })(n),
  dialogCount: (n) =>
    counted({
      one: 'pogovorno okno shranjeno',
      two: 'pogovorni okni shranjeni',
      few: 'pogovorna okna shranjena',
      other: 'pogovornih oken shranjenih',
    })(n),
  keyboardIntro: 'Bližnjice za posamezna dejanja; vaše spremembe se shranijo v keymap.json.',
  editShortcuts: 'Uredi bližnjice…',
  resetShortcuts: 'Ponastavi vse bližnjice',
  overridden: (n) =>
    counted({
      one: 'dejanje spremenjeno',
      two: 'dejanji spremenjeni',
      few: 'dejanja spremenjena',
      other: 'dejanj spremenjenih',
    })(n),
  conflicts: (n) => (n === 0 ? 'Ni sporov.' : `${conflicts(n)}:`),
  toolsIntro: 'Zunanja orodja se konfigurirajo v tools.json (brez lupine, seznami argumentov).',
  editTools: 'Konfiguracija orodij…',
  toolCount: (n) => counted({ one: 'orodje', two: 'orodji', few: 'orodja', other: 'orodij' })(n),
  customizeIntro:
    'Gumbi spodnje vrstice (buttons.json) in vrste datotek za ikone ter označevanje (filetypes.json).',
  editButtons: 'Konfiguracija gumbov…',
  editFileTypes: 'Vrste datotek…',
  editColumns: 'Stolpci…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Gumbi: vgrajeni.'
      : `Gumbi: ${counted({
          one: 'nabor spremenjen',
          two: 'nabora spremenjena',
          few: 'nabori spremenjeni',
          other: 'naborov spremenjenih',
        })(n)}.`,
  fileTypesInfo: (n, own) =>
    `Vrste datotek: ${counted({
      one: 'kategorija',
      two: 'kategoriji',
      few: 'kategorije',
      other: 'kategorij',
    })(n)}${own ? ' (lastne)' : ' (vgrajene)'}.`,
  dataIntro:
    'Vse nastavitve v eni datoteki: nastavitve, bližnjice, barvne sheme, predloge za preimenovanje, orodja, gumbi, vrste datotek.',
  exportTo: 'Izvozi v mapo',
  export: 'Izvozi',
  exported: (path) => `Izvoženo v ${path}`,
  importFrom: 'Uvozi datoteko',
  import: 'Uvozi',
  importParts: 'Uvozi',
  parts: {
    settings: 'Nastavitve',
    keymap: 'Bližnjice',
    themes: 'Barvne sheme',
    renamePresets: 'Predloge za preimenovanje',
    tools: 'Orodja',
    buttons: 'Gumbi',
    fileTypes: 'Vrste datotek',
    starter: 'Zagonski meni',
    fileActions: 'Dejanja ob dvokliku',
    urlDownload: 'Predloge za prenos',
    connections: 'Povezave s strežniki (brez gesel)',
  },
  toolsWarning:
    'Orodja, vnosi zagonskega menija in dejanja ob dvokliku zaganjajo programe – uvozite jih samo iz datoteke, ki ji zaupate.',
  imported: (parts) => `Uvoženo: ${parts}.`,
  importedNothing: 'Nič ni bilo uvoženo.',
  skipped: (part) => `${part}: v datoteki manjka ali ni veljavno – preskočeno.`,
  failed: (part, path) => `${part}: zapisovanje ni uspelo (${path}).`,
  resetAll: 'Ponastavi vse nastavitve',
  resetAllConfirm:
    'Želite vse nastavitve ponastaviti na privzete vrednosti? Bližnjice, barvne sheme in orodja ostanejo.',
  resetAllTitle: 'Ponastavitev nastavitev',
  resetAllButton: 'Ponastavi',
  fileHint: 'Predlagani sta mapa aktivnega podokna in datoteka pod kazalcem.',
  warnings: {
    language_not_loaded: (name) =>
      `${name}: nalaganje ni uspelo – jezik ostane, kot je. Znova naložite stran ali znova zaženite aplikacijo.`,
    broken: (path) =>
      path
        ? `Datoteka z nastavitvami je bila poškodovana; uporabljene so privzete vrednosti. Stara datoteka je shranjena kot ${path}.`
        : 'Datoteka z nastavitvami je bila poškodovana; uporabljene so privzete vrednosti, spremembe pa se v tej seji ne shranijo.',
    unreadable: (path) =>
      `Datoteke z nastavitvami ni bilo mogoče prebrati (${path ?? 'settings.json'}); spremembe se v tej seji ne shranijo.`,
    newer_version: () =>
      'Datoteka z nastavitvami je iz novejše različice; uporablja se, vendar se ne prepiše.',
    invalid_value: (key) =>
      `Nastavitev ${key ?? ''} je imela neveljavno vrednost – uporabljena je privzeta.`,
    unknown_dropped: (key) => `Neznana nastavitev ${key ?? ''} je bila odstranjena (prevelika).`,
    not_saved: () => 'Nastavitve se v tej seji ne shranijo.',
    other: (code) => `Nastavitve: ${code}`,
  },
  saveFailed: (msg) => `Nastavitev ni bilo mogoče shraniti: ${msg}`,
};
