import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Fișierul sau dosarul nu (mai) există.',
  permission_denied: 'Acces refuzat – nu aveți permisiunea de a citi acest dosar.',
  not_a_directory: 'Acesta nu este un dosar.',
  not_a_file: 'Acesta este un dosar, nu un fișier.',
  executable: 'Acest fișier este un program.',
  target_inside_source: 'Dosarul de destinație se află în interiorul dosarului sursă.',
  same_source_target: 'Dosarul sursă și cel de destinație sunt identice.',
  disk_full: 'Discul este plin.',
  already_exists: 'Există deja un fișier sau un dosar cu acest nume.',
  invalid_name: 'Acest nume nu este permis.',
  dangerous_path: 'Aceasta este o unitate, dosarul personal sau un dosar de sistem.',
  trash_failed: 'Elementul nu a putut fi mutat în coșul de gunoi.',
  no_trash:
    'Această unitate nu are coș de gunoi (unitate de rețea sau amovibilă). Nu s-a șters nimic – alegeți în schimb ștergerea definitivă.',
  duplicate_target: 'Un alt element selectat primește același nume.',
  undo_unavailable: 'Nu există nicio acțiune care să poată fi desfăcută.',
  program_not_found: 'Programul nu a fost găsit – este instalat? (tools.json)',
  unknown_tool: 'Acest instrument nu (mai) este configurat.',
  too_many_files: 'Prea multe elemente pentru acest instrument.',
  too_many: 'Prea multe elemente odată.',
  invalid_pattern: 'Modelul de căutare nu este valid.',
  archive_error: 'Arhiva este deteriorată sau folosește o funcție neacceptată.',
  unsafe_entry:
    'Un element din arhivă ar ieși din dosarul de destinație sau este o legătură – nu a fost extras.',
  archive_too_large: 'Arhiva depășește limitele de siguranță (dimensiune, număr de elemente).',
  archive_password_required: 'Arhiva este criptată – este nevoie de o parolă.',
  archive_password_wrong: 'Parolă greșită.',
  archive_read_only: 'Această arhivă nu poate fi modificată (doar ZIP, TAR și TAR.GZ pot fi).',
  archive_busy: 'O altă activitate modifică această arhivă chiar acum.',
  invalid_menu: 'Meniul nu a putut fi creat.',
  invalid_settings: 'Acest fișier nu este un export al setărilor Files and Folders.',
  shell_disabled: 'Bara shell este dezactivată în setări.',
  shell_busy: 'O comandă este încă în curs – Esc o anulează.',
  changed_since_listing: 'Modificat de la listarea dosarului – lăsat neatins.',
  invalid_command: 'Comanda trebuie să fie o singură linie nevidă.',
  unquotable_name:
    'Un nume nu poate fi inserat în siguranță pentru acest shell (caractere de control sau % și ! cu cmd.exe).',
  drag_not_held:
    'Butonul mouse-ului a fost eliberat înainte ca elementele trase să poată părăsi fereastra.',
  link_not_permitted:
    'Sistemul nu permite legături simbolice aici (Windows: activați modul pentru dezvoltatori; unitățile FAT/exFAT nu au legături).',
  relative_link_impossible:
    'O legătură relativă nu ar indica spre sursă (altă unitate sau un dosar legat pe parcurs) – creați o legătură absolută.',
  symlink_skipped: 'Aceasta este o legătură – legăturile rămân neschimbate.',
  scan_not_found:
    'Această scanare a utilizării discului nu mai este disponibilă – scanați din nou.',
  scan_busy:
    'Această parte a scanării se actualizează acum – încercați din nou peste câteva momente.',
  remote_not_connected: 'Serverul nu este conectat.',
  remote_auth_failed: 'Serverul a refuzat autentificarea (nume de utilizator, parolă sau cheie).',
  remote_unreachable: 'Serverul nu poate fi contactat (nume, port sau rețea).',
  remote_timeout: 'Serverul nu a răspuns la timp.',
  remote_connection_lost: 'Conexiunea cu serverul s-a întrerupt.',
  remote_host_key_changed:
    'Cheia gazdei serverului s-a schimbat – conexiunea a fost refuzată (poate fi un atac).',
  remote_protocol: 'Serverul a raportat o eroare.',
  remote_unsupported: 'Acest lucru nu este posibil pe un server.',
  keychain_unavailable: 'Portcheiul sistemului nu este disponibil.',
  invalid_profile: 'Setările conexiunii nu sunt valide.',
  invalid_url: 'Adresa serverului nu poate fi interpretată.',
  unknown_profile: 'Această conexiune nu (mai) există.',
  unsupported_image: 'Imaginea nu poate fi citită (format, deteriorată sau prea mare).',
  duplicate_changed: 'Modificat de la căutarea duplicatelor – lăsat neatins.',
  invalid_path: 'Calea nu este validă.',
  no_home_directory: 'Dosarul personal nu a putut fi stabilit.',
  no_backend:
    'Backendul aplicației desktop nu este disponibil. Porniți aplicația cu „pnpm tauri dev”.',
  timed_out: 'Operația a durat prea mult (unitatea de rețea sau serverul este prea lent).',
  retry_unavailable: 'Această activitate nu (mai) poate fi reîncercată.',
  server_unreachable: 'Serverul nu răspunde. Se încearcă din nou conectarea.',
  tab_blocked: 'Browserul a blocat fila nouă. Permiteți ferestrele pop-up pentru această pagină.',
  update_offline: 'GitHub nu poate fi contactat. Verificați conexiunea la internet.',
  update_rate_limited: 'GitHub refuză deocamdată alte cereri. Încercați din nou peste o oră.',
  update_no_release: 'Nu a fost găsită nicio versiune publicată.',
  update_invalid_response: 'Răspunsul de la GitHub nu poate fi citit.',
  update_http: 'GitHub a răspuns cu o eroare.',
  download_tool_missing:
    'Un program necesar pentru descărcare nu a fost găsit (yt-dlp sau ffmpeg).',
  download_target_unsupported:
    'yt-dlp nu poate descărca în acest dosar: calea lui conține „$”, „%” sau spații la margine. Alegeți alt dosar.',
  download_invalid_url: 'Se pot descărca doar adrese http(s) simple.',
  download_invalid_template: 'Șablonul pentru numele fișierului nu este permis.',
  download_invalid_options: 'Opțiunile de descărcare nu sunt valide.',
  download_failed: 'yt-dlp a raportat o eroare.',
  download_sign_in_required:
    'Site-ul cere autentificare. În fereastra de descărcare, la „Cookie-uri din browser”, alegeți browserul în care sunteți autentificat și încercați din nou.',
  fetch_failed: 'Imaginea nu a putut fi încărcată: nu există conexiune sau serverul nu răspunde.',
  fetch_http: 'Serverul a refuzat să furnizeze imaginea.',
  fetch_not_image:
    'Adresa nu a returnat o imagine – poate că site-ul cere autentificare sau nu permite încărcarea imaginilor sale din exterior.',
  fetch_too_large: 'Imaginea este prea mare (peste 256 MB).',
  terminal_disabled: 'Terminalul este dezactivat în setări.',
  terminal_profile: 'Acest shell nu este instalat.',
  terminal_too_many: 'Sunt deschise prea multe terminale – închideți mai întâi unul.',
  terminal_closed: 'Acest terminal s-a încheiat.',
  terminal_spawn_failed: 'Shell-ul nu a putut fi pornit.',
  terminal_invalid_input: 'Terminalul a refuzat aceste date introduse.',
  mole_missing: 'Mole nu este instalat.',
  mole_too_old:
    'Această versiune de Mole este prea veche (este necesară versiunea 1.53.0 sau una mai nouă).',
  mole_busy: 'Mole rulează deja.',
  mole_no_preview: 'Rulați mai întâi o previzualizare.',
  mole_admin_session:
    'Este posibil ca Mole să aibă acces de administrator pe acest Mac (sudo fără parolă). Atunci ar curăța și memoriile cache ale sistemului – Files and Folders nu face acest lucru. Rulați în schimb „mo clean” într-un terminal.',
  mole_failed: 'Mole a raportat o eroare.',
  mole_not_protectable: 'Mole nu poate proteja această cale ca element individual.',
  mole_unsupported: 'Mole este disponibil doar pe macOS.',
  brew_missing: 'Homebrew nu a fost găsit.',
  brew_failed: 'Homebrew a raportat o eroare.',
  brew_busy: 'Homebrew este ocupat: este în curs o instalare sau o curățare cu Mole.',
  metadata_tool_missing: 'ExifTool nu a fost găsit.',
  metadata_tool_too_old:
    'Această versiune de ExifTool este prea veche (este necesară versiunea 12.38 sau una mai nouă).',
  metadata_unsupported: 'Metadatele nu sunt disponibile aici.',
  metadata_failed: 'ExifTool nu a putut fi rulat.',
  changed_elsewhere:
    'Între timp, acest lucru a fost modificat în altă fereastră de browser. Reîncărcați pagina, apoi faceți din nou modificarea.',
  path_excluded: 'Acest dosar este blocat pe server sau este administrat chiar de server.',
  mixed_disk_and_share:
    'Un disc individual și partajările utilizatorilor afișează aceleași fișiere. Amestecarea lor poate distruge fișiere – deschideți ambele părți prin /mnt/user.',
  file_too_large:
    'Fișierul este prea mare pentru editor (peste 32 MB). F3 îl afișează, iar un instrument extern îl poate edita.',
  not_text: 'Acesta nu este un fișier text.',
  changed_on_disk: 'Fișierul a fost modificat sau șters de alt program. Nu s-a salvat nimic.',
  unmappable_char:
    'Această codificare nu are un astfel de caracter: {message}. Salvați fișierul ca UTF-8.',
  save_interrupted:
    'Salvarea s-a întrerupt și fișierul este incomplet. Textul întreg se află în {path}.',
  save_incomplete:
    'Salvarea s-a întrerupt și fișierul este incomplet. Textul dvs. se află încă în această fereastră – salvați-l din nou înainte de a o închide.',
  too_many_editors: 'Sunt deschise prea multe ferestre de editor – închideți mai întâi una.',
  window_not_allowed: 'Această fereastră nu are voie să facă acest lucru.',
  invalid_message:
    'Cele două ferestre ale editorului de culori nu se înțeleg între ele – închideți-l și deschideți-l din nou.',
  io: 'Eroare de citire sau de scriere.',
  unknown: 'Eroare de citire sau de scriere.',
};
