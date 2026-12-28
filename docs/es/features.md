[English](../features.md) · [Deutsch](../de/features.md) · [Français](../fr/features.md) · **Español** · [Polski](../pl/features.md) · [Русский](../ru/features.md)

# Files and Folders – Funciones en detalle

> Referencia detallada (español) sobre todas las funciones, atajos de teclado y desarrollo. Resumen: [README](../../README-es.md).

Gestor de archivos multiplataforma para macOS, Windows y Linux inspirado en Total Commander,
construido con **Tauri 2**, **Angular 22** (Signals, zoneless), **TypeScript**, **CSS** y un
backend en **Rust**.

> **Estado:** en desarrollo, aún sin lanzamiento. Progreso: [roadmap.md](../roadmap.md), [prompts/README.md](../../prompts/README.md),
> comparación con la versión anterior: [feature-parity.md](../feature-parity.md).

## Qué funciona

- **Estructura de la ventana** según [docs/ui-layout.md](../ui-layout.md): a izquierda y derecha, cabecera de ruta (migas de pan
  clicables, alineadas a la derecha en rutas largas; estrella de favoritos), barra de pestañas, lista de archivos y barra de estado
  (`marcados / total en archivos / carpetas`); un divisor para todas las filas; debajo, la barra de botones (las funciones aún
  pendientes aparecen atenuadas con «llega en el Prompt …»).
- **Lado activo** = origen, el otro = destino; un clic en un lado o `Tab` cambia de panel, con anuncio para lectores de pantalla.
- **Acciones de panel** (Prompt 040, al estilo Total Commander): _Intercambiar paneles_ (`Ctrl+U` / `⌘U`; la pestaña seleccionada se mueve
  con su historial, cursor y filtro), _con todas las pestañas_ (`Ctrl+Mayús+U` / `⌘⇧U`), _Destino = origen_ (`Ctrl+Alt+O` / `⌘⌥O`)
  y _abrir en el panel izquierdo/derecho_ (`Ctrl+←/→` / `⌘⌥←/→`): la carpeta, «..» o archivo comprimido bajo el cursor se abre
  allí, y sobre un archivo se abre la carpeta actual; el foco permanece en el lado activo.
- **Pestañas por lado**: clonar (`+`), cerrar (`−`, la última permanece), menú contextual (Recargar, Cerrar, mover/clonar al otro
  panel, mover a la izquierda/derecha), doble clic recarga, clic central cierra; cada pestaña conserva ruta,
  ordenación, anchos de columna, cursor y posición de desplazamiento.
- **Sesión**: las pestañas de ambos lados, el lado activo, el divisor, los favoritos y el tamaño/posición de la ventana se guardan en
  `session.json` en el directorio de configuración de la app y se restauran al iniciar; carpetas borradas →
  carpeta padre existente más cercana con aviso; archivo dañado → valores por defecto + advertencia (archivo antiguo como `.bad`).
- **Memoria de carpetas** (Prompt 027): cada pestaña recuerda el cursor, el marcado y la posición de desplazamiento de sus últimas 50
  carpetas incluso tras reiniciar (`folder-memory.json`; solo se vuelven a marcar las entradas que aún existen; nunca en archivos comprimidos,
  servidores ni pestañas de resultados). Ajuste _Recordar cursor y marcado por carpeta_ (desactivado = olvidar).
  _Agrupar archivos_, _Limpiar carpetas_, _Crear varias carpetas_ y _Marcar con condiciones_ se abren con los valores de su última ejecución
  (Limpiar sigue empezando siempre con la papelera).
- **Marcar con condiciones («Select if…»)** (`Ctrl+Alt+S`, macOS `⌘⌥S`, Prompt 046): marca entradas según relaciones y
  propiedades — por ejemplo, todas las películas junto con su imagen de portada cuando existe una imagen homónima en la misma carpeta, películas sin
  portada, imágenes huérfanas sin película, fotos RAW sin JPEG, entradas sin equivalente en el otro panel o por tamaño,
  antigüedad/fecha y patrón de nombre (1–8 condiciones con Y/O, Reemplazar/Añadir/Quitar/Restringir, vista previa en vivo,
  7 plantillas rápidas y plantillas propias guardables en `settings.json`). Funciona en carpetas locales, archivos comprimidos,
  servidores, vista plana (por subcarpeta) y pestañas de resultados. Lo que un trabajo en curso está eliminando
  (tachado) cuenta como ausente: ni se marca ni cuenta como pareja.
- Sin sesión guardada: ambos lados se abren en la carpeta personal (Home) del usuario actual.
- **Navegación** (Prompt 003): fila «..», Atrás/Adelante por pestaña (también botones 4/5 del ratón) con cursor y posición de desplazamiento,
  cursor y marcado recordados por carpeta, menú ▾ con Home, favoritos y carpetas visitadas recientemente (`Alt+F1`/`Alt+F2`),
  entrada de ruta (`Ctrl/⌘+L`, permite `~`, archivo → carpeta con el cursor encima).
- **Archivos ocultos** (👁, `Ctrl+H` / `⌘⇧.`) y **filtro rápido** (⏷, `Ctrl/⌘+Alt+F`, p. ej. `*.jpg -thumb`) por pestaña;
  **escritura predictiva (type-ahead)**: teclear letras salta al nombre coincidente.
- **Tamaño de carpeta**: Espacio sobre una carpeta la marca y calcula su tamaño (cancelable, no sigue enlaces simbólicos);
  `Alt+Mayús+Intro` para todas las carpetas marcadas.
- **Abrir archivos** con la aplicación predeterminada (Intro/doble clic); los programas solo tras confirmación.
- **Copiar y mover** (`F5`/`F6`, Prompt 005/006): diálogo con recuento en vivo (archivos, carpetas, tamaño), carpeta de destino
  (campo de texto + sugerencias: otro lado, pestañas, favoritos, visitadas recientemente), nombre nuevo con un único origen
  (copia en la misma carpeta), comportamiento predeterminado ante archivos existentes y «en segundo plano». Se ejecuta como trabajo con progreso, velocidad
  y tiempo restante (botón Tareas, lista de tareas `Ctrl+F11` / `⌃K F6`), pausa, reanudación y cancelación; nunca un archivo a medias bajo el
  nombre real. Si un archivo ya existe: Sobrescribir, Omitir (predeterminado), Renombrar, Si es más reciente, Cancelar —
  también «para todos». Mover en la misma unidad solo renombra; entre unidades, cada archivo primero se copia y
  solo después se borra.
- **Reintentar tareas fallidas** (Prompt 048): en la lista de tareas, las tareas fallidas y las tareas con errores tienen
  un botón _Reintentar_ (también junto a la lista de errores). Una tarea completamente fallida se vuelve a ejecutar entera; en _Finalizado con
  errores_, solo lo fallido — al copiar/mover, cada archivo en su subcarpeta de destino exacta, y después
  desaparecen las carpetas origen vaciadas; las entradas omitidas deliberadamente o reemplazadas entretanto permanecen intactas.
  Los tiempos de espera agotados (SMB, `os error 60`) ahora también se nombran como tales.
