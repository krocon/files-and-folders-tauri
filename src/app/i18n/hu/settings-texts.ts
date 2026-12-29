import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Beállítások',
  search: 'Beállítások keresése',
  searchPlaceholder: 'Beállítások keresése…',
  categories: 'Kategóriák',
  results: (n: number) => `${n} beállítás található`,
  noResults: 'Nincs megfelelő beállítás.',
  resetSection: 'Szakasz visszaállítása',
  resetSectionOf: (name: string) => `Szakasz visszaállítása: ${name}`,
  close: 'Bezárás',
  changed: 'módosítva',
  restart: 'A következő indításkor lép érvénybe.',
  newTabs: 'Új lapokra érvényes.',
  cat: {
    general: 'Általános',
    view: 'Nézet',
    behavior: 'Működés',
    shell: 'Shell',
    palette: 'Paletta és index',
    mcp: 'MCP (AI-ügynökök)',
    keyboard: 'Billentyűzet',
    tools: 'Eszközök',
    customize: 'Gombok és fájltípusok',
    data: 'Adatok',
  },
  items: {
    'general.language': {
      label: 'Nyelv',
      help: 'A kezelőfelület nyelve; a dátumok és a számok is ezt követik.',
      keywords: 'locale deutsch english français español polski русский magyar nyelv',
    },
    'general.startFolder': {
      label: 'Indításkor',
      help: 'Mit mutasson a két panel az alkalmazás indításakor.',
      keywords: 'indítás mappa munkamenet lapok saját mappa',
    },
    'general.checkForUpdates': {
      label: 'Frissítések automatikus keresése',
      help: 'Naponta egyszer egyetlen kérést küld a GitHubnak (személyes adatok nélkül), és jelzi, ha újabb verzió jelent meg.',
      keywords: 'frissítés verzió kiadás új github internet hálózat',
    },
    'general.diskAccessHint': {
      label: 'Emlékeztető: „Teljes hozzáférés a lemezhez” (macOS)',
      help: 'Emlékeztetőt mutat, amíg a macOS minden védett mappára külön rákérdez. Az emlékeztető a Rendszerbeállítások megfelelő kapcsolójához vezet.',
      keywords:
        'teljes hozzáférés a lemezhez lemezhozzáférés engedély adatvédelem macos dokumentumok engedélyezés kérdés',
    },
    'view.sizeFormat': {
      label: 'Fájlméretek',
      help: 'Bináris (1 KB = 1024 bájt), decimális (1 kB = 1000 bájt) vagy pontos bájtszám.',
      keywords: 'méret bájt kb mb mértékegység',
    },
    'view.dateFormat': {
      label: 'Dátumformátum',
      help: 'A nyelvnek megfelelő, vagy év-hónap-nap idővel (mint a régi verzióban).',
      keywords: 'dátum idő iso formátum',
    },
    'view.density': {
      label: 'Sormagasság',
      help: 'Sűrű: 24 px, normál: 30 px, tágas: 34 px (mint a régi verzióban).',
      keywords: 'sűrűség tömör sűrű sor magasság',
    },
    'view.sizeBars': {
      label: 'Méretsávok a listában',
      help: 'Halvány sáv minden méret mögött, amely jobbról növekszik: a legnagyobb látható elem kitölti az oszlopot, a többi arányosan. A mappák akkor szerepelnek, ha már ismert a méretük.',
      keywords: 'méret sáv sávok diagram grafikon arány legnagyobb oszlop',
    },
    'view.downloadRows': {
      label: 'A letöltések megjelenítése a készülő fájlként',
      help: 'Amíg a „Letöltés URL-címekről” egy fájlt ír, a lista egyetlen sort mutat a leendő nevével és a haladással – dőlt betűvel; nem jelölhető ki és nem használható. Kikapcsolva a lista a yt-dlp .part és .ytdl fájljait mutatja, ahogy vannak.',
      keywords: 'letöltés url yt-dlp part ytdl haladás sáv érkező helyőrző',
    },
    'view.folderBrackets': {
      label: 'Mappák szögletes zárójelben',
      help: 'A mappák megjelenítése így: [Név] (régi verzió).',
      keywords: 'mappa zárójel név',
    },
    'view.hideExtension': {
      label: 'Nevek kiterjesztés nélkül',
      help: 'A kiterjesztés a Kit. oszlopban továbbra is látható.',
      keywords: 'kiterjesztés végződés név',
    },
    'view.showHidden': {
      label: 'Rejtett fájlok megjelenítése',
      help: 'Alapértelmezés új lapokhoz; a kapcsoló (Ctrl+H / ⌘⇧.) az aktuális lapot módosítja.',
      keywords: 'rejtett pontos fájlok',
    },
    'view.menuBar': {
      label: 'Menüsor',
      help: 'Windows és Linux; nélküle a menüsor csak használat közben jelenik meg (Alt+M).',
      keywords: 'menü sor menüsor',
    },
    'view.dialogKeys': {
      label: 'Gyorsbillentyűk a párbeszédablakok gombjain',
      help: 'Billentyűsapka: a gyorsbillentyű a felirat után (⌘D, Enter, Esc). Aláhúzott betű: Alt (Macen ⌥) + az aláhúzott betű, amelyet a program az aktuális nyelvű feliratból választ; az Enter és az Esc továbbra is működik, a visszavonhatatlan gombok megtartják a billentyűsapkájukat.',
      keywords: 'párbeszédablak gomb gyorsbillentyű billentyű aláhúzás alt billentyűsapka',
    },
    'view.columns': {
      label: 'A fájllista oszlopai',
      help: 'Mely oszlopokat és milyen sorrendben mutatja a lista, mindkét panelen és minden lapon. Így is elérhető: jobb kattintás az oszlopfejlécen, Nézet → Oszlopok menü. A szélességek laponként tárolódnak.',
      keywords:
        'oszlopok létrehozva hozzáférés jogosultságok attribútumok típus sorrend elrejtés megjelenítés',
    },
    'view.thumbnailSize': {
      label: 'Miniatűr nézet: csempeméret',
      help: 'Egy csempe szélessége képpontban (64–320) egy lap miniatűr nézetében (Nézet → Miniatűr nézet).',
      keywords: 'miniatűrök csempék méret képek fényképek előnézet nézet mód',
    },
    'keyboard.layout': {
      label: 'Billentyűzetkiosztás',
      help: 'A billentyűk feliratai a „Gyorsbillentyűk” párbeszédablakban. Automatikus: a program a leütött billentyűkből ismeri fel. Ha a kirajzolt billentyűzeten nem a megfelelő feliratok láthatók, itt válassza ki a saját kiosztását.',
      keywords: 'billentyűzet kiosztás qwerty qwertz billentyűk feliratok',
    },
    'keyboard.showMap': {
      label: 'Billentyűzet megjelenítése a gyorsbillentyűk párbeszédablakában',
      help: 'A lista fölött kirajzolt billentyűzet megmutatja, melyik billentyű mit csinál. Legalább 1000 × 700 képpontos ablak kell hozzá.',
      keywords: 'billentyűzet rajz térkép billentyűk gyorsbillentyűk',
    },
    'folderMenu.recentOrder': {
      label: 'Legutóbbi mappák a mappamenüben ▾',
      help: 'Betűrendben (az azonos helyen lévő mappák egymás mellett állnak), vagy a legutóbbi elöl.',
      keywords: 'mappa menü legutóbbi előzmények sorrend rendezés',
    },
    'behavior.deleteToTrash': {
      label: 'A törlés a Kukába helyez',
      help: 'Kikapcsolva: a Törlés (F8) véglegesen töröl – mindig rákérdezéssel.',
      keywords: 'törlés kuka lomtár véglegesen',
    },
    'behavior.confirmTrash': {
      label: 'Rákérdezés a Kukába helyezés előtt',
      help: 'A végleges törlés mindig rákérdez.',
      keywords: 'megerősítés kérdés törlés kuka lomtár',
    },
    'behavior.doubleClick': {
      label: 'Dupla kattintás egy fájlon',
      help: 'A mappák mindig megnyílnak.',
      keywords: 'dupla kattintás egér megnyitás megtekintés',
    },
    'behavior.spaceCalcSize': {
      label: 'A Szóköz kiszámítja a mappaméretet',
      help: 'Ha egy mappát a Szóközzel jelöl ki, a program a méretét is kiszámítja.',
      keywords: 'szóköz kijelölés mappa méret',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatikus számlálás a Tulajdonságokban',
      help: 'Egy mappa tulajdonságai azonnal megszámolják a fájljait, az almappáit és a méretét. Kikapcsolva: csak a „Kiszámítás” gombra.',
      keywords: 'tulajdonságok mappa méret számlálás fájlok almappák kiszámítás automatikus',
    },
    'behavior.rememberFolders': {
      label: 'A kurzor és a kijelölés megjegyzése mappánként',
      help: 'Minden lap megjegyzi az utolsó 50 mappájának kurzorát, kijelölését és görgetési helyzetét, újraindítás után is (folder-memory.json). A kikapcsolás törli a megjegyzett adatokat.',
      keywords: 'megjegyzés kurzor kijelölés mappa újraindítás memória előzmények',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'A kijelölés megszüntetése mappaváltáskor',
      help: 'Egy mappába lépve – egy szinttel feljebb vagy lejjebb, vissza/előre vagy új útvonalra – nincs kijelölés, akkor sem, ha visszatér. A kurzor és a görgetési helyzet megmarad; lapváltáskor és újraindításkor a kijelölés is.',
      keywords: 'kijelölés megszüntetése törlése navigáció mappa fel le vissza',
    },
    'diskUsage.sizeMode': {
      label: 'Lemezhasználat: méretek',
      help: 'A „Lemezen” a fájl által elfoglalt blokkokat számolja (a ritka és a felhőben tárolt fájlok keveset foglalnak); a „Méret” az, amit a fájl jelez. Új felmérésekre érvényes.',
      keywords: 'lemezhasználat hely foglalt logikai méret blokkok',
    },
    'diskUsage.crossFilesystems': {
      label: 'Lemezhasználat: az alatta lévő más meghajtók felmérése',
      help: 'Kikapcsolva: a felmért mappába csatolt meghajtók láthatók, de nincsenek felmérve.',
      keywords: 'lemezhasználat csatolás meghajtó kötet hálózat fájlrendszer',
    },
    'diskUsage.chart': {
      label: 'Lemezhasználat: diagram',
      help: 'A gyűrűk a mappaszinteket mutatják, a csempék a mélyen lévő nagy fájlokat teszik a legjobban láthatóvá.',
      keywords: 'lemezhasználat diagram sunburst treemap gyűrűk csempék',
    },
    'watch.pollNetwork': {
      label: 'Hálózati meghajtók figyelése lekérdezéssel',
      help: 'A hálózati meghajtók nem küldenek változási eseményeket; a lekérdezés néhány másodpercenként frissíti őket (nagyobb terhelés).',
      keywords: 'figyelés frissítés hálózat nfs smb lekérdezés',
    },
    'shell.enabled': {
      label: 'Shell sáv',
      help: 'A parancssor a gombok felett (Shift+F11). Csak azt futtatja, amit Ön beír és az Enter billentyűvel megerősít.',
      keywords: 'shell parancssor terminál konzol cmd parancs',
    },
    'shell.loginPath': {
      label: 'Programok a bejelentkezési shellből',
      help: 'Beolvassa a PATH változót és a nyelvet a bejelentkezési shellből, így a Homebrew, nvm, pnpm vagy cargo programjai is megtalálhatók. A „.zshrc/.bashrc fájllal” az interaktív indítófájlt is beolvassa, ahol sok eszköz bővíti a PATH változót; a „Bejelentkezési shell” csak a .zprofile/.bash_profile fájlt olvassa – ekkor ott állítsa be a PATH változót.',
      keywords: 'path homebrew brew környezet bejelentkezés profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell Windowson',
      help: 'cmd.exe, mint a Total Commanderben, vagy PowerShell (pwsh, ha telepítve van).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminál',
      help: 'A terminál az ablak alján (Mod+J): valódi shellek lapokkal. Csak az jut el a shellhez, amit ott begépel. A beállítások importálása ezt a kapcsolót soha nem módosítja.',
      keywords: 'terminál konzol pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'A terminál betűmérete',
      help: 'Képpontban.',
      keywords: 'terminál betű méret',
    },
    'terminal.scrollback': {
      label: 'A terminál visszagörgethető sorai',
      help: 'Hány sornyi kimenetet őriz meg a terminál a visszagörgetéshez és a kereséshez.',
      keywords: 'terminál visszagörgetés előzmények sorok puffer',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Letöltés URL-címekről)',
      help: 'A yt-dlp program teljes útvonala. Üresen: a program a bejelentkezési shell PATH változójában és a szokásos helyeken keresi (Homebrew …). Az alkalmazás soha nem tölti le és nem frissíti a yt-dlp programot.',
      keywords: 'letöltés url yt-dlp youtube videó hang program útvonal',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Letöltés URL-címekről)',
      help: 'Az ffmpeg teljes útvonala (az ffprobe programnak mellette kell lennie). Üresen: automatikus keresés. A csak hang, az mp4/mkv tároló és a beágyazás használatához szükséges.',
      keywords: 'letöltés ffmpeg ffprobe egyesítés hang mp3 program útvonal',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-futtatókörnyezet (Letöltés URL-címekről)',
      help: 'A deno vagy a node teljes útvonala. Üresen: automatikus keresés (először a deno). A YouTube-hoz szükséges.',
      keywords: 'letöltés deno node javascript futtatókörnyezet youtube program útvonal',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool program',
      help: 'Az exiftool program teljes útvonala. Üresen: a program a bejelentkezési shell PATH változójában és a szokásos helyeken keresi (Homebrew …). Csak metaadatok olvasására szolgál; az alkalmazás soha nem frissíti.',
      keywords: 'metaadatok exif exiftool fénykép zene címkék program útvonal',
    },
    'search.recent': {
      label: 'Legutóbbi keresések',
      help: 'Az utolsó 10 keresés újraindítás után is megmarad.',
      keywords: 'keresés előzmények legutóbbi',
    },
    'search.templates': {
      label: 'Saját keresési sablonok',
      help: 'A keresés párbeszédablakában mentett sablonok (legfeljebb 50); egyenként ott törölhetők.',
      keywords: 'keresés sablon előbeállítás saját',
    },
    'selectIf.templates': {
      label: 'Saját sablonok a feltételes kijelöléshez',
      help: 'A „Feltételes kijelölés…” párbeszédablakában mentett sablonok (legfeljebb 50); egyenként ott törölhetők.',
      keywords: 'feltételes kijelölés társfájl sablon előbeállítás saját',
    },
    'dialogs.recent': {
      label: 'Az eszközök párbeszédablakainak utolsó bevitelei',
      help: 'A Feltételes kijelölés, a Fájlok csoportosítása, a Mappák takarítása, a Több mappa létrehozása és az Ellenőrzőösszegek létrehozása a legutóbbi futtatás értékeivel nyílik meg.',
      keywords:
        'megjegyzés utolsó bevitel párbeszédablak feltételes kijelölés csoportosítás takarítás mappák sablon',
    },
    'palette.index': {
      label: 'Névindex a palettához',
      help: 'A keresési mappák alatti elemek nevei, méretei és dátumai; a háttérben épül fel és frissen marad – csak a memóriában, soha nem a lemezen, fájltartalmak nélkül. Kikapcsolva: a paletta közvetlenül a mappákban keres (lassabb).',
      keywords: 'paletta index keresés fájlok minden gyors megnyitás',
    },
    'palette.roots': {
      label: 'Keresési mappák',
      help: 'Soronként egy mappa; üres = a saját mappa. A kiszolgálók és az archívumok mappáiban csak akkor keres, ha itt szerepelnek (közvetlenül, index nélkül).',
      keywords: 'paletta index gyökerek mappák keresés hol',
    },
    'palette.excludes': {
      label: 'Kihagyott nevek',
      help: 'Nevek vagy minták „;” jellel elválasztva – az ilyen fájlok és mappák nem kerülnek az indexbe, és a keresés is kihagyja őket (pl. node_modules; .git; *.tmp).',
      keywords: 'paletta index kizárás kihagyás node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Az index memóriája (MB)',
      help: 'Az index felső határa a memóriában (nagyjából 50 MB egymillió elemenként). Ha megtelt, a többiben közvetlen a keresés.',
      keywords: 'paletta index memória ram határ méret megabájt',
    },
    'palette.includeHidden': {
      label: 'Rejtett elemek a palettán',
      help: 'A ponttal kezdődő fájlok és a rejtett mappák is bekerülnek az indexbe és a találatok közé.',
      keywords: 'paletta rejtett pontos fájlok index',
    },
    'palette.systemSearch': {
      label: 'A rendszerkeresés használata',
      help: 'A Spotlightot (macOS) vagy a plocate/locate programot (Linux) is megkérdezi; minden eredményt ellenőriz. Windowson nem érhető el.',
      keywords: 'paletta spotlight mdfind locate plocate rendszer keresés',
    },
    'palette.maxHits': {
      label: 'Találatok keresésenként',
      help: 'Legfeljebb ennyi fájl és mappa keresésenként (így a keresések kevés memóriát használnak).',
      keywords: 'paletta találatok határ eredmények szám',
    },
    'mcp.enabled': {
      label: 'AI-ügynökök együttműködhetnek ezzel az alkalmazással (MCP)',
      help: 'Kikapcsolva: semmi sem figyel. Bekapcsolva: egy ezen a számítógépen futó MCP-kliens (Claude Desktop, Claude Code) láthatja a paneleket, kereshet az engedélyezett mappákban, és fájlműveleteket javasolhat – minden új kliensnél kérdés jelenik meg, és az Ön ebben az ablakban adott megerősítése nélkül semmi sem változik.',
      keywords: 'mcp model context protocol ai ügynök claude asszisztens felület socket',
    },
    'mcp.allowContent': {
      label: 'Fájltartalmak engedélyezése',
      help: 'Az ügynökök olvashatnak szövegfájlokat (egyenként legfeljebb 256 KiB), és kereshetnek a fájlok tartalmában. Kikapcsolva: csak nevek, méretek és dátumok. A rendszerint bejelentkezési adatokat tartalmazó fájlok (.ssh, .env …) soha nem olvashatók.',
      keywords: 'mcp tartalom olvasás szöveg adatvédelem',
    },
    'mcp.roots': {
      label: 'Az ügynökök által látható mappák',
      help: 'Soronként egy mappa; üres = a saját mappája. Minden ezen kívüli hozzáférés el van utasítva – hivatkozáson keresztül is. Ennek az alkalmazásnak a mappái (beállítások, kapcsolatok) soha nem láthatók.',
      keywords: 'mcp gyökerek mappák hatókör engedélyezett',
    },
    'mcp.clients': {
      label: 'Mindig engedélyezett kliensek',
      help: 'Azok a nevek, amelyeknél az „Engedélyezés mindig” választ adta, soronként egy. Egy sor törlésével visszavonhatja: a kliens kapcsolata megszakad, és legközelebb újra kérdés jelenik meg.',
      keywords: 'mcp kliensek párosítás mindig visszavonás',
    },
    'imageOverview.tileSize': {
      label: 'Képáttekintés: csempeméret',
      help: 'Egy csempe szélessége képpontban (96–640); a csúszkával, a Mod+= / Mod+- billentyűkkel és a Mod+egérgörgővel is állítható.',
      keywords: 'képáttekintés miniatűrök csempék méret képek fényképek',
    },
    'imageOverview.sort': {
      label: 'Képáttekintés: sorrend',
      help: 'A képek sorrendje a képáttekintésben (Mod+Shift+I).',
      keywords: 'képáttekintés rendezés sorrend képek',
    },
    'imageOverview.tree': {
      label: 'Képáttekintés: mappafa',
      help: 'A képek bal oldalán megjeleníti a mappát és az almappáit.',
      keywords: 'képáttekintés fa mappák',
    },
    'imageOverview.treeWidth': {
      label: 'Képáttekintés: a fa szélessége',
      help: 'Képpontban; a szélének húzásával is állítható.',
      keywords: 'képáttekintés fa szélesség',
    },
    'imageOverview.largeMode': {
      label: 'Képáttekintés: nagy nézet',
      help: 'Hol jelenjen meg egy kép dupla kattintásra; megjelenítés közben az F billentyű vált.',
      keywords: 'képáttekintés nagy nézet teljes képernyő ablak',
    },
  },
  values: {
    auto: 'Automatikus',
    system: 'Rendszer',
    session: 'Lapok visszaállítása',
    home: 'Saját mappa',
    binary: 'Bináris (KB)',
    decimal: 'Decimális (kB)',
    bytes: 'Bájt',
    locale: 'A nyelv formátuma',
    iso: 'éééé-hh-nn óó:pp',
    condensed: 'Sűrű',
    normal: 'Normál',
    spacious: 'Tágas',
    open: 'Megnyitás az alapértelmezett alkalmazással',
    download: 'Letöltés',
    view: 'Megtekintés (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Ki',
    login: 'Bejelentkezési shell (.zprofile)',
    loginInteractive: 'Bejelentkezési shell .zshrc/.bashrc fájllal',
    allocated: 'Lemezen',
    logical: 'Méret',
    sunburst: 'Gyűrűk',
    treemap: 'Csempék',
    alpha: 'Betűrendben',
    recent: 'A legutóbbi elöl',
    window: 'Az ablakban',
    screen: 'Teljes képernyő',
    name: 'Név',
    date: 'Dátum',
    size: 'Méret',
    keycap: 'Billentyűsapka',
    underline: 'Aláhúzott betű',
    type: 'Típus',
  } as Readonly<Record<string, string>>,
  on: 'Be',
  clearRecent: 'Törlés',
  shellIntro:
    'A shell előzményei az alkalmazás mappájában, a shell-history.json fájlban tárolódnak (100 parancs).',
  mcpIntro:
    'Az MCP segítségével egy AI-ügynök a futó alkalmazással dolgozhat: azt látja, amit Ön, és javaslatokat tesz; Ön erősíti meg őket. Nincs eszköz a shellhez, fájlok megnyitásához, jelszavakhoz vagy kiszolgálókhoz való kapcsolódáshoz.',
  mcpSetup:
    'A klienst ennek az alkalmazásnak a parancsával és a --mcp argumentummal állítsa be (docs/mcp.md). Csak ezen a számítógépen, az Ön felhasználói fiókjában futó programok kapcsolódhatnak.',
  mcpShowLog: 'Kapcsolatok és napló…',
  paletteIntro:
    'A Parancspaletta (Mod+Shift+P) műveleteket, mappákat és fájlokat talál meg. Az index csak a memóriában létezik, és az alkalmazással együtt megszűnik.',
  indexState: {
    off: 'Az index ki van kapcsolva.',
    waiting: 'Az index egy pillanat múlva elindul.',
    building: 'Az index készül…',
    ready: 'Az index elkészült.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('hu-HU')} elem, ${mb} / ${max} MB, elkészült ennyi idő alatt: ${(ms / 1000).toLocaleString('hu-HU', { maximumFractionDigits: 1 })} mp`,
  indexFull: 'Memóriahatár elérve: nem minden elem szerepel az indexben.',
  indexProblems: (list: readonly string[]) =>
    `Kihagyva (nem használható mappa vagy minta): ${list.join(', ')}`,
  indexWakesDisks:
    'Az index felépítése minden mappát beolvas, és felébreszti az alvó lemezeket. Nélküle a paletta közvetlenül keres, és kevesebbet talál.',
  indexNotWatching:
    'A változások figyelése nem lehetséges (túl sok mappa) – az index óránként megújul.',
  rebuildIndex: 'Újbóli felépítés',
  clearIndex: 'Eltávolítás a memóriából',
  linesPlaceholder: 'Soronként egy',
  clearShellHistory: 'Shell-előzmények törlése',
  shellHistoryCleared: 'A shell előzményei törölve.',
  recentCount: (n: number) => `${n} megjegyzett keresés`,
  templateCount: (n: number) => `${n} saját sablon`,
  dialogCount: (n: number) => `${n} megjegyzett párbeszédablak`,
  keyboardIntro: 'Gyorsbillentyűk műveletenként; a módosításai a keymap.json fájlban tárolódnak.',
  editShortcuts: 'Gyorsbillentyűk szerkesztése…',
  resetShortcuts: 'Összes gyorsbillentyű visszaállítása',
  overridden: (n: number) => `${n} művelet módosítva`,
  conflicts: (n: number) => (n === 0 ? 'Nincs ütközés.' : `${n} ütközés:`),
  toolsIntro:
    'A külső eszközök a tools.json fájlban állíthatók be (shell nélkül, argumentumlistákkal).',
  editTools: 'Eszközök beállítása…',
  toolCount: (n: number) => `${n} eszköz`,
  customizeIntro:
    'Az alsó sáv gombjai (buttons.json), valamint a fájltípusok az ikonokhoz és a kijelöléshez (filetypes.json).',
  editButtons: 'Gombok beállítása…',
  editFileTypes: 'Fájltípusok…',
  editColumns: 'Oszlopok…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Gombok: beépített.' : `Gombok: ${n} készlet módosítva.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Fájltípusok: ${n} kategória${own ? ' (saját)' : ' (beépített)'}.`,
  dataIntro:
    'Minden beállítás egyetlen fájlban: beállítások, gyorsbillentyűk, színsémák, átnevezési előbeállítások, eszközök, gombok, fájltípusok.',
  exportTo: 'Exportálás mappába',
  export: 'Exportálás',
  exported: (path: string) => `Exportálva ide: ${path}`,
  importFrom: 'Importálandó fájl',
  import: 'Importálás',
  importParts: 'Importálás',
  parts: {
    settings: 'Beállítások',
    keymap: 'Gyorsbillentyűk',
    themes: 'Színsémák',
    renamePresets: 'Átnevezési előbeállítások',
    tools: 'Eszközök',
    buttons: 'Gombok',
    fileTypes: 'Fájltípusok',
    starter: 'Start menü',
    fileActions: 'Dupla kattintás műveletei',
    urlDownload: 'Letöltési előbeállítások',
    connections: 'Kiszolgálókapcsolatok (jelszavak nélkül)',
  },
  toolsWarning:
    'Az eszközök, a Start menü bejegyzései és a dupla kattintás műveletei programokat indítanak – csak megbízható fájlból importálja őket.',
  imported: (parts: string) => `Importálva: ${parts}.`,
  importedNothing: 'Semmi sem lett importálva.',
  skipped: (part: string) => `${part}: hiányzik a fájlból vagy érvénytelen – kihagyva.`,
  failed: (part: string, path: string) => `${part}: nem sikerült kiírni (${path}).`,
  resetAll: 'Összes beállítás visszaállítása',
  resetAllConfirm:
    'Visszaállítja az összes beállítást az alapértelmezésre? A gyorsbillentyűk, a színsémák és az eszközök megmaradnak.',
  resetAllTitle: 'Beállítások visszaállítása',
  resetAllButton: 'Visszaállítás',
  fileHint: 'A program az aktív panel mappáját és a kurzornál lévő fájlt ajánlja fel.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Nem sikerült betölteni ezt a nyelvet: ${name} – a nyelv változatlan marad. Töltse be újra az oldalt, vagy indítsa újra az alkalmazást.`,
    broken: (path: string | null) =>
      path
        ? `A beállításfájl sérült; az alapértelmezések érvényesek. A régi fájl ezen a néven maradt meg: ${path}.`
        : 'A beállításfájl sérült; az alapértelmezések érvényesek, és ebben a munkamenetben a módosítások nem kerülnek mentésre.',
    unreadable: (path: string | null) =>
      `A beállításfájl nem olvasható (${path ?? 'settings.json'}); ebben a munkamenetben a módosítások nem kerülnek mentésre.`,
    newer_version: () =>
      'A beállításfájl újabb verzióból származik; a program használja, de nem írja felül.',
    invalid_value: (key: string | null) =>
      `Érvénytelen érték ennél a beállításnál: ${key ?? ''} – az alapértelmezés érvényes.`,
    unknown_dropped: (key: string | null) =>
      `Ismeretlen beállítás elvetve: ${key ?? ''} (túl nagy).`,
    not_saved: () => 'Ebben a munkamenetben a beállítások nem kerülnek mentésre.',
    other: (code: string) => `Beállítások: ${code}`,
  },
  saveFailed: (msg: string) => `A beállításokat nem sikerült menteni: ${msg}`,
};
