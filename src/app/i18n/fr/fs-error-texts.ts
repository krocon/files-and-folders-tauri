import type { PartialTranslation } from '../../core/i18n/i18n';
import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';

/** Descriptions françaises des codes d’erreur du système de fichiers (design 015). */
export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'Le fichier ou le dossier n’existe pas (ou plus).',
  permission_denied: 'Accès refusé – vous n’avez pas l’autorisation de lire ce dossier.',
  not_a_directory: 'Ce n’est pas un dossier.',
  not_a_file: 'C’est un dossier, pas un fichier.',
  executable: 'Ce fichier est un programme.',
  target_inside_source: 'Le dossier cible se trouve dans le dossier source.',
  same_source_target: 'Les dossiers source et cible sont identiques.',
  disk_full: 'Le disque est plein.',
  already_exists: 'Un fichier ou un dossier portant ce nom existe déjà.',
  invalid_name: 'Ce nom n’est pas autorisé.',
  dangerous_path: 'Il s’agit d’un lecteur, de votre dossier personnel ou d’un dossier système.',
  trash_failed: 'Impossible de déplacer l’élément vers la corbeille.',
  no_trash:
    'Ce lecteur n’a pas de corbeille (lecteur réseau ou amovible). Rien n’a été supprimé – supprimez définitivement à la place.',
  duplicate_target: 'Une autre entrée sélectionnée obtient le même nom.',
  undo_unavailable: 'Il n’y a rien à annuler.',
  program_not_found: 'Le programme est introuvable – est-il installé ? (tools.json)',
  unknown_tool: 'Cet outil n’est pas (ou plus) configuré.',
  too_many_files: 'Trop d’entrées pour cet outil.',
  too_many: 'Trop d’éléments à la fois.',
  invalid_pattern: 'Le motif de recherche n’est pas valide.',
  archive_error: 'L’archive est endommagée ou utilise une fonctionnalité non prise en charge.',
  unsafe_entry: 'Une entrée de l’archive sortirait du dossier cible ou est un lien – non extraite.',
  archive_too_large: 'L’archive dépasse les limites de sécurité (taille, nombre d’entrées).',
  archive_password_required: 'L’archive est chiffrée – un mot de passe est requis.',
  archive_password_wrong: 'Mot de passe incorrect.',
  archive_read_only:
    'Cette archive ne peut pas être modifiée (seuls ZIP, TAR et TAR.GZ le permettent).',
  archive_busy: 'Une autre tâche modifie déjà cette archive.',
  invalid_menu: 'Le menu n’a pas pu être construit.',
  invalid_settings: 'Ce fichier n’est pas un export de paramètres de Files and Folders.',
  shell_disabled: 'La barre de shell est désactivée dans les paramètres.',
  shell_busy: 'Une commande est encore en cours – Échap l’annule.',
  changed_since_listing: 'Modifié depuis la lecture du dossier – laissé intact.',
  invalid_command: 'La commande doit être une seule ligne non vide.',
  unquotable_name:
    'Un nom ne peut pas être inséré en toute sécurité dans ce shell (caractères de contrôle, ou % et ! avec cmd.exe).',
  drag_not_held:
    'Le bouton de la souris a été relâché avant que le glissement ne quitte la fenêtre.',
  link_not_permitted:
    'Le système n’autorise pas les liens symboliques ici (Windows : activez le mode développeur ; les lecteurs FAT/exFAT ne prennent pas en charge les liens).',
  relative_link_impossible:
    'Un lien relatif ne pointerait pas vers la source (autre lecteur, ou dossier lié sur le chemin) – créez un lien absolu.',
  symlink_skipped: 'C’est un lien – les liens restent inchangés.',
  scan_not_found:
    'Cette analyse d’utilisation du disque n’est plus disponible – relancez l’analyse.',
  scan_busy: 'Cette partie de l’analyse est en cours de mise à jour – réessayez dans un instant.',
  remote_not_connected: 'Le serveur n’est pas connecté.',
  remote_auth_failed: 'Le serveur a refusé la connexion (nom d’utilisateur, mot de passe ou clé).',
  remote_unreachable: 'Le serveur est inaccessible (nom, port ou réseau).',
  remote_timeout: 'Le serveur n’a pas répondu à temps.',
  remote_connection_lost: 'La connexion au serveur a été interrompue.',
  remote_host_key_changed:
    'La clé d’hôte du serveur a changé – connexion refusée (attaque possible).',
  remote_protocol: 'Le serveur a signalé une erreur.',
  remote_unsupported: 'Cette opération n’est pas possible sur un serveur.',
  keychain_unavailable: 'Le trousseau du système n’est pas disponible.',
  invalid_profile: 'Les paramètres de connexion ne sont pas valides.',
  invalid_url: 'L’adresse du serveur ne peut pas être lue.',
  unknown_profile: 'Cette connexion n’existe pas (ou plus).',
  unsupported_image: 'L’image ne peut pas être lue (format, fichier endommagé ou trop volumineux).',
  duplicate_changed: 'Modifié depuis la recherche de doublons – laissé intact.',
  invalid_path: 'Le chemin n’est pas valide.',
  no_home_directory: 'Impossible de déterminer votre dossier personnel.',
  no_backend:
    'Le backend de bureau n’est pas disponible. Démarrez l’application avec « pnpm tauri dev ».',
  timed_out: 'L’opération a expiré (lecteur réseau ou serveur trop lent).',
  retry_unavailable: 'Cette tâche ne peut pas (ou plus) être relancée.',
  server_unreachable: 'Le serveur ne répond pas. Nouvelle tentative de connexion.',
  tab_blocked:
    'Le navigateur a bloqué le nouvel onglet. Autorisez les fenêtres surgissantes pour cette page.',
  update_offline: 'GitHub est inaccessible. Vérifiez votre connexion Internet.',
  update_rate_limited: 'GitHub refuse d’autres requêtes pour le moment. Réessayez dans une heure.',
  update_no_release: 'Aucune version publiée n’a été trouvée.',
  update_invalid_response: 'La réponse de GitHub ne peut pas être lue.',
  update_http: 'GitHub a répondu par une erreur.',
  download_tool_missing:
    'Un programme nécessaire au téléchargement est introuvable (yt-dlp ou ffmpeg).',
  download_target_unsupported:
    'yt-dlp ne peut pas télécharger dans ce dossier : son chemin contient « $ », « % » ou des espaces en début/fin. Choisissez un autre dossier.',
  download_invalid_url: 'Seules les adresses http(s) simples peuvent être téléchargées.',
  download_invalid_template: 'Le modèle de nom de fichier n’est pas autorisé.',
  download_invalid_options: 'Les options de téléchargement ne sont pas valides.',
  download_failed: 'yt-dlp a signalé une erreur.',
  download_sign_in_required:
    'Le site demande une connexion. Choisissez le navigateur dans lequel vous êtes connecté sous « Cookies du navigateur » dans la boîte de dialogue de téléchargement, puis réessayez.',
  fetch_failed: 'L’image n’a pas pu être chargée : pas de connexion, ou le serveur ne répond pas.',
  fetch_http: 'Le serveur refuse de fournir l’image.',
  fetch_not_image:
    'L’adresse n’a pas renvoyé d’image – le site demande peut-être une connexion ou n’autorise pas le chargement de ses images depuis l’extérieur.',
  fetch_too_large: 'L’image est trop volumineuse (plus de 256 Mo).',
  terminal_disabled: 'Le terminal est désactivé dans les paramètres.',
  terminal_profile: 'Ce shell n’est pas installé.',
  terminal_too_many: 'Trop de terminaux sont ouverts – fermez-en d’abord un.',
  terminal_closed: 'Ce terminal est fermé.',
  terminal_spawn_failed: 'Impossible de démarrer le shell.',
  terminal_invalid_input: 'Le terminal a refusé cette saisie.',
  mole_missing: 'Mole n’est pas installé.',
  mole_too_old: 'Cette version de Mole est trop ancienne (1.53.0 ou plus récente requise).',
  mole_busy: 'Mole est déjà en cours d’exécution.',
  mole_no_preview: 'Lancez d’abord un aperçu.',
  mole_admin_session:
    'Mole a peut-être les droits d’administrateur sur ce Mac (sudo sans mot de passe). Il nettoierait alors aussi les caches système – Files and Folders ne le fait pas. Exécutez « mo clean » dans un terminal.',
  mole_failed: 'Mole a signalé une erreur.',
  mole_not_protectable: 'Mole ne peut pas protéger ce chemin comme entrée unique.',
  mole_unsupported: 'Mole n’est disponible que sous macOS.',
  brew_missing: 'Homebrew est introuvable.',
  brew_failed: 'Homebrew a signalé une erreur.',
  brew_busy: 'Homebrew est occupé : une installation ou un nettoyage Mole est en cours.',
  metadata_tool_missing: 'ExifTool est introuvable.',
  metadata_tool_too_old:
    'Cette version d’ExifTool est trop ancienne (12.38 ou plus récente requise).',
  metadata_unsupported: 'Les métadonnées ne sont pas disponibles ici.',
  metadata_failed: 'ExifTool n’a pas pu être exécuté.',
  changed_elsewhere:
    'Ceci a été modifié entre-temps dans une autre fenêtre du navigateur. Rechargez la page, puis refaites la modification.',
  path_excluded: 'Ce dossier est verrouillé sur le serveur ou géré par le serveur lui-même.',
  mixed_disk_and_share:
    'Un disque seul et les partages utilisateur montrent les mêmes fichiers. Les mélanger peut détruire des fichiers – ouvrez les deux côtés via /mnt/user.',
  file_too_large:
    'Le fichier est trop volumineux pour l’éditeur (plus de 32 Mo). F3 l’affiche, un outil externe peut le modifier.',
  not_text: 'Ce n’est pas un fichier texte.',
  changed_on_disk:
    'Le fichier a été modifié ou supprimé par un autre programme. Rien n’a été enregistré.',
  unmappable_char:
    'Cet encodage ne connaît pas ce caractère : {message}. Enregistrez le fichier en UTF-8.',
  save_interrupted:
    'L’enregistrement a été interrompu et le fichier est incomplet. Le texte entier se trouve dans {path}.',
  save_incomplete:
    'L’enregistrement a été interrompu, le fichier est incomplet. Votre texte est encore dans cette fenêtre : enregistrez-le à nouveau avant de la fermer.',
  too_many_editors: 'Trop de fenêtres d’éditeur sont ouvertes – fermez-en d’abord une.',
  window_not_allowed: 'Cette fenêtre n’est pas autorisée à faire cela.',
  invalid_message:
    'Les deux fenêtres de l’éditeur de couleurs ne se comprennent pas – veuillez le fermer puis le rouvrir.',
  io: 'Erreur de lecture ou d’écriture.',
  unknown: 'Erreur de lecture ou d’écriture.',
};