- **Eliminar**: `F8`/`Supr` (macOS `⌘⌫`) a la papelera, `Mayús+F8`/`Mayús+Supr` (macOS `⌘⌥⌫`) de forma permanente con diálogo rojo
  (Intro = Cancelar); las entradas de solo lectura piden confirmación. Raíz, unidades, Home y carpetas del sistema
  requieren una segunda confirmación.
- **Crear carpeta** (`F7`, también `a/b/c`; sugiere `S03` tras `S01`, `S02`), **crear archivo** (`Mayús+F4`),
  **renombrar** (`Mayús+F6` como diálogo, `F2` directamente en la lista; la extensión no queda seleccionada). El cursor queda
  después sobre el resultado. Todas las operaciones actúan sobre las entradas marcadas o, si no hay ninguna, sobre la situada bajo el cursor.
- **Renombrado múltiple (Multi-Rename)** (`Ctrl+M`/`Ctrl+F6`, macOS `⌘F6`): patrones con `[N]` `[E]` `[C]` `[P]` `[Q]` `[R]` `[D]` `[T]`,
  rangos (`[N2-5]`), contador, mayúsculas/minúsculas (hasta Chicago Manual of Style), diéresis/caracteres conflictivos/espacios,
  cuatro filas de sustitución con regex y «solo si», macros, plantillas; vista previa en vivo (GuiExpert Table, 10 000 entradas)
  con verificación contra el disco. `README`, carpetas y `.gitignore` quedan intactos, `a.tar.gz` conserva `tar.gz`; intercambios
  `a↔b` y cadenas se ejecutan con seguridad, nunca se sobrescribe nada. **Deshacer** en la lista de tareas o desde la paleta de comandos
  («Undo last multi rename»).
- **Agrupar archivos** (`Alt+G`, `Ctrl+Alt+G`): entradas marcadas (o todas las mostradas) según número consecutivo,
  separador guion, primera palabra, primeras letras o en una nueva carpeta — tabla de vista previa, tamaño mínimo, ignorar
  paréntesis; destino `<otro panel o carpeta origen>/<grupo>/<nombre>` mediante copiar o mover, conflictos a través del
  diálogo del motor de trabajos.
- **Agrupar series por temporadas** (`Alt+Mayús+G`, macOS `⌥⇧G`, Prompt 045): recopila los vídeos de la carpeta actual
  **y de sus subcarpetas** (sin enlaces, sin unidades ajenas, sin archivos ocultos) y reconoce
  temporada/episodio en el nombre (`S01E01`, `s1e1`, `S01.E01`, episodios dobles, `1x01`, «Staffel 1 Folge 2», o bien por la
  carpeta de publicación) — `x264`, `1080p`, `1920x1080` nunca cuentan. Carpeta de serie = las carpetas marcadas o, si no, la
  mostrada. Destino `S01`, `S02` … (plantilla `S{nn}`, `Staffel {n}` …) a elegir en la carpeta del otro lado (predeterminado),
  en la propia carpeta de la serie o en _otro lado + carpeta con el nombre de la serie_; meter varias series en una misma
  carpeta de destino está bloqueado. **Copiar** por defecto (`Ctrl/⌘+Intro`), Mover como botón;
  los accesorios (`Sample/`, `*-sample.*`, `*.nfo` …) se ignoran y los subtítulos se incluyen opcionalmente. Vista previa con estado
  por archivo, avisos de episodios duplicados/faltantes y múltiples series. Tras mover, opcionalmente se abre
  _Limpiar carpetas_ con las carpetas de publicación que solo contienen accesorios (papelera, con vista previa).
- **Limpiar carpetas** (`Ctrl+Alt+R`, macOS `⌘⌥R`, menú contextual en carpetas y selección; 008, 077): toma las
  carpetas marcadas (o la carpeta bajo el cursor, o **cada subcarpeta** de la carpeta del panel — que nunca
  se elimina a sí misma) y emite **un veredicto por carpeta**: _residuo_ (solo carpetas vacías y accesorios — se va entera como **una** entrada de papelera),
  _parcial_ (tiene contenido, por debajo se van las subcarpetas realmente vacías) o _permanece_ — con motivo («3 archivos · 1,8 GB
  (.cbr)», «Sample mayor de 300 MiB»). Perfiles: _Solo carpetas vacías_ (predeterminado la primera vez, más `.DS_Store`,
  `Thumbs.db`, `desktop.ini`), _Restos de publicación_ (además `*.nfo`, `*.sfv`, `*.srr`, `*.md5`, `*-proof.jpg/jpeg/png`
  hasta 1 MiB y muestras **solo de vídeo** — `*-sample.mkv`, `sample.mp4` … — hasta 300 MiB; límites ajustables, los valores relajados
  despliegan las reglas y se indican expresamente), _Personalizado_ (nombres/patrones, «Eliminar archivos según patrón» como
  `*.bak`). Todo lo que no sea expresamente accesorio es contenido; archivos y carpetas ocultos (`.git` nunca se entra), paquetes (`.app`,
  `.photoslibrary` …), enlaces, sistemas de archivos ajenos y carpetas ilegibles retienen su carpeta; una carpeta con contenido no se vacía por dentro (opción). Las carpetas pueden
  desmarcarse con Espacio, los detalles muestran qué se borra y qué se conserva. Papelera por defecto, nunca por encima de
  una carpeta inicial, la carpeta Home o una unidad nunca se borran como conjunto; el trabajo reevalúa cada carpeta justo
  antes de borrar (si apareció un archivo nuevo → la carpeta queda intacta por completo).
- **Crear varias carpetas** (`Ctrl+F7`, macOS `⌘F7`): plantilla con contador (`S[C]` → `S01` … `S05`), letra `[L]`,
  carpeta padre `[P]` y mayúsculas/minúsculas.
- **Búsqueda** (`Alt+F7`, Prompt 009): nombre como glob (`*.mp3;*.flac`), regex o texto, mayúsculas/minúsculas, nombre completo o parcial;
  archivos/carpetas/enlaces, tamaño, fecha de modificación (últimos N días, desde–hasta), texto en el contenido (con límite de tamaño), entradas
  ocultas, seguir enlaces (a prueba de ciclos), profundidad máx., exclusiones (`.git; node_modules`), máx. resultados; plantillas
  (películas, imágenes, audio, cómics …), plantillas propias y últimas búsquedas (durante la sesión). Los resultados llegan en flujo a una
  **pestaña de resultados** (lupa, indicador giratorio, columna «Folder»): marcar, copiar, mover y eliminar como en una carpeta,
  «Ir al archivo» (`Ctrl+Mayús+G` / `⌘⇧G`) abre la carpeta en una nueva pestaña con el cursor sobre el archivo, Intro sobre una carpeta hace
  lo mismo; `Stop`, `Search again` (`Ctrl+Mayús+F7`), doble clic en la cabecera modifica la búsqueda. Se informa de las carpetas ilegibles;
  las pestañas de resultados no se guardan.
