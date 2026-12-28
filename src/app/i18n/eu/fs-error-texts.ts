import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** User-facing description per error code; Rust's `message` stays technical. */
export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Fitxategia edo karpeta ez da (jada) existitzen.',
  permission_denied: 'Sarbidea ukatuta – ez duzu karpeta hau irakurtzeko baimenik.',
  not_a_directory: 'Hau ez da karpeta bat.',
  not_a_file: 'Hau karpeta bat da, ez fitxategi bat.',
  executable: 'Fitxategi hau programa bat da.',
  target_inside_source: 'Helburu-karpeta iturburu-karpetaren barruan dago.',
  same_source_target: 'Iturburu-karpeta eta helburu-karpeta bera dira.',
  disk_full: 'Diskoa beteta dago.',
  already_exists: 'Badago lehendik izen hau duen fitxategi edo karpeta bat.',
  invalid_name: 'Izen hau ez da onartzen.',
  dangerous_path: 'Hau unitate bat, zure karpeta nagusia edo sistemaren karpeta bat da.',
  trash_failed: 'Ezin izan da elementua zakarrontzira eraman.',
  no_trash:
    'Unitate honek ez du zakarrontzirik (sareko unitatea edo unitate aldagarria). Ez da ezer ezabatu – horren ordez, ezabatu betiko.',
  duplicate_target: 'Hautatutako beste sarrera batek izen bera hartzen du.',
  undo_unavailable: 'Ez dago ezer desegiteko.',
  program_not_found: 'Ez da programa aurkitu – instalatuta dago? (tools.json)',
  unknown_tool: 'Tresna hau ez dago (jada) konfiguratuta.',
  too_many_files: 'Sarrera gehiegi tresna honentzat.',
  too_many: 'Elementu gehiegi aldi berean.',
  invalid_pattern: 'Bilaketa-eredua baliogabea da.',
  archive_error: 'Artxiboa hondatuta dago edo onartzen ez den eginbide bat erabiltzen du.',
  unsafe_entry:
    'Artxiboko sarrera batek helburu-karpetatik irten nahi du edo esteka bat da – ez da erauzi.',
  archive_too_large: 'Artxiboak segurtasun-mugak gainditzen ditu (tamaina, sarrera kopurua).',
  archive_password_required: 'Artxiboa enkriptatuta dago – pasahitza behar da.',
  archive_password_wrong: 'Pasahitz okerra.',
  archive_read_only: 'Ezin da artxibo hau aldatu (ZIP, TAR eta TAR.GZ bakarrik alda daitezke).',
  archive_busy: 'Beste ataza bat artxibo hau aldatzen ari da une honetan.',
  invalid_menu: 'Ezin izan da menua eraiki.',
  invalid_settings: 'Fitxategi hau ez da Files and Folders aplikazioaren ezarpenen esportazio bat.',
  shell_disabled: 'Shell-barra desaktibatuta dago ezarpenetan.',
  shell_busy: 'Komando bat exekutatzen ari da oraindik – Esc teklak bertan behera uzten du.',
  changed_since_listing: 'Karpeta zerrendatu ondoren aldatu da – ez da ukitu.',
  invalid_command: 'Komandoak hutsik ez dagoen lerro bakarra izan behar du.',
  unquotable_name:
    'Izen bat ezin da shell honetan modu seguruan txertatu (kontrol-karaktereak, edo % eta ! cmd.exe programarekin).',
  drag_not_held: 'Saguaren botoia askatu da arrastatzea leihotik irten baino lehen.',
  link_not_permitted:
    'Sistemak ez du hemen esteka sinbolikorik onartzen (Windows: aktibatu garatzaile modua; FAT/exFAT unitateek ez dute estekarik).',
  relative_link_impossible:
    'Esteka erlatibo batek ez luke iturburura eramango (beste unitate bat, edo estekatutako karpeta bat bidean) – sortu esteka absolutu bat.',
  symlink_skipped: 'Hau esteka bat da – estekak aldatu gabe uzten dira.',
  scan_not_found: 'Disko-erabileraren eskaneatze hau ez dago jada erabilgarri – eskaneatu berriro.',
  scan_busy: 'Eskaneatzearen zati hau eguneratzen ari da – saiatu berriro une bat barru.',
  remote_not_connected: 'Zerbitzaria ez dago konektatuta.',
  remote_auth_failed:
    'Zerbitzariak saio-hasiera ukatu du (erabiltzaile-izena, pasahitza edo gakoa).',
  remote_unreachable: 'Ezin da zerbitzarira iritsi (izena, ataka edo sarea).',
  remote_timeout: 'Zerbitzariak ez du garaiz erantzun.',
  remote_connection_lost: 'Zerbitzariarekiko konexioa eten egin da.',
  remote_host_key_changed:
    'Zerbitzariaren ostalari-gakoa aldatu egin da – konexioa ukatu da (eraso bat izan daiteke).',
  remote_protocol: 'Zerbitzariak errore baten berri eman du.',
  remote_unsupported: 'Hau ezin da zerbitzari batean egin.',
  keychain_unavailable: 'Sistemaren gako-sorta ez dago erabilgarri.',
  invalid_profile: 'Konexio-ezarpenak baliogabeak dira.',
  invalid_url: 'Ezin da zerbitzariaren helbidea irakurri.',
  unknown_profile: 'Konexio hau ez da (jada) existitzen.',
  unsupported_image: 'Ezin da irudia irakurri (formatua, hondatuta edo handiegia).',
  duplicate_changed: 'Bikoiztuen bilaketaren ondoren aldatu da – ez da ukitu.',
  invalid_path: 'Bide-izena baliogabea da.',
  no_home_directory: 'Ezin izan da zure karpeta nagusia zehaztu.',
  no_backend:
    'Mahaigaineko backend-a ez dago erabilgarri. Abiarazi aplikazioa “pnpm tauri dev” komandoarekin.',
  timed_out: 'Eragiketaren denbora agortu da (sareko unitatea edo zerbitzaria motelegia da).',
  retry_unavailable: 'Ataza hau ezin da (jada) berriro saiatu.',
  server_unreachable: 'Zerbitzariak ez du erantzuten. Berriro saiatzen ari da konektatzen.',
  tab_blocked: 'Nabigatzaileak fitxa berria blokeatu du. Baimendu laster-leihoak orri honetan.',
  update_offline: 'Ezin da GitHub webgunera iritsi. Egiaztatu Interneteko konexioa.',
  update_rate_limited:
    'GitHub zerbitzuak eskaera gehiago ukatzen ditu oraingoz. Saiatu berriro ordubete barru.',
  update_no_release: 'Ez da argitaratutako bertsiorik aurkitu.',
  update_invalid_response: 'Ezin da GitHub zerbitzuaren erantzuna irakurri.',
  update_http: 'GitHub zerbitzuak errore batekin erantzun du.',
  download_tool_missing: 'Ez da deskargarako programa bat aurkitu (yt-dlp edo ffmpeg).',
  download_target_unsupported:
    'yt-dlp programak ezin du karpeta honetara deskargatu: bide-izenak “$”, “%” edo zuriuneak ditu ertzetan. Aukeratu beste karpeta bat.',
  download_invalid_url: 'http(s) helbide arruntak bakarrik deskarga daitezke.',
  download_invalid_template: 'Fitxategi-izenaren txantiloia ez da onartzen.',
  download_invalid_options: 'Deskarga-aukerak ez dira baliozkoak.',
  download_failed: 'yt-dlp programak errore baten berri eman du.',
  download_sign_in_required:
    'Webguneak saioa hastea eskatzen du. Aukeratu saioa hasita duzun nabigatzailea deskargaren elkarrizketa-koadroko “Nabigatzaileko cookieak” aukeran eta saiatu berriro.',
  fetch_failed:
    'Ezin izan da irudia kargatu: ez dago konexiorik, edo zerbitzariak ez du erantzuten.',
  fetch_http: 'Zerbitzariak irudia emateari uko egin dio.',
  fetch_not_image:
    'Helbideak ez du irudirik itzuli – baliteke webguneak saioa hastea eskatzea edo bere irudiak kanpotik kargatzen ez uztea.',
  fetch_too_large: 'Irudia handiegia da (256 MB baino gehiago).',
  terminal_disabled: 'Terminala desaktibatuta dago ezarpenetan.',
  terminal_profile: 'Shell hau ez dago instalatuta.',
  terminal_too_many: 'Terminal gehiegi daude irekita – itxi bat lehenik.',
  terminal_closed: 'Terminal hau amaitu da.',
  terminal_spawn_failed: 'Ezin izan da shell-a abiarazi.',
  terminal_invalid_input: 'Terminalak sarrera hau ukatu du.',
  mole_missing: 'Mole ez dago instalatuta.',
  mole_too_old: 'Mole programaren bertsio hau zaharregia da (1.53.0 edo berriagoa behar da).',
  mole_busy: 'Mole exekutatzen ari da dagoeneko.',
  mole_no_preview: 'Egin aurrebista bat lehenik.',
  mole_admin_session:
    'Baliteke Mole programak administratzaile-sarbidea izatea Mac honetan (sudo pasahitzik gabe). Orduan sistemaren cacheak ere garbituko lituzke – Files and Folders aplikazioak ez du hori egiten. Horren ordez, exekutatu “mo clean” terminal batean.',
  mole_failed: 'Mole programak errore baten berri eman du.',
  mole_not_protectable: 'Mole programak ezin du bide-izen hau sarrera bakar gisa babestu.',
  mole_unsupported: 'Mole macOS sisteman bakarrik dago erabilgarri.',
  brew_missing: 'Ez da Homebrew aurkitu.',
  brew_failed: 'Homebrew programak errore baten berri eman du.',
  brew_busy:
    'Homebrew lanpetuta dago: instalazio bat edo Mole programaren garbiketa bat exekutatzen ari da.',
  metadata_tool_missing: 'Ez da ExifTool aurkitu.',
  metadata_tool_too_old:
    'ExifTool programaren bertsio hau zaharregia da (12.38 edo berriagoa behar da).',
  metadata_unsupported: 'Metadatuak ez daude hemen erabilgarri.',
  metadata_failed: 'Ezin izan da ExifTool exekutatu.',
  changed_elsewhere:
    'Bitartean, hau nabigatzailearen beste leiho batean aldatu da. Birkargatu orria eta egin aldaketa berriro.',
  path_excluded: 'Karpeta hau blokeatuta dago zerbitzarian, edo zerbitzariak berak kudeatzen du.',
  mixed_disk_and_share:
    'Disko bakar batek eta erabiltzaile-partekatzeek (user shares) fitxategi berak erakusten dituzte. Haiek nahasteak fitxategiak suntsi ditzake – ireki bi aldeak /mnt/user bidez.',
  file_too_large:
    'Fitxategia handiegia da editorearentzat (32 MB baino gehiago). F3 teklak erakusten du, eta kanpoko tresna batek edita dezake.',
  not_text: 'Hau ez da testu-fitxategi bat.',
  changed_on_disk: 'Beste programa batek fitxategia aldatu edo ezabatu du. Ez da ezer gorde.',
  unmappable_char:
    'Kodeketa honek ez du horrelako karaktererik: {message}. Gorde fitxategia UTF-8 gisa.',
  save_interrupted:
    'Gordetzea eten egin da eta fitxategia osatu gabe dago. Testu osoa hemen dago: {path}.',
  save_incomplete:
    'Gordetzea eten egin da eta fitxategia osatu gabe dago. Zure testua leiho honetan dago oraindik – gorde berriro itxi baino lehen.',
  too_many_editors: 'Editore-leiho gehiegi daude irekita – itxi bat lehenik.',
  window_not_allowed: 'Leiho honek ezin du hori egin.',
  invalid_message: 'Kolore-editorearen bi leihoek ez dute elkar ulertzen – itxi eta ireki berriro.',
  io: 'Irakurketa- edo idazketa-errorea.',
  unknown: 'Irakurketa- edo idazketa-errorea.',
};
