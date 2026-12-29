import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from '../../features/settings/settings-texts';

/** Textos en español del diálogo de configuración (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Configuración',
  search: 'Buscar en la configuración',
  searchPlaceholder: 'Buscar en la configuración…',
  categories: 'Categorías',
  results: (n) => (n === 1 ? '1 ajuste encontrado' : `${n} ajustes encontrados`),
  noResults: 'Ningún ajuste coincide.',
  resetSection: 'Restablecer sección',
  resetSectionOf: (name) => `Restablecer sección ${name}`,
  close: 'Cerrar',
  changed: 'modificado',
  restart: 'Se aplica en el próximo inicio.',
  newTabs: 'Se aplica a las nuevas pestañas.',
  cat: {
    general: 'General',
    view: 'Vista',
    behavior: 'Comportamiento',
    shell: 'Shell',
    palette: 'Paleta e índice',
    mcp: 'MCP (agentes de IA)',
    keyboard: 'Teclado',
    tools: 'Herramientas',
    customize: 'Botones y tipos de archivo',
    data: 'Datos',
  },
  items: {
    'general.language': {
      label: 'Idioma',
      help: 'Idioma de la interfaz; las fechas y los números lo siguen.',
      keywords: 'locale deutsch english français español polski русский idioma',
    },
    'general.startFolder': {
      label: 'Al iniciar',
      help: 'Qué muestran ambos paneles cuando se inicia la aplicación.',
      keywords: 'inicio carpeta sesion pestanas inicio personal home',
    },
    'general.checkForUpdates': {
      label: 'Buscar actualizaciones automáticamente',
      help: 'Una vez al día envía una solicitud a GitHub (sin datos personales) y muestra un aviso cuando hay una versión más reciente.',
      keywords: 'actualizacion version nueva github internet red',
    },
    'general.diskAccessHint': {
      label: 'Aviso de acceso total al disco (macOS)',
      help: 'Muestra un aviso mientras macOS siga pidiendo permiso por cada carpeta protegida. El aviso lleva al interruptor en Ajustes del Sistema.',
      keywords: 'acceso total disco permiso privacidad macos documentos permitir',
    },
    'view.sizeFormat': {
      label: 'Tamaños de archivo',
      help: 'Binario (1 KB = 1024 bytes), decimal (1 kB = 1000 bytes) o bytes exactos.',
      keywords: 'tamano bytes kb mb unidades',
    },
    'view.dateFormat': {
      label: 'Formato de fecha',
      help: 'Según tu idioma, o año-mes-día con hora (como en la versión anterior).',
      keywords: 'fecha hora iso formato',
    },
    'view.density': {
      label: 'Altura de fila',
      help: 'Compacta 24 px, normal 30 px, amplia 34 px (como en la versión anterior).',
      keywords: 'densidad compacta fila altura',
    },
    'view.sizeBars': {
      label: 'Barras de tamaño en la lista',
      help: 'Una barra suave detrás de cada tamaño, creciendo desde la derecha: la entrada más grande visible llena la columna y las demás en proporción. Las carpetas participan en cuanto se conoce su tamaño.',
      keywords: 'tamano barra barras grafico proporcion mayor columna',
    },
    'view.downloadRows': {
      label: 'Mostrar descargas como el archivo final',
      help: 'Mientras «Descargar desde URL» escribe un archivo, la lista muestra una fila con su nombre final y el progreso – en cursiva, sin poderse marcar ni usar. Desactivado: la lista muestra los archivos .part y .ytdl de yt-dlp tal cual.',
      keywords: 'descarga url yt-dlp part ytdl progreso barra marcador',
    },
    'view.folderBrackets': {
      label: 'Carpetas entre corchetes',
      help: 'Muestra las carpetas como [Nombre] (versión anterior).',
      keywords: 'carpeta corchetes nombre',
    },
    'view.hideExtension': {
      label: 'Nombres sin extensión',
      help: 'La extensión sigue visible en la columna Ext.',
      keywords: 'extension sufijo nombre',
    },
    'view.showHidden': {
      label: 'Mostrar archivos ocultos',
      help: 'Valor predeterminado para nuevas pestañas; el atajo (Ctrl+H / ⌘⇧.) cambia la pestaña actual.',
      keywords: 'ocultos punto archivos',
    },
    'view.menuBar': {
      label: 'Barra de menús',
      help: 'Windows y Linux; desactivada, la barra de menús aparece mientras la usas (Alt+M).',
      keywords: 'barra menu menus',
    },
    'view.dialogKeys': {
      label: 'Atajos en botones de diálogo',
      help: 'Tecla: el atajo tras la etiqueta (⌘D, Intro, Esc). Letra subrayada: Alt (⌥ en Mac) + la letra subrayada, elegida de la etiqueta en el idioma actual; Intro y Esc siguen funcionando y los botones irreversibles conservan su tecla.',
      keywords: 'dialogo boton atajo tecla mnemonico subrayado alt',
    },
    'view.columns': {
      label: 'Columnas de la lista de archivos',
      help: 'Qué columnas muestra la lista y en qué orden, para ambos paneles y todas las pestañas. También: clic derecho en el encabezado de columna, menú Vista → Columnas. Los anchos se guardan por pestaña.',
      keywords: 'columnas creacion acceso permisos atributos tipo orden ocultar mostrar',
    },
    'view.thumbnailSize': {
      label: 'Vista de miniaturas: tamaño de mosaico',
      help: 'Ancho de cada mosaico en píxeles (64–320) en la vista de miniaturas de una pestaña (Vista → Miniaturas).',
      keywords: 'miniaturas mosaicos tamano imagenes fotos vista previa',
    },
    'keyboard.layout': {
      label: 'Distribución del teclado',
      help: 'Etiquetas de las teclas en el diálogo «Atajos de teclado». Automática: se deduce de las teclas que pulsas. Si el teclado dibujado tiene etiquetas incorrectas, elige aquí tu distribución.',
      keywords: 'teclado distribucion disposicion qwerty qwertz teclas etiquetas',
    },
    'keyboard.showMap': {
      label: 'Mostrar el teclado en el diálogo de atajos',
      help: 'Un teclado dibujado encima de la lista muestra qué hace cada tecla. Necesita una ventana de al menos 1000 × 700 píxeles.',
      keywords: 'teclado dibujo mapa teclas atajos',
    },
    'folderMenu.recentOrder': {
      label: 'Carpetas recientes en el menú de carpetas ▾',
      help: 'Alfabético (las carpetas del mismo lugar aparecen juntas) o las más recientes primero.',
      keywords: 'menu carpetas recientes historial orden ordenar',
    },
    'behavior.deleteToTrash': {
      label: 'Eliminar mueve a la papelera',
      help: 'Desactivado: Eliminar (F8) borra permanentemente – siempre con confirmación.',
      keywords: 'eliminar borrar papelera permanente',
    },
    'behavior.confirmTrash': {
      label: 'Preguntar antes de mover a la papelera',
      help: 'La eliminación permanente siempre pregunta.',
      keywords: 'confirmar pregunta eliminar borrar papelera',
    },
    'behavior.doubleClick': {
      label: 'Doble clic en un archivo',
      help: 'Las carpetas siempre se abren.',
      keywords: 'doble clic raton abrir ver',
    },
    'behavior.spaceCalcSize': {
      label: 'Espacio calcula el tamaño de las carpetas',
      help: 'Marcar una carpeta con Espacio también calcula su tamaño.',
      keywords: 'espacio marcar carpeta tamano',
    },
    'behavior.propertiesAutoCount': {
      label: 'Contar automáticamente en Propiedades',
      help: 'Las propiedades de una carpeta cuentan enseguida sus archivos, subcarpetas y tamaño. Desactivado: solo tras pulsar «Calcular».',
      keywords: 'propiedades carpeta tamano contar archivos subcarpetas calcular automatico',
    },
    'behavior.rememberFolders': {
      label: 'Recordar cursor y marcas por carpeta',
      help: 'Cada pestaña recuerda el cursor, las marcas y el desplazamiento de sus últimas 50 carpetas, incluso al reiniciar (folder-memory.json). Desactivarlo olvida lo guardado.',
      keywords: 'recordar cursor marcas seleccion carpeta reiniciar memoria historial',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Limpiar marcas al cambiar de carpeta',
      help: 'Al entrar en una carpeta – subir o bajar un nivel, atrás/adelante o una ruta nueva – se empieza sin marcas, también al regresar. El cursor y el desplazamiento siguen recordándose; cambiar de pestaña y reiniciar mantienen las marcas.',
      keywords: 'limpiar desmarcar marcas seleccion deseleccionar navegar carpeta',
    },
    'diskUsage.sizeMode': {
      label: 'Uso del disco: tamaños',
      help: 'En disco cuenta los bloques que ocupa un archivo (los archivos dispersos y en la nube ocupan poco); el tamaño es el que declara el archivo. Se aplica a nuevos análisis.',
      keywords: 'uso disco espacio asignado logico tamano bloques',
    },
    'diskUsage.crossFilesystems': {
      label: 'Uso del disco: analizar otras unidades montadas',
      help: 'Desactivado: las unidades montadas dentro de la carpeta analizada se muestran, pero no se analizan.',
      keywords: 'uso disco montaje unidad volumen red sistema archivos',
    },
    'diskUsage.chart': {
      label: 'Uso del disco: gráfico',
      help: 'Los anillos muestran los niveles de carpetas; los mosaicos destacan mejor los archivos grandes en niveles profundos.',
      keywords: 'uso disco grafico anillos mosaicos sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Vigilar unidades de red mediante sondeo',
      help: 'Las unidades de red no envían eventos de cambio; el sondeo las actualiza cada pocos segundos (mayor carga).',
      keywords: 'vigilar actualizar red nfs smb sondeo polling',
    },
    'shell.enabled': {
      label: 'Barra de shell',
      help: 'La línea de comandos encima de los botones (Mayús+F11). Solo ejecuta lo que escribes y confirmas con Intro.',
      keywords: 'shell linea comandos terminal consola cmd',
    },
    'shell.loginPath': {
      label: 'Programas del shell de inicio de sesión',
      help: 'Lee PATH y el idioma de tu shell de inicio de sesión para encontrar programas de Homebrew, nvm, pnpm o cargo. «Con .zshrc/.bashrc» también lee el archivo interactivo donde muchas herramientas amplían PATH; «Shell de inicio de sesión» solo lee .zprofile/.bash_profile – define PATH allí.',
      keywords: 'path homebrew brew entorno inicio sesion perfil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell en Windows',
      help: 'cmd.exe como en Total Commander, o PowerShell (pwsh si está instalado).',
      keywords: 'windows cmd powershell pwsh simbolo sistema',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'El panel de terminal en la parte inferior de la ventana (Mod+J): shells reales con pestañas. Solo llega a un shell lo que escribes allí. Una importación de configuración nunca cambia este interruptor.',
      keywords: 'terminal consola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Tamaño de letra del terminal',
      help: 'En píxeles.',
      keywords: 'terminal fuente letra tamano',
    },
    'terminal.scrollback': {
      label: 'Líneas de historial del terminal',
      help: 'Cuántas líneas de salida conserva un terminal para desplazarse hacia atrás y buscar.',
      keywords: 'terminal historial lineas bufer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Descargar desde URL)',
      help: 'Ruta completa del programa yt-dlp. Vacío: se busca en el PATH de tu shell de inicio de sesión y en los lugares habituales (Homebrew…). La aplicación nunca descarga ni actualiza yt-dlp.',
      keywords: 'descarga url yt-dlp youtube video audio programa ruta',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Descargar desde URL)',
      help: 'Ruta completa de ffmpeg (se espera ffprobe junto a él). Vacío: se busca. Necesario para solo audio, contenedores mp4/mkv e incrustación.',
      keywords: 'descarga ffmpeg ffprobe combinar audio mp3 programa ruta',
    },
    'download.jsRuntimePath': {
      label: 'Entorno JavaScript (Descargar desde URL)',
      help: 'Ruta completa de deno o node. Vacío: se busca (deno primero). YouTube necesita uno.',
      keywords: 'descarga deno node javascript entorno runtime youtube programa ruta',
    },
    'metadata.exiftoolPath': {
      label: 'Programa ExifTool',
      help: 'Ruta completa del programa exiftool. Vacío: se busca en el PATH de tu shell de inicio de sesión y en los lugares habituales (Homebrew…). Solo se usa para leer metadatos; la aplicación nunca lo actualiza.',
      keywords: 'metadatos exif exiftool foto musica programa ruta',
    },
    'search.recent': {
      label: 'Búsquedas recientes',
      help: 'Las últimas 10 búsquedas se conservan entre reinicios.',
      keywords: 'busqueda buscar historial reciente',
    },
    'search.templates': {
      label: 'Plantillas de búsqueda propias',
      help: 'Plantillas guardadas en el diálogo de búsqueda (hasta 50); elimina las individuales allí.',
      keywords: 'busqueda buscar plantilla preajuste propia',
    },
    'selectIf.templates': {
      label: 'Plantillas propias de «Seleccionar si»',
      help: 'Plantillas guardadas en el diálogo «Seleccionar si…» (hasta 50); elimina las individuales allí.',
      keywords: 'seleccionar si marcar acompanante sidecar plantilla propia',
    },
    'dialogs.recent': {
      label: 'Últimos valores de los diálogos de herramientas',
      help: 'Seleccionar si, Agrupar archivos, Limpiar carpetas, Crear varias carpetas y Crear sumas de comprobación se abren con los valores de su último uso.',
      keywords: 'recordar ultimos valores dialogo seleccionar agrupar limpiar carpetas mkdir',
    },
    'palette.index': {
      label: 'Índice de nombres para la paleta',
      help: 'Nombres, tamaños y fechas de las entradas bajo las carpetas de búsqueda, creado en segundo plano y mantenido al día – solo en memoria, nunca en disco y sin contenido de archivos. Desactivado: la paleta busca directamente en las carpetas (más lento).',
      keywords: 'paleta indice buscar encontrar archivos apertura rapida',
    },
    'palette.roots': {
      label: 'Carpetas de búsqueda',
      help: 'Una carpeta por línea; vacío = la carpeta personal. Las carpetas de servidor y de archivo comprimido solo se buscan si figuran aquí (directamente, sin indexar).',
      keywords: 'paleta indice raices carpetas busqueda donde',
    },
    'palette.excludes': {
      label: 'Nombres omitidos',
      help: 'Nombres o patrones separados por «;» – esos archivos y carpetas no se indexan ni se buscan (p. ej., node_modules; .git; *.tmp).',
      keywords: 'paleta indice excluir omitir ignorar node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memoria del índice (MB)',
      help: 'Límite superior del índice en memoria (unos 50 MB por millón de entradas). Al llenarse, el resto se busca directamente.',
      keywords: 'paleta indice memoria ram limite tamano megabytes',
    },
    'palette.includeHidden': {
      label: 'Entradas ocultas en la paleta',
      help: 'Los archivos con punto inicial y las carpetas ocultas también se indexan y se encuentran.',
      keywords: 'paleta ocultos punto archivos indice',
    },
    'palette.systemSearch': {
      label: 'Usar la búsqueda del sistema',
      help: 'Consulta también a Spotlight (macOS) o plocate/locate (Linux); cada resultado se verifica. No disponible en Windows.',
      keywords: 'paleta spotlight mdfind locate plocate busqueda sistema',
    },
    'palette.maxHits': {
      label: 'Resultados por consulta',
      help: 'Como máximo este número de archivos y carpetas por consulta (la memoria por consulta se mantiene baja).',
      keywords: 'paleta resultados limite cantidad',
    },
    'mcp.enabled': {
      label: 'Permitir que agentes de IA trabajen con esta aplicación (MCP)',
      help: 'Desactivado: nada escucha. Activado: un cliente MCP en este equipo (Claude Desktop, Claude Code) puede ver los paneles, buscar en las carpetas permitidas y proponer operaciones de archivo – se pregunta por cada cliente nuevo y nada cambia sin tu confirmación en esta ventana.',
      keywords: 'mcp model context protocol ia agente claude asistente interfaz socket',
    },
    'mcp.allowContent': {
      label: 'Permitir contenido de archivos',
      help: 'Los agentes pueden leer archivos de texto (hasta 256 KiB cada uno) y buscar dentro de ellos. Desactivado: solo nombres, tamaños y fechas. Nunca se leen archivos que suelen guardar credenciales (.ssh, .env…).',
      keywords: 'mcp contenido leer texto privacidad',
    },
    'mcp.roots': {
      label: 'Carpetas visibles para los agentes',
      help: 'Una carpeta por línea; vacío = tu carpeta personal. Todo lo externo se rechaza – incluso a través de enlaces. Las carpetas de esta aplicación (configuración, conexiones) nunca son visibles.',
      keywords: 'mcp raices carpetas alcance permitidas',
    },
    'mcp.clients': {
      label: 'Clientes siempre permitidos',
      help: 'Nombres a los que respondiste «Permitir siempre», uno por línea. Borra una línea para revocarlo: el cliente se desconecta y se volverá a preguntar.',
      keywords: 'mcp clientes vinculacion siempre revocar',
    },
    'imageOverview.tileSize': {
      label: 'Vista de imágenes: tamaño de mosaico',
      help: 'Ancho de un mosaico en píxeles (96–640); también con el control deslizante, Mod+= / Mod+- y Mod+rueda del ratón.',
      keywords: 'vista imagenes miniaturas mosaicos tamano fotos',
    },
    'imageOverview.sort': {
      label: 'Vista de imágenes: orden',
      help: 'Orden de las imágenes en la vista de imágenes (Mod+Mayús+I).',
      keywords: 'vista imagenes orden ordenar fotos',
    },
    'imageOverview.tree': {
      label: 'Vista de imágenes: árbol de carpetas',
      help: 'Muestra la carpeta y sus subcarpetas a la izquierda de las imágenes.',
      keywords: 'vista imagenes arbol carpetas',
    },
    'imageOverview.treeWidth': {
      label: 'Vista de imágenes: ancho del árbol',
      help: 'En píxeles; también arrastrando su borde.',
      keywords: 'vista imagenes arbol ancho',
    },
    'imageOverview.largeMode': {
      label: 'Vista de imágenes: vista grande',
      help: 'Dónde muestra una imagen el doble clic; F alterna mientras se muestra.',
      keywords: 'vista imagenes vista grande pantalla completa ventana',
    },
  },
  values: {
    auto: 'Automática',
    system: 'Sistema',
    session: 'Restaurar las pestañas',
    home: 'Carpeta personal',
    binary: 'Binario (KB)',
    decimal: 'Decimal (kB)',
    bytes: 'Bytes',
    locale: 'Formato del idioma',
    iso: 'aaaa-mm-dd hh:mm',
    condensed: 'Compacta',
    normal: 'Normal',
    spacious: 'Amplia',
    open: 'Abrir con la aplicación predeterminada',
    download: 'Descargar',
    view: 'Ver (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Desactivado',
    login: 'Shell de inicio de sesión (.zprofile)',
    loginInteractive: 'Shell de inicio de sesión con .zshrc/.bashrc',
    allocated: 'En disco',
    logical: 'Tamaño',
    sunburst: 'Anillos',
    treemap: 'Mosaicos',
    alpha: 'Alfabético',
    recent: 'Más recientes primero',
    window: 'En la ventana',
    screen: 'Pantalla completa',
    name: 'Nombre',
    date: 'Fecha',
    size: 'Tamaño',
    keycap: 'Tecla',
    underline: 'Letra subrayada',
    type: 'Tipo',
  },
  on: 'Activado',
  clearRecent: 'Limpiar',
  shellIntro:
    'El historial del shell se guarda en shell-history.json en la carpeta de la aplicación (100 comandos).',
  mcpIntro:
    'MCP permite que un agente de IA trabaje con la aplicación abierta: ve lo que ves y propone; tú confirmas. No hay ninguna herramienta para el shell, abrir archivos, contraseñas ni conectarse a servidores.',
  mcpSetup:
    'Configura el cliente con el comando de esta aplicación y el argumento --mcp (docs/mcp.md). Solo los programas de tu cuenta de usuario en este equipo pueden conectarse.',
  mcpShowLog: 'Conexiones y registro…',
  paletteIntro:
    'La paleta de comandos (Mod+Mayús+P) busca acciones, carpetas y archivos. El índice solo vive en memoria y desaparece con la aplicación.',
  indexState: {
    off: 'El índice está desactivado.',
    waiting: 'El índice comenzará en un momento.',
    building: 'Se está creando el índice…',
    ready: 'El índice está listo.',
  },
  indexInfo: (entries, mb, max, ms) =>
    `${entries.toLocaleString('es-ES')} ${entries === 1 ? 'entrada' : 'entradas'}, ${mb} de ${max} MB, creado en ${(ms / 1000).toLocaleString('es-ES', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Límite de memoria alcanzado: no todas las entradas están en el índice.',
  indexProblems: (list) => `Omitidos (carpeta o patrón no válido): ${list.join(', ')}`,
  indexWakesDisks:
    'Crear el índice lee todas las carpetas y despierta los discos en reposo. Sin él, la paleta busca en directo y encuentra menos.',
  indexNotWatching:
    'Los cambios no se vigilan (demasiadas carpetas) – el índice se renueva cada hora.',
  rebuildIndex: 'Reconstruir',
  clearIndex: 'Quitar de la memoria',
  linesPlaceholder: 'Uno por línea',
  clearShellHistory: 'Limpiar historial del shell',
  shellHistoryCleared: 'Se ha limpiado el historial del shell.',
  recentCount: (n) => (n === 1 ? '1 búsqueda guardada' : `${n} búsquedas guardadas`),
  templateCount: (n) => (n === 1 ? '1 plantilla propia' : `${n} plantillas propias`),
  dialogCount: (n) => (n === 1 ? '1 diálogo recordado' : `${n} diálogos recordados`),
  keyboardIntro: 'Atajos por acción; tus cambios se guardan en keymap.json.',
  editShortcuts: 'Editar atajos…',
  resetShortcuts: 'Restablecer todos los atajos',
  overridden: (n) => (n === 1 ? '1 acción modificada' : `${n} acciones modificadas`),
  conflicts: (n) => (n === 0 ? 'Sin conflictos.' : n === 1 ? '1 conflicto:' : `${n} conflictos:`),
  toolsIntro:
    'Las herramientas externas se configuran en tools.json (sin shell, listas de argumentos).',
  editTools: 'Configuración de herramientas…',
  toolCount: (n) => (n === 1 ? '1 herramienta' : `${n} herramientas`),
  customizeIntro:
    'Los botones de la barra inferior (buttons.json) y los tipos de archivo para iconos y marcado (filetypes.json).',
  editButtons: 'Configuración de botones…',
  editFileTypes: 'Tipos de archivo…',
  editColumns: 'Columnas…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Botones: integrados.'
      : n === 1
        ? 'Botones: 1 conjunto modificado.'
        : `Botones: ${n} conjuntos modificados.`,
  fileTypesInfo: (n, own) =>
    `Tipos de archivo: ${n} ${n === 1 ? 'categoría' : 'categorías'}${own ? ' (propios)' : ' (integrados)'}.`,
  dataIntro:
    'Toda la configuración en un archivo: configuración, atajos, esquemas de color, preajustes de renombrado, herramientas, botones y tipos de archivo.',
  exportTo: 'Exportar a carpeta',
  export: 'Exportar',
  exported: (path) => `Exportado a ${path}`,
  importFrom: 'Importar archivo',
  import: 'Importar',
  importParts: 'Importar',
  parts: {
    settings: 'Configuración',
    keymap: 'Atajos',
    themes: 'Esquemas de color',
    renamePresets: 'Preajustes de renombrado',
    tools: 'Herramientas',
    buttons: 'Botones',
    fileTypes: 'Tipos de archivo',
    starter: 'Menú lanzador',
    fileActions: 'Acciones de doble clic',
    urlDownload: 'Preajustes de descarga',
    connections: 'Conexiones de servidor (sin contraseñas)',
  },
  toolsWarning:
    'Las herramientas, las entradas del menú lanzador y las acciones de doble clic inician programas – impórtalos solo desde un archivo en el que confíes.',
  imported: (parts) => `Importado: ${parts}.`,
  importedNothing: 'No se importó nada.',
  skipped: (part) => `${part}: falta o no es válido en el archivo – omitido.`,
  failed: (part, path) => `${part}: no se pudo escribir (${path}).`,
  resetAll: 'Restablecer toda la configuración',
  resetAllConfirm:
    '¿Restablecer toda la configuración a los valores predeterminados? Los atajos, esquemas de color y herramientas se mantienen.',
  resetAllTitle: 'Restablecer configuración',
  resetAllButton: 'Restablecer',
  fileHint: 'Se proponen la carpeta del panel activo y el archivo bajo el cursor.',
  warnings: {
    language_not_loaded: (name) =>
      `No se pudo cargar ${name}: el idioma no cambia. Vuelve a cargar la página o reinicia la aplicación.`,
    broken: (path) =>
      path
        ? `El archivo de configuración estaba dañado; se usan los valores predeterminados. El archivo anterior se guardó como ${path}.`
        : 'El archivo de configuración estaba dañado; se usan los valores predeterminados y los cambios no se guardan en esta sesión.',
    unreadable: (path) =>
      `No se pudo leer el archivo de configuración (${path ?? 'settings.json'}); los cambios no se guardan en esta sesión.`,
    newer_version: () =>
      'El archivo de configuración proviene de una versión más reciente; se utiliza pero no se sobrescribe.',
    invalid_value: (key) =>
      `El ajuste ${key ?? ''} tenía un valor no válido – se usa el predeterminado.`,
    unknown_dropped: (key) => `El ajuste desconocido ${key ?? ''} se descartó (demasiado grande).`,
    not_saved: () => 'La configuración no se guarda en esta sesión.',
    other: (code) => `Configuración: ${code}`,
  },
  saveFailed: (msg) => `No se pudo guardar la configuración: ${msg}`,
};