- **Buscador de carpetas** (`Alt+F10`, antes «Change Dir»): todas las subcarpetas hasta profundidad 5 (deslizador 1–10/∞), filtro difuso y
  en vivo, `↑ ↓ RePág AvPág`, Intro cambia a esa carpeta, Esc cancela.
- **Archivos comprimidos** (Prompt 016): Intro sobre `.zip`, `.tar`, `.tar.gz`/`.tgz` abre el archivo comprimido como una carpeta (solo
  lectura, aviso en la cabecera, entradas con nombres inseguros ocultas y contadas). `F5` dentro del archivo comprimido descomprime la
  selección, `Alt+F9` descomprime los archivos comprimidos marcados (opcionalmente en una subcarpeta con su nombre), `Alt+F5` comprime la
  selección como ZIP, TAR o TAR.GZ. Se rechazan Zip-Slip (`../`, rutas absolutas, unidades), enlaces dentro del archivo comprimido y bombas Zip;
  los archivos existentes lanzan la pregunta de conflicto.
- **Comparar archivos** (Prompt 037, menú _Archivo_, menú contextual con selección): exactamente dos archivos marcados o
  los archivos bajo el cursor de ambos lados; lado a lado con números de línea, añadido/eliminado/modificado en color, líneas iguales
  ocultas salvo 3 líneas de contexto (_Archivo completo_ muestra todo), _Ignorar espacios en blanco_, _Ignorar mayúsculas/minúsculas_,
  `F7`/`Mayús+F7` saltan a la diferencia siguiente/anterior; codificación y final de línea por lado (UTF-8 y
  Latin-1 con idéntico contenido son iguales). Archivos binarios: número de bytes distintos, rangos, hexadecimal en torno a la primera
  diferencia. _Abrir en …_ pasa ambos archivos a la herramienta `diff` (FileMerge, WinMerge, Meld).
- **Sumas de verificación** (Prompt 039, menú _Archivo_): _Generar sumas de verificación…_ para la selección o el cursor (carpetas de forma recursiva,
  nunca enlaces simbólicos) — SHA-256/SHA-512/SHA-1/MD5 como una sola lista (`CHECKSUMS.sha256`, formato como `sha256sum`, nombres
  relativos) o por archivo (`x.iso.sha256`); _Comprobar sumas de verificación_ sobre un archivo `.md5/.sha1/.sha256/.sha512` o
  `*SUMS` (también formato BSD) muestra OK/modificado/falta/ilegible, nunca lee nombres fuera de la carpeta,
  «Marcar archivos modificados»; _Copiar SHA-256 al portapapeles_ para el archivo bajo el cursor.
- **Vista plana** (Prompt 038, `Ctrl+B` / `⌘B`, menú _Ver_): muestra en la misma pestaña todos los archivos por debajo de la
  carpeta con la columna «Ruta» (relativa, «.» = la propia carpeta, ordenada carpeta por carpeta), _Mostrar carpetas_ añade
  las carpetas, _Ocultos_ entra también en carpetas ocultas. Los enlaces se muestran pero nunca se recorren (sin ciclos);
  límite superior de 100 000 entradas con aviso, `Esc` detiene el listado. Marcar, copiar/mover (nombres iguales
  de distintas subcarpetas lanzan la pregunta de conflicto), eliminar, renombrar, Multi-Rename (en su respectiva
  subcarpeta), F3, comprimir, sumas de verificación, etc. igual que en una carpeta; crear carpeta está desactivado. Tras operaciones propias, ante
  cambios en la carpeta raíz y con `Ctrl+R` se relista en segundo plano (cursor y marcas se conservan);
  los cambios de otros programas en subcarpetas aparecen tras `Ctrl+R`. Pulsar de nuevo `Ctrl+B`, _Vista normal_ o
  `Alt+←` regresa (cursor igual que antes); `Intro` sobre una carpeta entra en ella, `Retroceso` sube a la carpeta padre.
- **Duplicados** (`Alt+Mayús+F7`): mismo contenido (tamaño → SHA-256 de inicio/fin → SHA-256 completo) o solo mismo
  tamaño, opcionalmente mismo nombre; pestaña de resultados con columna «Group», «Keep: newest / oldest / first» marca todos salvo
  un archivo por grupo, `F8` envía a la papelera (advertencia si un grupo quedase sin ningún archivo).
- **Uso del disco** (Prompt 033, `Ctrl+Mayús+D` / `⌘⇧D`; «Uso del disco de la unidad…» en la paleta y el
  menú): analiza las carpetas marcadas o, si no, la carpeta bajo el cursor o toda la unidad como trabajo en
  segundo plano (el resultado crece a la vista, Detener conserva la parte obtenida). Pestaña «Uso del disco» con la lista normal — ordenada por tamaño,
  columnas _Cuota_ (barra) y _Objetos_ —, y al lado en el otro panel anillos o bloques y la cesta.
  Intro/clic entra en una carpeta, Retroceso/centro/migas de pan sube, _Archivos más grandes_ muestra los archivos mayores
  del subárbol. Las marcas abarcan todos los niveles; `F8` o _Eliminar…_ las borra (papelera, comprobación de peligro
  como siempre; lo que haya cambiado desde el análisis permanece), y tras ello los totales quedan actualizados sin nuevo análisis. Tamaño ocupado
  (bloques) por defecto, enlaces duros una vez, enlaces simbólicos nunca seguidos, otras unidades solo mostradas.
- **Conexiones a servidores** (Prompt 034, `Ctrl+K`/`Ctrl+N` / `⌘K`/`⌘N`, menú «Ir», sección «Servidores» del menú de carpetas ▾,
  `sftp://…`/`ftp://…` en el campo de ruta): FTP, FTPS (explícito/implícito) y SFTP como carpetas en el panel — pestañas,
  historial, favoritos y caché igual que en unidades de red. Diálogo «Conectar al servidor» con lista de perfiles y formulario
  (tipo, servidor, puerto, usuario, anónimo, archivo de clave/agente SSH, carpeta inicial, tiempo límite, conexiones, keepalive),
  _Probar_, _Como favorito_. Las contraseñas/frases de paso se solicitan al conectar y se guardan **solo en el llavero del
  sistema** (sin llavero solo durante la sesión); `connections.json` nunca contiene secretos.
  Las claves de host SSH desconocidas y los certificados FTPS no confiables muestran la huella digital para confirmación; una
  clave de host modificada se rechaza; FTP en texto claro se marca en rojo. `F5`/`F6` en ambos sentidos y entre
  servidores (como trabajo, archivo `.part`, conflictos), `F7`, `F2`, `F8` (permanente — los servidores no tienen papelera), `F3`
  e Intro mediante una copia en la caché de la app, tamaño de carpeta. Tras reiniciar nada se conecta automáticamente: las pestañas de servidor
  muestran «Conectar». Desactivado en servidores: atributos, shell, terminal/Finder, comprimir/descomprimir, búsqueda,
  uso del disco, Multi-Rename y arrastrar hacia el sistema.
