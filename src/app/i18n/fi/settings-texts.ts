import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Asetukset',
  search: 'Etsi asetuksista',
  searchPlaceholder: 'Etsi asetuksista…',
  categories: 'Luokat',
  results: (n: number) => `${count(n, 'asetus', 'asetusta')} löytyi`,
  noResults: 'Mikään asetus ei vastaa hakua.',
  resetSection: 'Palauta osion oletukset',
  resetSectionOf: (name: string) => `Palauta osion oletukset: ${name}`,
  close: 'Sulje',
  changed: 'muutettu',
  restart: 'Tulee voimaan seuraavassa käynnistyksessä.',
  newTabs: 'Koskee uusia välilehtiä.',
  cat: {
    general: 'Yleiset',
    view: 'Näkymä',
    behavior: 'Toiminta',
    shell: 'Komentorivi',
    palette: 'Paletti ja hakemisto',
    mcp: 'MCP (tekoälyagentit)',
    keyboard: 'Näppäimistö',
    tools: 'Työkalut',
    customize: 'Painikkeet ja tiedostotyypit',
    data: 'Tiedot',
  },
  items: {
    'general.language': {
      label: 'Kieli',
      help: 'Käyttöliittymän kieli; päivämäärät ja luvut noudattavat sitä.',
      keywords: 'kieli suomi language locale deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Käynnistettäessä',
      help: 'Mitä molemmat paneelit näyttävät, kun sovellus käynnistyy.',
      keywords: 'käynnistys aloitus kansio istunto välilehdet koti',
    },
    'general.checkForUpdates': {
      label: 'Tarkista päivitykset automaattisesti',
      help: 'Lähettää kerran päivässä yhden pyynnön GitHubiin (ei henkilötietoja) ja näyttää vihjeen, kun uudempi versio on julkaistu.',
      keywords: 'päivitys versio julkaisu uusi github internet verkko',
    },
    'general.diskAccessHint': {
      label: 'Vihje koko levyn käytöstä (macOS)',
      help: 'Näyttää vihjeen niin kauan kuin macOS kysyy vielä jokaisesta suojatusta kansiosta erikseen. Vihjeestä pääsee Järjestelmäasetusten kytkimeen.',
      keywords: 'koko levyn käyttö oikeus lupa tietosuoja macos dokumentit salli kysely',
    },
    'view.sizeFormat': {
      label: 'Tiedostokoot',
      help: 'Binaarinen (1 KB = 1024 tavua), desimaalinen (1 kB = 1000 tavua) tai tarkat tavut.',
      keywords: 'koko tavut kt mt kb mb yksiköt',
    },
    'view.dateFormat': {
      label: 'Päiväyksen muoto',
      help: 'Kielesi mukaan tai vuosi-kuukausi-päivä ja kellonaika (kuten vanhassa versiossa).',
      keywords: 'päivämäärä päiväys aika kellonaika iso muoto',
    },
    'view.density': {
      label: 'Rivikorkeus',
      help: 'Tiivis 24 px, normaali 30 px, väljä 34 px (kuten vanhassa versiossa).',
      keywords: 'tiheys tiivis kompakti rivi korkeus',
    },
    'view.sizeBars': {
      label: 'Kokopalkit luettelossa',
      help: 'Hillitty palkki jokaisen koon takana, kasvaa oikealta: suurin näytetty kohde täyttää sarakkeen, muut suhteessa siihen. Kansiot ovat mukana, kun niiden koko on tiedossa.',
      keywords: 'koko palkki palkit kaavio suhde suurin sarake',
    },
    'view.downloadRows': {
      label: 'Näytä lataukset tulevana tiedostona',
      help: 'Kun ”Lataa URL-osoitteista” kirjoittaa tiedostoa, luettelossa on yksi rivi, jossa ovat tuleva nimi ja edistyminen – kursivoituna; sitä ei voi valita eikä käyttää. Pois päältä: luettelo näyttää yt-dlp:n .part- ja .ytdl-tiedostot sellaisinaan.',
      keywords: 'lataus lataa url yt-dlp part ytdl edistyminen palkki',
    },
    'view.folderBrackets': {
      label: 'Kansiot hakasulkeissa',
      help: 'Näyttää kansiot muodossa [Nimi] (vanha versio).',
      keywords: 'kansio hakasulkeet nimi',
    },
    'view.hideExtension': {
      label: 'Nimet ilman tunnistetta',
      help: 'Tunniste näkyy edelleen Tunniste-sarakkeessa.',
      keywords: 'tunniste pääte nimi',
    },
    'view.showHidden': {
      label: 'Näytä piilotetut tiedostot',
      help: 'Uusien välilehtien oletus; vaihtotoiminto (Ctrl+H / ⌘⇧.) muuttaa nykyistä välilehteä.',
      keywords: 'piilotettu piilotiedostot piste',
    },
    'view.menuBar': {
      label: 'Valikkopalkki',
      help: 'Windows ja Linux; ilman tätä valikkopalkki tulee näkyviin vain käytön ajaksi (Alt+M).',
      keywords: 'valikko palkki',
    },
    'view.dialogKeys': {
      label: 'Pikanäppäimet valintaikkunoiden painikkeissa',
      help: 'Näppäinhattu: pikanäppäin tekstin perässä (⌘D, Enter, Esc). Alleviivattu kirjain: Alt (Macissa ⌥) + alleviivattu kirjain, joka valitaan nykyisen kielen painiketekstistä; Enter ja Esc toimivat edelleen, ja painikkeet, joiden toimintoa ei voi kumota, säilyttävät näppäinhattunsa.',
      keywords: 'valintaikkuna painike pikanäppäin näppäin alleviivaus alt',
    },
    'view.columns': {
      label: 'Tiedostoluettelon sarakkeet',
      help: 'Mitkä sarakkeet luettelossa näkyvät ja missä järjestyksessä, molemmissa paneeleissa ja kaikissa välilehdissä. Myös: sarakeotsikon pikavalikko, valikko Näytä → Sarakkeet. Leveydet ovat välilehtikohtaisia.',
      keywords: 'sarakkeet luotu käytetty oikeudet määritteet tyyppi järjestys piilota näytä',
    },
    'view.thumbnailSize': {
      label: 'Pienoiskuvanäkymä: ruudun koko',
      help: 'Ruudun leveys kuvapisteinä (64–320) välilehden pienoiskuvanäkymässä (Näytä → Pienoiskuvanäkymä).',
      keywords: 'pienoiskuvat ruudut koko kuvat valokuvat esikatselu näkymä',
    },
    'keyboard.layout': {
      label: 'Näppäimistöasettelu',
      help: 'Näppäinten merkinnät valintaikkunassa ”Pikanäppäimet”. Automaattinen: päätellään näppäimistä, joita painat. Jos piirretyn näppäimistön merkinnät ovat väärät, valitse oma asettelusi tästä.',
      keywords: 'näppäimistö asettelu qwerty qwertz näppäimet merkinnät',
    },
    'keyboard.showMap': {
      label: 'Näytä näppäimistö pikanäppäinten valintaikkunassa',
      help: 'Luettelon yläpuolelle piirretty näppäimistö näyttää, mitä kukin näppäin tekee. Ikkunan koon on oltava vähintään 1000 × 700 kuvapistettä.',
      keywords: 'näppäimistö piirros kartta näppäimet pikanäppäimet',
    },
    'folderMenu.recentOrder': {
      label: 'Viimeisimmät kansiot kansiovalikossa ▾',
      help: 'Aakkosjärjestyksessä (saman paikan kansiot vierekkäin) tai viimeksi käytetty ensin.',
      keywords: 'kansio valikko viimeisimmät historia järjestys lajittelu',
    },
    'behavior.deleteToTrash': {
      label: 'Poistaminen siirtää roskakoriin',
      help: 'Pois päältä: Poista (F8) poistaa pysyvästi – aina kysymällä ensin.',
      keywords: 'poista roskakori pysyvästi',
    },
    'behavior.confirmTrash': {
      label: 'Kysy ennen roskakoriin siirtämistä',
      help: 'Pysyvästä poistamisesta kysytään aina.',
      keywords: 'vahvista kysymys poista roskakori',
    },
    'behavior.doubleClick': {
      label: 'Tiedoston kaksoisnapsautus',
      help: 'Kansiot avautuvat aina.',
      keywords: 'kaksoisnapsautus kaksoisklikkaus hiiri avaa näytä',
    },
    'behavior.spaceCalcSize': {
      label: 'Välilyönti laskee kansioiden koot',
      help: 'Kansion valitseminen välilyönnillä laskee myös sen koon.',
      keywords: 'välilyönti valitse kansio koko',
    },
    'behavior.propertiesAutoCount': {
      label: 'Laske automaattisesti ominaisuuksissa',
      help: 'Kansion ominaisuudet laskevat heti sen tiedostot, alikansiot ja koon. Pois päältä: vasta painikkeella ”Laske”.',
      keywords: 'ominaisuudet kansio koko laske tiedostot alikansiot automaattinen',
    },
    'behavior.rememberFolders': {
      label: 'Muista kohdistin ja valinnat kansioittain',
      help: 'Kukin välilehti muistaa 50 viimeisimmän kansionsa kohdistimen, valinnat ja vierityskohdan, myös uudelleenkäynnistyksen jälkeen (folder-memory.json). Poistaminen käytöstä unohtaa tallennetut tiedot.',
      keywords: 'muista kohdistin valinnat valinta kansio uudelleenkäynnistys muisti historia',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Tyhjennä valinnat kansiota vaihdettaessa',
      help: 'Kansioon siirryttäessä – tason verran ylös tai alas, taakse/eteen tai uuteen polkuun – mitään ei ole valittuna, ei myöskään palattaessa. Kohdistin ja vierityskohta muistetaan edelleen; välilehden vaihtaminen ja uudelleenkäynnistys säilyttävät valinnat.',
      keywords: 'tyhjennä poista valinta valinnat siirry kansio ylös alas takaisin',
    },
    'diskUsage.sizeMode': {
      label: 'Levynkäyttö: koot',
      help: 'Levyllä laskee lohkot, jotka tiedosto vie (harvat tiedostot ja pilvitiedostot vievät vähän); koko on se, minkä tiedosto ilmoittaa. Koskee uusia skannauksia.',
      keywords: 'levynkäyttö tila varattu looginen koko lohkot',
    },
    'diskUsage.crossFilesystems': {
      label: 'Levynkäyttö: skannaa myös alla olevat muut asemat',
      help: 'Pois päältä: skannattavan kansion sisään liitetyt asemat näytetään mutta niitä ei skannata.',
      keywords: 'levynkäyttö liitos asema taltio verkko tiedostojärjestelmä',
    },
    'diskUsage.chart': {
      label: 'Levynkäyttö: kaavio',
      help: 'Renkaat näyttävät kansiotasot, ruudut paljastavat parhaiten syvällä olevat suuret tiedostot.',
      keywords: 'levynkäyttö kaavio renkaat ruudut',
    },
    'watch.pollNetwork': {
      label: 'Seuraa verkkoasemia kyselemällä',
      help: 'Verkkoasemat eivät ilmoita muutoksista; kysely päivittää ne muutaman sekunnin välein (enemmän kuormaa).',
      keywords: 'seuranta päivitys verkko nfs smb kysely',
    },
    'shell.enabled': {
      label: 'Komentorivi',
      help: 'Komentorivi painikkeiden yläpuolella (Shift+F11). Se suorittaa vain sen, minkä kirjoitat ja vahvistat Enterillä.',
      keywords: 'komentorivi komentotulkki pääte konsoli cmd shell',
    },
    'shell.loginPath': {
      label: 'Ohjelmat kirjautumistulkista',
      help: 'Lukee PATHin ja kielen kirjautumistulkistasi, jotta Homebrew’n, nvm:n, pnpm:n ja cargon ohjelmat löytyvät. ”Kirjautumistulkki, jossa .zshrc/.bashrc” lukee myös vuorovaikutteisen käynnistystiedoston, jossa monet työkalut laajentavat PATHia; ”Kirjautumistulkki” lukee vain tiedoston .zprofile/.bash_profile – aseta PATH silloin siellä.',
      keywords: 'path homebrew brew ympäristö kirjautuminen login profile zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Komentotulkki Windowsissa',
      help: 'cmd.exe kuten Total Commanderissa tai PowerShell (pwsh, jos asennettu).',
      keywords: 'windows cmd powershell pwsh komentotulkki',
    },
    'terminal.enabled': {
      label: 'Pääte',
      help: 'Päätekenttä ikkunan alaosassa (Mod+J): oikeita komentotulkkeja välilehdissä. Komentotulkille päätyy vain se, minkä kirjoitat siihen. Asetusten tuonti ei koskaan muuta tätä kytkintä.',
      keywords: 'pääte konsoli pty shell zsh bash powershell xterm terminal',
    },
    'terminal.fontSize': {
      label: 'Päätteen fonttikoko',
      help: 'Kuvapisteinä.',
      keywords: 'pääte fontti fonttikoko koko',
    },
    'terminal.scrollback': {
      label: 'Päätteen vieritysrivit',
      help: 'Montako tulosteriviä pääte säilyttää taaksepäin vieritystä ja hakua varten.',
      keywords: 'pääte vieritys historia rivit puskuri',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Lataa URL-osoitteista)',
      help: 'yt-dlp-ohjelman täysi polku. Tyhjä: sitä etsitään kirjautumistulkkisi PATHista ja tavallisista paikoista (Homebrew …). Sovellus ei koskaan lataa eikä päivitä yt-dlp:tä.',
      keywords: 'lataa lataus url yt-dlp youtube video ääni ohjelma polku',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Lataa URL-osoitteista)',
      help: 'ffmpeg-ohjelman täysi polku (ffprobe oletetaan sen viereen). Tyhjä: etsitään. Tarvitaan pelkkään ääneen, mp4/mkv-säiliöihin ja upottamiseen.',
      keywords: 'lataa lataus ffmpeg ffprobe yhdistä ääni mp3 ohjelma polku',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-ajoympäristö (Lataa URL-osoitteista)',
      help: 'Ohjelman deno tai node täysi polku. Tyhjä: etsitään (deno ensin). YouTube tarvitsee sellaisen.',
      keywords: 'lataa lataus deno node javascript ajoympäristö youtube ohjelma polku',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-ohjelma',
      help: 'exiftool-ohjelman täysi polku. Tyhjä: sitä etsitään kirjautumistulkkisi PATHista ja tavallisista paikoista (Homebrew …). Käytetään vain metatietojen lukemiseen; sovellus ei koskaan päivitä sitä.',
      keywords: 'metatiedot exif exiftool valokuva musiikki tagit ohjelma polku',
    },
    'search.recent': {
      label: 'Viimeisimmät haut',
      help: '10 viimeisintä hakua säilyvät uudelleenkäynnistyksen yli.',
      keywords: 'haku etsi historia viimeisimmät',
    },
    'search.templates': {
      label: 'Omat hakumallit',
      help: 'Hakuikkunassa tallennetut mallit (enintään 50); yksittäisiä voi poistaa siellä.',
      keywords: 'haku etsi malli esiasetus oma',
    },
    'selectIf.templates': {
      label: 'Omat ”Valitse, jos” -mallit',
      help: 'Ikkunassa ”Valitse, jos…” tallennetut mallit (enintään 50); yksittäisiä voi poistaa siellä.',
      keywords: 'valitse jos paritiedosto malli esiasetus oma',
    },
    'dialogs.recent': {
      label: 'Työkaluikkunoiden viimeisimmät syötteet',
      help: '”Valitse, jos”, ”Ryhmittele tiedostot”, ”Siivoa kansiot”, ”Luo useita kansioita” ja ”Luo tarkistussummat” avautuvat viimeksi käytetyillä arvoilla.',
      keywords: 'muista viimeisin syöte valintaikkuna valitse jos ryhmittele siivoa kansiot malli',
    },
    'palette.index': {
      label: 'Paletin nimihakemisto',
      help: 'Hakukansioissa ja niiden alikansioissa olevien kohteiden nimet, koot ja päiväykset; luodaan taustalla ja pidetään ajan tasalla – vain muistissa, ei koskaan levyllä, ei tiedostojen sisältöä. Pois päältä: paletti etsii suoraan kansioista (hitaampi).',
      keywords: 'paletti hakemisto indeksi haku etsi tiedostot kaikki pika-avaus',
    },
    'palette.roots': {
      label: 'Hakukansiot',
      help: 'Yksi kansio riviä kohden; tyhjä = kotikansio. Palvelin- ja arkistokansioista etsitään vain, jos ne on lueteltu tässä (suoraan, ilman hakemistoa).',
      keywords: 'paletti hakemisto juuret kansiot haku missä',
    },
    'palette.excludes': {
      label: 'Ohitettavat nimet',
      help: 'Nimiä tai kaavoja, erottimena ”;” – tällaisia tiedostoja ja kansioita ei oteta hakemistoon eikä niistä etsitä (esim. node_modules; .git; *.tmp).',
      keywords: 'paletti hakemisto jätä pois ohita node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Hakemiston muisti (MB)',
      help: 'Hakemiston yläraja muistissa (noin 50 MB miljoonaa kohdetta kohden). Kun se on täynnä, loput etsitään suoraan.',
      keywords: 'paletti hakemisto muisti ram raja koko megatavut',
    },
    'palette.includeHidden': {
      label: 'Piilotetut kohteet paletissa',
      help: 'Myös pisteellä alkavat tiedostot ja piilotetut kansiot otetaan hakemistoon ja löytyvät.',
      keywords: 'paletti piilotettu piste tiedostot hakemisto',
    },
    'palette.systemSearch': {
      label: 'Käytä järjestelmän hakua',
      help: 'Kysyy lisäksi Spotlightilta (macOS) tai plocate/locatelta (Linux); jokainen tulos tarkistetaan. Ei saatavilla Windowsissa.',
      keywords: 'paletti spotlight mdfind locate plocate järjestelmä haku',
    },
    'palette.maxHits': {
      label: 'Osumia hakua kohden',
      help: 'Enintään näin monta tiedostoa ja kansiota hakua kohden (haun muistinkäyttö pysyy pienenä).',
      keywords: 'paletti osumat raja tulokset määrä',
    },
    'mcp.enabled': {
      label: 'Anna tekoälyagenttien käyttää tätä sovellusta (MCP)',
      help: 'Pois päältä: mikään ei kuuntele. Päällä: tämän tietokoneen MCP-asiakas (Claude Desktop, Claude Code) voi nähdä paneelit, etsiä sallituista kansioista ja ehdottaa tiedostotoimintoja – jokaisesta uudesta asiakkaasta kysytään, eikä mitään muuteta ilman vahvistustasi tässä ikkunassa.',
      keywords: 'mcp model context protocol tekoäly agentti claude avustaja rajapinta',
    },
    'mcp.allowContent': {
      label: 'Salli tiedostojen sisältö',
      help: 'Agentit saavat lukea tekstitiedostoja (enintään 256 KiB kustakin) ja etsiä tiedostojen sisältä. Pois päältä: vain nimet, koot ja päiväykset. Tiedostoja, joissa tavallisesti on tunnuksia (.ssh, .env …), ei koskaan lueta.',
      keywords: 'mcp sisältö lue teksti yksityisyys',
    },
    'mcp.roots': {
      label: 'Kansiot, jotka agentit saavat nähdä',
      help: 'Yksi kansio riviä kohden; tyhjä = kotikansiosi. Kaikki muu estetään – myös linkin kautta. Tämän sovelluksen omat kansiot (asetukset, yhteydet) eivät ole koskaan näkyvissä.',
      keywords: 'mcp juuret kansiot laajuus sallittu',
    },
    'mcp.clients': {
      label: 'Aina sallitut asiakkaat',
      help: 'Nimet, joille vastasit ”Salli aina”, yksi riviä kohden. Peru lupa poistamalla rivi: asiakkaan yhteys katkaistaan ja siitä kysytään uudelleen.',
      keywords: 'mcp asiakkaat pariliitos aina peru',
    },
    'imageOverview.tileSize': {
      label: 'Kuvien yleisnäkymä: ruudun koko',
      help: 'Ruudun leveys kuvapisteinä (96–640); myös liukusäätimellä, Mod+= / Mod+- ja Mod+hiiren rulla.',
      keywords: 'kuvat yleisnäkymä pienoiskuvat ruudut koko valokuvat',
    },
    'imageOverview.sort': {
      label: 'Kuvien yleisnäkymä: järjestys',
      help: 'Kuvien järjestys kuvien yleisnäkymässä (Mod+Shift+I).',
      keywords: 'kuvat yleisnäkymä lajittelu järjestys',
    },
    'imageOverview.tree': {
      label: 'Kuvien yleisnäkymä: kansiopuu',
      help: 'Näyttää kansion ja sen alikansiot kuvien vasemmalla puolella.',
      keywords: 'kuvat yleisnäkymä puu kansiot',
    },
    'imageOverview.treeWidth': {
      label: 'Kuvien yleisnäkymä: puun leveys',
      help: 'Kuvapisteinä; myös reunasta vetämällä.',
      keywords: 'kuvat yleisnäkymä puu leveys',
    },
    'imageOverview.largeMode': {
      label: 'Kuvien yleisnäkymä: suuri näkymä',
      help: 'Missä kaksoisnapsautus näyttää kuvan; F vaihtaa tilaa, kun kuva on näkyvissä.',
      keywords: 'kuvat yleisnäkymä suuri näkymä koko näyttö ikkuna',
    },
  },
  values: {
    auto: 'Automaattinen',
    system: 'Järjestelmä',
    session: 'Palauta välilehdet',
    home: 'Kotikansio',
    binary: 'Binaarinen (KB)',
    decimal: 'Desimaalinen (kB)',
    bytes: 'Tavut',
    locale: 'Kielen mukainen muoto',
    iso: 'vvvv-kk-pp tt:mm',
    condensed: 'Tiivis',
    normal: 'Normaali',
    spacious: 'Väljä',
    open: 'Avaa oletussovelluksella',
    download: 'Lataa',
    view: 'Näytä (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Pois päältä',
    login: 'Kirjautumistulkki (.zprofile)',
    loginInteractive: 'Kirjautumistulkki, jossa .zshrc/.bashrc',
    allocated: 'Levyllä',
    logical: 'Koko',
    sunburst: 'Renkaat',
    treemap: 'Ruudut',
    alpha: 'Aakkosjärjestys',
    recent: 'Viimeksi käytetty ensin',
    window: 'Ikkunassa',
    screen: 'Koko näytöllä',
    name: 'Nimi',
    date: 'Päiväys',
    size: 'Koko',
    keycap: 'Näppäinhattu',
    underline: 'Alleviivattu kirjain',
    type: 'Tyyppi',
  } as Readonly<Record<string, string>>,
  on: 'Päällä',
  clearRecent: 'Tyhjennä',
  shellIntro:
    'Komentohistoria säilytetään sovelluksen kansion tiedostossa shell-history.json (100 komentoa).',
  mcpIntro:
    'MCP antaa tekoälyagentin työskennellä käynnissä olevan sovelluksen kanssa: se näkee sen, minkä sinäkin, ja ehdottaa; sinä vahvistat. Komentotulkille, tiedostojen avaamiselle, salasanoille tai palvelimiin yhdistämiselle ei ole työkalua.',
  mcpSetup:
    'Määritä asiakas tämän sovelluksen komennolla ja argumentilla --mcp (docs/mcp.md). Vain oman käyttäjätilisi ohjelmat tällä tietokoneella voivat yhdistää.',
  mcpShowLog: 'Yhteydet ja loki…',
  paletteIntro:
    'Komentopaletti (Mod+Shift+P) löytää toiminnot, kansiot ja tiedostot. Hakemisto on vain muistissa ja katoaa, kun sovellus suljetaan.',
  indexState: {
    off: 'Hakemisto ei ole käytössä.',
    waiting: 'Hakemisto käynnistyy hetken kuluttua.',
    building: 'Hakemistoa luodaan…',
    ready: 'Hakemisto on valmis.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString('fi-FI')} ${entries === 1 ? 'kohde' : 'kohdetta'}, ${mb} / ${max} MB, luotu ${(ms / 1000).toLocaleString('fi-FI', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} sekunnissa`,
  indexFull: 'Muistiraja saavutettu: kaikki kohteet eivät ole hakemistossa.',
  indexProblems: (list: readonly string[]) =>
    `Jätetty pois (ei käyttökelpoinen kansio tai kaava): ${list.join(', ')}`,
  indexWakesDisks:
    'Hakemiston luominen lukee jokaisen kansion ja herättää lepotilassa olevat levyt. Ilman sitä paletti etsii suoraan ja löytää vähemmän.',
  indexNotWatching:
    'Muutoksia ei seurata (liian monta kansiota) – hakemisto uusitaan tunnin välein.',
  rebuildIndex: 'Luo uudelleen',
  clearIndex: 'Poista muistista',
  linesPlaceholder: 'Yksi riviä kohden',
  clearShellHistory: 'Tyhjennä komentohistoria',
  shellHistoryCleared: 'Komentohistoria tyhjennettiin.',
  recentCount: (n: number) => `${count(n, 'haku', 'hakua')} muistissa`,
  templateCount: (n: number) => count(n, 'oma malli', 'omaa mallia'),
  dialogCount: (n: number) => `${count(n, 'valintaikkuna', 'valintaikkunaa')} muistissa`,
  // keyboard
  keyboardIntro: 'Pikanäppäimet toiminnoittain; muutoksesi säilytetään tiedostossa keymap.json.',
  editShortcuts: 'Muokkaa pikanäppäimiä…',
  resetShortcuts: 'Palauta kaikki pikanäppäimet',
  overridden: (n: number) => `${count(n, 'toiminto', 'toimintoa')} muutettu`,
  conflicts: (n: number) =>
    n === 0 ? 'Ei ristiriitoja.' : `${count(n, 'ristiriita', 'ristiriitaa')}:`,
  // tools
  toolsIntro:
    'Ulkoiset työkalut määritetään tiedostossa tools.json (ei komentotulkkia, argumenttiluettelot).',
  editTools: 'Työkalujen määritykset…',
  toolCount: (n: number) => count(n, 'työkalu', 'työkalua'),
  // buttons & file types (design 022)
  customizeIntro:
    'Alapalkin painikkeet (buttons.json) sekä tiedostotyypit kuvakkeita ja valitsemista varten (filetypes.json).',
  editButtons: 'Painikkeiden määritykset…',
  editFileTypes: 'Tiedostotyypit…',
  editColumns: 'Sarakkeet…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Painikkeet: sisäiset.' : `Painikkeet: ${count(n, 'sarja', 'sarjaa')} muutettu.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tiedostotyypit: ${count(n, 'luokka', 'luokkaa')}${own ? ' (omat)' : ' (sisäiset)'}.`,
  // data
  dataIntro:
    'Kaikki yhdessä tiedostossa: asetukset, pikanäppäimet, väriteemat, nimeämisen esiasetukset, työkalut, painikkeet, tiedostotyypit.',
  exportTo: 'Vie kansioon',
  export: 'Vie',
  exported: (path: string) => `Viety tiedostoon ${path}`,
  importFrom: 'Tuo tiedosto',
  import: 'Tuo',
  importParts: 'Tuo',
  parts: {
    settings: 'Asetukset',
    keymap: 'Pikanäppäimet',
    themes: 'Väriteemat',
    renamePresets: 'Nimeämisen esiasetukset',
    tools: 'Työkalut',
    buttons: 'Painikkeet',
    fileTypes: 'Tiedostotyypit',
    starter: 'Käynnistysvalikko',
    fileActions: 'Kaksoisnapsautuksen toiminnot',
    urlDownload: 'Latauksen esiasetukset',
    connections: 'Palvelinyhteydet (ilman salasanoja)',
  },
  toolsWarning:
    'Työkalut, käynnistysvalikon kohdat ja kaksoisnapsautuksen toiminnot käynnistävät ohjelmia – tuo ne vain tiedostosta, johon luotat.',
  imported: (parts: string) => `Tuotu: ${parts}.`,
  importedNothing: 'Mitään ei tuotu.',
  skipped: (part: string) => `${part}: puuttuu tiedostosta tai on virheellinen – ohitettu.`,
  failed: (part: string, path: string) => `${part}: kirjoittaminen ei onnistunut (${path}).`,
  resetAll: 'Palauta kaikki asetukset',
  resetAllConfirm:
    'Palautetaanko kaikkiin asetuksiin oletusarvot? Pikanäppäimet, väriteemat ja työkalut säilyvät.',
  resetAllTitle: 'Palauta asetukset',
  resetAllButton: 'Palauta',
  fileHint: 'Ehdotuksina ovat aktiivisen paneelin kansio ja kohdistimen tiedosto.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Kieltä ${name} ei voitu ladata – kieli pysyy ennallaan. Lataa sivu uudelleen tai käynnistä sovellus uudelleen.`,
    broken: (path: string | null) =>
      path
        ? `Asetustiedosto oli vioittunut; käytetään oletuksia. Vanha tiedosto säilytettiin nimellä ${path}.`
        : 'Asetustiedosto oli vioittunut; käytetään oletuksia, eikä muutoksia tallenneta tässä istunnossa.',
    unreadable: (path: string | null) =>
      `Asetustiedostoa ei voitu lukea (${path ?? 'settings.json'}); muutoksia ei tallenneta tässä istunnossa.`,
    newer_version: () =>
      'Asetustiedosto on peräisin uudemmasta versiosta; sitä käytetään, mutta sen päälle ei kirjoiteta.',
    invalid_value: (key: string | null) =>
      `Asetuksen ${key ?? ''} arvo oli virheellinen – käytetään oletusta.`,
    unknown_dropped: (key: string | null) =>
      `Tuntematon asetus ${key ?? ''} hylättiin (liian suuri).`,
    not_saved: () => 'Asetuksia ei tallenneta tässä istunnossa.',
    other: (code: string) => `Asetukset: ${code}`,
  },
  saveFailed: (msg: string) => `Asetuksia ei voitu tallentaa: ${msg}`,
};
