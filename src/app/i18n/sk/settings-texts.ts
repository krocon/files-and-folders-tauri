import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, form } from './words';

/** Texts of the settings dialog (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Nastavenia',
  search: 'Hľadať v nastaveniach',
  searchPlaceholder: 'Hľadať v nastaveniach…',
  categories: 'Kategórie',
  results: (n: number) =>
    form(n, {
      one: `Nájdené ${n} nastavenie`,
      few: `Nájdené ${n} nastavenia`,
      other: `Nájdených ${n} nastavení`,
    }),
  noResults: 'Nezodpovedá žiadne nastavenie.',
  resetSection: 'Obnoviť sekciu',
  resetSectionOf: (name: string) => `Obnoviť sekciu ${name}`,
  close: 'Zavrieť',
  changed: 'zmenené',
  restart: 'Prejaví sa pri ďalšom spustení.',
  newTabs: 'Platí pre nové karty.',
  cat: {
    general: 'Všeobecné',
    view: 'Zobrazenie',
    behavior: 'Správanie',
    shell: 'Shell',
    palette: 'Paleta a index',
    mcp: 'MCP (agenti AI)',
    keyboard: 'Klávesnica',
    tools: 'Nástroje',
    customize: 'Tlačidlá a typy súborov',
    data: 'Údaje',
  },
  items: {
    'general.language': {
      label: 'Jazyk',
      help: 'Jazyk používateľského rozhrania; riadia sa ním aj dátumy a čísla.',
      keywords: 'jazyk lokalizácia language locale deutsch english slovenčina polski русский',
    },
    'general.startFolder': {
      label: 'Pri spustení',
      help: 'Čo oba panely zobrazia pri spustení aplikácie.',
      keywords: 'štart spustenie priečinok relácia karty domov session home',
    },
    'general.checkForUpdates': {
      label: 'Automaticky vyhľadávať aktualizácie',
      help: 'Raz denne odošle jednu požiadavku na GitHub (žiadne osobné údaje) a zobrazí upozornenie, keď je zverejnená novšia verzia.',
      keywords: 'aktualizácia verzia vydanie nová github internet sieť update',
    },
    'general.diskAccessHint': {
      label: 'Upozornenie na plný prístup k disku (macOS)',
      help: 'Zobrazuje upozornenie, kým sa macOS pýta na každý chránený priečinok osobitne. Upozornenie vedie k prepínaču v Systémových nastaveniach.',
      keywords:
        'plný prístup disk oprávnenie súkromie macos dokumenty povoliť otázka full disk access',
    },
    'view.sizeFormat': {
      label: 'Veľkosti súborov',
      help: 'Binárne (1 KB = 1024 bajtov), desiatkovo (1 kB = 1000 bajtov) alebo presné bajty.',
      keywords: 'veľkosť bajty kb mb jednotky',
    },
    'view.dateFormat': {
      label: 'Formát dátumu',
      help: 'Podľa vášho jazyka alebo rok-mesiac-deň s časom (ako v starej verzii).',
      keywords: 'dátum čas iso formát',
    },
    'view.density': {
      label: 'Výška riadkov',
      help: 'Zhustená 24 px, normálna 30 px, vzdušná 34 px (ako v starej verzii).',
      keywords: 'hustota kompaktné zhustené riadok výška',
    },
    'view.sizeBars': {
      label: 'Pruhy veľkosti v zozname',
      help: 'Jemný pruh za každou veľkosťou, rastúci sprava: najväčšia zobrazená položka vyplní stĺpec, ostatné pomerne. Priečinky sa zapoja, keď je ich veľkosť známa.',
      keywords: 'veľkosť pruh pruhy graf pomer najväčší stĺpec',
    },
    'view.downloadRows': {
      label: 'Zobrazovať sťahovanie ako výsledný súbor',
      help: 'Kým „Stiahnuť z adries URL“ zapisuje súbor, zoznam zobrazuje jeden riadok s jeho budúcim názvom a priebehom – kurzívou, nemožno ho označiť ani použiť. Vypnuté: zoznam zobrazuje súbory .part a .ytdl programu yt-dlp tak, ako sú.',
      keywords: 'sťahovanie url yt-dlp part ytdl priebeh pruh zástupný riadok download',
    },
    'view.folderBrackets': {
      label: 'Priečinky v zátvorkách',
      help: 'Zobrazuje priečinky ako [Názov] (stará verzia).',
      keywords: 'priečinok zátvorky názov',
    },
    'view.hideExtension': {
      label: 'Názvy bez prípony',
      help: 'Prípona zostane viditeľná v stĺpci Príp.',
      keywords: 'prípona koncovka názov',
    },
    'view.showHidden': {
      label: 'Zobraziť skryté súbory',
      help: 'Predvolené pre nové karty; prepínač (Ctrl+H / ⌘⇧.) mení aktuálnu kartu.',
      keywords: 'skryté bodka súbory hidden',
    },
    'view.menuBar': {
      label: 'Panel s ponukami',
      help: 'Windows a Linux; ak je vypnutý, panel s ponukami sa zobrazí iba počas používania (Alt+M).',
      keywords: 'ponuka panel menu',
    },
    'view.dialogKeys': {
      label: 'Skratky na tlačidlách dialógových okien',
      help: 'Kláves: skratka za popisom (⌘D, Enter, Esc). Podčiarknuté písmeno: Alt (⌥ na Macu) + podčiarknuté písmeno vybrané z popisu v aktuálnom jazyku; Enter a Esc fungujú ďalej, nezvratné tlačidlá si ponechajú zobrazený kláves.',
      keywords: 'dialóg tlačidlo skratka kláves podčiarknuté alt',
    },
    'view.columns': {
      label: 'Stĺpce zoznamu súborov',
      help: 'Ktoré stĺpce zoznam zobrazuje a v akom poradí, pre oba panely a všetky karty. Aj takto: kliknutie pravým tlačidlom na hlavičku stĺpca, ponuka Zobrazenie → Stĺpce. Šírky sa uchovávajú pre každú kartu.',
      keywords: 'stĺpce vytvorené prístup oprávnenia atribúty typ poradie skryť zobraziť',
    },
    'view.thumbnailSize': {
      label: 'Zobrazenie miniatúr: veľkosť dlaždíc',
      help: 'Šírka dlaždice v pixeloch (64–320) v zobrazení miniatúr na karte (Zobrazenie → Zobrazenie miniatúr).',
      keywords: 'miniatúry dlaždice veľkosť obrázky fotografie náhľad zobrazenie',
    },
    'keyboard.layout': {
      label: 'Rozloženie klávesnice',
      help: 'Popisy klávesov v okne „Klávesové skratky“. Automaticky: rozloženie sa rozpozná podľa stlačených klávesov. Ak popisy na nakreslenej klávesnici nesedia, vyberte tu svoje rozloženie.',
      keywords: 'klávesnica rozloženie qwerty qwertz klávesy popisy',
    },
    'keyboard.showMap': {
      label: 'Zobraziť klávesnicu v okne skratiek',
      help: 'Nakreslená klávesnica nad zoznamom ukazuje, čo ktorý kláves robí. Vyžaduje okno s veľkosťou aspoň 1000 × 700 pixelov.',
      keywords: 'klávesnica kresba mapa klávesy skratky',
    },
    'folderMenu.recentOrder': {
      label: 'Nedávne priečinky v ponuke priečinkov ▾',
      help: 'Podľa abecedy (priečinky z toho istého miesta sú pri sebe) alebo najnovšie ako prvé.',
      keywords: 'priečinok ponuka nedávne história poradie zoradenie',
    },
    'behavior.deleteToTrash': {
      label: 'Odstránenie presúva do koša',
      help: 'Vypnuté: Odstrániť (F8) odstraňuje natrvalo – vždy s otázkou.',
      keywords: 'odstrániť vymazať zmazať kôš natrvalo',
    },
    'behavior.confirmTrash': {
      label: 'Opýtať sa pred presunutím do koša',
      help: 'Pri odstránení natrvalo sa aplikácia opýta vždy.',
      keywords: 'potvrdiť otázka odstrániť kôš',
    },
    'behavior.doubleClick': {
      label: 'Dvojité kliknutie na súbor',
      help: 'Priečinky sa vždy otvoria.',
      keywords: 'dvojité kliknutie myš otvoriť zobraziť dvojklik',
    },
    'behavior.spaceCalcSize': {
      label: 'Medzerník počíta veľkosti priečinkov',
      help: 'Označenie priečinka medzerníkom zároveň vypočíta jeho veľkosť.',
      keywords: 'medzerník označiť priečinok veľkosť',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automaticky počítať vo Vlastnostiach',
      help: 'Vlastnosti priečinka hneď spočítajú jeho súbory, podpriečinky a veľkosť. Vypnuté: až po stlačení „Vypočítať“.',
      keywords: 'vlastnosti priečinok veľkosť počet súbory podpriečinky vypočítať automaticky',
    },
    'behavior.rememberFolders': {
      label: 'Pamätať si kurzor a označenia pre každý priečinok',
      help: 'Každá karta si pamätá kurzor, označenia a pozíciu posunu svojich posledných 50 priečinkov, aj po reštartovaní (folder-memory.json). Vypnutím sa uložené údaje zabudnú.',
      keywords: 'pamätať kurzor označenia výber priečinok reštart pamäť história',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Zrušiť označenia pri zmene priečinka',
      help: 'Vstup do priečinka – o úroveň vyššie či nižšie, späť/dopredu alebo na novú cestu – sa začína bez označení, aj keď sa vrátite. Kurzor a pozícia posunu sa pamätajú ďalej; prepnutie karty a reštart označenia zachovajú.',
      keywords: 'zrušiť označenia výber prechod priečinok hore dole späť',
    },
    'diskUsage.sizeMode': {
      label: 'Využitie disku: veľkosti',
      help: 'Na disku počíta bloky, ktoré súbor zaberá (riedke a cloudové súbory zaberajú málo); veľkosť je to, čo súbor uvádza. Platí pre nové analýzy.',
      keywords: 'využitie disku miesto pridelené logická veľkosť bloky',
    },
    'diskUsage.crossFilesystems': {
      label: 'Využitie disku: analyzovať aj iné disky pod priečinkom',
      help: 'Vypnuté: disky pripojené v analyzovanom priečinku sa zobrazia, ale neanalyzujú.',
      keywords: 'využitie disku pripojenie disk zväzok sieť súborový systém',
    },
    'diskUsage.chart': {
      label: 'Využitie disku: graf',
      help: 'Prstence ukazujú úrovne priečinkov, dlaždice najlepšie ukážu veľké súbory hlboko vnútri.',
      keywords: 'využitie disku graf sunburst treemap prstence dlaždice',
    },
    'watch.pollNetwork': {
      label: 'Sledovať sieťové disky pravidelným dopytovaním',
      help: 'Sieťové disky neposielajú udalosti o zmenách; pravidelné dopytovanie ich obnovuje každých pár sekúnd (vyššia záťaž).',
      keywords: 'sledovať obnoviť sieť nfs smb polling',
    },
    'shell.enabled': {
      label: 'Riadok shellu',
      help: 'Príkazový riadok nad tlačidlami (Shift+F11). Spustí iba to, čo napíšete a potvrdíte klávesom Enter.',
      keywords: 'shell príkazový riadok terminál konzola cmd výzva',
    },
    'shell.loginPath': {
      label: 'Programy z prihlasovacieho shellu',
      help: 'Načíta PATH a jazyk z vášho prihlasovacieho shellu, aby sa našli programy z Homebrew, nvm, pnpm alebo cargo. „So súborom .zshrc/.bashrc“ načíta aj interaktívny štartovací súbor, v ktorom mnohé nástroje rozširujú PATH; „Prihlasovací shell“ načíta iba .zprofile/.bash_profile – vtedy nastavte PATH tam.',
      keywords: 'path homebrew brew prostredie prihlásenie profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell vo Windows',
      help: 'cmd.exe ako Total Commander alebo PowerShell (pwsh, ak je nainštalovaný).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminál',
      help: 'Pole terminálu v dolnej časti okna (Mod+J): skutočné shelly na kartách. Do shellu sa dostane iba to, čo tam napíšete. Import nastavení tento prepínač nikdy nezmení.',
      keywords: 'terminál konzola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Veľkosť písma terminálu',
      help: 'V pixeloch.',
      keywords: 'terminál písmo veľkosť',
    },
    'terminal.scrollback': {
      label: 'Riadky histórie terminálu',
      help: 'Koľko riadkov výstupu si terminál uchová na posúvanie späť a hľadanie.',
      keywords: 'terminál posúvanie história riadky vyrovnávacia pamäť scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Stiahnuť z adries URL)',
      help: 'Úplná cesta k programu yt-dlp. Prázdne: hľadá sa v PATH vášho prihlasovacieho shellu a na obvyklých miestach (Homebrew …). Aplikácia yt-dlp nikdy nesťahuje ani neaktualizuje.',
      keywords: 'sťahovanie url yt-dlp youtube video zvuk program cesta',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Stiahnuť z adries URL)',
      help: 'Úplná cesta k ffmpeg (ffprobe sa očakáva vedľa neho). Prázdne: hľadá sa. Potrebný na samotný zvuk, kontajnery mp4/mkv a vkladanie.',
      keywords: 'sťahovanie ffmpeg ffprobe spojiť zvuk mp3 program cesta',
    },
    'download.jsRuntimePath': {
      label: 'Prostredie JavaScriptu (Stiahnuť z adries URL)',
      help: 'Úplná cesta k deno alebo node. Prázdne: hľadá sa (najprv deno). YouTube ho potrebuje.',
      keywords: 'sťahovanie deno node javascript runtime youtube program cesta',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Úplná cesta k programu exiftool. Prázdne: hľadá sa v PATH vášho prihlasovacieho shellu a na obvyklých miestach (Homebrew …). Používa sa iba na čítanie metaúdajov; aplikácia ho nikdy neaktualizuje.',
      keywords: 'metaúdaje exif exiftool fotografia hudba značky program cesta',
    },
    'search.recent': {
      label: 'Nedávne hľadania',
      help: 'Posledných 10 hľadaní sa uchová aj po reštartovaní.',
      keywords: 'hľadať nájsť história nedávne',
    },
    'search.templates': {
      label: 'Vlastné šablóny hľadania',
      help: 'Šablóny uložené v okne hľadania (najviac 50); jednotlivé odstránite tam.',
      keywords: 'hľadať nájsť šablóna predvoľba vlastná',
    },
    'selectIf.templates': {
      label: 'Vlastné šablóny „Označiť, ak“',
      help: 'Šablóny uložené v okne „Označiť, ak…“ (najviac 50); jednotlivé odstránite tam.',
      keywords: 'označiť ak sprievodný súbor šablóna predvoľba vlastná select if',
    },
    'dialogs.recent': {
      label: 'Posledné vstupy okien nástrojov',
      help: 'Označiť, ak, Zoskupiť súbory, Upratať priečinky, Vytvoriť viac priečinkov a Vytvoriť kontrolné súčty sa otvoria s hodnotami z posledného spustenia.',
      keywords: 'pamätať posledné vstupy okno označiť zoskupiť upratať priečinky šablóna',
    },
    'palette.index': {
      label: 'Index názvov pre paletu',
      help: 'Názvy, veľkosti a dátumy položiek v prehľadávaných priečinkoch, vytvára sa na pozadí a priebežne sa aktualizuje – iba v pamäti, nikdy na disku, bez obsahu súborov. Vypnuté: paleta hľadá priamo v priečinkoch (pomalšie).',
      keywords: 'paleta index hľadať nájsť súbory všetko rýchle otvorenie',
    },
    'palette.roots': {
      label: 'Prehľadávané priečinky',
      help: 'Jeden priečinok na riadok; prázdne = domovský priečinok. V priečinkoch na serveroch a v archívoch sa hľadá, iba ak sú tu uvedené (priamo, bez indexu).',
      keywords: 'paleta index korene priečinky hľadať kde',
    },
    'palette.excludes': {
      label: 'Vynechané názvy',
      help: 'Názvy alebo vzory oddelené znakom „;“ – také súbory a priečinky sa neindexujú ani neprehľadávajú (napr. node_modules; .git; *.tmp).',
      keywords: 'paleta index vylúčiť vynechať ignorovať node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Pamäť indexu (MB)',
      help: 'Horná hranica indexu v pamäti (približne 50 MB na milión položiek). Po naplnení sa vo zvyšku hľadá priamo.',
      keywords: 'paleta index pamäť ram limit veľkosť megabajty',
    },
    'palette.includeHidden': {
      label: 'Skryté položky v palete',
      help: 'Indexujú a nájdu sa aj súbory s bodkou na začiatku a skryté priečinky.',
      keywords: 'paleta skryté bodka súbory index',
    },
    'palette.systemSearch': {
      label: 'Použiť hľadanie systému',
      help: 'Opýta sa aj Spotlightu (macOS) alebo plocate/locate (Linux); každý výsledok sa overí. Vo Windows nie je dostupné.',
      keywords: 'paleta spotlight mdfind locate plocate systém hľadanie',
    },
    'palette.maxHits': {
      label: 'Výsledky na dopyt',
      help: 'Najviac toľkoto súborov a priečinkov na dopyt (spotreba pamäte na dopyt zostane malá).',
      keywords: 'paleta výsledky limit počet',
    },
    'mcp.enabled': {
      label: 'Umožniť agentom AI pracovať s touto aplikáciou (MCP)',
      help: 'Vypnuté: nič nepočúva. Zapnuté: klient MCP na tomto počítači (Claude Desktop, Claude Code) môže vidieť panely, hľadať v povolených priečinkoch a navrhovať operácie so súbormi – na každého nového klienta sa aplikácia opýta a nič sa nezmení bez vášho potvrdenia v tomto okne.',
      keywords: 'mcp model context protocol ai agent claude asistent rozhranie socket',
    },
    'mcp.allowContent': {
      label: 'Povoliť obsah súborov',
      help: 'Agenti smú čítať textové súbory (každý do 256 KiB) a hľadať v súboroch. Vypnuté: iba názvy, veľkosti a dátumy. Súbory, ktoré zvyčajne obsahujú prihlasovacie údaje (.ssh, .env …), sa nikdy nečítajú.',
      keywords: 'mcp obsah čítať text súkromie',
    },
    'mcp.roots': {
      label: 'Priečinky, ktoré agenti smú vidieť',
      help: 'Jeden priečinok na riadok; prázdne = váš domovský priečinok. Všetko mimo nich sa odmietne – aj cez odkaz. Priečinky tejto aplikácie (nastavenia, pripojenia) nie sú viditeľné nikdy.',
      keywords: 'mcp korene priečinky rozsah povolené',
    },
    'mcp.clients': {
      label: 'Vždy povolení klienti',
      help: 'Názvy, pri ktorých ste odpovedali „Povoliť vždy“, jeden na riadok. Odstránením riadka povolenie odvoláte: klient sa odpojí a aplikácia sa naň opýta znova.',
      keywords: 'mcp klienti párovanie vždy odvolať',
    },
    'imageOverview.tileSize': {
      label: 'Prehľad obrázkov: veľkosť dlaždíc',
      help: 'Šírka dlaždice v pixeloch (96–640); aj posuvníkom, Mod+= / Mod+- a Mod+kolieskom myši.',
      keywords: 'obrázky prehľad miniatúry dlaždice veľkosť fotografie',
    },
    'imageOverview.sort': {
      label: 'Prehľad obrázkov: poradie',
      help: 'Poradie obrázkov v prehľade obrázkov (Mod+Shift+I).',
      keywords: 'obrázky prehľad zoradiť poradie',
    },
    'imageOverview.tree': {
      label: 'Prehľad obrázkov: strom priečinkov',
      help: 'Zobrazuje priečinok a jeho podpriečinky naľavo od obrázkov.',
      keywords: 'obrázky prehľad strom priečinky',
    },
    'imageOverview.treeWidth': {
      label: 'Prehľad obrázkov: šírka stromu',
      help: 'V pixeloch; aj ťahaním okraja.',
      keywords: 'obrázky prehľad strom šírka',
    },
    'imageOverview.largeMode': {
      label: 'Prehľad obrázkov: veľké zobrazenie',
      help: 'Kde dvojité kliknutie zobrazí obrázok; F počas zobrazenia prepína.',
      keywords: 'obrázky prehľad veľké zobrazenie celá obrazovka okno',
    },
  },
  values: {
    auto: 'Automaticky',
    system: 'Podľa systému',
    session: 'Obnoviť karty',
    home: 'Domovský priečinok',
    binary: 'Binárne (KB)',
    decimal: 'Desiatkovo (kB)',
    bytes: 'Bajty',
    locale: 'Formát jazyka',
    iso: 'rrrr-mm-dd hh:mm',
    condensed: 'Zhustená',
    normal: 'Normálna',
    spacious: 'Vzdušná',
    open: 'Otvoriť v predvolenej aplikácii',
    download: 'Stiahnuť',
    view: 'Zobraziť (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Vypnuté',
    login: 'Prihlasovací shell (.zprofile)',
    loginInteractive: 'Prihlasovací shell so súborom .zshrc/.bashrc',
    allocated: 'Na disku',
    logical: 'Veľkosť',
    sunburst: 'Prstence',
    treemap: 'Dlaždice',
    alpha: 'Podľa abecedy',
    recent: 'Najnovšie ako prvé',
    window: 'V okne',
    screen: 'Celá obrazovka',
    name: 'Názov',
    date: 'Dátum',
    size: 'Veľkosť',
    keycap: 'Kláves',
    underline: 'Podčiarknuté písmeno',
    type: 'Typ',
  } as Readonly<Record<string, string>>,
  on: 'Zapnuté',
  clearRecent: 'Vymazať',
  shellIntro:
    'História shellu sa uchováva v súbore shell-history.json v priečinku aplikácie (100 príkazov).',
  mcpIntro:
    'MCP umožňuje agentovi AI pracovať so spustenou aplikáciou: vidí to, čo vy, a navrhuje; potvrdzujete vy. Neexistuje nástroj na shell, otváranie súborov, heslá ani pripájanie k serverom.',
  mcpSetup:
    'Klienta nastavte s príkazom tejto aplikácie a argumentom --mcp (docs/mcp.md). Pripojiť sa môžu iba programy vášho používateľského účtu na tomto počítači.',
  mcpShowLog: 'Pripojenia a protokol…',
  paletteIntro:
    'Paleta príkazov (Mod+Shift+P) nájde akcie, priečinky a súbory. Index existuje iba v pamäti a zanikne s ukončením aplikácie.',
  indexState: {
    off: 'Index je vypnutý.',
    waiting: 'Index sa o chvíľu spustí.',
    building: 'Index sa vytvára…',
    ready: 'Index je pripravený.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} ${entryWord(entries)}, ${mb} z ${max} MB, vytvorené za ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Dosiahnutý limit pamäte: v indexe nie sú všetky položky.',
  indexProblems: (list: readonly string[]) =>
    `Vynechané (nepoužiteľný priečinok alebo vzor): ${list.join(', ')}`,
  indexWakesDisks:
    'Vytváranie indexu prečíta každý priečinok a prebudí uspaté disky. Bez neho paleta hľadá naživo a nájde menej.',
  indexNotWatching: 'Zmeny sa nesledujú (príliš veľa priečinkov) – index sa obnovuje každú hodinu.',
  rebuildIndex: 'Vytvoriť znova',
  clearIndex: 'Odstrániť z pamäte',
  linesPlaceholder: 'Jeden na riadok',
  clearShellHistory: 'Vymazať históriu shellu',
  shellHistoryCleared: 'História shellu bola vymazaná.',
  recentCount: (n: number) =>
    form(n, {
      one: `${n} zapamätané hľadanie`,
      few: `${n} zapamätané hľadania`,
      other: `${n} zapamätaných hľadaní`,
    }),
  templateCount: (n: number) =>
    form(n, {
      one: `${n} vlastná šablóna`,
      few: `${n} vlastné šablóny`,
      other: `${n} vlastných šablón`,
    }),
  dialogCount: (n: number) =>
    form(n, {
      one: `${n} zapamätané okno`,
      few: `${n} zapamätané okná`,
      other: `${n} zapamätaných okien`,
    }),
  // keyboard
  keyboardIntro: 'Skratky pre jednotlivé akcie; vaše zmeny sa ukladajú do súboru keymap.json.',
  editShortcuts: 'Upraviť skratky…',
  resetShortcuts: 'Obnoviť všetky skratky',
  overridden: (n: number) =>
    form(n, {
      one: `${n} zmenená akcia`,
      few: `${n} zmenené akcie`,
      other: `${n} zmenených akcií`,
    }),
  conflicts: (n: number) =>
    n === 0
      ? 'Žiadne konflikty.'
      : `${n} ${form(n, { one: 'konflikt', few: 'konflikty', other: 'konfliktov' })}:`,
  // tools
  toolsIntro:
    'Externé nástroje sa konfigurujú v súbore tools.json (bez shellu, zoznamy argumentov).',
  editTools: 'Konfigurácia nástrojov…',
  toolCount: (n: number) =>
    `${n} ${form(n, { one: 'nástroj', few: 'nástroje', other: 'nástrojov' })}`,
  // buttons & file types (design 022)
  customizeIntro:
    'Tlačidlá dolnej lišty (buttons.json) a typy súborov pre ikony a označovanie (filetypes.json).',
  editButtons: 'Konfigurácia tlačidiel…',
  editFileTypes: 'Typy súborov…',
  editColumns: 'Stĺpce…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Tlačidlá: vstavané.'
      : `Tlačidlá: ${form(n, {
          one: `${n} zmenená sada`,
          few: `${n} zmenené sady`,
          other: `${n} zmenených sád`,
        })}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Typy súborov: ${n} ${form(n, { one: 'kategória', few: 'kategórie', other: 'kategórií' })}${own ? ' (vlastné)' : ' (vstavané)'}.`,
  // data
  dataIntro:
    'Všetky nastavenia v jednom súbore: nastavenia, skratky, farebné schémy, predvoľby premenovania, nástroje, tlačidlá, typy súborov.',
  exportTo: 'Exportovať do priečinka',
  export: 'Exportovať',
  exported: (path: string) => `Exportované do ${path}`,
  importFrom: 'Importovať súbor',
  import: 'Importovať',
  importParts: 'Importovať',
  parts: {
    settings: 'Nastavenia',
    keymap: 'Skratky',
    themes: 'Farebné schémy',
    renamePresets: 'Predvoľby premenovania',
    tools: 'Nástroje',
    buttons: 'Tlačidlá',
    fileTypes: 'Typy súborov',
    starter: 'Ponuka Štart',
    fileActions: 'Akcie pri dvojitom kliknutí',
    urlDownload: 'Predvoľby sťahovania',
    connections: 'Pripojenia k serverom (bez hesiel)',
  },
  toolsWarning:
    'Nástroje, položky ponuky Štart a akcie pri dvojitom kliknutí spúšťajú programy – importujte ich iba zo súboru, ktorému dôverujete.',
  imported: (parts: string) => `Importované: ${parts}.`,
  importedNothing: 'Nič sa neimportovalo.',
  skipped: (part: string) => `${part}: v súbore chýba alebo je neplatné – preskočené.`,
  failed: (part: string, path: string) => `${part}: nepodarilo sa zapísať (${path}).`,
  resetAll: 'Obnoviť všetky nastavenia',
  resetAllConfirm:
    'Obnoviť všetky nastavenia na predvolené hodnoty? Skratky, farebné schémy a nástroje zostanú.',
  resetAllTitle: 'Obnoviť nastavenia',
  resetAllButton: 'Obnoviť',
  fileHint: 'Navrhne sa priečinok aktívneho panela a súbor pod kurzorom.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Jazyk ${name} sa nepodarilo načítať – jazyk zostáva nezmenený. Načítajte stránku znova alebo aplikáciu znova spustite.`,
    broken: (path: string | null) =>
      path
        ? `Súbor nastavení bol poškodený; použijú sa predvolené hodnoty. Starý súbor zostal uložený ako ${path}.`
        : 'Súbor nastavení bol poškodený; použijú sa predvolené hodnoty a zmeny sa v tejto relácii neuložia.',
    unreadable: (path: string | null) =>
      `Súbor nastavení sa nepodarilo prečítať (${path ?? 'settings.json'}); zmeny sa v tejto relácii neuložia.`,
    newer_version: () => 'Súbor nastavení pochádza z novšej verzie; použije sa, ale neprepíše.',
    invalid_value: (key: string | null) =>
      `Nastavenie ${key ?? ''} malo neplatnú hodnotu – použila sa predvolená.`,
    unknown_dropped: (key: string | null) =>
      `Neznáme nastavenie ${key ?? ''} bolo zahodené (príliš veľké).`,
    not_saved: () => 'Nastavenia sa v tejto relácii neukladajú.',
    other: (code: string) => `Nastavenia: ${code}`,
  },
  saveFailed: (msg: string) => `Nastavenia sa nepodarilo uložiť: ${msg}`,
};