- **En eliminación**: mientras se ejecuta un trabajo de borrado, movimiento o limpieza, sus entradas aparecen en la lista
  tachadas, en cursiva, atenuadas y rayadas; en la columna _Tamaño_ gira un pequeño indicador con el
  progreso del trabajo (`…` mientras planifica o al enviar una sola entrada a la papelera). En el gráfico de
  uso del disco pulsan los segmentos afectados junto con su contenido, y en la cesta aparecen tachados.
- **Marcado tras iniciar**: en cuanto copiar, mover o eliminar arranca como trabajo, las entradas dejan de
  estar marcadas — la siguiente selección no arrastra nada en lo que la cola ya esté trabajando. Las entradas fallidas
  se notifican y pueden reintentarse en la lista de tareas; no se vuelven a marcar.
- Los errores de archivos individuales se recopilan y listan en la lista de tareas; salir con trabajos en curso pide confirmación.
- Las notificaciones abajo a la derecha desaparecen solas tras unos segundos — entre 6 y 20 según la longitud del texto (o
  antes con _Dismiss_).
- **Unidades** (Prompt 011): el menú de carpetas ▾ (`Alt+F1`/`Alt+F2`) muestra las unidades con sistema de archivos y espacio
  libre — puntos de montaje en Linux (sin `proc`, `tmpfs`, snaps …), `/Volumes` en macOS, letras de unidad en Windows. Una unidad de red
  caída aparece tras 1,5 s como «not reachable» sin bloquear la interfaz.
- **Menú de carpetas ▾ de dos columnas con filtro**: ocupa el ancho de la ventana; a la izquierda Home, unidades, servidores, pestañas del otro
  lado y favoritos, y a la derecha las carpetas visitadas recientemente (una columna por debajo de 720 px de ancho de ventana). El foco se sitúa en el
  campo de filtro: escribir filtra todas las secciones (cada palabra, sin distinguir mayúsculas/minúsculas), `↑`/`↓` recorren ambas
  columnas, `→`/`←` cambian de columna, `Intro` abre, `Esc` cierra. Las rutas largas se acortan por el centro (el final
  permanece legible) y el tooltip muestra la ruta completa. Código: `features/workspace/folder-menu.ts`, `folder-menu-logic.ts`.
- **Mostrar en el gestor de archivos** (`Ctrl/⌘+Mayús+F`: Finder `open -R`, Explorer `/select`, Linux vía D-Bus
  `FileManager1`, de lo contrario la carpeta) y **Abrir terminal aquí** (`Ctrl/⌘+Mayús+C`: Terminal en macOS, Windows Terminal o
  `cmd`, Linux `$TERMINAL` → `x-terminal-emulator` → konsole/gnome-terminal/… según el escritorio; terminal propio en
  `tools.json`, p. ej. `"terminal": {"program": "open", "args": ["-a", "iTerm", "{dir}"]}`).
- **Herramientas externas**: `tools.json` en el directorio de configuración de la app (Tool configuration… → «Open tools.json» lo crea con los
  valores por defecto). Por herramienta: `program` + `args` (array, **sin shell**), marcadores por argumento `{file}`, `{files}`,
  `{name}`, `{dir}`, `{targetDir}`, `perFile` (como máximo 50 ejecuciones por invocación), `fileLimit`, `shortcut`
  (notación de mapa de teclas), `workingDir` (absoluto tras la sustitución). `program` es un nombre simple (búsqueda en `PATH`) o
  una ruta absoluta. **Recomendado: `{file}`/`{files}`** (rutas completas) en lugar de `{name}` — `{name}` al principio de un argumento
  con `-` inicial pasa a `./-name`. Las herramientas que delegan en la aplicación predeterminada (`xdg-open`, `open` sin `-t`/`-a`, `explorer`, … o
  `"defaultApp": true`) piden confirmación para programas/scripts igual que `Intro`. Las entradas en el formato antiguo
  (`cmd`, `para`, `$file`, `$dir`) se convierten al cargar. Las herramientas aparecen en la paleta de comandos, en el menú Acciones,
  en **Abrir con herramienta…** (`Ctrl/⌘+Mayús+X`) y en su atajo; `F4` lanza la herramienta `edit` (en macOS
  editor de texto, en Windows Bloc de notas, en Linux app predeterminada — para un editor p. ej. incluir
  `{"id": "edit", "label": "Edit", "program": "gnome-text-editor", "args": ["{files}"]}`).
- **Portapapeles**: nombres (`Ctrl/⌘+Alt+N`) o rutas completas (`Ctrl/⌘+Alt+C`) de las entradas marcadas (si no,
  cursor, incluidas carpetas) como líneas; como JSON desde la paleta de comandos o el menú Acciones.
- **Pegar archivos** (`Ctrl/⌘+V`): copia archivos y carpetas copiados en Finder, Explorer o el gestor de archivos a la carpeta
  del panel activo — se abre el diálogo de copia normal (destino precargado), Intro inicia. También en el
  menú «Editar» y en el menú contextual del área libre. Siempre copiar, nunca mover; en campos de texto
  `Ctrl/⌘+V` sigue pegando texto.
- **Línea de shell** (Prompt 021, `Mayús+F11`): línea de comandos sobre la barra de botones en la carpeta del panel activo (en una
  pestaña de resultados, en la carpeta de búsqueda; desactivada en archivos comprimidos). Salida en flujo (stderr en color, código de salida), Esc o `Ctrl+C`
  cancela junto con los procesos hijos; `cd`, `cd ..`, `cd ~`, `cd -` navegan el panel, `clear`/`cls` limpia. ↑/↓ recorren el
  historial (100 comandos, `shell-history.json`), sugerencias del historial, `Ctrl/⌘+Mayús+Intro` y
  `Ctrl/⌘+Alt+Intro` insertan nombres/rutas marcados entrecomillados. Tuberías en lugar de terminal: programas interactivos (vim, ssh,
  top) mediante **Abrir terminal aquí**. macOS/Linux leen una vez el `PATH` de la shell de inicio de sesión (Homebrew, cargo; zsh lee `.zprofile`, no `.zshrc`), Windows
  permite elegir entre `cmd.exe` o PowerShell; desactivable en Ajustes › Shell.
- **Ver** (`F3`): texto con números de línea, búsqueda (`Ctrl/⌘+F`, Intro/`F3` = siguiente coincidencia), ajuste de línea, codificación
  (Auto, UTF-8, UTF-16 LE/BE, Windows-1252, Latin-1), vista hexadecimal para archivos binarios, imágenes con ajustar/zoom;
  `←`/`→` recorre los archivos del panel (el cursor lo sigue), `Esc` cierra. El tipo se detecta por el **contenido**
  (`bild.txt` que sea un PNG se muestra como imagen, con aviso); los archivos grandes solo muestran el inicio (1 MiB de texto,
  4 KiB en hexadecimal) — incluso un archivo de 2 GB se abre al instante.
