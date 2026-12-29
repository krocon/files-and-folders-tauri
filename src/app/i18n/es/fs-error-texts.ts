import type { PartialTranslation } from '../../core/i18n/i18n';
import type { FS_ERROR_EN } from '../../core/fs/fs-error-texts';

/** Descripciones en español de los códigos de error del sistema de archivos (design 015). */
export const fsErrors: PartialTranslation<typeof FS_ERROR_EN> = {
  not_found: 'El archivo o la carpeta ya no existe.',
  permission_denied: 'Acceso denegado: no tienes permiso para leer esta carpeta.',
  not_a_directory: 'Esto no es una carpeta.',
  not_a_file: 'Esto es una carpeta, no un archivo.',
  executable: 'Este archivo es un programa.',
  target_inside_source: 'La carpeta de destino está dentro de la carpeta de origen.',
  same_source_target: 'Las carpetas de origen y destino son la misma.',
  disk_full: 'El disco está lleno.',
  already_exists: 'Ya existe un archivo o una carpeta con este nombre.',
  invalid_name: 'Este nombre no está permitido.',
  dangerous_path: 'Es una unidad, tu carpeta personal o una carpeta del sistema.',
  trash_failed: 'No se pudo mover el elemento a la papelera.',
  no_trash:
    'Esta unidad no tiene papelera (unidad de red o extraíble). No se eliminó nada; usa la eliminación permanente en su lugar.',
  duplicate_target: 'Otra entrada seleccionada recibe el mismo nombre.',
  undo_unavailable: 'No hay nada que deshacer.',
  program_not_found: 'No se encontró el programa; ¿está instalado? (tools.json)',
  unknown_tool: 'Esta herramienta ya no está configurada.',
  too_many_files: 'Demasiadas entradas para esta herramienta.',
  too_many: 'Demasiados elementos a la vez.',
  invalid_pattern: 'El patrón de búsqueda no es válido.',
  archive_error: 'El archivo comprimido está dañado o usa una función no compatible.',
  unsafe_entry:
    'Una entrada del archivo comprimido saldría de la carpeta de destino o es un enlace; no se extrajo.',
  archive_too_large:
    'El archivo comprimido supera los límites de seguridad (tamaño, número de entradas).',
  archive_password_required: 'El archivo comprimido está cifrado; se necesita una contraseña.',
  archive_password_wrong: 'Contraseña incorrecta.',
  archive_read_only: 'Este archivo comprimido no se puede modificar (solo ZIP, TAR y TAR.GZ).',
  archive_busy: 'Otra tarea está modificando este archivo comprimido en este momento.',
  invalid_menu: 'No se pudo construir el menú.',
  invalid_settings: 'Este archivo no es una exportación de ajustes de Files and Folders.',
  shell_disabled: 'La barra de shell está desactivada en los ajustes.',
  shell_busy: 'Aún hay un comando en ejecución; Esc lo cancela.',
  changed_since_listing: 'Modificado desde la lectura de la carpeta; no se tocó.',
  invalid_command: 'El comando debe ser una sola línea no vacía.',
  unquotable_name:
    'Un nombre no puede insertarse de forma segura en este shell (caracteres de control, o % y ! con cmd.exe).',
  drag_not_held: 'Se soltó el botón del ratón antes de que el arrastre saliera de la ventana.',
  link_not_permitted:
    'El sistema no permite enlaces simbólicos aquí (Windows: activa el modo de desarrollador; las unidades FAT/exFAT no admiten enlaces).',
  relative_link_impossible:
    'Un enlace relativo no apuntaría al origen (otra unidad o una carpeta enlazada en el camino); crea un enlace absoluto.',
  symlink_skipped: 'Es un enlace; los enlaces se dejan sin cambios.',
  scan_not_found: 'Este análisis de uso del disco ya no está disponible; vuelve a analizar.',
  scan_busy: 'Esta parte del análisis se está actualizando; inténtalo de nuevo en un momento.',
  remote_not_connected: 'El servidor no está conectado.',
  remote_auth_failed:
    'El servidor rechazó el inicio de sesión (nombre de usuario, contraseña o clave).',
  remote_unreachable: 'No se puede alcanzar el servidor (nombre, puerto o red).',
  remote_timeout: 'El servidor no respondió a tiempo.',
  remote_connection_lost: 'Se perdió la conexión con el servidor.',
  remote_host_key_changed:
    'La clave de host del servidor ha cambiado; se rechazó la conexión (puede tratarse de un ataque).',
  remote_protocol: 'El servidor notificó un error.',
  remote_unsupported: 'Esto no es posible en un servidor.',
  keychain_unavailable: 'El llavero del sistema no está disponible.',
  invalid_profile: 'Los datos de conexión no son válidos.',
  invalid_url: 'No se puede leer la dirección del servidor.',
  unknown_profile: 'Esta conexión ya no existe.',
  unsupported_image: 'No se puede leer la imagen (formato, dañada o demasiado grande).',
  duplicate_changed: 'Modificado desde la búsqueda de duplicados; no se tocó.',
  invalid_path: 'La ruta no es válida.',
  no_home_directory: 'No se pudo determinar tu carpeta personal.',
  no_backend:
    'El backend de escritorio no está disponible. Inicia la aplicación con «pnpm tauri dev».',
  timed_out:
    'Se agotó el tiempo de espera de la operación (unidad de red o servidor demasiado lento).',
  retry_unavailable: 'Esta tarea ya no se puede reintentar.',
  server_unreachable: 'El servidor no responde. Se vuelve a intentar la conexión.',
  tab_blocked:
    'El navegador ha bloqueado la pestaña nueva. Permite las ventanas emergentes para esta página.',
  update_offline: 'No se puede acceder a GitHub. Comprueba la conexión a Internet.',
  update_rate_limited:
    'GitHub rechaza más solicitudes por ahora. Inténtalo de nuevo dentro de una hora.',
  update_no_release: 'No se encontró ninguna versión publicada.',
  update_invalid_response: 'No se puede leer la respuesta de GitHub.',
  update_http: 'GitHub respondió con un error.',
  download_tool_missing: 'No se encontró un programa para la descarga (yt-dlp o ffmpeg).',
  download_target_unsupported:
    'yt-dlp no puede descargar en esta carpeta: su ruta contiene «$», «%» o espacios en los extremos. Elige otra carpeta.',
  download_invalid_url: 'Solo se pueden descargar direcciones http(s) simples.',
  download_invalid_template: 'La plantilla de nombre de archivo no está permitida.',
  download_invalid_options: 'Las opciones de descarga no son válidas.',
  download_failed: 'yt-dlp informó de un error.',
  download_sign_in_required:
    'El sitio solicita iniciar sesión. Elige el navegador en el que hayas iniciado sesión en «Cookies del navegador» en el diálogo de descarga e inténtalo de nuevo.',
  fetch_failed: 'No se pudo cargar la imagen: no hay conexión o el servidor no responde.',
  fetch_http: 'El servidor no entrega la imagen.',
  fetch_not_image:
    'La dirección no devolvió una imagen: puede que el sitio pida iniciar sesión o no permita cargar sus imágenes desde fuera.',
  fetch_too_large: 'La imagen es demasiado grande (más de 256 MB).',
  terminal_disabled: 'El terminal está desactivado en los ajustes.',
  terminal_profile: 'Este shell no está instalado.',
  terminal_too_many: 'Hay demasiados terminales abiertos; cierra uno primero.',
  terminal_closed: 'Este terminal ha finalizado.',
  terminal_spawn_failed: 'No se pudo iniciar el shell.',
  terminal_invalid_input: 'El terminal rechazó esta entrada.',
  mole_missing: 'Mole no está instalado.',
  mole_too_old: 'Esta versión de Mole es demasiado antigua (se necesita 1.53.0 o posterior).',
  mole_busy: 'Mole ya se está ejecutando.',
  mole_no_preview: 'Ejecuta primero una vista previa.',
  mole_admin_session:
    'Es posible que Mole tenga derechos de administrador en este Mac (sudo sin contraseña). Entonces limpiaría también las cachés del sistema; Files and Folders no hace eso. Ejecuta «mo clean» en un terminal.',
  mole_failed: 'Mole informó de un error.',
  mole_not_protectable: 'Mole no puede proteger esta ruta como entrada única.',
  mole_unsupported: 'Mole solo está disponible en macOS.',
  brew_missing: 'No se encontró Homebrew.',
  brew_failed: 'Homebrew informó de un error.',
  brew_busy: 'Homebrew está ocupado: hay una instalación o una limpieza con Mole en curso.',
  metadata_tool_missing: 'No se encontró ExifTool.',
  metadata_tool_too_old:
    'Esta versión de ExifTool es demasiado antigua (se necesita 12.38 o posterior).',
  metadata_unsupported: 'Los metadatos no están disponibles aquí.',
  metadata_failed: 'No se pudo ejecutar ExifTool.',
  changed_elsewhere:
    'Esto se ha cambiado mientras tanto en otra ventana del navegador. Vuelve a cargar la página y repite el cambio.',
  path_excluded: 'Esta carpeta está bloqueada en el servidor o la gestiona el propio servidor.',
  mixed_disk_and_share:
    'Un disco individual y los recursos compartidos muestran los mismos archivos. Mezclarlos puede destruir archivos: abre ambos lados desde /mnt/user.',
  file_too_large:
    'El archivo es demasiado grande para el editor (más de 32 MB). F3 lo muestra; una herramienta externa puede editarlo.',
  not_text: 'No es un archivo de texto.',
  changed_on_disk: 'Otro programa ha modificado o eliminado el archivo. No se ha guardado nada.',
  unmappable_char:
    'Esta codificación no tiene ese carácter: {message}. Guarda el archivo como UTF-8.',
  save_interrupted:
    'El guardado se interrumpió y el archivo está incompleto. El texto completo está en {path}.',
  save_incomplete:
    'El guardado se interrumpió y el archivo está incompleto. El texto sigue en esta ventana: guárdalo de nuevo antes de cerrarla.',
  too_many_editors: 'Hay demasiadas ventanas del editor abiertas; cierra una primero.',
  window_not_allowed: 'Esta ventana no puede hacer eso.',
  invalid_message:
    'Las dos ventanas del editor de colores no se entienden: ciérrelo y vuelva a abrirlo.',
  io: 'Error de lectura o escritura.',
  unknown: 'Error de lectura o escritura.',
};
