import { formatCount } from '../../shared/format';
import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, form } from './words';

/** Texty dialogu Nastavení. */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Nastavení',
  search: 'Hledat v nastavení',
  searchPlaceholder: 'Hledat v nastavení…',
  categories: 'Kategorie',
  results: (n: number) => `Nalezeno nastavení: ${n}`,
  noResults: 'Neodpovídá žádné nastavení.',
  resetSection: 'Obnovit oddíl',
  resetSectionOf: (name: string) => `Obnovit oddíl ${name}`,
  close: 'Zavřít',
  changed: 'změněno',
  restart: 'Projeví se při příštím spuštění.',
  newTabs: 'Platí pro nové karty.',
  cat: {
    general: 'Obecné',
    view: 'Zobrazení',
    behavior: 'Chování',
    shell: 'Shell',
    palette: 'Paleta a index',
    mcp: 'MCP (agenti AI)',
    keyboard: 'Klávesnice',
    tools: 'Nástroje',
    customize: 'Tlačítka a typy souborů',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Jazyk',
      help: 'Jazyk uživatelského rozhraní; řídí se jím i formát data a čísel.',
      keywords:
        'jazyk čeština překlad locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Při spuštění',
      help: 'Co oba panely zobrazí po spuštění aplikace.',
      keywords: 'start spuštění složka relace karty domů session home',
    },
    'general.checkForUpdates': {
      label: 'Automaticky vyhledávat aktualizace',
      help: 'Jednou denně odešle jeden požadavek na GitHub (žádné osobní údaje) a upozorní, když je zveřejněna novější verze.',
      keywords: 'aktualizace verze vydání nová github internet síť update',
    },
    'general.diskAccessHint': {
      label: 'Upozornění na plný přístup k disku (macOS)',
      help: 'Zobrazuje upozornění, dokud se macOS ptá na každou chráněnou složku zvlášť. Upozornění vede k přepínači v Nastavení systému.',
      keywords:
        'plný přístup k disku oprávnění soukromí macos dokumenty povolit dotaz full disk access',
    },
    'view.sizeFormat': {
      label: 'Velikosti souborů',
      help: 'Binárně (1 KB = 1024 bajtů), desítkově (1 kB = 1000 bajtů) nebo přesně v bajtech.',
      keywords: 'velikost bajty kb mb jednotky',
    },
    'view.dateFormat': {
      label: 'Formát data',
      help: 'Podle vašeho jazyka, nebo rok-měsíc-den s časem (jako ve staré verzi).',
      keywords: 'datum čas iso formát',
    },
    'view.density': {
      label: 'Výška řádků',
      help: 'Zhuštěná 24 px, normální 30 px, vzdušná 34 px (jako ve staré verzi).',
      keywords: 'hustota kompaktní zhuštěný řádek výška',
    },
    'view.sizeBars': {
      label: 'Pruhy velikosti v seznamu',
      help: 'Jemný pruh za každou velikostí, který roste zprava: největší zobrazená položka vyplní sloupec, ostatní v poměru k ní. Složky se zapojí, jakmile je známa jejich velikost.',
      keywords: 'velikost pruh pruhy graf poměr největší sloupec',
    },
    'view.downloadRows': {
      label: 'Zobrazovat stahování jako soubor, kterým se stane',
      help: 'Když „Stáhnout z URL“ zapisuje soubor, zobrazí seznam jeden řádek s jeho budoucím názvem a průběhem – kurzívou, nelze ho označit ani použít. Vypnuto: seznam ukazuje soubory .part a .ytdl programu yt-dlp tak, jak jsou.',
      keywords: 'stahování stáhnout url yt-dlp part ytdl průběh pruh řádek download',
    },
    'view.folderBrackets': {
      label: 'Složky v závorkách',
      help: 'Zobrazuje složky jako [Název] (stará verze).',
      keywords: 'složka závorky název',
    },
    'view.hideExtension': {
      label: 'Názvy bez přípony',
      help: 'Přípona zůstává viditelná ve sloupci Příp.',
      keywords: 'přípona koncovka název',
    },
    'view.showHidden': {
      label: 'Zobrazovat skryté soubory',
      help: 'Výchozí stav pro nové karty; přepínač (Ctrl+H / ⌘⇧.) mění současnou kartu.',
      keywords: 'skryté tečka soubory',
    },
    'view.menuBar': {
      label: 'Řádek nabídek',
      help: 'Windows a Linux; bez této volby se řádek nabídek ukáže, jen když ho používáte (Alt+M).',
      keywords: 'řádek nabídka menu lišta',
    },
    'view.dialogKeys': {
      label: 'Zkratky na tlačítkách dialogů',
      help: 'Klávesa: zkratka za popiskem (⌘D, Enter, Esc). Podtržené písmeno: Alt (⌥ na Macu) + podtržené písmeno, vybrané z popisku v současném jazyce; Enter a Esc fungují dál, nevratná tlačítka si ponechají zobrazenou klávesu.',
      keywords: 'dialog tlačítko zkratka klávesa podtržené písmeno alt',
    },
    'view.columns': {
      label: 'Sloupce seznamu souborů',
      help: 'Které sloupce seznam zobrazuje a v jakém pořadí, pro oba panely a všechny karty. Také: klikněte pravým tlačítkem na záhlaví sloupců nebo v nabídce Zobrazení → Sloupce. Šířky se pamatují pro každou kartu.',
      keywords: 'sloupce vytvořeno přístup oprávnění atributy typ pořadí skrýt zobrazit',
    },
    'view.thumbnailSize': {
      label: 'Zobrazení miniatur: velikost dlaždic',
      help: 'Šířka dlaždice v pixelech (64–320) v zobrazení miniatur na kartě (Zobrazení → Zobrazení miniatur).',
      keywords: 'miniatury dlaždice velikost obrázky fotografie náhled zobrazení režim',
    },
    'keyboard.layout': {
      label: 'Rozložení klávesnice',
      help: 'Popisky kláves v dialogu „Klávesové zkratky“. Automaticky: rozložení se rozpozná podle stisknutých kláves. Pokud popisky na nakreslené klávesnici nesouhlasí, vyberte zde své rozložení.',
      keywords: 'klávesnice rozložení qwerty qwertz klávesy popisky',
    },
    'keyboard.showMap': {
      label: 'Zobrazovat klávesnici v dialogu zkratek',
      help: 'Nakreslená klávesnice nad seznamem ukazuje, co která klávesa dělá. Vyžaduje okno o velikosti alespoň 1000 × 700 pixelů.',
      keywords: 'klávesnice kresba mapa klávesy zkratky',
    },
    'folderMenu.recentOrder': {
      label: 'Nedávné složky v nabídce složek ▾',
      help: 'Podle abecedy (složky ze stejného místa jsou pohromadě), nebo nejnovější jako první.',
      keywords: 'složka nabídka nedávné historie pořadí řazení',
    },
    'behavior.deleteToTrash': {
      label: 'Mazání přesouvá do koše',
      help: 'Vypnuto: Smazat (F8) maže trvale – vždy s dotazem.',
      keywords: 'smazat mazání koš trvale odstranit',
    },
    'behavior.confirmTrash': {
      label: 'Zeptat se před přesunutím do koše',
      help: 'Trvalé mazání se ptá vždy.',
      keywords: 'potvrdit dotaz smazat koš',
    },
    'behavior.doubleClick': {
      label: 'Dvojklik na soubor',
      help: 'Složky se vždy otevřou.',
      keywords: 'dvojklik dvojité kliknutí myš otevřít zobrazit',
    },
    'behavior.spaceCalcSize': {
      label: 'Mezerník počítá velikost složek',
      help: 'Označení složky mezerníkem zároveň spočítá její velikost.',
      keywords: 'mezerník označit složka velikost',
    },
    'behavior.propertiesAutoCount': {
      label: 'Ve Vlastnostech počítat automaticky',
      help: 'Vlastnosti složky ihned spočítají její soubory, podsložky a velikost. Vypnuto: až po stisknutí „Spočítat“.',
      keywords: 'vlastnosti složka velikost počet soubory podsložky spočítat automaticky',
    },
    'behavior.rememberFolders': {
      label: 'Pamatovat si kurzor a označení pro každou složku',
      help: 'Každá karta si pamatuje kurzor, označení a posun svých posledních 50 složek, i po novém spuštění (folder-memory.json). Vypnutím se uložené údaje zapomenou.',
      keywords: 'pamatovat zapamatovat kurzor označení výběr složka spuštění paměť historie',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Při změně složky zrušit označení',
      help: 'Vstup do složky – o úroveň výš nebo níž, zpět/vpřed či na novou cestu – začíná bez označení, i když se vrátíte. Kurzor a posun se pamatují dál; přepínání karet a nové spuštění označení zachovají.',
      keywords: 'zrušit označení výběr odznačit přejít složka nahoru dolů zpět',
    },
    'diskUsage.sizeMode': {
      label: 'Využití disku: velikosti',
      help: '„Na disku“ počítá bloky, které soubor zabírá (řídké a cloudové soubory zabírají málo); „Velikost“ je to, co soubor uvádí. Platí pro nová prohledání.',
      keywords: 'využití disku místo zabráno logická velikost bloky',
    },
    'diskUsage.crossFilesystems': {
      label: 'Využití disku: prohledávat i jiné disky uvnitř',
      help: 'Vypnuto: disky připojené uvnitř prohledávané složky se zobrazí, ale neprohledají.',
      keywords: 'využití disku připojení disk svazek síť souborový systém',
    },
    'diskUsage.chart': {
      label: 'Využití disku: graf',
      help: 'Prstence ukazují úrovně složek, dlaždice nejlépe ukážou velké soubory hluboko uvnitř.',
      keywords: 'využití disku graf sunburst treemap prstence dlaždice',
    },
    'watch.pollNetwork': {
      label: 'Sledovat síťové disky pravidelným dotazováním',
      help: 'Síťové disky neposílají zprávy o změnách; pravidelné dotazování je obnovuje každých několik sekund (vyšší zátěž).',
      keywords: 'sledovat obnovit síť nfs smb dotazování polling',
    },
    'shell.enabled': {
      label: 'Lišta shellu',
      help: 'Příkazový řádek nad tlačítky (Shift+F11). Spustí jen to, co zadáte a potvrdíte klávesou Enter.',
      keywords: 'shell příkazový řádek terminál konzole cmd příkaz',
    },
    'shell.loginPath': {
      label: 'Programy z přihlašovacího shellu',
      help: 'Přečte PATH a jazyk z vašeho přihlašovacího shellu, aby se našly programy z Homebrew, nvm, pnpm nebo cargo. „Přihlašovací shell s .zshrc/.bashrc“ čte i interaktivní spouštěcí soubor, ve kterém mnoho nástrojů rozšiřuje PATH; „Přihlašovací shell (.zprofile)“ čte jen .zprofile/.bash_profile – pak nastavte PATH tam.',
      keywords: 'path homebrew brew prostředí přihlášení profil zshrc bashrc zprofile login',
    },
    'shell.windowsShell': {
      label: 'Shell ve Windows',
      help: 'cmd.exe jako Total Commander, nebo PowerShell (pwsh, pokud je nainstalován).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminál',
      help: 'Pole terminálu dole v okně (Mod+J): skutečné shelly s kartami. K shellu se dostane jen to, co tam napíšete. Import nastavení tento přepínač nikdy nezmění.',
      keywords: 'terminál konzole pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Velikost písma terminálu',
      help: 'V pixelech.',
      keywords: 'terminál písmo velikost font',
    },
    'terminal.scrollback': {
      label: 'Počet řádků historie terminálu',
      help: 'Kolik řádků výstupu si terminál ponechá pro posouvání zpět a hledání.',
      keywords: 'terminál posouvání historie řádky vyrovnávací paměť scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Stáhnout z URL)',
      help: 'Úplná cesta k programu yt-dlp. Prázdné: hledá se v PATH vašeho přihlašovacího shellu a na obvyklých místech (Homebrew …). Aplikace yt-dlp nikdy nestahuje ani neaktualizuje.',
      keywords: 'stáhnout stahování url yt-dlp youtube video zvuk program cesta download',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Stáhnout z URL)',
      help: 'Úplná cesta k ffmpeg (ffprobe se očekává vedle něj). Prázdné: vyhledá se. Je potřeba pro samotný zvuk, kontejnery mp4/mkv a vkládání.',
      keywords: 'stáhnout stahování ffmpeg ffprobe sloučit zvuk mp3 program cesta download',
    },
    'download.jsRuntimePath': {
      label: 'Běhové prostředí JavaScriptu (Stáhnout z URL)',
      help: 'Úplná cesta k deno nebo node. Prázdné: vyhledá se (nejprve deno). YouTube ho vyžaduje.',
      keywords: 'stáhnout stahování deno node javascript runtime youtube program cesta download',
    },
    'metadata.exiftoolPath': {
      label: 'Program ExifTool',
      help: 'Úplná cesta k programu exiftool. Prázdné: hledá se v PATH vašeho přihlašovacího shellu a na obvyklých místech (Homebrew …). Slouží jen ke čtení metadat; aplikace ho nikdy neaktualizuje.',
      keywords: 'metadata exif exiftool fotografie hudba tagy program cesta',
    },
    'search.recent': {
      label: 'Nedávná hledání',
      help: 'Posledních 10 hledání se uchovává i po novém spuštění.',
      keywords: 'hledat hledání historie nedávné',
    },
    'search.templates': {
      label: 'Vlastní šablony hledání',
      help: 'Šablony uložené v dialogu hledání (nejvýše 50); jednotlivé smažete tam.',
      keywords: 'hledat hledání šablona předvolba vlastní',
    },
    'selectIf.templates': {
      label: 'Vlastní šablony „Označit, pokud“',
      help: 'Šablony uložené v dialogu „Označit, pokud…“ (nejvýše 50); jednotlivé smažete tam.',
      keywords: 'označit pokud doprovodný soubor šablona předvolba vlastní select if',
    },
    'dialogs.recent': {
      label: 'Poslední zadání v dialozích nástrojů',
      help: 'Označit, pokud, Seskupit soubory, Uklidit složky, Vytvořit více složek a Vytvořit kontrolní součty se otevřou s hodnotami z posledního použití.',
      keywords:
        'pamatovat poslední zadání dialog označit pokud seskupit uklidit složky vytvořit šablona',
    },
    'palette.index': {
      label: 'Index názvů pro paletu',
      help: 'Názvy, velikosti a časové údaje položek pod prohledávanými složkami; vytváří se na pozadí a udržuje aktuální – jen v paměti, nikdy na disku, bez obsahu souborů. Vypnuto: paleta prohledává složky přímo (pomaleji).',
      keywords: 'paleta index hledat najít soubory everything rychlé otevření',
    },
    'palette.roots': {
      label: 'Prohledávané složky',
      help: 'Jedna složka na řádek; prázdné = domovská složka. Složky na serverech a v archivech se prohledávají, jen když jsou zde uvedeny (přímo, bez indexu).',
      keywords: 'paleta index kořeny složky hledat kde',
    },
    'palette.excludes': {
      label: 'Přeskakované názvy',
      help: 'Názvy nebo vzory oddělené znakem „;“ – takové soubory a složky se neindexují ani neprohledávají (např. node_modules; .git; *.tmp).',
      keywords: 'paleta index vyloučit přeskočit ignorovat node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Paměť indexu (MB)',
      help: 'Horní mez indexu v paměti (asi 50 MB na milion položek). Když je plný, zbytek se prohledává přímo.',
      keywords: 'paleta index paměť ram limit velikost megabajty',
    },
    'palette.includeHidden': {
      label: 'Skryté položky v paletě',
      help: 'Indexují a nacházejí se i soubory začínající tečkou a skryté složky.',
      keywords: 'paleta skryté tečka soubory index',
    },
    'palette.systemSearch': {
      label: 'Používat systémové hledání',
      help: 'Zeptá se také Spotlightu (macOS) nebo plocate/locate (Linux); každý výsledek se ověří. Ve Windows není k dispozici.',
      keywords: 'paleta spotlight mdfind locate plocate systémové hledání',
    },
    'palette.maxHits': {
      label: 'Výsledků na dotaz',
      help: 'Nejvýše tolik souborů a složek na jeden dotaz (dotaz tak zabere málo paměti).',
      keywords: 'paleta výsledky limit počet',
    },
    'mcp.enabled': {
      label: 'Umožnit agentům AI pracovat s touto aplikací (MCP)',
      help: 'Vypnuto: nic nenaslouchá. Zapnuto: klient MCP na tomto počítači (Claude Desktop, Claude Code) vidí panely, smí hledat v povolených složkách a navrhovat operace se soubory – na každého nového klienta se aplikace zeptá a bez vašeho potvrzení v tomto okně se nic nezmění.',
      keywords:
        'mcp model context protocol ai umělá inteligence agent claude asistent rozhraní socket',
    },
    'mcp.allowContent': {
      label: 'Povolit obsah souborů',
      help: 'Agenti smí číst textové soubory (každý nejvýše 256 KiB) a hledat uvnitř souborů. Vypnuto: jen názvy, velikosti a časové údaje. Soubory, které obvykle obsahují přihlašovací údaje (.ssh, .env …), se nečtou nikdy.',
      keywords: 'mcp obsah číst text soukromí',
    },
    'mcp.roots': {
      label: 'Složky, které agenti smí vidět',
      help: 'Jedna složka na řádek; prázdné = vaše domovská složka. Vše mimo ně se odmítne – i přes odkaz. Složky této aplikace (nastavení, připojení) nejsou vidět nikdy.',
      keywords: 'mcp kořeny složky rozsah povolené',
    },
    'mcp.clients': {
      label: 'Klienti, kteří jsou vždy povoleni',
      help: 'Názvy, na které jste odpověděli „Vždy povolit“, jeden na řádek. Smazáním řádku povolení odvoláte: klient se odpojí a aplikace se na něj zeptá znovu.',
      keywords: 'mcp klienti párování vždy odvolat',
    },
    'imageOverview.tileSize': {
      label: 'Přehled obrázků: velikost dlaždic',
      help: 'Šířka dlaždice v pixelech (96–640); lze ji změnit i posuvníkem, pomocí Mod+= / Mod+- a Mod+kolečko myši.',
      keywords: 'přehled obrázků miniatury dlaždice velikost obrázky fotografie',
    },
    'imageOverview.sort': {
      label: 'Přehled obrázků: řazení',
      help: 'Pořadí obrázků v přehledu obrázků (Mod+Shift+I).',
      keywords: 'přehled obrázků řazení pořadí obrázky',
    },
    'imageOverview.tree': {
      label: 'Přehled obrázků: strom složek',
      help: 'Zobrazuje složku a její podsložky vlevo od obrázků.',
      keywords: 'přehled obrázků strom složky',
    },
    'imageOverview.treeWidth': {
      label: 'Přehled obrázků: šířka stromu',
      help: 'V pixelech; lze ji změnit i tažením okraje.',
      keywords: 'přehled obrázků strom šířka',
    },
    'imageOverview.largeMode': {
      label: 'Přehled obrázků: velké zobrazení',
      help: 'Kde dvojklik ukáže obrázek; dokud je zobrazen, přepíná F.',
      keywords: 'přehled obrázků velké zobrazení celá obrazovka okno',
    },
  },
  values: {
    auto: 'Automaticky',
    system: 'Systém',
    session: 'Obnovit karty',
    home: 'Domovská složka',
    binary: 'Binárně (KB)',
    decimal: 'Desítkově (kB)',
    bytes: 'Bajty',
    locale: 'Formát jazyka',
    iso: 'rrrr-mm-dd hh:mm',
    condensed: 'Zhuštěná',
    normal: 'Normální',
    spacious: 'Vzdušná',
    open: 'Otevřít ve výchozí aplikaci',
    download: 'Stáhnout',
    view: 'Zobrazit (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Vypnuto',
    login: 'Přihlašovací shell (.zprofile)',
    loginInteractive: 'Přihlašovací shell s .zshrc/.bashrc',
    allocated: 'Na disku',
    logical: 'Velikost',
    sunburst: 'Prstence',
    treemap: 'Dlaždice',
    alpha: 'Podle abecedy',
    recent: 'Nejnovější jako první',
    window: 'V okně',
    screen: 'Celá obrazovka',
    name: 'Název',
    date: 'Datum',
    size: 'Velikost',
    keycap: 'Klávesa',
    underline: 'Podtržené písmeno',
    type: 'Typ',
  } as Readonly<Record<string, string>>,
  on: 'Zapnuto',
  clearRecent: 'Vymazat',
  shellIntro:
    'Historie shellu se uchovává v souboru shell-history.json ve složce aplikace (100 příkazů).',
  mcpIntro:
    'MCP umožňuje agentovi AI pracovat se spuštěnou aplikací: vidí to, co vy, a navrhuje; vy potvrzujete. Neexistuje žádný nástroj pro shell, otevírání souborů, hesla ani připojování k serverům.',
  mcpSetup:
    'Klienta nastavte s příkazem této aplikace a argumentem --mcp (docs/mcp.md). Připojit se mohou jen programy vašeho uživatelského účtu na tomto počítači.',
  mcpShowLog: 'Připojení a protokol…',
  paletteIntro:
    'Paleta příkazů (Mod+Shift+P) najde akce, složky i soubory. Index existuje jen v paměti a zaniká s aplikací.',
  indexState: {
    off: 'Index je vypnutý.',
    waiting: 'Index se za okamžik spustí.',
    building: 'Index se vytváří…',
    ready: 'Index je připraven.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${formatCount(entries)} ${entryWord(entries)}, ${mb} z ${max} MB, vytvořeno za ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  indexFull: 'Dosažen limit paměti: v indexu nejsou všechny položky.',
  indexProblems: (list: readonly string[]) =>
    `Vynecháno (není použitelná složka ani vzor): ${list.join(', ')}`,
  indexWakesDisks:
    'Vytváření indexu čte každou složku a probouzí uspané disky. Bez něj hledá paleta přímo a najde méně.',
  indexNotWatching: 'Změny se nesledují (příliš mnoho složek) – index se obnovuje každou hodinu.',
  rebuildIndex: 'Vytvořit znovu',
  clearIndex: 'Odebrat z paměti',
  linesPlaceholder: 'Jeden záznam na řádek',
  clearShellHistory: 'Vymazat historii shellu',
  shellHistoryCleared: 'Historie shellu byla vymazána.',
  recentCount: (n: number) =>
    `${n} ${form(n, { one: 'zapamatované hledání', few: 'zapamatovaná hledání', other: 'zapamatovaných hledání' })}`,
  templateCount: (n: number) =>
    `${n} ${form(n, { one: 'vlastní šablona', few: 'vlastní šablony', other: 'vlastních šablon' })}`,
  dialogCount: (n: number) =>
    `${n} ${form(n, { one: 'zapamatovaný dialog', few: 'zapamatované dialogy', other: 'zapamatovaných dialogů' })}`,
  // keyboard
  keyboardIntro: 'Zkratky pro jednotlivé akce; vaše změny se ukládají do keymap.json.',
  editShortcuts: 'Upravit zkratky…',
  resetShortcuts: 'Obnovit všechny zkratky',
  overridden: (n: number) =>
    `${n} ${form(n, { one: 'změněná akce', few: 'změněné akce', other: 'změněných akcí' })}`,
  conflicts: (n: number) =>
    n === 0
      ? 'Žádné konflikty.'
      : `${n} ${form(n, { one: 'konflikt', few: 'konflikty', other: 'konfliktů' })}:`,
  // tools
  toolsIntro:
    'Externí nástroje se konfigurují v souboru tools.json (bez shellu, seznamy argumentů).',
  editTools: 'Konfigurace nástrojů…',
  toolCount: (n: number) =>
    `${n} ${form(n, { one: 'nástroj', few: 'nástroje', other: 'nástrojů' })}`,
  // buttons & file types (design 022)
  customizeIntro:
    'Tlačítka spodní lišty (buttons.json) a typy souborů pro ikony a označování (filetypes.json).',
  editButtons: 'Konfigurace tlačítek…',
  editFileTypes: 'Typy souborů…',
  editColumns: 'Sloupce…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Tlačítka: vestavěná.'
      : `Tlačítka: ${n} ${form(n, { one: 'sada změněna', few: 'sady změněny', other: 'sad změněno' })}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Typy souborů: ${n} ${form(n, { one: 'kategorie', few: 'kategorie', other: 'kategorií' })}${own ? ' (vaše vlastní)' : ' (vestavěné)'}.`,
  // data
  dataIntro:
    'Všechna nastavení v jednom souboru: nastavení, zkratky, barevná schémata, předvolby přejmenování, nástroje, tlačítka, typy souborů.',
  exportTo: 'Exportovat do složky',
  export: 'Exportovat',
  exported: (path: string) => `Exportováno do ${path}`,
  importFrom: 'Importovat soubor',
  import: 'Importovat',
  importParts: 'Importovat',
  parts: {
    settings: 'Nastavení',
    keymap: 'Zkratky',
    themes: 'Barevná schémata',
    renamePresets: 'Předvolby přejmenování',
    tools: 'Nástroje',
    buttons: 'Tlačítka',
    fileTypes: 'Typy souborů',
    starter: 'Nabídka Start',
    fileActions: 'Akce při dvojkliku',
    urlDownload: 'Předvolby stahování',
    connections: 'Připojení k serverům (bez hesel)',
  },
  toolsWarning:
    'Nástroje, položky nabídky Start a akce při dvojkliku spouštějí programy – importujte je jen ze souboru, kterému důvěřujete.',
  imported: (parts: string) => `Importováno: ${parts}.`,
  importedNothing: 'Nic nebylo importováno.',
  skipped: (part: string) => `${part}: v souboru chybí nebo je neplatné – přeskočeno.`,
  failed: (part: string, path: string) => `${part}: zápis se nezdařil (${path}).`,
  resetAll: 'Obnovit všechna nastavení',
  resetAllConfirm:
    'Obnovit všechna nastavení na výchozí hodnoty? Zkratky, barevná schémata a nástroje zůstanou.',
  resetAllTitle: 'Obnovit nastavení',
  resetAllButton: 'Obnovit',
  fileHint: 'Navrhuje se složka aktivního panelu a soubor pod kurzorem.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Jazyk ${name} se nepodařilo načíst – jazyk zůstává beze změny. Načtěte stránku znovu nebo spusťte aplikaci ještě jednou.`,
    broken: (path: string | null) =>
      path
        ? `Soubor s nastavením byl poškozený; použijí se výchozí hodnoty. Starý soubor byl uchován jako ${path}.`
        : 'Soubor s nastavením byl poškozený; použijí se výchozí hodnoty a změny se v této relaci neukládají.',
    unreadable: (path: string | null) =>
      `Soubor s nastavením se nepodařilo přečíst (${path ?? 'settings.json'}); změny se v této relaci neukládají.`,
    newer_version: () =>
      'Soubor s nastavením pochází z novější verze; používá se, ale nepřepisuje.',
    invalid_value: (key: string | null) =>
      `Nastavení ${key ?? ''} mělo neplatnou hodnotu – použita výchozí.`,
    unknown_dropped: (key: string | null) =>
      `Neznámé nastavení ${key ?? ''} bylo vynecháno (příliš velké).`,
    not_saved: () => 'Nastavení se v této relaci neukládají.',
    other: (code: string) => `Nastavení: ${code}`,
  },
  saveFailed: (msg: string) => `Nastavení se nepodařilo uložit: ${msg}`,
};