- **Vista rápida** (`Ctrl+Q`, macOS `⌃Q`): el otro panel muestra el archivo bajo el cursor.
- **Propiedades** (`Alt+Intro`, en macOS también `⌘I`): tipo, tamaño (carpetas mediante botón como trabajo), fechas, permisos `rwxr-xr-x`
  y propietario o atributos de Windows, destino del enlace; botón **Cambiar…**. **Cambiar atributos** (024, `Ctrl+Mayús+F2`,
  macOS `⌘⇧F2`): permisos rwx para propietario/grupo/otros, Set-ID/Sticky (con advertencia), octal; en Windows
  Solo lectura/Oculto/Sistema/Archivo, en macOS «oculto»; fecha de modificación/acceso (fecha de creación en
  Windows/macOS) a una fecha concreta o «ahora» — para múltiples entradas con estado triple (solo cambia lo modificado),
  opcionalmente incluyendo el contenido de carpetas (solo archivos / solo carpetas / ambos). Nunca se siguen enlaces. Se ejecuta como trabajo.
  **Editar** (`F4`) lanza la herramienta `edit` (por defecto: app predeterminada, véase Herramientas externas).
- **Editor integrado** (090, `Ctrl+F4`, macOS `⌘F4`): el archivo de texto bajo el cursor en su propia ventana (hasta 8;
  el mismo archivo trae su ventana al frente) — colores de sintaxis, buscar y reemplazar, varios cursores, deshacer, con
  los colores del esquema. Lee y escribe UTF-8, UTF-16 LE/BE, Windows-1252 y Latin-1; se conservan la marca de orden de
  bytes, los finales de línea, los permisos, los atributos y los enlaces, y guardar reemplaza el archivo en un solo paso
  (`Ctrl/⌘+S`). Abajo: volver a leer o guardar con otra codificación, cambiar los finales de línea, ajustar líneas. Si el
  archivo cambió mientras tanto, el editor pregunta antes de sobrescribir; también al cerrar o salir con texto sin
  guardar. Hasta 32 MB, sin archivos dentro de comprimidos ni en servidores. En la versión para navegador (`F4`) cada
  archivo tiene su pestaña. La barra de búsqueda solo está en inglés y alemán.
- **Actualización automática** (012): las carpetas visibles de ambos paneles se supervisan (`notify`, no
  recursivo); los archivos creados, modificados, renombrados o eliminados por otros programas aparecen en < 1 s — cursor,
  marcado y posición de desplazamiento se conservan, y si se elimina la entrada del cursor este pasa a la siguiente.
  Los cambios masivos (p. ej. 50 000 archivos descomprimidos) recargan como máximo cada 1,5 s; una carpeta borrada lleva a la
  carpeta padre existente más cercana. Las unidades de red no se supervisan (aviso en la barra de estado, `Ctrl/⌘+R`).
- **Arrastrar y soltar** (012): arrastrar la selección (o la fila) al otro panel o sobre una fila de carpeta abre el
  diálogo de copia (con `Mayús`, en macOS `⌘`: mover); `Esc` cancela. Arrastrar archivos desde Finder/Explorer/gestor de archivos sobre
  un panel o una fila de carpeta abre el diálogo de copia. Arrastrar desde la app hacia el sistema: aún no.
- **Menú contextual** (clic derecho, `Mayús+F10`, tecla de menú contextual): adaptado a archivo, carpeta, selección, área
  libre o pestaña de resultados, con atajos y submenús (**Abrir con herramienta** con las herramientas, **Copiar al portapapeles**);
  las entradas no disponibles aparecen atenuadas. El clic derecho sitúa el cursor conservando el marcado — si hay entradas marcadas,
  el menú actúa sobre ellas (encabezado «N marked entries»).
- **Barra de menús** File · Edit · View · Go · Tools · Window · Help con todas las acciones y sus atajos: en macOS
  nativa (menú de app con Acerca de, Ajustes `⌘,`, Servicios, Ocultar, Salir; Editar con Copiar/Pegar para campos de texto), en
  Windows/Linux integrada en la app (`Alt+M` la enfoca). Los atajos proceden del mapa de teclas, incluidas las personalizaciones.
- El comando de Rust `list_directory(path: Option<String>)` devuelve nombre, ruta, tipo (archivo/carpeta/enlace simbólico
  incl. tipo de destino), tamaño, fecha de modificación e indicador de oculto (archivos con punto así como indicador
  nativo de oculto en Windows/macOS).
