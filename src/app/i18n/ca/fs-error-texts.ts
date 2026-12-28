import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'El fitxer o la carpeta no existeix (o ja no).',
  permission_denied: 'Accés denegat: no teniu permís per a llegir aquesta carpeta.',
  not_a_directory: 'Això no és una carpeta.',
  not_a_file: 'Això és una carpeta, no un fitxer.',
  executable: 'Aquest fitxer és un programa.',
  target_inside_source: 'La carpeta de destinació és dins de la carpeta d’origen.',
  same_source_target: 'Les carpetes d’origen i de destinació són la mateixa.',
  disk_full: 'El disc és ple.',
  already_exists: 'Ja existeix un fitxer o una carpeta amb aquest nom.',
  invalid_name: 'Aquest nom no està permès.',
  dangerous_path: 'Això és una unitat, la vostra carpeta personal o una carpeta del sistema.',
  trash_failed: 'No s’ha pogut moure l’element a la paperera.',
  no_trash:
    'Aquesta unitat no té paperera (unitat de xarxa o extraïble). No s’ha suprimit res; només es pot suprimir permanentment.',
  duplicate_target: 'Un altre element seleccionat rep el mateix nom.',
  undo_unavailable: 'No hi ha res per desfer.',
  program_not_found: 'No s’ha trobat el programa. Està instal·lat? (tools.json)',
  unknown_tool: 'Aquesta eina no està configurada (o ja no).',
  too_many_files: 'Hi ha massa elements per a aquesta eina.',
  too_many: 'Hi ha massa elements alhora.',
  invalid_pattern: 'El patró de cerca no és vàlid.',
  archive_error: 'L’arxiu està malmès o fa servir una funció no compatible.',
  unsafe_entry:
    'Un element de l’arxiu sortiria de la carpeta de destinació o és un enllaç: no s’ha extret.',
  archive_too_large: 'L’arxiu supera els límits de seguretat (mida, nombre d’elements).',
  archive_password_required: 'L’arxiu està xifrat: cal una contrasenya.',
  archive_password_wrong: 'La contrasenya no és correcta.',
  archive_read_only: 'Aquest arxiu no es pot modificar (només els ZIP, TAR i TAR.GZ).',
  archive_busy: 'Una altra tasca està modificant aquest arxiu ara mateix.',
  invalid_menu: 'No s’ha pogut construir el menú.',
  invalid_settings: 'Aquest fitxer no és una exportació de preferències de Files and Folders.',
  shell_disabled: 'La barra del shell està desactivada a les preferències.',
  shell_busy: 'Encara s’està executant una ordre: Esc la cancel·la.',
  changed_since_listing: 'Ha canviat des que es va llistar la carpeta: s’ha deixat com estava.',
  invalid_command: 'L’ordre ha de ser una sola línia que no sigui buida.',
  unquotable_name:
    'Un nom no es pot inserir de manera segura en aquest shell (caràcters de control, o % i ! amb cmd.exe).',
  drag_not_held:
    'El botó del ratolí s’ha deixat anar abans que l’arrossegament pogués sortir de la finestra.',
  link_not_permitted:
    'El sistema no permet enllaços simbòlics aquí (Windows: activeu el mode de desenvolupador; les unitats FAT/exFAT no tenen enllaços).',
  relative_link_impossible:
    'Un enllaç relatiu no apuntaria a l’origen (una altra unitat o una carpeta enllaçada pel mig): creeu un enllaç absolut.',
  symlink_skipped: 'Això és un enllaç: els enllaços es deixen sense canvis.',
  scan_not_found: 'Aquesta anàlisi de l’ús del disc ja no està disponible: torneu a analitzar.',
  scan_busy:
    'Aquesta part de l’anàlisi s’està actualitzant: torneu-ho a provar d’aquí a un moment.',
  remote_not_connected: 'El servidor no està connectat.',
  remote_auth_failed:
    'El servidor ha rebutjat l’inici de sessió (nom d’usuari, contrasenya o clau).',
  remote_unreachable: 'No es pot accedir al servidor (nom, port o xarxa).',
  remote_timeout: 'El servidor no ha respost a temps.',
  remote_connection_lost: 'S’ha perdut la connexió amb el servidor.',
  remote_host_key_changed:
    'La clau d’amfitrió del servidor ha canviat: s’ha rebutjat la connexió (podria ser un atac).',
  remote_protocol: 'El servidor ha comunicat un error.',
  remote_unsupported: 'Això no és possible en un servidor.',
  keychain_unavailable: 'El clauer del sistema no està disponible.',
  invalid_profile: 'Els paràmetres de la connexió no són vàlids.',
  invalid_url: 'No es pot interpretar l’adreça del servidor.',
  unknown_profile: 'Aquesta connexió no existeix (o ja no).',
  unsupported_image: 'No es pot llegir la imatge (format, malmesa o massa gran).',
  duplicate_changed: 'Ha canviat des de la cerca de duplicats: s’ha deixat com estava.',
  invalid_path: 'El camí no és vàlid.',
  no_home_directory: 'No s’ha pogut determinar la vostra carpeta personal.',
  no_backend:
    'El rerefons d’escriptori no està disponible. Inicieu l’aplicació amb «pnpm tauri dev».',
  timed_out: 'L’operació ha superat el temps d’espera (unitat de xarxa o servidor massa lents).',
  retry_unavailable: 'Aquesta tasca no es pot repetir (o ja no).',
  server_unreachable: 'El servidor no respon. S’està tornant a provar la connexió.',
  tab_blocked:
    'El navegador ha bloquejat la pestanya nova. Permeteu les finestres emergents per a aquesta pàgina.',
  update_offline: 'No es pot accedir a GitHub. Comproveu la connexió a Internet.',
  update_rate_limited:
    'De moment GitHub rebutja més peticions. Torneu-ho a provar d’aquí a una hora.',
  update_no_release: 'No s’ha trobat cap versió publicada.',
  update_invalid_response: 'No es pot interpretar la resposta de GitHub.',
  update_http: 'GitHub ha respost amb un error.',
  download_tool_missing: 'No s’ha trobat un programa necessari per a la baixada (yt-dlp o ffmpeg).',
  download_target_unsupported:
    'yt-dlp no pot baixar res en aquesta carpeta: el camí conté «$», «%» o espais al principi o al final. Trieu una altra carpeta.',
  download_invalid_url: 'Només es poden baixar adreces http(s) normals.',
  download_invalid_template: 'La plantilla del nom de fitxer no està permesa.',
  download_invalid_options: 'Les opcions de baixada no són vàlides.',
  download_failed: 'yt-dlp ha comunicat un error.',
  download_sign_in_required:
    'El lloc web demana iniciar la sessió. Trieu el navegador on teniu la sessió iniciada a «Galetes del navegador» del diàleg de baixada i torneu-ho a provar.',
  fetch_failed: 'No s’ha pogut carregar la imatge: no hi ha connexió o el servidor no respon.',
  fetch_http: 'El servidor s’ha negat a lliurar la imatge.',
  fetch_not_image:
    'L’adreça no ha retornat cap imatge: potser el lloc web demana iniciar la sessió o no permet carregar les seves imatges des de fora.',
  fetch_too_large: 'La imatge és massa gran (més de 256 MB).',
  terminal_disabled: 'El terminal està desactivat a les preferències.',
  terminal_profile: 'Aquest shell no està instal·lat.',
  terminal_too_many: 'Hi ha massa terminals oberts: tanqueu-ne un primer.',
  terminal_closed: 'Aquest terminal ha finalitzat.',
  terminal_spawn_failed: 'No s’ha pogut iniciar el shell.',
  terminal_invalid_input: 'El terminal ha rebutjat aquesta entrada.',
  mole_missing: 'Mole no està instal·lat.',
  mole_too_old: 'Aquesta versió de Mole és massa antiga (cal la 1.53.0 o posterior).',
  mole_busy: 'Mole ja s’està executant.',
  mole_no_preview: 'Creeu primer una previsualització.',
  mole_admin_session:
    'És possible que Mole tingui accés d’administrador en aquest Mac (sudo sense contrasenya). Llavors també netejaria les memòries cau del sistema, i Files and Folders no fa això. Executeu «mo clean» en un terminal.',
  mole_failed: 'Mole ha comunicat un error.',
  mole_not_protectable: 'Mole no pot protegir aquest camí com a element individual.',
  mole_unsupported: 'Mole només està disponible per al macOS.',
  brew_missing: 'No s’ha trobat Homebrew.',
  brew_failed: 'Homebrew ha comunicat un error.',
  brew_busy: 'Homebrew està ocupat: hi ha en curs una instal·lació o una neteja de Mole.',
  metadata_tool_missing: 'No s’ha trobat ExifTool.',
  metadata_tool_too_old: 'Aquesta versió d’ExifTool és massa antiga (cal la 12.38 o posterior).',
  metadata_unsupported: 'Les metadades no estan disponibles aquí.',
  metadata_failed: 'No s’ha pogut executar ExifTool.',
  changed_elsewhere:
    'Mentrestant això s’ha canviat en una altra finestra del navegador. Recarregueu la pàgina i torneu a fer el canvi.',
  path_excluded: 'Aquesta carpeta està bloquejada al servidor o la gestiona el servidor mateix.',
  mixed_disk_and_share:
    'Un disc individual i els recursos compartits d’usuari mostren els mateixos fitxers. Barrejar-los pot destruir fitxers: obriu tots dos costats a través de /mnt/user.',
  file_too_large:
    'El fitxer és massa gran per a l’editor (més de 32 MB). F3 el mostra i una eina externa el pot editar.',
  not_text: 'Això no és un fitxer de text.',
  changed_on_disk: 'Un altre programa ha modificat o suprimit el fitxer. No s’ha desat res.',
  unmappable_char:
    'Aquesta codificació no té aquest caràcter: {message}. Deseu el fitxer com a UTF-8.',
  save_interrupted:
    'El desament s’ha interromput i el fitxer és incomplet. El text sencer és a {path}.',
  save_incomplete:
    'El desament s’ha interromput i el fitxer és incomplet. El vostre text encara és en aquesta finestra: torneu-lo a desar abans de tancar-la.',
  too_many_editors: 'Hi ha massa finestres d’editor obertes: tanqueu-ne una primer.',
  window_not_allowed: 'Aquesta finestra no té permís per a fer això.',
  invalid_message:
    'Les dues finestres de l’editor de colors no s’entenen: tanqueu-lo i torneu-lo a obrir.',
  io: 'Error de lectura o d’escriptura.',
  unknown: 'Error de lectura o d’escriptura.',
};
