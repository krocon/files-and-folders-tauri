import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Nustatymai',
  search: 'Ieškoti nustatymų',
  searchPlaceholder: 'Ieškoti nustatymų…',
  categories: 'Kategorijos',
  results: (n: number) =>
    form(n, {
      one: `Rastas ${n} nustatymas`,
      few: `Rasti ${n} nustatymai`,
      other: `Rasta ${n} nustatymų`,
    }),
  noResults: 'Tinkamų nustatymų nėra.',
  resetSection: 'Atkurti skiltį',
  resetSectionOf: (name: string) => `Atkurti skiltį „${name}“`,
  close: 'Uždaryti',
  changed: 'pakeista',
  restart: 'Įsigalios paleidus kitą kartą.',
  newTabs: 'Taikoma naujoms kortelėms.',
  cat: {
    general: 'Bendra',
    view: 'Rodinys',
    behavior: 'Elgsena',
    shell: 'Apvalkalas',
    palette: 'Paletė ir indeksas',
    mcp: 'MCP (DI agentai)',
    keyboard: 'Klaviatūra',
    tools: 'Įrankiai',
    customize: 'Mygtukai ir failų tipai',
    data: 'Duomenys',
  },
  items: {
    'general.language': {
      label: 'Kalba',
      help: 'Naudotojo sąsajos kalba; pagal ją rodomos datos ir skaičiai.',
      keywords: 'kalba lokalė locale lietuvių deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Paleidus',
      help: 'Ką rodo abu skydeliai paleidus programą.',
      keywords: 'paleidimas pradžia aplankas seansas kortelės namai start',
    },
    'general.checkForUpdates': {
      label: 'Automatiškai ieškoti naujinimų',
      help: 'Kartą per dieną siunčia vieną užklausą į GitHub (be asmens duomenų) ir parodo užuominą, kai paskelbiama naujesnė versija.',
      keywords: 'naujinimas atnaujinimas versija laida nauja github internetas tinklas update',
    },
    'general.diskAccessHint': {
      label: 'Užuomina apie visišką prieigą prie disko (macOS)',
      help: 'Rodo užuominą, kol macOS dar klausia dėl kiekvieno apsaugoto aplanko atskirai. Užuomina nuveda prie jungiklio sistemos nustatymuose.',
      keywords:
        'visiška prieiga diskas teisė leidimas privatumas macos dokumentai leisti klausimas full disk access',
    },
    'view.sizeFormat': {
      label: 'Failų dydžiai',
      help: 'Dvejetainiai (1 KB = 1024 baitai), dešimtainiai (1 kB = 1000 baitų) arba tikslus baitų skaičius.',
      keywords: 'dydis baitai kb mb vienetai',
    },
    'view.dateFormat': {
      label: 'Datos formatas',
      help: 'Kaip jūsų kalboje arba metai-mėnuo-diena su laiku (kaip senojoje versijoje).',
      keywords: 'data laikas iso formatas',
    },
    'view.density': {
      label: 'Eilučių aukštis',
      help: 'Glaustas 24 px, įprastas 30 px, erdvus 34 px (kaip senojoje versijoje).',
      keywords: 'tankis glaustas kompaktiškas eilutė aukštis',
    },
    'view.sizeBars': {
      label: 'Dydžio juostos sąraše',
      help: 'Švelni juosta už kiekvieno dydžio, auganti iš dešinės: didžiausias rodomas elementas užpildo visą stulpelį, kiti – proporcingai. Aplankai įtraukiami, kai sužinomas jų dydis.',
      keywords: 'dydis juosta juostos diagrama grafikas proporcija didžiausias stulpelis',
    },
    'view.downloadRows': {
      label: 'Atsisiuntimus rodyti kaip būsimą failą',
      help: 'Kol „Atsisiųsti iš URL“ rašo failą, sąraše rodoma viena eilutė su būsimu jo pavadinimu ir eiga – kursyvu; jos pažymėti ar naudoti negalima. Išjungta: sąraše rodomi yt-dlp .part ir .ytdl failai tokie, kokie yra.',
      keywords: 'atsisiųsti atsisiuntimas url yt-dlp part ytdl eiga juosta',
    },
    'view.folderBrackets': {
      label: 'Aplankai skliaustuose',
      help: 'Aplankus rodo kaip [Pavadinimas] (senoji versija).',
      keywords: 'aplankas skliaustai pavadinimas',
    },
    'view.hideExtension': {
      label: 'Pavadinimai be plėtinio',
      help: 'Plėtinys lieka matomas stulpelyje „Plėt.“.',
      keywords: 'plėtinys priesaga pavadinimas',
    },
    'view.showHidden': {
      label: 'Rodyti paslėptus failus',
      help: 'Numatytoji naujų kortelių reikšmė; perjungiklis (Ctrl+H / ⌘⇧.) keičia dabartinę kortelę.',
      keywords: 'paslėpti failai su tašku',
    },
    'view.menuBar': {
      label: 'Meniu juosta',
      help: '„Windows“ ir „Linux“; išjungus meniu juosta pasirodo tik tada, kai ją naudojate (Alt+M).',
      keywords: 'meniu juosta',
    },
    'view.dialogKeys': {
      label: 'Spartieji klavišai ant dialogų mygtukų',
      help: 'Klavišo ženklas: spartusis klavišas po užrašo (⌘D, Enter, Esc). Pabraukta raidė: Alt („Mac“ – ⌥) + pabraukta raidė, parinkta iš užrašo dabartine kalba; Enter ir Esc veikia toliau, o negrįžtamų veiksmų mygtukai išlaiko klavišo ženklą.',
      keywords: 'dialogas mygtukas spartusis klavišas pabraukta raidė alt',
    },
    'view.columns': {
      label: 'Failų sąrašo stulpeliai',
      help: 'Kuriuos stulpelius ir kokia tvarka rodo sąrašas – abiejuose skydeliuose ir visose kortelėse. Taip pat: stulpelio antraštė, spustelėta dešiniuoju mygtuku, arba meniu „Rodinys“ → „Stulpeliai“. Pločiai kiekvienoje kortelėje savi.',
      keywords: 'stulpeliai sukurta prieiga teisės atributai tipas tvarka slėpti rodyti',
    },
    'view.thumbnailSize': {
      label: 'Miniatiūrų rodinys: plytelių dydis',
      help: 'Plytelės plotis pikseliais (64–320) kortelės miniatiūrų rodinyje („Rodinys“ → „Miniatiūrų rodinys“).',
      keywords: 'miniatiūros plytelės dydis paveikslėliai nuotraukos peržiūra rodinys',
    },
    'keyboard.layout': {
      label: 'Klaviatūros išdėstymas',
      help: 'Klavišų užrašai dialoge „Spartieji klavišai“. Automatiškai: nustatoma pagal klavišus, kuriuos spaudžiate. Jei nupieštos klaviatūros užrašai neteisingi, pasirinkite savo išdėstymą čia.',
      keywords: 'klaviatūra išdėstymas qwerty qwertz klavišai užrašai',
    },
    'keyboard.showMap': {
      label: 'Rodyti klaviatūrą sparčiųjų klavišų dialoge',
      help: 'Virš sąrašo nupiešta klaviatūra rodo, ką atlieka kiekvienas klavišas. Reikia bent 1000 × 700 pikselių lango.',
      keywords: 'klaviatūra piešinys schema klavišai spartieji klavišai',
    },
    'folderMenu.recentOrder': {
      label: 'Paskutiniai aplankai aplankų meniu ▾',
      help: 'Abėcėlės tvarka (tos pačios vietos aplankai būna greta) arba pirma patys naujausi.',
      keywords: 'aplankas meniu paskutiniai istorija tvarka rikiavimas',
    },
    'behavior.deleteToTrash': {
      label: 'Trinant perkelti į šiukšlinę',
      help: 'Išjungta: „Ištrinti“ (F8) ištrina visam laikui – visada pirma paklausiama.',
      keywords: 'ištrinti trinti šiukšlinė šiukšliadėžė visam laikui',
    },
    'behavior.confirmTrash': {
      label: 'Klausti prieš perkeliant į šiukšlinę',
      help: 'Prieš ištrinant visam laikui klausiama visada.',
      keywords: 'patvirtinti klausimas ištrinti šiukšlinė',
    },
    'behavior.doubleClick': {
      label: 'Dukart spustelėjus failą',
      help: 'Aplankai visada atidaromi.',
      keywords: 'dvigubas spustelėjimas pelė atidaryti peržiūrėti',
    },
    'behavior.spaceCalcSize': {
      label: 'Tarpo klavišas apskaičiuoja aplankų dydžius',
      help: 'Pažymint aplanką tarpo klavišu, apskaičiuojamas ir jo dydis.',
      keywords: 'tarpas žymėti aplankas dydis',
    },
    'behavior.propertiesAutoCount': {
      label: 'Savybių lange skaičiuoti automatiškai',
      help: 'Atidarius aplanko savybes, iš karto suskaičiuojami jo failai, poaplankiai ir dydis. Išjungta: tik paspaudus „Apskaičiuoti“.',
      keywords: 'savybės aplankas dydis skaičiuoti failai poaplankiai automatiškai',
    },
    'behavior.rememberFolders': {
      label: 'Įsiminti kiekvieno aplanko žymeklį ir žymėjimą',
      help: 'Kiekviena kortelė įsimena paskutinių 50 savo aplankų žymeklį, žymėjimą ir slinkties vietą, taip pat paleidus iš naujo (folder-memory.json). Išjungus pamirštama tai, kas buvo įsiminta.',
      keywords: 'įsiminti žymeklis žymėjimas pasirinkimas aplankas atmintis istorija',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Keičiant aplanką panaikinti žymėjimą',
      help: 'Įėjus į aplanką – lygiu aukštyn ar žemyn, atgal / pirmyn arba nauju keliu – pradedama be žymėjimo, taip pat ir sugrįžus. Žymeklis ir slinkties vieta vis tiek įsimenami; perjungiant korteles ir paleidžiant iš naujo žymėjimas išlieka.',
      keywords: 'panaikinti žymėjimas pasirinkimas naršyti aplankas aukštyn žemyn atgal',
    },
    'diskUsage.sizeMode': {
      label: 'Disko naudojimas: dydžiai',
      help: '„Diske“ skaičiuoja failo užimamus blokus (išretintieji ir debesies failai užima mažai); „Dydis“ yra tai, ką nurodo pats failas. Taikoma naujiems skenavimams.',
      keywords: 'disko naudojimas vieta užimta loginis dydis blokai',
    },
    'diskUsage.crossFilesystems': {
      label: 'Disko naudojimas: skenuoti žemiau esančius kitus diskus',
      help: 'Išjungta: skenuojamame aplanke prijungti diskai rodomi, bet neskenuojami.',
      keywords: 'disko naudojimas prijungti diskas tomas tinklas failų sistema',
    },
    'diskUsage.chart': {
      label: 'Disko naudojimas: diagrama',
      help: 'Žiedai rodo aplankų lygius, plytelės geriausiai parodo giliai esančius didelius failus.',
      keywords: 'disko naudojimas diagrama žiedai plytelės',
    },
    'watch.pollNetwork': {
      label: 'Stebėti tinklo diskus periodiškai tikrinant',
      help: 'Tinklo diskai apie pasikeitimus nepraneša; periodiškai tikrinant jie atnaujinami kas kelias sekundes (didesnė apkrova).',
      keywords: 'stebėti atnaujinti tinklas nfs smb tikrinimas',
    },
    'shell.enabled': {
      label: 'Apvalkalo juosta',
      help: 'Komandų eilutė virš mygtukų (Shift+F11). Vykdo tik tai, ką įvedate ir patvirtinate klavišu Enter.',
      keywords: 'apvalkalas komandų eilutė terminalas konsolė cmd shell',
    },
    'shell.loginPath': {
      label: 'Programos iš prisijungimo apvalkalo',
      help: 'Perskaito PATH ir kalbą iš jūsų prisijungimo apvalkalo, kad būtų randamos Homebrew, nvm, pnpm arba cargo programos. „Su .zshrc/.bashrc“ perskaito ir interaktyvųjį paleidimo failą, kuriame daug įrankių papildo PATH; „Prisijungimo apvalkalas“ skaito tik .zprofile/.bash_profile – tada PATH nustatykite ten.',
      keywords: 'path homebrew brew aplinka prisijungimas profilis zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: '„Windows“ apvalkalas',
      help: 'cmd.exe, kaip „Total Commander“, arba PowerShell (pwsh, jei įdiegta).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminalas',
      help: 'Terminalo laukas lango apačioje (Mod+J): tikri apvalkalai su kortelėmis. Apvalkalą pasiekia tik tai, ką ten įvedate. Nustatymų importas šio jungiklio niekada nekeičia.',
      keywords: 'terminalas konsolė pty apvalkalas zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminalo šrifto dydis',
      help: 'Pikseliais.',
      keywords: 'terminalas šriftas dydis',
    },
    'terminal.scrollback': {
      label: 'Terminalo slinkties eilutės',
      help: 'Kiek išvesties eilučių terminalas laiko, kad būtų galima slinkti atgal ir ieškoti.',
      keywords: 'terminalas slinktis istorija eilutės buferis',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (atsisiųsti iš URL)',
      help: 'Visas yt-dlp programos kelias. Tuščia: ieškoma jūsų prisijungimo apvalkalo PATH ir įprastose vietose (Homebrew …). Programa yt-dlp niekada neatsisiunčia ir nenaujina.',
      keywords: 'atsisiųsti url yt-dlp youtube vaizdas garsas programa kelias',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (atsisiųsti iš URL)',
      help: 'Visas ffmpeg kelias (ffprobe turi būti šalia). Tuščia: ieškoma. Reikia vien garsui, mp4/mkv konteineriams ir įterpimui.',
      keywords: 'atsisiųsti ffmpeg ffprobe sujungti garsas mp3 programa kelias',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript vykdymo aplinka (atsisiųsti iš URL)',
      help: 'Visas deno arba node kelias. Tuščia: ieškoma (pirma deno). Reikalinga YouTube.',
      keywords: 'atsisiųsti deno node javascript vykdymo aplinka youtube programa kelias',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool programa',
      help: 'Visas exiftool programos kelias. Tuščia: ieškoma jūsų prisijungimo apvalkalo PATH ir įprastose vietose (Homebrew …). Naudojama tik metaduomenims skaityti; programa jos niekada nenaujina.',
      keywords: 'metaduomenys exif exiftool nuotrauka muzika gairės programa kelias',
    },
    'search.recent': {
      label: 'Paskutinės paieškos',
      help: 'Paskutinės 10 paieškų išlieka ir paleidus iš naujo.',
      keywords: 'paieška ieškoti istorija paskutinės',
    },
    'search.templates': {
      label: 'Savi paieškos ruošiniai',
      help: 'Paieškos dialogo lange įrašyti ruošiniai (iki 50); pavienius ištrinkite ten.',
      keywords: 'paieška ieškoti šablonas ruošinys savas',
    },
    'selectIf.templates': {
      label: 'Savi „Pažymėti, jei“ ruošiniai',
      help: 'Dialogo lange „Pažymėti, jei…“ įrašyti ruošiniai (iki 50); pavienius ištrinkite ten.',
      keywords: 'pažymėti jei žymėti lydintysis failas šablonas ruošinys savas',
    },
    'dialogs.recent': {
      label: 'Paskutinės įrankių dialogų įvestys',
      help: '„Pažymėti, jei“, „Grupuoti failus“, „Sutvarkyti aplankus“, „Sukurti kelis aplankus“ ir „Sukurti kontrolines sumas“ atidaromi su paskutinio karto reikšmėmis.',
      keywords:
        'įsiminti paskutinės įvestys dialogas pažymėti jei grupuoti tvarkyti aplankai šablonas',
    },
    'palette.index': {
      label: 'Pavadinimų indeksas paletei',
      help: 'Žemiau paieškos aplankų esančių elementų pavadinimai, dydžiai ir datos; kuriamas fone ir nuolat atnaujinamas – tik atmintyje, niekada diske, be failų turinio. Išjungta: paletė ieško tiesiogiai aplankuose (lėčiau).',
      keywords: 'paletė indeksas paieška rasti failai viskas greitai atidaryti',
    },
    'palette.roots': {
      label: 'Paieškos aplankai',
      help: 'Po vieną aplanką eilutėje; tuščia = namų aplankas. Serverių ir archyvų aplankuose ieškoma tik tada, kai jie čia nurodyti (tiesiogiai, be indekso).',
      keywords: 'paletė indeksas šaknys aplankai paieška kur',
    },
    'palette.excludes': {
      label: 'Praleidžiami pavadinimai',
      help: 'Pavadinimai arba šablonai, skiriami „;“ – tokie failai ir aplankai neindeksuojami ir juose neieškoma (pvz., node_modules; .git; *.tmp).',
      keywords: 'paletė indeksas neįtraukti praleisti nepaisyti node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Indekso atmintis (MB)',
      help: 'Viršutinė indekso riba atmintyje (apie 50 MB milijonui elementų). Kai pilna, kitur ieškoma tiesiogiai.',
      keywords: 'paletė indeksas atmintis ram riba dydis megabaitai',
    },
    'palette.includeHidden': {
      label: 'Paslėpti elementai paletėje',
      help: 'Failai su tašku pradžioje ir paslėpti aplankai taip pat indeksuojami ir randami.',
      keywords: 'paletė paslėpti failai su tašku indeksas',
    },
    'palette.systemSearch': {
      label: 'Naudoti sistemos paiešką',
      help: 'Papildomai klausia „Spotlight“ (macOS) arba plocate/locate (Linux); kiekvienas rezultatas patikrinamas. „Windows“ neprieinama.',
      keywords: 'paletė spotlight mdfind locate plocate sistemos paieška',
    },
    'palette.maxHits': {
      label: 'Rezultatų vienai užklausai',
      help: 'Daugiausia tiek failų ir aplankų vienai užklausai (užklausai reikia nedaug atminties).',
      keywords: 'paletė rezultatai riba skaičius',
    },
    'mcp.enabled': {
      label: 'Leisti DI agentams dirbti su šia programa (MCP)',
      help: 'Išjungta: prisijungimų niekas nelaukia. Įjungta: šio kompiuterio MCP klientas (Claude Desktop, Claude Code) gali matyti skydelius, ieškoti leidžiamuose aplankuose ir siūlyti failų operacijas – dėl kiekvieno naujo kliento klausiama, o be jūsų patvirtinimo šiame lange niekas nekeičiama.',
      keywords:
        'mcp model context protocol di ai dirbtinis intelektas agentas claude asistentas sąsaja lizdas',
    },
    'mcp.allowContent': {
      label: 'Leisti skaityti failų turinį',
      help: 'Agentai gali skaityti tekstinius failus (iki 256 KiB kiekvieną) ir ieškoti failų turinyje. Išjungta: tik pavadinimai, dydžiai ir datos. Failai, kuriuose paprastai laikomi prisijungimo duomenys (.ssh, .env …), niekada neskaitomi.',
      keywords: 'mcp turinys skaityti tekstas privatumas',
    },
    'mcp.roots': {
      label: 'Aplankai, kuriuos agentai gali matyti',
      help: 'Po vieną aplanką eilutėje; tuščia = jūsų namų aplankas. Viskas už jų ribų atmetama – taip pat ir per nuorodą. Šios programos aplankai (nustatymai, ryšiai) niekada nematomi.',
      keywords: 'mcp šaknys aplankai sritis leidžiami',
    },
    'mcp.clients': {
      label: 'Visada leidžiami klientai',
      help: 'Pavadinimai, kuriems pasirinkote „Leisti visada“, po vieną eilutėje. Norėdami leidimą atšaukti, ištrinkite eilutę: klientas atjungiamas ir dėl jo vėl klausiama.',
      keywords: 'mcp klientai susiejimas visada atšaukti',
    },
    'imageOverview.tileSize': {
      label: 'Paveikslėlių apžvalga: plytelių dydis',
      help: 'Plytelės plotis pikseliais (96–640); taip pat slankikliu, Mod+= / Mod+- ir Mod+pelės ratuku.',
      keywords: 'paveikslėlių apžvalga miniatiūros plytelės dydis nuotraukos',
    },
    'imageOverview.sort': {
      label: 'Paveikslėlių apžvalga: tvarka',
      help: 'Paveikslėlių tvarka paveikslėlių apžvalgoje (Mod+Shift+I).',
      keywords: 'paveikslėlių apžvalga rikiuoti tvarka nuotraukos',
    },
    'imageOverview.tree': {
      label: 'Paveikslėlių apžvalga: aplankų medis',
      help: 'Kairėje nuo paveikslėlių rodo aplanką ir jo poaplankius.',
      keywords: 'paveikslėlių apžvalga medis aplankai',
    },
    'imageOverview.treeWidth': {
      label: 'Paveikslėlių apžvalga: medžio plotis',
      help: 'Pikseliais; galima keisti ir velkant jo kraštą.',
      keywords: 'paveikslėlių apžvalga medis plotis',
    },
    'imageOverview.largeMode': {
      label: 'Paveikslėlių apžvalga: didysis rodinys',
      help: 'Kur dvigubas spustelėjimas parodo paveikslėlį; jį rodant perjungiama klavišu F.',
      keywords: 'paveikslėlių apžvalga didysis rodinys visas ekranas langas',
    },
  },
  values: {
    auto: 'Automatiškai',
    system: 'Kaip sistemos',
    session: 'Atkurti korteles',
    home: 'Namų aplankas',
    binary: 'Dvejetainiai (KB)',
    decimal: 'Dešimtainiai (kB)',
    bytes: 'Baitai',
    locale: 'Kalbos formatas',
    iso: 'mmmm-mm-dd hh:mm',
    condensed: 'Glaustas',
    normal: 'Įprastas',
    spacious: 'Erdvus',
    open: 'Atidaryti numatytąja programa',
    download: 'Atsisiųsti',
    view: 'Peržiūrėti (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Išjungta',
    login: 'Prisijungimo apvalkalas (.zprofile)',
    loginInteractive: 'Prisijungimo apvalkalas su .zshrc/.bashrc',
    allocated: 'Diske',
    logical: 'Dydis',
    sunburst: 'Žiedai',
    treemap: 'Plytelės',
    alpha: 'Pagal abėcėlę',
    recent: 'Pirma naujausi',
    window: 'Lange',
    screen: 'Visame ekrane',
    name: 'Pavadinimas',
    date: 'Data',
    size: 'Dydis',
    keycap: 'Klavišo ženklas',
    underline: 'Pabraukta raidė',
    type: 'Tipas',
  } as Readonly<Record<string, string>>,
  on: 'Įjungta',
  clearRecent: 'Išvalyti',
  shellIntro:
    'Apvalkalo istorija laikoma programos aplanke, faile shell-history.json (100 komandų).',
  mcpIntro:
    'MCP leidžia DI agentui dirbti su veikiančia programa: jis mato tai, ką matote jūs, ir siūlo; jūs patvirtinate. Įrankių apvalkalui, failams atidaryti, slaptažodžiams ar jungtis prie serverių nėra.',
  mcpSetup:
    'Klientą sukonfigūruokite šios programos komanda su argumentu --mcp (docs/mcp.md). Prisijungti gali tik jūsų naudotojo paskyros programos šiame kompiuteryje.',
  mcpShowLog: 'Ryšiai ir žurnalas…',
  paletteIntro:
    'Komandų paletė (Mod+Shift+P) randa veiksmus, aplankus ir failus. Indeksas yra tik atmintyje ir dingsta uždarius programą.',
  indexState: {
    off: 'Indeksas išjungtas.',
    waiting: 'Indeksas netrukus bus pradėtas kurti.',
    building: 'Indeksas kuriamas…',
    ready: 'Indeksas paruoštas.',
  } as Readonly<Record<string, string>>,
  indexInfo: (n: number, mb: number, max: number, ms: number) =>
    `${entries(n, n.toLocaleString())}, ${mb} iš ${max} MB, sukurta per ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Pasiekta atminties riba: indekse yra ne visi elementai.',
  indexProblems: (list: readonly string[]) =>
    `Praleista (netinkamas aplankas arba šablonas): ${list.join(', ')}`,
  indexWakesDisks:
    'Kuriant indeksą perskaitomas kiekvienas aplankas ir pažadinami miegantys diskai. Be jo paletė ieško tiesiogiai ir randa mažiau.',
  indexNotWatching:
    'Pasikeitimai nestebimi (per daug aplankų) – indeksas atnaujinamas kas valandą.',
  rebuildIndex: 'Sukurti iš naujo',
  clearIndex: 'Pašalinti iš atminties',
  linesPlaceholder: 'Po vieną eilutėje',
  clearShellHistory: 'Išvalyti apvalkalo istoriją',
  shellHistoryCleared: 'Apvalkalo istorija išvalyta.',
  recentCount: (n: number) =>
    form(n, {
      one: `Įsiminta ${n} paieška`,
      few: `Įsimintos ${n} paieškos`,
      other: `Įsiminta ${n} paieškų`,
    }),
  templateCount: (n: number) =>
    `${n} ${form(n, { one: 'savas ruošinys', few: 'savi ruošiniai', other: 'savų ruošinių' })}`,
  dialogCount: (n: number) =>
    form(n, {
      one: `Įsimintas ${n} dialogas`,
      few: `Įsiminti ${n} dialogai`,
      other: `Įsiminta ${n} dialogų`,
    }),
  keyboardIntro: 'Kiekvieno veiksmo spartieji klavišai; jūsų pakeitimai laikomi faile keymap.json.',
  editShortcuts: 'Redaguoti sparčiuosius klavišus…',
  resetShortcuts: 'Atkurti visus sparčiuosius klavišus',
  overridden: (n: number) =>
    form(n, {
      one: `Pakeistas ${n} veiksmas`,
      few: `Pakeisti ${n} veiksmai`,
      other: `Pakeista ${n} veiksmų`,
    }),
  conflicts: (n: number) =>
    n === 0
      ? 'Konfliktų nėra.'
      : `${n} ${form(n, { one: 'konfliktas', few: 'konfliktai', other: 'konfliktų' })}:`,
  toolsIntro:
    'Išoriniai įrankiai konfigūruojami faile tools.json (be apvalkalo, argumentų sąrašai).',
  editTools: 'Įrankių konfigūracija…',
  toolCount: (n: number) =>
    `${n} ${form(n, { one: 'įrankis', few: 'įrankiai', other: 'įrankių' })}`,
  customizeIntro:
    'Apatinės juostos mygtukai (buttons.json) ir failų tipai piktogramoms bei žymėjimui (filetypes.json).',
  editButtons: 'Mygtukų konfigūracija…',
  editFileTypes: 'Failų tipai…',
  editColumns: 'Stulpeliai…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Mygtukai: įtaisytieji.'
      : `Mygtukai: ${form(n, {
          one: `pakeistas ${n} rinkinys`,
          few: `pakeisti ${n} rinkiniai`,
          other: `pakeista ${n} rinkinių`,
        })}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Failų tipai: ${n} ${form(n, { one: 'kategorija', few: 'kategorijos', other: 'kategorijų' })}${own ? ' (jūsų)' : ' (įtaisytosios)'}.`,
  dataIntro:
    'Visi nustatymai viename faile: nustatymai, spartieji klavišai, spalvų schemos, pervadinimo ruošiniai, įrankiai, mygtukai, failų tipai.',
  exportTo: 'Eksportuoti į aplanką',
  export: 'Eksportuoti',
  exported: (path: string) => `Eksportuota į ${path}`,
  importFrom: 'Importuoti failą',
  import: 'Importuoti',
  importParts: 'Importuoti',
  parts: {
    settings: 'Nustatymai',
    keymap: 'Spartieji klavišai',
    themes: 'Spalvų schemos',
    renamePresets: 'Pervadinimo ruošiniai',
    tools: 'Įrankiai',
    buttons: 'Mygtukai',
    fileTypes: 'Failų tipai',
    starter: 'Paleidimo meniu',
    fileActions: 'Dvigubo spustelėjimo veiksmai',
    urlDownload: 'Atsisiuntimo ruošiniai',
    connections: 'Serverių ryšiai (be slaptažodžių)',
  },
  toolsWarning:
    'Įrankiai, paleidimo meniu įrašai ir dvigubo spustelėjimo veiksmai paleidžia programas – importuokite juos tik iš failo, kuriuo pasitikite.',
  imported: (parts: string) => `Importuota: ${parts}.`,
  importedNothing: 'Niekas neimportuota.',
  skipped: (part: string) => `${part}: faile nėra arba netinkama – praleista.`,
  failed: (part: string, path: string) => `${part}: įrašyti nepavyko (${path}).`,
  resetAll: 'Atkurti visus nustatymus',
  resetAllConfirm:
    'Atkurti numatytąsias visų nustatymų reikšmes? Spartieji klavišai, spalvų schemos ir įrankiai lieka.',
  resetAllTitle: 'Atkurti nustatymus',
  resetAllButton: 'Atkurti',
  fileHint: 'Siūlomas aktyviojo skydelio aplankas ir failas, ant kurio yra žymeklis.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} – kalbos įkelti nepavyko, ji lieka tokia, kokia buvo. Įkelkite puslapį arba paleiskite programą iš naujo.`,
    broken: (path: string | null) =>
      path
        ? `Nustatymų failas buvo sugadintas; naudojamos numatytosios reikšmės. Senasis failas paliktas kaip ${path}.`
        : 'Nustatymų failas buvo sugadintas; naudojamos numatytosios reikšmės, o pakeitimai šio seanso metu neįrašomi.',
    unreadable: (path: string | null) =>
      `Nustatymų failo perskaityti nepavyko (${path ?? 'settings.json'}); pakeitimai šio seanso metu neįrašomi.`,
    newer_version: () =>
      'Nustatymų failas yra naujesnės versijos; jis naudojamas, bet neperrašomas.',
    invalid_value: (key: string | null) =>
      `Nustatymo ${key ?? ''} reikšmė buvo netinkama – naudojama numatytoji.`,
    unknown_dropped: (key: string | null) =>
      `Nežinomo nustatymo ${key ?? ''} atsisakyta (per didelis).`,
    not_saved: () => 'Nustatymai šio seanso metu neįrašomi.',
    other: (code: string) => `Nustatymai: ${code}`,
  },
  saveFailed: (msg: string) => `Nustatymų įrašyti nepavyko: ${msg}`,
};