- Lista de archivos con [GuiExpert Table](https://gui.expert) (desplazamiento virtual, 100 000 entradas con fluidez):
  columnas Nombre, Extensión, Tamaño (`<DIR>` para carpetas), Modificado; anchos de columna ajustables y conservados al
  cambiar de carpeta.
- Ordenación mediante **doble clic** en la cabecera de columna; las carpetas permanecen arriba en ambos sentidos, nombres ordenados de forma
  natural (`file2` antes que `file10`), valores vacíos abajo.
- Cursor de fila (activo/inactivo), entradas marcadas en rojo con marca de verificación, entradas ocultas atenuadas.
- Estados de carga, vacío y error (p. ej. «Access denied») sin cierres inesperados; la vista anterior se mantiene en caso de error.
- Unicode, caracteres diacríticos, espacios; lógica de rutas exclusivamente mediante `std::path`.
- **Esquemas de color** (Prompt 013, 019): los ocho diseños de la versión anterior (**Light** — predeterminado al primer inicio —,
  Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat, Norton) más «Modern light/dark», Crimson y esquemas inspirados en
  temas de editores (One Dark, One Dark Vivid, True Dark/Black/Light, Matrix, Amber, Solarized Light, Mystico – C64, Rainglow Bold/Earthsong/Legacy/Heroku/Piggy; procedencia: [themes.md](themes.md)); «Follow the system» (sigue
  `prefers-color-scheme` en vivo, par Light/Coffee) o un esquema fijo — desde 🎨 en la barra de botones, la paleta de comandos
  («Colour scheme: …») o `Ctrl+Alt+Mayús+T` / `⌘⌃⌥T` (siguiente esquema). El diálogo **Colour schemes…** es un
  editor en vivo: cada color (lista, cursor activo/inactivo, marcado, oculto, enlace simbólico, cabecera, pestañas, barra de estado,
  botones, diálogos, barra de desplazamiento, tooltip) con selector de color y campo de texto, vista previa inmediata, verificación de contraste (WCAG AA) con
  lista de pares incumplidos; «Save as new»/«Save»/«Delete»/«Reset». **Importar** lee el archivo bajo el cursor
  (también archivos antiguos `{name, colors}` — produce el mismo diseño que el integrado), **Exportar** escribe
  `<Nombre>.theme.json` en la carpeta del panel activo, **Exportar (formato antiguo)** en el formato antiguo `--fnf-*`. Todos los
  diseños superan WCAG AA; donde los colores antiguos no lo lograban, se han ajustado mínimamente
  ([informe de contraste](../legacy-themes-contrast.md)).
  Guardados en `themes.json` en el directorio de configuración de la app.
- **Editor de colores en vivo** (Prompts 084–087, _Ver ▸ Esquema de colores ▸ Editar los colores en vivo…_): una segunda
  ventana edita una copia del esquema activo mientras la aplicación muestra al lado cada cambio al instante. **Puntero de
  colores** (`Ctrl+Mayús+E` / `⌘⇧E`, o dentro de 3 segundos, para abrir antes un menú): al hacer clic en una zona, una
  tarjeta nombra sus colores (texto, capas de fondo, línea) en filas seleccionables; `Alt`/`⌥` conserva el estado bajo el
  ratón. Editor con área de saturación/brillo, tono y opacidad, HEX/RGB/HSL, antes/ahora, colores usados, vínculos entre
  colores y contraste (WCAG). **Buscar otros elementos con este color** muestra todo lo que se ve igual; lo marcado cambia junto en un solo paso, los vínculos se mantienen. **Cuentagotas** desde la ventana principal (rueda o `↑` `↓` para elegir la capa) y, en macOS y Windows, desde toda la pantalla. Los
  136 colores con búsqueda y filtros, deshacer por arrastre, _Guardar como copia_: los esquemas integrados no cambian nunca;
  al cerrar o salir con cambios sin guardar se pregunta.
- **Ajustes** (`Ctrl+,` / `⌘,`, Prompt 015): diálogo con búsqueda en todas las secciones; cada cambio surte efecto de inmediato
  (o indica «surte efecto al próximo inicio»). Vista (tamaños en binario/decimal/bytes, fecha en idioma local o ISO,
  altura de fila, `[Carpeta]`, nombres sin extensión, barra de menús), Comportamiento (papelera, confirmación, doble clic,
  Espacio, carpeta inicial), Teclado (conflictos, editar/restablecer atajos), Herramientas, Colores, Datos (exportar/importar todo en
  un único archivo). Guardados en `settings.json`; archivo dañado → valores por defecto + advertencia (`.bad`).
- **Menú Acciones ▴** en la barra de botones (Prompt 020): cuatro columnas como en la versión anterior (Navegación/Vista,
  Selección/Paneles/Pestañas, Operaciones de archivos, Configuración + Herramientas) con separadores, nombres cortos y atajos como insignias
  oscuras (`^` `⌘` `alt` `⇧`, acordes como dos insignias); teclas de flecha, `Inicio`/`Fin`, `Intro`, `Esc`.
- **Seis idiomas (alemán, inglés, francés, español, polaco, ruso)**: interfaz, menús, textos de error,
  formato de fechas, plurales y números (`de`, `en`, `fr`, `es`, `pl`, `ru` así como `system` por defecto según el idioma del sistema);
  cambio sin reiniciar.

### Atajos de teclado (estado Prompt 002)

Cada función es una acción con un ID estable; los atajos proceden de un mapa de teclas por sistema operativo
(`src/app/core/actions/keymaps/`) y pueden modificarse en el diálogo **Atajos de teclado** (⌨ en la barra de botones,
`Ctrl+Mayús+K` / `⌘⇧K`), guardándose en `keymap.json` en el directorio de configuración de la app. Todas las acciones se encuentran en la
paleta de comandos (`Ctrl+Mayús+P` / `⌘⇧P`). Las acciones de prompts posteriores ya aparecen listadas y atenuadas.
Las teclas simples (Espacio, Intro, Tab, letras) solo actúan cuando la lista de archivos tiene el foco; la
navegación (`↑ ↓ RePág AvPág Inicio Fin`) permanece en la tabla.

| Acción                                             | Windows / Linux                                                            | macOS                    |
| -------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------ |
| Abrir                                              | `Enter`                                                                    | `Enter`                  |
| Carpeta padre                                      | `Backspace`                                                                | `Backspace`              |
| Abrir carpeta en nueva pestaña                     | `Ctrl+Enter`                                                               | `⌘Enter`                 |
| Recargar                                           | `Ctrl+R`                                                                   | `⌘R`                     |
| Historial atrás                                    | `Alt+ArrowLeft`                                                            | `⌘[`                     |
| Historial adelante                                 | `Alt+ArrowRight`                                                           | `⌘]`                     |
| Ir a ruta…                                         | `Ctrl+L`, `Ctrl+Alt+D`                                                     | `⌘L`, `⌃⌥D`              |
| Buscar carpeta (cambiar directorio)…               | `Alt+F10`                                                                  | `⌥F10`                   |
| Ir al archivo (resultado de búsqueda)              | `Ctrl+Shift+G`                                                             | `⌘⇧G`                    |
| Vista plana (todos los archivos debajo)            | `Ctrl+B`                                                                   | `⌘B`                     |
| Menú de carpetas, panel izquierdo                  | `Alt+F1`                                                                   | `⌥F1`                    |
| Menú de carpetas, panel derecho                    | `Alt+F2`                                                                   | `⌥F2`                    |
| Calcular tamaño de carpetas                        | `Alt+Shift+Enter`                                                          | `⌥⇧Enter`                |
| Menú contextual                                    | `Shift+F10`, tecla de menú contextual                                      | `⇧F10`                   |
| Barra de menús                                     | `Alt+M`                                                                    | – (nativo)               |
| Ajustes…                                           | `Ctrl+,`                                                                   | `⌘,`                     |
| Alternar filtro                                    | `Ctrl+Alt+F`                                                               | `⌘⌥F`                    |
| Alternar archivos ocultos                          | `Ctrl+H`                                                                   | `⌘⇧.`                    |
| Alternar shell                                     | `Shift+F11`                                                                | `⇧F11`                   |
| Insertar nombres en la shell                       | `Ctrl+Shift+Enter`                                                         | `⌘⇧Enter`                |
| Insertar rutas completas en la shell               | `Ctrl+Alt+Enter`                                                           | `⌘⌥Enter`                |
| Copiar nombres al portapapeles                     | `Ctrl+Alt+N`                                                               | `⌘⌥N`                    |
| Copiar rutas completas al portapapeles             | `Ctrl+Alt+C`                                                               | `⌘⌥C`                    |
| Pegar archivos desde el portapapeles               | `Ctrl+V`                                                                   | `⌘V`                     |
| Mostrar en el gestor de archivos                   | `Ctrl+Shift+F`                                                             | `⌘⇧F`                    |
| Abrir terminal aquí                                | `Ctrl+Shift+C`                                                             | `⌘⇧C`                    |
| Paleta de comandos…                                | `Ctrl+Shift+P`                                                             | `⌘⇧P`, `⌘⌃G`             |
| Ir a cualquier sitio… / Hacer cualquier cosa…      | – (paleta solo con archivos/carpetas o, con `>`, solo acciones)            | –                        |
| Menú Acciones ▴                                    | `Ctrl+F12`                                                                 | `⌃K ⌃M`                  |
| Alternar marca y subir / en el sitio               | `Shift+Space` / `Ctrl+Shift+Space`                                         | `⇧Space` / `⌘⇧Space`     |
| Invocar acción…                                    | `F10`                                                                      | `F10`                    |
| Alternar marca y bajar                             | `Space`, `Insert`                                                          | `Space`, `⌃0`            |
| Marcar y bajar                                     | `Shift+ArrowDown`                                                          | `⇧ArrowDown`             |
| Marcar y subir                                     | `Shift+ArrowUp`                                                            | `⇧ArrowUp`               |
| Marcar hasta la primera entrada                    | `Shift+Home`                                                               | `⇧Home`                  |
| Marcar hasta la última entrada                     | `Shift+End`                                                                | `⇧End`                   |
| Marcar todo                                        | `Ctrl+A`, `Ctrl+NumpadAdd`                                                 | `⌘A`, `⌘NumpadAdd`       |
| Desmarcar todo                                     | `Ctrl+Shift+A`, `Ctrl+NumpadSubtract`                                      | `⌘⇧A`, `⌘NumpadSubtract` |
| Invertir marcas                                    | `NumpadMultiply`                                                           | `NumpadMultiply`         |
| Marcar por patrón…                                 | `NumpadAdd`                                                                | `NumpadAdd`              |
| Desmarcar por patrón…                              | `NumpadSubtract`                                                           | `NumpadSubtract`         |
| Cambiar de panel                                   | `Tab`                                                                      | `Tab`                    |
| Panel izquierdo                                    | `Alt+1`                                                                    | `⌥1`                     |
| Panel derecho                                      | `Alt+2`                                                                    | `⌥2`                     |
| Intercambiar paneles / con todas las pestañas (040) | `Ctrl+U` / `Ctrl+Shift+U`                                                 | `⌘U` / `⌘⇧U`             |
| Destino = origen (040)                             | `Ctrl+Alt+O`                                                               | `⌘⌥O`                    |
| Abrir en el panel izquierdo / derecho (040)        | `Ctrl+←` / `Ctrl+→`                                                        | `⌘⌥←` / `⌘⌥→`            |
| Pestaña siguiente                                  | `Ctrl+Tab`                                                                 | `⌃Tab`                   |
| Pestaña anterior                                   | `Ctrl+Shift+Tab`                                                           | `⌃⇧Tab`                  |
| Clonar pestaña                                     | `Ctrl+T`                                                                   | `⌘⌥T`                    |
| Cerrar pestaña                                     | `Ctrl+W`                                                                   | `⌘⌥W`                    |
| Alternar favorito                                  | `Ctrl+D`                                                                   | `⌘D`                     |
| Buscar…                                            | `Alt+F7`, `Ctrl+F`                                                         | `⌥F7`, `⌘F`              |
| Buscar de nuevo                                    | `Ctrl+Shift+F7`                                                            | `⌘⇧F7`                   |
| Ver                                                | `F3`                                                                       | `F3`                     |
| Vista rápida en el otro panel                      | `Ctrl+Q`                                                                   | `⌃Q`                     |
| Editar (app predeterminada hasta 011)              | `F4`                                                                       | `F4`                     |
| Editar en el editor integrado (090)                | `Ctrl+F4`                                                                  | `⌘F4`, `⌃F4`             |
| Crear archivo…                                     | `Shift+F4`                                                                 | `⇧F4`                    |
| Copiar…                                            | `F5`                                                                       | `F5`                     |
| Mover…                                             | `F6`                                                                       | `F6`                     |
| Renombrar…                                         | `Shift+F6`                                                                 | `⇧F6`                    |
| Crear carpeta…                                     | `F7`, `Shift+F7`                                                           | `F7`, `⇧F7`              |
| Eliminar…                                          | `F8`, `Delete`                                                             | `F8`, `⌘Backspace`       |
| Renombrado múltiple…                               | `Ctrl+F6`, `Ctrl+Alt+M`, `Ctrl+M`                                          | `⌘F6`                    |
| Crear varias carpetas…                             | `Ctrl+F7`                                                                  | `⌘F7`                    |
| Agrupar archivos…                                  | `Alt+G`, `Ctrl+Alt+G`                                                      | `⌥G`, `⌘⌥G`              |
| Limpiar carpetas…                                  | `Ctrl+Alt+R`, `Ctrl+Alt+Shift+D`                                           | `⌘⌥R`, `⌘⌥⇧D`            |
| Propiedades…                                       | `Alt+Enter`                                                                | `⌥Enter`, `⌘I`           |
| Cambiar atributos…                                 | `Ctrl+Shift+F2`                                                            | `⌘⇧F2`                   |
| Comprimir…                                         | `Alt+F5`                                                                   | `⌥F5`                    |
| Descomprimir…                                      | `Alt+F9`                                                                   | `⌥F9`                    |
| Buscar duplicados…                                 | `Alt+Shift+F7`                                                             | `⌥⇧F7`                   |
| Uso del disco…                                     | `Ctrl+Shift+D`                                                             | `⌘⇧D`                    |
| Atajos de teclado…                                 | `Ctrl+Shift+K`                                                             | `⌘⇧K`                    |
| Abrir con herramienta…                             | `Ctrl+Shift+X`                                                             | `⌘⇧X`                    |
| Tareas…                                            | `Ctrl+F11`                                                                 | `⌃K F6`                  |
| Siguiente esquema de color                         | `Ctrl+Alt+Shift+T`                                                         | `⌘⌃⌥T`                   |
| Puntero de colores (editor en vivo)                | `Ctrl+Shift+E`                                                             | `⌘⇧E`                    |

Ratón: doble clic abre, `Ctrl/⌘+clic` alterna el marcado, `Mayús+clic` marca un rango,
doble clic en una cabecera de columna ordena. Barra de pestañas: `←` `→` `Inicio` `Fin`, `Supr`, `Mayús+F10`; divisor: arrastrar,
`←` `→` `Inicio` `Fin`, doble clic/`Intro` = 50 / 50. Al mantener pulsada Mayús/Alt/⌘ o Ctrl, la
barra de botones muestra el conjunto correspondiente (principio de Total Commander).

## Instalación para usuarios

Todavía **no existe ningún lanzamiento publicado**. Los paquetes se generan mediante el workflow de lanzamiento (plantilla
[`docs/ci/release.yml`](../ci/release.yml), procedimiento: [release.md](release.md)) como borrador de un
lanzamiento de GitHub:

| SO                                  | Paquete                                                          | Instalación                                                                                                              |
| ----------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| macOS 12+ (Apple Silicon e Intel)   | `Files and Folders_<v>_universal.dmg`                            | Abrir el DMG y arrastrar la app a «Aplicaciones»                                                                         |
| Windows 10/11                       | `Files and Folders_<v>_x64-setup.exe` (sin admin) o `.msi`       | Ejecutar el instalador; WebView2 se descargará si hace falta                                                             |
| Linux (x86_64)                      | `.deb` (Debian/Ubuntu), `.rpm` (Fedora/openSUSE), `.AppImage`    | `sudo apt install ./files-and-folders_<v>_amd64.deb` o `sudo dnf install ./….rpm`; AppImage: `chmod +x` y ejecutar       |

**Limitaciones conocidas por plataforma**

- **Paquetes sin firmar** (mientras no estén configurados los certificados): macOS avisa de «desarrollador no
  verificado» → en Finder clic derecho → _Abrir_ (o Ajustes del Sistema → Privacidad y seguridad → _Abrir de
  todos modos_); Windows SmartScreen → _Más información_ → _Ejecutar de todas formas_.
- **macOS:** el acceso a Escritorio, Documentos, Descargas y volúmenes externos o de red lo solicita el sistema la primera
  vez. La papelera funciona a través de Finder (permiso único «controlar Finder»). Todavía poco probado en la práctica.
- **Windows:** en unidades sin papelera (red, algunas memorias USB) Windows puede borrar permanentemente al «Enviar a la
  papelera» (comprobación propia pendiente, diseño 006 E1). Todavía poco probado en la práctica (la CI
  compila y ejecuta pruebas, véase `docs/ci/`).
- **Linux:** requiere WebKitGTK 4.1 (Ubuntu 22.04+, Debian 12+, Fedora 36+). AppImage necesita FUSE
  (`libfuse2`) o `--appimage-extract-and-run`.
- **Buscar actualizaciones** (075): menú Ayuda o menú de app en macOS «Buscar actualizaciones…», botón en el diálogo Acerca de o
  paleta de comandos — una consulta a GitHub (URL fija, sin datos personales), aviso con enlace a la página del lanzamiento,
  «Omitir esta versión». Comprobación automática una vez al día solo si se activa en Ajustes (General).
  La descarga y la instalación las realiza el usuario (sin actualizador automático, véase `docs/release.md`).

La versión aparece en el diálogo **Acerca de** (menú Ayuda, en macOS «Acerca de Files and Folders», o paleta de comandos).

## Requisitos (desarrollo)

| Herramienta | Versión                                                                                 |
| ----------- | --------------------------------------------------------------------------------------- |
| Node.js     | `^22.22.3`, `^24.15.0` o `>=26` (requisito de Angular 22)                               |
| pnpm        | 10.x (véase `packageManager` en `package.json`; p. ej. `corepack enable`)               |
| Rust        | stable ≥ 1.90 (`rustup`)                                                                |
| Sistema     | [Requisitos de Tauri](https://v2.tauri.app/start/prerequisites/) por sistema operativo  |

- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Windows:** Microsoft C++ Build Tools y WebView2 (normalmente ya presentes en Windows 10/11).
- **Linux (Debian/Ubuntu):**
  `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`

## Instalación e inicio

```bash
pnpm install
pnpm tauri dev        # inicia el servidor de desarrollo de Angular (puerto 1420) + la app de escritorio
```

`pnpm start` por sí solo únicamente inicia el frontend en el navegador; allí no hay backend y la app
muestra el aviso «The desktop backend is not available».

## Comprobaciones

```bash
pnpm format:check     # Prettier
pnpm lint             # ESLint (angular-eslint)
pnpm test             # pruebas unitarias de Angular (Vitest, jsdom)
pnpm build            # compilación de producción del frontend
pnpm rust:fmt         # cargo fmt --check
pnpm rust:lint        # cargo clippy -D warnings
pnpm rust:test        # cargo test
pnpm version:check    # misma versión en package.json, tauri.conf.json, Cargo.toml/.lock
pnpm scripts:test     # pruebas de los scripts (versión, notas de lanzamiento, informe de licencias)
pnpm check            # todo lo anterior en secuencia
```

Compilación de lanzamiento: `pnpm tauri build` (paquetes en `src-tauri/target/release/bundle/`; Linux: deb, rpm, AppImage).
Establecer versión: `pnpm version:set X.Y.Z`; notas de lanzamiento: `pnpm release:notes`; informe de licencias:
`pnpm licenses:report > docs/licenses.md`. La firma y la notarización están preparadas pero no configuradas:
[release.md](release.md), plantillas de CI: [docs/ci/](../ci/README.md). Icono de la app: fuente
`src-tauri/icons/source/app-icon.png` (1024 px, = `docs/icons/icon-new.png`) → `pnpm tauri icon
src-tauri/icons/source/app-icon.png -o src-tauri/icons` (después eliminar las carpetas `android/`, `ios/` y `64x64.png`);
diálogo Acerca de `public/app-icon.png` (192 px) y `public/favicon.ico` (16/32/48, sin borde), así como `site/favicon.png`
(64 px, sin borde) a partir del mismo archivo.

## Estructura del proyecto

```
src/                       Frontend en Angular
  app/core/fs/             Tipos DTO, mapeo de errores, FsApi (único lugar con invoke())
  app/features/browser/    FileBrowserStore (Signals), FileBrowser
    file-list/             FileList (GuiExpert Table), controlador, puente, columnas, renderizadores
  app/shared/              Formateo (tamaño, fecha)
  styles.css               Tokens de diseño (CSS Custom Properties)
src-tauri/                 Backend en Rust (Tauri 2)
  src/commands.rs          Comandos Tauri (capa fina)
  src/listing.rs           Listado de directorios (std puro, probado)
  src/paths.rs             Validación de rutas, lógica de padres/migas de pan
  src/model.rs, error.rs   DTOs y errores estructurados
docs/                      Arquitectura, hoja de ruta, paridad de funciones, análisis del código anterior
prompts/                   Prompts de funcionalidades para las siguientes fases (índice: prompts/README.md)
CLAUDE.md                  Guía de trabajo en el repositorio (reglas, comandos, GuiExpert Table)
```

## Referencias y licencias

Referencias funcionales (solo alcance funcional, ningún código reutilizado):

- npm [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) – MIT (según package.json)
- [krocon/node-files-and-folders](https://github.com/krocon/node-files-and-folders) – MIT (según package.json)
- [krocon/files-and-folders](https://github.com/krocon/files-and-folders) – «ISC» en package.json, sin archivo LICENSE
- [krocon/files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) – Custom Source-Available License (CSAL) v1.0 (titular de derechos: GUI Expert GmbH); uso como referencia, reutilización de código solo tras autorización expresa de Marc
- [GuiExpert Table](https://github.com/guiexperttable/mono) – MIT (versiones actuales)

Este proyecto está bajo la [licencia MIT](../../LICENSE). Licencias de las dependencias: [licenses.md](../licenses.md).
