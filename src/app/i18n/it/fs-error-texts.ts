import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** User-facing description per error code; Rust's `message` stays technical. */
export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Il file o la cartella non esiste (più).',
  permission_denied: 'Accesso negato – non hai l’autorizzazione per leggere questa cartella.',
  not_a_directory: 'Non è una cartella.',
  not_a_file: 'È una cartella, non un file.',
  executable: 'Questo file è un programma.',
  target_inside_source:
    'La cartella di destinazione si trova all’interno della cartella di origine.',
  same_source_target: 'La cartella di origine e quella di destinazione sono la stessa.',
  disk_full: 'Il disco è pieno.',
  already_exists: 'Esiste già un file o una cartella con questo nome.',
  invalid_name: 'Questo nome non è consentito.',
  dangerous_path: 'Si tratta di un’unità, della tua cartella home o di una cartella di sistema.',
  trash_failed: 'Non è stato possibile spostare l’elemento nel Cestino.',
  no_trash:
    'Questa unità non ha un Cestino (unità di rete o rimovibile). Non è stato eliminato nulla – usa invece l’eliminazione definitiva.',
  duplicate_target: 'Un altro elemento selezionato riceve lo stesso nome.',
  undo_unavailable: 'Non c’è nulla da annullare.',
  program_not_found: 'Il programma non è stato trovato – è installato? (tools.json)',
  unknown_tool: 'Questo strumento non è (più) configurato.',
  too_many_files: 'Troppi elementi per questo strumento.',
  too_many: 'Troppi elementi in una volta.',
  invalid_pattern: 'Il criterio di ricerca non è valido.',
  archive_error: 'L’archivio è danneggiato o usa una funzione non supportata.',
  unsafe_entry:
    'Un elemento dell’archivio uscirebbe dalla cartella di destinazione o è un collegamento – non estratto.',
  archive_too_large: 'L’archivio supera i limiti di sicurezza (dimensione, numero di elementi).',
  archive_password_required: 'L’archivio è cifrato – serve una password.',
  archive_password_wrong: 'Password errata.',
  archive_read_only:
    'Questo archivio non può essere modificato (è possibile solo con ZIP, TAR e TAR.GZ).',
  archive_busy: 'Un’altra attività sta modificando questo archivio.',
  invalid_menu: 'Non è stato possibile creare il menu.',
  invalid_settings: 'Questo file non è un’esportazione delle impostazioni di Files and Folders.',
  shell_disabled: 'La barra della shell è disattivata nelle impostazioni.',
  shell_busy: 'Un comando è ancora in esecuzione – Esc lo annulla.',
  changed_since_listing: 'Cambiato dopo la lettura della cartella – non è stato toccato.',
  invalid_command: 'Il comando deve essere una sola riga non vuota.',
  unquotable_name:
    'Un nome non può essere inserito in modo sicuro in questa shell (caratteri di controllo, oppure % e ! con cmd.exe).',
  drag_not_held:
    'Il pulsante del mouse è stato rilasciato prima che il trascinamento potesse uscire dalla finestra.',
  link_not_permitted:
    'Il sistema non consente qui collegamenti simbolici (Windows: attiva la modalità sviluppatore; le unità FAT/exFAT non hanno collegamenti).',
  relative_link_impossible:
    'Un collegamento relativo non punterebbe all’origine (altra unità o una cartella collegata lungo il percorso) – crea un collegamento assoluto.',
  symlink_skipped: 'Questo è un collegamento – i collegamenti restano invariati.',
  scan_not_found:
    'Questa scansione dell’utilizzo disco non è più disponibile – ripeti la scansione.',
  scan_busy: 'Questa parte della scansione è in fase di aggiornamento – riprova tra un momento.',
  remote_not_connected: 'Il server non è connesso.',
  remote_auth_failed: 'Il server ha rifiutato l’accesso (nome utente, password o chiave).',
  remote_unreachable: 'Il server non è raggiungibile (nome, porta o rete).',
  remote_timeout: 'Il server non ha risposto in tempo.',
  remote_connection_lost: 'La connessione al server si è interrotta.',
  remote_host_key_changed:
    'La chiave host del server è cambiata – la connessione è stata rifiutata (potrebbe trattarsi di un attacco).',
  remote_protocol: 'Il server ha segnalato un errore.',
  remote_unsupported: 'Non è possibile su un server.',
  keychain_unavailable: 'Il portachiavi di sistema non è disponibile.',
  invalid_profile: 'Le impostazioni della connessione non sono valide.',
  invalid_url: 'L’indirizzo del server non è leggibile.',
  unknown_profile: 'Questa connessione non esiste (più).',
  unsupported_image: 'L’immagine non è leggibile (formato, danneggiata o troppo grande).',
  duplicate_changed: 'Cambiato dopo la ricerca dei duplicati – non è stato toccato.',
  invalid_path: 'Il percorso non è valido.',
  no_home_directory: 'Non è stato possibile determinare la tua cartella home.',
  no_backend: 'Il backend desktop non è disponibile. Avvia l’app con «pnpm tauri dev».',
  timed_out: 'L’operazione è scaduta (unità di rete o server troppo lento).',
  retry_unavailable: 'Questa attività non può (più) essere ripetuta.',
  server_unreachable: 'Il server non risponde. La connessione viene ritentata.',
  tab_blocked:
    'Il browser ha bloccato la nuova scheda. Consenti le finestre a comparsa per questa pagina.',
  update_offline: 'GitHub non è raggiungibile. Controlla la connessione a Internet.',
  update_rate_limited: 'Per il momento GitHub rifiuta altre richieste. Riprova tra un’ora.',
  update_no_release: 'Non è stata trovata alcuna versione pubblicata.',
  update_invalid_response: 'La risposta di GitHub non è leggibile.',
  update_http: 'GitHub ha risposto con un errore.',
  download_tool_missing: 'Un programma per il download non è stato trovato (yt-dlp o ffmpeg).',
  download_target_unsupported:
    'yt-dlp non può scaricare in questa cartella: il suo percorso contiene «$», «%» o spazi iniziali o finali. Scegli un’altra cartella.',
  download_invalid_url: 'Si possono scaricare solo semplici indirizzi http(s).',
  download_invalid_template: 'Il modello del nome file non è consentito.',
  download_invalid_options: 'Le opzioni di download non sono valide.',
  download_failed: 'yt-dlp ha segnalato un errore.',
  download_sign_in_required:
    'Il sito richiede l’accesso. Nella finestra di download, in «Cookie dal browser», scegli il browser in cui hai effettuato l’accesso e riprova.',
  fetch_failed:
    'Non è stato possibile caricare l’immagine: nessuna connessione o il server non risponde.',
  fetch_http: 'Il server ha rifiutato di fornire l’immagine.',
  fetch_not_image:
    'L’indirizzo non ha restituito un’immagine – forse il sito richiede l’accesso o non permette di caricare le sue immagini dall’esterno.',
  fetch_too_large: 'L’immagine è troppo grande (più di 256 MB).',
  terminal_disabled: 'Il terminale è disattivato nelle impostazioni.',
  terminal_profile: 'Questa shell non è installata.',
  terminal_too_many: 'Troppi terminali aperti – chiudine prima uno.',
  terminal_closed: 'La sessione di questo terminale è terminata.',
  terminal_spawn_failed: 'Non è stato possibile avviare la shell.',
  terminal_invalid_input: 'Il terminale ha rifiutato questo input.',
  mole_missing: 'Mole non è installato.',
  mole_too_old: 'Questa versione di Mole è troppo vecchia (serve la 1.53.0 o successiva).',
  mole_busy: 'Mole è già in esecuzione.',
  mole_no_preview: 'Esegui prima un’anteprima.',
  mole_admin_session:
    'Mole potrebbe avere accesso da amministratore su questo Mac (sudo senza password). In tal caso ripulirebbe anche le cache di sistema – Files and Folders non lo fa. Esegui invece «mo clean» in un terminale.',
  mole_failed: 'Mole ha segnalato un errore.',
  mole_not_protectable: 'Mole non può proteggere questo percorso come singola voce.',
  mole_unsupported: 'Mole è disponibile solo su macOS.',
  brew_missing: 'Homebrew non è stato trovato.',
  brew_failed: 'Homebrew ha segnalato un errore.',
  brew_busy: 'Homebrew è occupato: è in corso un’installazione o una pulizia con Mole.',
  metadata_tool_missing: 'ExifTool non è stato trovato.',
  metadata_tool_too_old:
    'Questa versione di ExifTool è troppo vecchia (serve la 12.38 o successiva).',
  metadata_unsupported: 'I metadati non sono disponibili qui.',
  metadata_failed: 'Non è stato possibile eseguire ExifTool.',
  changed_elsewhere:
    'Nel frattempo questo è stato modificato in un’altra finestra del browser. Ricarica la pagina, poi ripeti la modifica.',
  path_excluded: 'Questa cartella è bloccata sul server oppure è gestita dal server stesso.',
  mixed_disk_and_share:
    'Un singolo disco e le condivisioni utente mostrano gli stessi file. Mescolarli può distruggere dei file – apri entrambi i pannelli tramite /mnt/user.',
  file_too_large:
    'Il file è troppo grande per l’editor (più di 32 MB). F3 lo mostra, uno strumento esterno può modificarlo.',
  not_text: 'Questo non è un file di testo.',
  changed_on_disk:
    'Il file è stato modificato o eliminato da un altro programma. Non è stato salvato nulla.',
  unmappable_char:
    'Questa codifica non contiene un carattere: {message}. Salva il file come UTF-8.',
  save_interrupted:
    'Il salvataggio si è interrotto e il file è incompleto. Il testo intero si trova in {path}.',
  save_incomplete:
    'Il salvataggio si è interrotto e il file è incompleto. Il tuo testo è ancora in questa finestra – salvalo di nuovo prima di chiuderla.',
  too_many_editors: 'Troppe finestre dell’editor aperte – chiudine prima una.',
  window_not_allowed: 'Questa finestra non è autorizzata a farlo.',
  invalid_message: 'Le due finestre dell’editor dei colori non si capiscono – chiudilo e riaprilo.',
  io: 'Errore di lettura o scrittura.',
  unknown: 'Errore di lettura o scrittura.',
};
