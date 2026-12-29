import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** User-facing description per error code; Rust's `message` stays technical. */
export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'De Fichier oder Dossier existéiert net (méi).',
  permission_denied:
    'Zougrëff refuséiert – Dir hutt net déi néideg Rechter, fir dësen Dossier ze liesen.',
  not_a_directory: 'Dat ass keen Dossier.',
  not_a_file: 'Dat ass en Dossier, kee Fichier.',
  executable: 'Dëse Fichier ass e Programm.',
  target_inside_source: 'Den Zildossier läit am Quelldossier.',
  same_source_target: 'Quell- an Zildossier sinn déi selwecht.',
  disk_full: 'D’Festplack ass voll.',
  already_exists: 'Et gëtt schonn e Fichier oder Dossier mat dësem Numm.',
  invalid_name: 'Dësen Numm ass net erlaabt.',
  dangerous_path: 'Dat ass e Lafwierk, Ären Home-Dossier oder e Systemdossier.',
  trash_failed: 'D’Element konnt net an de Pabeierkuerf geréckelt ginn.',
  no_trash:
    'Dëst Lafwierk huet kee Pabeierkuerf (Netzwierk- oder Wiessellafwierk). Näischt gouf geläscht – Dir kënnt amplaz dovun definitiv läschen.',
  duplicate_target: 'En anert ausgewielt Element kritt dee selwechten Numm.',
  undo_unavailable: 'Et gëtt näischt, wat réckgängeg gemaach ka ginn.',
  program_not_found: 'De Programm gouf net fonnt – ass en installéiert? (tools.json)',
  unknown_tool: 'Dësen Tool ass net (méi) konfiguréiert.',
  too_many_files: 'Ze vill Elementer fir dësen Tool.',
  too_many: 'Ze vill Elementer op eemol.',
  invalid_pattern: 'D’Sichmuster ass net valabel.',
  archive_error: 'Den Archiv ass futti oder benotzt eng Funktioun, déi net ënnerstëtzt gëtt.',
  unsafe_entry:
    'En Element vum Archiv géif aus dem Zildossier erausgoen oder ass e Link – net ausgepaakt.',
  archive_too_large:
    'Den Archiv geet iwwer d’Sécherheetsgrenzen eraus (Gréisst, Zuel vun den Elementer).',
  archive_password_required: 'Den Archiv ass verschlësselt – et brauch een e Passwuert.',
  archive_password_wrong: 'Falscht Passwuert.',
  archive_read_only: 'Dësen Archiv kann net geännert ginn (nëmmen ZIP, TAR an TAR.GZ kënnen dat).',
  archive_busy: 'Eng aner Aufgab ännert dësen Archiv grad.',
  invalid_menu: 'De Menü konnt net opgebaut ginn.',
  invalid_settings: 'Dëse Fichier ass keen Export vun den Astellunge vu Files and Folders.',
  shell_disabled: 'D’Shell-Leescht ass an den Astellungen ausgeschalt.',
  shell_busy: 'Et leeft nach e Kommando – Esc brécht en of.',
  changed_since_listing: 'Geännert, zanter den Dossier gelies gouf – net ugeréiert.',
  invalid_command: 'De Kommando muss eng eenzeg Zeil sinn, déi net eidel ass.',
  unquotable_name:
    'En Numm kann an dës Shell net sécher agesat ginn (Steierzeechen, oder % an ! bei cmd.exe).',
  drag_not_held: 'D’Maustast gouf lassgelooss, ier d’Zéien aus der Fënster eraus konnt.',
  link_not_permitted:
    'De System erlaabt hei keng symbolesch Linken (Windows: schalt den Entwécklermodus un; FAT/exFAT-Lafwierker kenne keng Linken).',
  relative_link_impossible:
    'E relative Link géif net op d’Quell weisen (anert Lafwierk oder e verlinkten Dossier ënnerwee) – leet en absolutte Link un.',
  symlink_skipped: 'Dat ass e Link – Linke bleiwen onverännert.',
  scan_not_found: 'Dëse Scan vum Späicherverbrauch gëtt et net méi – scannt nach eng Kéier.',
  scan_busy:
    'Dësen Deel vum Scan gëtt grad aktualiséiert – probéiert an engem Moment nach eng Kéier.',
  remote_not_connected: 'De Server ass net verbonnen.',
  remote_auth_failed:
    'De Server huet de Login refuséiert (Benotzernumm, Passwuert oder Schlëssel).',
  remote_unreachable: 'De Server ass net z’erreechen (Numm, Port oder Netzwierk).',
  remote_timeout: 'De Server huet net rechtzäiteg geäntwert.',
  remote_connection_lost: 'D’Verbindung mam Server ass ofgebrach.',
  remote_host_key_changed:
    'Den Host-Schlëssel vum Server huet geännert – d’Verbindung gouf refuséiert (et kéint en Ugrëff sinn).',
  remote_protocol: 'De Server huet e Feeler gemellt.',
  remote_unsupported: 'Dat ass op engem Server net méiglech.',
  keychain_unavailable: 'De Schlësselbond vum System ass net disponibel.',
  invalid_profile: 'D’Astellunge vun der Verbindung sinn net valabel.',
  invalid_url: 'D’Adress vum Server kann net gelies ginn.',
  unknown_profile: 'Dës Verbindung existéiert net (méi).',
  unsupported_image: 'D’Bild kann net gelies ginn (Format, beschiedegt oder ze grouss).',
  duplicate_changed: 'Geännert zanter der Sich no Duplikater – net ugeréiert.',
  invalid_path: 'De Pad ass net valabel.',
  no_home_directory: 'Ären Home-Dossier konnt net festgestallt ginn.',
  no_backend:
    'De Backend vun der Desktop-App ass net disponibel. Start d’App mat „pnpm tauri dev“.',
  timed_out: 'D’Operatioun huet ze laang gedauert (Netzwierk-Lafwierk oder Server ze lues).',
  retry_unavailable: 'Dës Aufgab kann net (méi) widderholl ginn.',
  server_unreachable: 'De Server äntwert net. D’Verbindung gëtt nach eng Kéier probéiert.',
  tab_blocked: 'De Browser huet deen neien Tab blockéiert. Erlaabt Pop-ups fir dës Websäit.',
  update_offline: 'GitHub ass net z’erreechen. Kontrolléiert d’Internetverbindung.',
  update_rate_limited:
    'GitHub refuséiert am Moment weider Ufroen. Probéiert an enger Stonn nach eng Kéier.',
  update_no_release: 'Et gouf keen ëffentleche Release fonnt.',
  update_invalid_response: 'D’Äntwert vu GitHub kann net gelies ginn.',
  update_http: 'GitHub huet mat engem Feeler geäntwert.',
  download_tool_missing: 'E Programm fir d’Erofluede gouf net fonnt (yt-dlp oder ffmpeg).',
  download_target_unsupported:
    'yt-dlp kann net an dësen Dossier eroflueden: a sengem Pad stinn „$“, „%“ oder Espacen um Rand. Wielt en aneren Dossier.',
  download_invalid_url: 'Nëmmen einfach http(s)-Adresse kënnen erofgeluede ginn.',
  download_invalid_template: 'D’Virlag fir de Fichiersnumm ass net erlaabt.',
  download_invalid_options: 'D’Optioune fir d’Erofluede sinn net valabel.',
  download_failed: 'yt-dlp huet e Feeler gemellt.',
  download_sign_in_required:
    'D’Websäit verlaangt e Login. Wielt am Dialog fir d’Eroflueden ënner „Cookies aus dem Browser“ de Browser, an deem Dir ageloggt sidd, a probéiert nach eng Kéier.',
  fetch_failed: 'D’Bild konnt net geluede ginn: keng Verbindung, oder de Server äntwert net.',
  fetch_http: 'De Server huet refuséiert, d’Bild erauszeginn.',
  fetch_not_image:
    'Vun dëser Adress koum kee Bild – d’Websäit verlaangt vläicht e Login oder erlaabt net, datt hir Biller vu bausse geluede ginn.',
  fetch_too_large: 'D’Bild ass ze grouss (méi wéi 256 MB).',
  terminal_disabled: 'Den Terminal ass an den Astellungen ausgeschalt.',
  terminal_profile: 'Dës Shell ass net installéiert.',
  terminal_too_many: 'Et sinn ze vill Terminals op – maacht fir d’éischt een zou.',
  terminal_closed: 'Dësen Terminal ass eriwwer.',
  terminal_spawn_failed: 'D’Shell konnt net gestart ginn.',
  terminal_invalid_input: 'Den Terminal huet dës Agab refuséiert.',
  mole_missing: 'Mole ass net installéiert.',
  mole_too_old: 'Dës Versioun vu Mole ass ze al (1.53.0 oder méi nei gëtt gebraucht).',
  mole_busy: 'Mole leeft schonn.',
  mole_no_preview: 'Maacht fir d’éischt eng Virschau.',
  mole_admin_session:
    'Mole huet op dësem Mac vläicht Administrateursrechter (sudo ouni Passwuert). Da géif en och System-Cachen opraumen – dat mécht Files and Folders net. Féiert amplaz „mo clean“ an engem Terminal aus.',
  mole_failed: 'Mole huet e Feeler gemellt.',
  mole_not_protectable: 'Mole kann dëse Pad net als eenzelt Element schützen.',
  mole_unsupported: 'Mole gëtt et nëmme fir macOS.',
  brew_missing: 'Homebrew gouf net fonnt.',
  brew_failed: 'Homebrew huet e Feeler gemellt.',
  brew_busy: 'Homebrew ass beschäftegt: eng Installatioun oder en Opraume mat Mole leeft.',
  metadata_tool_missing: 'ExifTool gouf net fonnt.',
  metadata_tool_too_old: 'Dës Versioun vun ExifTool ass ze al (12.38 oder méi nei gëtt gebraucht).',
  metadata_unsupported: 'Metadate sinn hei net disponibel.',
  metadata_failed: 'ExifTool konnt net ausgefouert ginn.',
  changed_elsewhere:
    'Dat gouf an der Zwëschenzäit an enger anerer Browserfënster geännert. Lued d’Websäit nei a maacht d’Ännerung dann nach eng Kéier.',
  path_excluded: 'Dësen Dossier ass um Server gespaart oder gëtt vum Server selwer geréiert.',
  mixed_disk_and_share:
    'Eng eenzel Festplack an d’User Shares weisen déi selwecht Fichieren. Se ze vermësche ka Fichieren zerstéieren – maacht béid Säiten iwwer /mnt/user op.',
  file_too_large:
    'De Fichier ass ze grouss fir den Editor (méi wéi 32 MB). F3 weist en, en externen Tool kann e beaarbechten.',
  not_text: 'Dat ass keen Textfichier.',
  changed_on_disk:
    'De Fichier gouf vun engem anere Programm geännert oder geläscht. Näischt gouf gespäichert.',
  unmappable_char:
    'An dëser Kodéierung gëtt et dëst Zeechen net: {message}. Späichert de Fichier als UTF-8.',
  save_interrupted:
    'D’Späicheren ass ofgebrach an de Fichier ass net komplett. De ganzen Text steet an {path}.',
  save_incomplete:
    'D’Späicheren ass ofgebrach an de Fichier ass net komplett. Ären Text ass nach an dëser Fënster – späichert en nach eng Kéier, ier Dir se zoumaacht.',
  too_many_editors: 'Et sinn ze vill Editorfënsteren op – maacht fir d’éischt eng zou.',
  window_not_allowed: 'Dës Fënster däerf dat net.',
  invalid_message:
    'Déi zwou Fënstere vum Faarfeditor versti sech net – maacht e w.e.g. zou an nees op.',
  io: 'Feeler beim Liesen oder Schreiwen.',
  unknown: 'Feeler beim Liesen oder Schreiwen.',
};
