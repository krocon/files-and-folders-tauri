[English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · **Español** · [Polski](README-pl.md) · [Русский](README-ru.md)

<p align="center">
  <img src="docs/logo/png/ff-green-128x128.png" width="96" height="96" alt="Logotipo de Files and Folders">
</p>

<h1 align="center">Files and Folders (FnF)</h1>

<p align="center">
  <b>Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux –<br>
  en el espíritu de Norton Commander y Total Commander.</b>
</p>

<p align="center">
  <img alt="Licencia: MIT" src="https://img.shields.io/badge/license-MIT-green">
  <img alt="Plataformas: macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue">
  <a href="https://github.com/krocon/files-and-folders-tauri/releases"><img alt="Versión: v1.22.0" src="https://img.shields.io/github/v/release/krocon/files-and-folders-tauri?label=release"></a>
</p>

![Files and Folders en el esquema de colores clásico Norton: dos paneles con pestañas, cuatro fotos marcadas y la barra de botones](docs/screenshots/readme/two-panels.png)

**Domina la gestión de tus archivos.** Llevo construyendo gestores de archivos para mí mismo desde 2016: primero uno
que funcionaba en el navegador, y ahora una auténtica aplicación de escritorio. FnF coloca dos carpetas lado a lado, te
permite hacerlo todo con el teclado y ejecuta el trabajo lento en segundo plano mientras sigues adelante. Copia, mueve,
renombra cientos de archivos de una vez, busca duplicados, explora archivos comprimidos y servidores – sin tocar el
ratón.

> [!NOTE]
> **La versión 1.22.0 está disponible** – paquetes para macOS, Windows y Linux en la [página de lanzamientos de GitHub](https://github.com/krocon/files-and-folders-tauri/releases)
> (véase [Instalación](#instalación)).
> Las pruebas automatizadas se ejecutan en Linux, macOS y Windows, pero algunos detalles específicos de cada plataforma
> (la papelera por unidad en Windows, atributos, enlaces) aún necesitan pruebas en equipos macOS y Windows reales. Haz
> copia de seguridad de lo que te importe – y avísame si algo falla.

## Funciones principales

1. [Dos paneles, pestañas en todas partes](#dos-paneles-pestañas-en-todas-partes)
2. [El teclado primero – cada función a una tecla de distancia](#el-teclado-primero)
3. [Encuentra cualquier cosa desde la paleta de comandos](#encuentra-cualquier-cosa-desde-la-paleta-de-comandos)
4. [Trabajos en segundo plano](#trabajos-en-segundo-plano)
5. [Seguro por defecto](#seguro-por-defecto)
6. [Renombrado múltiple con vista previa y deshacer](#renombrado-múltiple-con-vista-previa-y-deshacer)
7. [Metadatos con ExifTool](#metadatos-con-exiftool)
8. [Buscar en una pestaña](#buscar-en-una-pestaña)
9. [Vista plana](#vista-plana)
10. [Duplicados e imágenes similares](#duplicados-e-imágenes-similares)
11. [Uso de disco](#uso-de-disco)
12. [Archivos comprimidos como carpetas](#archivos-comprimidos-como-carpetas)
13. [Servidores FTP, FTPS y SFTP](#servidores-ftp-ftps-y-sftp)
14. [Visor y vista rápida](#visor-y-vista-rápida)
15. [Comparar archivos](#comparar-archivos)
16. [Comparar y sincronizar carpetas](#comparar-y-sincronizar-carpetas)
17. [Agrupar archivos y limpiar carpetas](#agrupar-archivos-y-limpiar-carpetas)
18. [Descargar desde URL](#descargar-desde-url)
19. [Limpiar el Mac con Mole](#limpiar-el-mac-con-mole)
20. [Línea de comandos](#línea-de-comandos)
21. [Terminal](#terminal)
22. [Menú Inicio](#menú-inicio)
23. [Esquemas de colores](#esquemas-de-colores)
24. [Y mucho más](#y-mucho-más)

Los atajos se indican como _Windows/Linux · macOS_. Todos pueden personalizarse.

## Dos paneles, pestañas en todas partes

**Origen a la izquierda, destino a la derecha – la forma más rápida de mover archivos.**
Cada lado tiene una ruta clicable, favoritos, línea de estado y tantas pestañas como quieras. Arrastra pestañas para
reordenarlas o pasarlas al otro panel, intercambia los paneles o haz que el destino muestre la misma carpeta que el
origen. Pestañas, cursor, marcas, orden y anchos de columna sobreviven al reinicio; cada pestaña recuerda incluso sus
últimas 50 carpetas.

Haz clic en la ruta (o pulsa `Ctrl+L` / `⌘L`) y escribe o pega adónde quieres ir. Si es una carpeta, se muestra; la ruta
completa de un **archivo** lleva la pestaña a su carpeta, sitúa el cursor sobre él y lo abre exactamente como un doble
clic – incluidas tus acciones de doble clic. `Mayús+Intro` solo navega allí sin abrir nada.

`Tab` cambiar de panel · `Ctrl+T` / `Ctrl+W` nueva / cerrar pestaña · `Ctrl+U` intercambiar paneles · `Ctrl+Alt+O` destino = origen ·
macOS: `Tab` · `⌘⌥T` / `⌘⌥W` · `⌘U` · `⌘⌥O`

## El teclado primero

**Cada función es una acción con nombre y atajo – escribe unas letras, pulsa Intro.**
La _Paleta de comandos_ encuentra cualquier acción por su nombre y muestra su atajo para que aprendas las teclas sobre
la marcha. El menú _Acciones_ las agrupa todas. Las teclas clásicas están donde las esperas: `F3` ver, `F5` copiar,
`F6` mover, `F7` nueva carpeta, `F8` eliminar. La barra de botones inferior cambia con `Mayús`, `Alt` y `Ctrl`.

`Ctrl+Mayús+P` paleta · `Ctrl+F12` menú Acciones · `Ctrl+Mayús+K` atajos ·
macOS: `⌘⇧P` · `⌃K ⌃M` · `⌘⇧K`

Todos los diálogos funcionan igual: `Intro` = botón principal (también desde un campo de texto o casilla), `Esc` =
cancelar, `Ctrl`/`⌘` + letra = los demás botones (mantén pulsada la tecla para ver las letras). Los botones
irreversibles como _Eliminar permanentemente_ requieren `Ctrl+Mayús`/`⌘⇧` + letra – `Intro` nunca elimina para siempre.

![La paleta de comandos: al escribir «co» se listan Copy, Connect to server … con sus atajos, y luego las carpetas coincidentes](docs/screenshots/readme/keyboard.png)

<details>
<summary>El menú <i>Acciones</i> – todas las acciones en cuatro columnas</summary>

![El menú Acciones: todas las acciones agrupadas en cuatro columnas con su atajo de teclado](docs/screenshots/readme/actions-menu.png)

</details>

## Encuentra cualquier cosa desde la paleta de comandos

**Escribe `invoice 2025` – archivos de todas tus carpetas, acciones y carpetas en una sola lista, y actúa al instante sobre un resultado.**
La paleta consulta un índice de nombres construido y actualizado en segundo plano (solo nombres, tamaños y fechas, solo
en memoria – unos 50 MB por millón de archivos), además de tus pestañas, favoritos y carpetas recientes. Cada palabra
debe aparecer en el nombre o en una carpeta superior; no importan las mayúsculas ni las tildes. Acota con `ext:pdf`,
`in:Projects`, `size>10m`, `modified:2025` o `is:dir`; `>` muestra solo acciones, `~/` completa rutas. Sobre un
resultado funcionan las teclas de siempre: `Intro` abre, `F3` muestra una vista previa junto a la lista, `F5`/`F6` abren
el diálogo de copiar/mover con el otro lado como destino, `Mayús+F6` renombra; `Tab` muestra todo lo demás – ir a su
ubicación, buscar archivos similares, analizar la carpeta padre, mostrar todos los resultados en una pestaña.

`Ctrl+Mayús+P` paleta · `Tab` acciones sobre el resultado · `Ins` marcar varios ·
macOS: `⌘⇧P` · `Tab` · `Insert`

![La paleta de comandos para «invoice 2025»: cinco archivos de Downloads, Documents y Projects, con las palabras resaltadas](docs/screenshots/readme/palette.png)

## Trabajos en segundo plano

**Inicia una copia grande y sigue trabajando – la aplicación nunca se congela.**
Copiar, mover, eliminar, comprimir y buscar se ejecutan como trabajos con progreso, velocidad y tiempo restante.
Páusalos, reanúdalos o cancélalos; varios trabajos se ordenan en una cola. Las unidades de red y servidores lentos se
tratan igual: los paneles siguen respondiendo.

`F5` copiar · `F6` mover · `Ctrl+F11` tareas · macOS: `F5` · `F6` · `⌃K F6`

![La lista de tareas: una copia al 62 por ciento con velocidad y botón de pausa, un movimiento en espera y un borrado terminado](docs/screenshots/readme/jobs.png)

## Seguro por defecto

**Borrar va a la papelera, nada se sobrescribe sin preguntar.**
Cuando un archivo ya existe ves ambas versiones con tamaño y fecha y decides una vez – o para todos los conflictos
posteriores: sobrescribir, omitir, sobrescribir si es más reciente o renombrar. Las copias se escriben primero con un
nombre temporal para que nunca quede un archivo a medio escribir bajo el nombre real. Renombrar nunca sobrescribe, y los
destinos peligrosos (raíz, carpeta personal, carpetas del sistema) exigen una segunda confirmación.

`F8` papelera · `Mayús+F8` eliminar permanentemente · macOS: `F8`, `⌘⌫` · `⇧F8`, `⌘⌥⌫`

![Diálogo de conflicto: el nuevo IMG_4738.jpg y el existente con tamaño y fecha, botones Sobrescribir, Omitir, Renombrar, Sobrescribir si es más reciente y Cancelar copia](docs/screenshots/readme/safety.png)

## Renombrado múltiple con vista previa y deshacer

**Renombra cientos de archivos de una vez – y ve cada nombre nuevo antes de pulsar el botón.**
Construye nombres con macros como `[N]` nombre, `[E]` extensión, `[C]` contador, `[D]` fecha, reglas de
mayúsculas/minúsculas, buscar y reemplazar con expresiones regulares, sustitución de tildes y caracteres conflictivos.
Los errores (duplicados, caracteres no válidos) se muestran en la vista previa. Guarda tus patrones como plantillas – y
si fue un error: deshacer.

`Ctrl+M` · macOS: `⌘F6`

![Renombrado múltiple: el patrón «Italy 2026 - [C].[E]» convierte cuatro fotos en «Italy 2026 - 0001.jpg» y así sucesivamente](docs/screenshots/readme/multi-rename.png)

## Metadatos con ExifTool

**Nombra las fotos por el día en que se hicieron y la música por artista y título.**
Con [ExifTool](https://exiftool.org/) instalado, FnF lee lo que contienen tus archivos: solo lee, nunca cambia los
metadatos.

- El **renombrado múltiple** admite marcadores, desde el menú _Metadatos…_ o escritos: `[=@taken]_[C].[E]` →
  `2026-08-14_17-03-22_0001.jpg`, `[=Artist] - [=Title].[E]`, `[=@track] - [=Title].[E]`. Tú eliges qué ocurre si
  falta un valor (omitir el archivo, usar la fecha del archivo, un texto) y si el contador sigue la lista o la fecha
  de captura. Un valor nunca sale de la carpeta: se eliminan separadores y caracteres de control.
- **Una tabla con todos los metadatos** de un archivo, con filtro, copiar el valor y copiar como marcador:
  `Alt+F3` · `⌥F3`, `M` en el visor (`F3`), un conmutador en la vista rápida, una pestaña en las propiedades.
- **Agrupar archivos por metadatos** (por ejemplo `[=@taken;YM]`: una carpeta por mes), **Select if…** con
  condiciones de metadatos (_Fotos sin fecha de captura_, _Fotos con GPS_) y **búsqueda por metadatos** (hasta tres
  condiciones, como `Model` contiene `X-T5`).

ExifTool **no forma parte de Files and Folders**. Debe ser la versión 12.38 o posterior: en macOS el aviso del diálogo
lo instala con Homebrew tras un clic (`brew install exiftool`), o usa el paquete de exiftool.org; en Linux
`sudo apt install libimage-exiftool-perl` o `sudo dnf install perl-Image-ExifTool`; en Windows descarga el paquete de
exiftool.org y cambia el nombre de `exiftool(-k).exe` a `exiftool.exe`. Solo se leen archivos locales (ni en
servidores ni dentro de archivos comprimidos). En KDE, `Alt+F3` abre el menú de ventana del escritorio: asigna allí
otro atajo a la acción.

![Renombrado múltiple con un marcador de metadatos: el patrón «[=@taken]_[C].[E]» da a las fotos nombres hechos de la fecha de captura y un contador](docs/screenshots/readme/metadata.png)

## Buscar en una pestaña

**Los resultados de búsqueda llegan a una pestaña con la que trabajas igual que con una carpeta.**
Busca por nombre (glob o regex), contenido, tamaño, fecha y profundidad; los resultados van apareciendo mientras la
búsqueda avanza. Copia, mueve, elimina, renombra o visualiza los resultados directamente, salta a la carpeta de un
resultado o vuelve a ejecutar la búsqueda. Guarda tus búsquedas frecuentes como plantillas.

`Alt+F7` buscar · `Ctrl+Mayús+F7` buscar de nuevo · `Alt+F10` buscar carpeta · macOS: `⌥F7` · `⌘⇧F7` · `⌥F10`

![Búsqueda de *.jpg: 22 resultados en su propia pestaña con columna de carpeta](docs/screenshots/readme/search.png)

## Vista plana

**Todos los archivos debajo de una carpeta en una sola lista.**
Como la vista plana de Total Commander: todos los archivos de todas las subcarpetas en la misma pestaña, con una columna
_Ruta_. Ordénalos, márcalos, cópialos, elimínalos o renómbralos a través de todas las subcarpetas de una vez. La misma
tecla devuelve la vista normal.

`Ctrl+B` · macOS: `⌘B`

![Vista plana de la carpeta de fotos: 36 entradas de la carpeta y sus subcarpetas Edited, Panorama y Videos](docs/screenshots/readme/flat-view.png)

## Vista general de imágenes

**Encuentra una imagen mirándola.**
Una tecla transforma la ventana de dos paneles en una cuadrícula de miniaturas, como un visor de fotos: un árbol de
carpetas a la izquierda, mosaicos cuyo tamaño ajustas con un control deslizante (o `Ctrl` + rueda del ratón) y,
opcionalmente, todas las imágenes de todas las subcarpetas. Un doble clic muestra la imagen en grande – en la ventana o
a pantalla completa (`F` alterna), y las flechas pasan de una a otra. Marca imágenes y cópialas, muévelas o elimínalas
como siempre; la misma tecla (o `Esc`) devuelve los paneles exactamente como estaban. Las miniaturas se generan en
segundo plano (lo más reciente primero) y se guardan en caché; los archivos RAW de cámara muestran su vista previa
incrustada.

`Ctrl+Mayús+I` · macOS: `⌘⇧I`

## Duplicados e imágenes similares

**Libera espacio sin miedo: las reglas deciden qué copia se queda.**
Encuentra archivos con el mismo contenido (SHA-256, opcionalmente byte a byte), **imágenes similares** (otro tamaño,
calidad o formato) o cómics similares. Reglas como _conservar el más antiguo_, _la ruta más corta_, _mayor resolución_ o
_no el que se llama «copy»_ marcan el resto; los enlaces duros se reconocen como el mismo archivo. Revisa cada grupo con
miniaturas y luego envía a la papelera, elimina permanentemente o mueve a una carpeta – cada copia vuelve a compararse
justo antes.

`Alt+Mayús+F7` · `Alt+↓` / `Alt+↑` grupo siguiente / anterior · macOS: `⌥⇧F7` · `⌥↓` / `⌥↑`

![Imágenes similares: un original y su copia editada lado a lado en miniaturas, la lista marca la copia más pequeña para eliminar](docs/screenshots/readme/duplicates.png)

## Uso de disco

**Ve de un vistazo qué consume tu disco.**
Analiza las carpetas marcadas, la carpeta bajo el cursor o la unidad entera. La lista muestra tamaños con barras de
proporción, mientras el otro panel dibuja anillos o bloques. Entra en las carpetas con `Intro`, lista los archivos más
grandes, reúne lo que puede eliminarse en todas las carpetas y bórralo con `F8`.

`Ctrl+Mayús+D` · macOS: `⌘⇧D`

![Uso de disco de la carpeta personal: lista por tamaño con barras de proporción y gráfico de anillo; dos carpetas marcadas para eliminar](docs/screenshots/readme/disk-usage.png)

## Archivos comprimidos como carpetas

**Abre ZIP, TAR, 7z y RAR como cualquier otra carpeta.**
Pulsa `Intro` en un archivo comprimido y explóralo; visualiza (`F3`) y abre archivos dentro o cópialos fuera. Comprime
en ZIP, 7z, TAR o TAR.GZ y descomprime, incluso con contraseña (ZIP AES/ZipCrypto, 7z, RAR) guardada solo en memoria.
Los archivos externos se tratan como hostiles: sin zip-slip, sin zip-bombs.
ZIP, TAR y TAR.GZ pueden modificarse: copia o mueve archivos dentro (`F5`/`F6`, arrastrar y soltar), elimina entradas
(`F8`) y crea carpetas (`F7`). El archivo se reescribe en un temporal y solo se reemplaza al terminar – las entradas sin
cambios quedan idénticas bit a bit y cancelar deja el original intacto. 7z y RAR permanecen en solo lectura.

`Intro` abrir · `Alt+F5` comprimir · `Alt+F9` extraer · `F5`/`F6`/`F8`/`F7` hacia o dentro de un ZIP/TAR · macOS: `Intro` · `⌥F5` · `⌥F9`

![Dentro de «Italy 2026 best of.zip»: carpetas y fotos del archivo comprimido](docs/screenshots/readme/archives.png)

## Servidores FTP, FTPS y SFTP

**Tu espacio web como una carpeta en el panel.**
Conéctate a servidores FTP, FTPS y SFTP y trabaja con ellos como con una carpeta local: pestañas, historial, copiar y
mover en ambos sentidos como trabajos, eliminar, renombrar, ver. Las contraseñas y frases de paso de claves viven **solo
en el llavero del sistema** (Llavero de macOS, Administrador de credenciales de Windows, Secret Service). Se verifican
las claves de host SSH y los certificados FTPS; el FTP sin cifrar se marca como no cifrado.

`Ctrl+K` · macOS: `⌘K`

![El panel derecho muestra la carpeta example.org en el servidor SFTP «My server»](docs/screenshots/readme/servers.png)

## Visor y vista rápida

**Mira dentro de los archivos sin abrir otro programa.**
`F3` muestra texto (con búsqueda y detección de codificación), hexadecimal e imágenes. La vista rápida muestra en el
otro panel el archivo bajo el cursor mientras te desplazas por la lista. _Propiedades_ muestra fechas, permisos y
propietario.

`F3` ver · `Ctrl+Q` vista rápida · `Alt+Intro` propiedades · macOS: `F3` · `⌃Q` · `⌘I`

![Vista rápida: el panel izquierdo muestra la foto bajo el cursor del panel derecho](docs/screenshots/readme/viewer.png)

### Editor integrado

**Cambia un archivo de texto sin salir de aquí.**
Cada archivo se abre en su propia ventana, con los colores de tu esquema: resaltado de sintaxis, buscar y reemplazar,
varios cursores, deshacer. La codificación, los finales de línea, los permisos y los atributos se conservan, o eliges
otros abajo. Si otro programa cambia el archivo mientras tanto, nada se sobrescribe sin preguntar. `F4` sigue abriendo
tu propio editor.

`Ctrl+F4` · macOS: `⌘F4` · en la versión para navegador: `F4`, en una pestaña del navegador

![El editor integrado delante de la ventana principal en azul Norton: docker-compose.yml con sintaxis en color](docs/screenshots/readme/editor.png)

## Comparar archivos

**Dos archivos lado a lado, diferencias en color.**
Números de línea, líneas modificadas, añadidas y eliminadas; ignorar espacios o mayúsculas; archivo completo o solo los
cambios, `F7` salta al siguiente. Los archivos binarios se comparan byte a byte – o entrega ambos archivos a FileMerge,
WinMerge o Meld.

Marca dos archivos – en un panel, o uno en cada lado – y luego _Archivo ▸ Comparar archivos…_

![Comparando tsconfig.json con tsconfig.spec.json: tres diferencias resaltadas en color](docs/screenshots/readme/compare.png)

## Comparar y sincronizar carpetas

**Qué archivos difieren – e igualar ambos lados.**
`Mayús+F2` marca lo que falta o es más reciente en el otro lado (nivel superior, como Total Commander). _Archivo ▸
Sincronizar carpetas…_ (`Ctrl+Mayús+S` / `⌘⇧S`) compara ambas carpetas con todas sus subcarpetas – tamaño y fecha con
tolerancia (FAT/SMB: 2 s, opcionalmente ignorando desfases de 1 hora), o byte a byte en opción – y sugiere una acción
por fila: copiar →, copiar ←, eliminar, nada. Cámbialas con las flechas, `Supr` y `Espacio`, revisa el resumen y
empieza. Las copias usan archivos temporales, los borrados van a la papelera y nada que haya cambiado desde la
comparación se sobrescribe. Los nombres en NFC y NFD (macOS) y – donde el sistema ignora mayúsculas – `A.txt` y `a.txt`
se reconocen como el mismo archivo.

![Sincronizar carpetas: la carpeta de fotos frente a su copia de seguridad, once archivos para copiar a la derecha y uno a la izquierda](docs/screenshots/readme/sync.png)

## Agrupar archivos y limpiar carpetas

**Pon orden en una carpeta desordenada en un solo paso.**
_Agrupar archivos_ mueve o copia archivos a carpetas creadas a partir de sus nombres (el nombre antes de un número
correlativo, la primera palabra, el texto antes de un guion, las primeras letras) – con vista previa. _Limpiar carpetas_
evalúa cada carpeta marcada – o, sin nada marcado, cada carpeta dentro de la que muestra el panel: un _residuo_ contiene
solo carpetas vacías y extras y se elimina entero, una carpeta con contenido se queda – y el diálogo indica por qué («3
archivos · 1,8 GB (.cbr)»). El perfil _Solo carpetas vacías_ es seguro en cualquier sitio; _Restos de lanzamientos_
trata también `.nfo`, `.sfv` y muestras de vídeo como extras (una «muestra» de más de 300 MiB es una película y conserva
su carpeta; `sample-contract.docx` es un documento y se queda; los subtítulos solo se van con un residuo así – solos o
junto a una película son contenido – al igual que las imágenes de un lanzamiento: las de una carpeta `Proof` y la que se
llama igual que su carpeta; una carpeta de fotos se queda); _Personalizado_ admite tus propios nombres y patrones como
`*.bak`. Todo va a la papelera por defecto, cada residuo como una entrada. _Crear carpetas_ crea muchas carpetas desde
una plantilla.
_Agrupar series por temporada_ reúne los episodios de una o varias carpetas de series marcadas – también desde
subcarpetas de lanzamiento – y los copia (o mueve) a `S01`, `S02` … en el otro lado, en la propia carpeta de la serie o
en una carpeta con su nombre, reconociendo `S01E01`, `1x01` y similares; las muestras y `.nfo` quedan fuera, y tras
moverlas las carpetas vaciadas pueden ir a la papelera.

`Alt+G` agrupar · `Alt+Mayús+G` series por temporada · `Ctrl+Alt+R` limpiar · `Ctrl+F7` varias carpetas · macOS: `⌥G` · `⌥⇧G` · `⌘⌥R` · `⌘F7`

![Agrupar archivos: cuatro fotos pasan a la carpeta IMG, mostrado en una vista previa](docs/screenshots/readme/organize.png)

![Limpiar carpetas: tres carpetas de lanzamiento solo con archivos .nfo y muestras son residuos, los cómics se quedan](docs/screenshots/readme/clean-folders.png)

## Descargar desde URL

**Pega direcciones, elige la carpeta del panel izquierdo o derecho, pulsa Descargar.**
Files and Folders entrega cada dirección a [yt-dlp](https://github.com/yt-dlp/yt-dlp) y muestra la descarga como una
tarea: progreso por dirección, cancelar (incluido el `ffmpeg` iniciado), _Reintentar_ para las fallidas. Los perfiles
cubren los casos habituales – _Mejor vídeo_, _Vídeo hasta 1080p (mp4)_, _Solo audio (mp3)_ – y el nombre del archivo
sale de una plantilla con vista previa. Mientras llega un archivo, la lista lo muestra como una fila en cursiva con su
nombre futuro y una barra de progreso – en lugar de los `.part` y `.ytdl` de yt-dlp (ajuste _Mostrar descargas como el
archivo final_). Solo se aceptan direcciones `http`/`https` simples y no hay campo para opciones libres de yt-dlp: el
programa se ejecuta directamente, nunca a través de un shell, y escribe solo en la carpeta elegida.

yt-dlp **no forma parte de Files and Folders** – instálalo por tu cuenta (`brew install yt-dlp ffmpeg deno`,
`winget install yt-dlp.yt-dlp`, `pipx install yt-dlp`); `ffmpeg` es necesario para audio y fusión, y un entorno
JavaScript como `deno` para YouTube. El diálogo muestra lo que encontró. Tú eres responsable de tener derecho a
descargar el contenido.

`Ctrl+Alt+U` · macOS: `⌘⌥U`

![Descargar desde URL: carpeta destino, tres direcciones de las cuales una es rechazada, perfil Mejor vídeo y plantilla de nombre](docs/screenshots/readme/url-download.png)

## Limpiar el Mac con Mole

**Ve lo que eliminaría una limpieza antes de que se elimine nada.** _(macOS)_
Files and Folders maneja [Mole](https://github.com/tw93/Mole), el limpiador de código abierto `mo clean`. Su vista
previa se convierte en una tabla – área, ruta, tamaño, lo más grande primero – con las notas de Mole y su propio
total debajo. _Mostrar en el panel_ salta a una entrada, _Proteger_ la añade a la lista de protección de Mole.
_Limpiar…_ pregunta una vez más y dice lo que significa: Mole elimina definitivamente y vacía la papelera. La
ejecución es una tarea que puedes cancelar.

Mole **no forma parte de Files and Folders**. Si falta, el diálogo ofrece instalarlo con Homebrew
(`brew install mole`): un clic, y sin él no ocurre nada; las actualizaciones quedan en manos de Homebrew. La
aplicación nunca usa `sudo` ni pide una contraseña: las cachés del sistema no se tocan, y en un Mac donde `sudo`
funciona sin contraseña el diálogo te remite al terminal.

Menú _Commands → Limpiar el Mac (Mole)…_ o la paleta de comandos.

![Limpiar el Mac con Mole: la vista previa como tabla con área, ruta y tamaño, las notas y el total de Mole y los botones Mostrar en el panel, Proteger y Limpiar](docs/screenshots/readme/mole.png)

## Línea de comandos

**Una línea de comandos debajo de los paneles – en la carpeta que estás viendo.**
Escribe un comando, pulsa `Intro`; la salida aparece debajo en directo y el historial recuerda tus comandos.
`Ctrl+Mayús+Intro` inserta los nombres marcados, entrecomillados para tu shell. Para programas interactivos, _Abrir
terminal aquí_ abre tu terminal real.

`Mayús+F11` · macOS: `⇧F11`

![La línea de comandos con la salida de git status en la carpeta de fotos](docs/screenshots/readme/shell.png)

## Terminal

**Un terminal real debajo de los paneles – para todo lo que la línea de comandos no puede hacer.**
`vim`, `htop`, `ssh` con su solicitud de contraseña, un paginador, colores: el terminal ejecuta tu shell (zsh, bash,
fish; PowerShell o cmd en Windows) en la carpeta del panel activo. Varios terminales en pestañas, dos lado a lado,
búsqueda en la salida, copiar y pegar. Mientras escribes ahí, cada tecla va al shell – `F5` no copia nada. _Ir a la
carpeta del panel activo_ escribe el `cd` por ti y te deja el `Intro`; el terminal nunca cambia por su cuenta la carpeta
de un panel. Puede desactivarse en la configuración.

`Ctrl+J` · macOS: `⌘J` lo muestra y oculta, `Ctrl+Mayús+J` · `⌘⇧J` alterna entre la lista de archivos y el terminal.

![Dos terminales lado a lado debajo de los paneles, la búsqueda ha encontrado README dos veces](docs/screenshots/readme/terminal.png)

## Menú Inicio

**Tu propio lanzador de programas, scripts y carpetas.**
Crea un menú con submenús y asigna atajos propios a sus entradas. Los parámetros funcionan como en Total Commander:
`%P%N` el archivo bajo el cursor, `%S` todos los archivos marcados, `%T` la carpeta del otro panel. Los programas se
inician directamente – nunca mediante un shell – o, por entrada, en una ventana de terminal que muestra la salida y
permanece abierta.

`Alt+S` · macOS: `⌥S`

![El menú Inicio: VS Code, GIMP, Terminal aquí, Projects, Backup drive y un submenú Scripts](docs/screenshots/readme/starter.png)

## Esquemas de colores

**¿Azul Norton? ¿Blanco papel? ¿Oscuro? Tú eliges – o crea el tuyo.**
Veintisiete esquemas integrados: los ocho diseños clásicos de versiones anteriores (Light, Paper, Bitbucket, Cypress,
Blackboard, Coffee, Combat, Norton) más los modernos Light, Dark, Crimson, Combat 2, G-Man, One Dark, One Dark Vivid, True Dark, True
Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 y cinco temas Rainglow (Bold, Earthsong, Legacy,
Heroku, Piggy). _Seguir al sistema_ cambia entre uno claro y uno oscuro. El editor en vivo comprueba el contraste WCAG
de cada par de colores; los esquemas pueden exportarse e importarse.

_Configuración ▸ Editor de temas…_ · `Ctrl+Alt+Mayús+T` siguiente esquema · macOS: `⌘⌃⌥T` · Origen y notas de contraste: [docs/es/themes.md](docs/es/themes.md)

![El editor de esquemas de colores con el esquema Norton seleccionado y la comprobación de contraste superada](docs/screenshots/readme/themes.png)

### Editar los colores en vivo

**Señálalo, cámbialo y míralo al instante.**
Un pequeño editor en su propia ventana: la aplicación sigue igual a su lado y muestra al momento cada movimiento de un
control. El **puntero** nombra los colores de la zona en la que haces clic: texto, fondo, línea. Área de color,
controles, HEX, RGB y HSL, los colores que el esquema ya usa y un **cuentagotas** para la aplicación y (macOS, Windows)
toda la pantalla; el contraste se comprueba sobre la marcha. Deshacer revierte arrastres completos. Los esquemas
integrados no cambian nunca: trabajas con una copia.

_Ver ▸ Esquema de colores ▸ Editar los colores en vivo…_ · Puntero `Ctrl+Mayús+E` · macOS: `⌘⇧E`

![El editor de colores en vivo junto a la ventana principal en azul Norton: el puntero nombra los colores de la lista de archivos](docs/screenshots/readme/live-colour-editor.png)

Los veintisiete esquemas:

![La ventana principal en los veintisiete esquemas de colores](docs/screenshots/colour-schemes-overview.png)

## Y mucho más

Pequeños detalles que ahorran tiempo todos los días:

- **Filtro rápido por pestaña** – escribe `*.jpg -thumb` y la lista muestra solo lo que coincide (`Ctrl+Alt+F` · `⌘⌥F`);
  archivos ocultos activados o desactivados (`Ctrl+H` · `⌘⇧.`)
- **Columnas y vistas por pestaña** – elige las columnas de la lista y su orden (clic derecho en la cabecera de columna
  o _Ver → Columnas_): extensión, tamaño, modificado, creado, último acceso, permisos, tipo – para ambos paneles y todas
  las pestañas, conservando los anchos por pestaña. Cada pestaña muestra su carpeta en vista _completa_ (`Ctrl+F2` ·
  `⌘1`), _breve_ con los nombres lado a lado (`Ctrl+F1` · `⌘2`) o en _miniaturas_ (`Ctrl+Mayús+F1` · `⌘3`) – mismo
  cursor, marcas y teclas en las tres
- **Tamaños de carpeta** – `Espacio` sobre una carpeta la marca y calcula su tamaño, `Alt+Mayús+Intro` lo hace para
  todas las carpetas marcadas (cancelable, no sigue enlaces simbólicos)
- **Menú de carpeta ▾** – unidades con sistema de archivos y espacio libre, servidores, favoritos (`Ctrl+D` · `⌘D`) y
  carpetas visitadas recientemente en un solo menú (`Alt+F1` / `Alt+F2`)
- **Historial por pestaña** – atrás y adelante con posición del cursor y desplazamiento (`Alt+←` / `Alt+→` · `⌘[` / `⌘]`,
  también botones 4/5 del ratón)
- **Marcar por patrón** – _Ampliar / Reducir selección_ con comodines o regex y preajustes de un clic por tipo de
  archivo (imágenes, vídeos, documentos…; `Num+` / `Num−`)
- **Agentes de IA (MCP)** – un cliente MCP en tu ordenador (Claude Desktop, Claude Code) puede ver los paneles y los
  archivos marcados, usar la búsqueda, el uso de disco, duplicados y comparación de carpetas, y _proponer_ copiar, mover,
  renombrar o eliminar: se abre el diálogo normal con la lista completa y nada cambia hasta que lo confirmas ahí.
  Desactivado por defecto, solo local, sin herramienta para shell ni para abrir archivos – véase [docs/es/mcp.md](docs/es/mcp.md)
- **Seleccionar si…** – selección condicional según archivos acompañantes en la misma carpeta (p. ej. _todas las
  películas y sus carátulas cuando exista carátula_, películas sin carátula, RAW sin JPEG), comparación con el otro
  panel, tamaño, fecha/antigüedad y reglas de nombre, con vista previa en vivo y plantillas guardadas (`Ctrl+Alt+S` ·
  `⌘⌥S`)
- **Portapapeles** – nombres o rutas completas de las entradas marcadas, también como JSON (`Ctrl+Alt+N` / `Ctrl+Alt+C` ·
  `⌘⌥N` / `⌘⌥C`)
- **Menú contextual** adaptado a la selección (`Mayús+F10`), barra de menús con todas las acciones – nativa en macOS
- **Archivos nuevos y carpetas anidadas** – `Mayús+F4` crea un archivo, `F7` acepta `a/b/c`, y tras `S01`, `S02` sugiere
  `S03`
- **Privado** – sin cuenta, sin telemetría, nada llama a casa; las contraseñas de servidor viven en el llavero del
  sistema y las de archivos comprimidos solo en memoria
- **Buscar actualizaciones** – consulta en GitHub la última versión solo cuando eliges _Ayuda → Buscar actualizaciones…_
  (macOS: menú de la aplicación), o una vez al día si lo activas en configuración; tú descargas la nueva versión
- **Diseñado pensando en la accesibilidad** – cada diálogo, menú y lista funciona solo con el teclado; los roles y
  anuncios ARIA están presentes, aunque la aplicación aún no se ha probado con un lector de pantalla

Y las herramientas mayores:

- **Cambiar atributos** – permisos (octal o por bit), atributos de Windows, _oculto_ en macOS, fechas; para muchas
  entradas a la vez y opcionalmente para el contenido de carpetas (`Ctrl+Mayús+F2` · `⌘⇧F2`)
- **Sumas de verificación** – crear y comprobar listas SHA-256/SHA-512/SHA-1/MD5 (compatibles con `sha256sum`)
- **Arrastrar y soltar** entre paneles, desde y hacia Finder/Explorador/tu gestor de archivos; con `Ctrl+Mayús` (`⌘⌥`)
  crea enlaces simbólicos
- **Imágenes del navegador** – arrastra una imagen de una página web a un panel: se descarga y se guarda allí
  (macOS; nunca reemplaza un archivo)
- **Actualización automática** – los cambios hechos por otros programas aparecen en menos de un segundo
- **Herramientas externas** y _Abrir terminal aquí_ / _Mostrar en Finder/Explorador_ – lanzadas sin shell
- **Configurable** – barra de botones, tipos de archivo, atajos por SO; diálogo de configuración con búsqueda,
  exportación e importación
- **Importar desde la versión anterior** (_files-and-folders-mr_): atajos, botones, esquemas de colores, herramientas…
- **41 idiomas** – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara,
  Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti,
  Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe,
  Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська. La aplicación sigue el idioma del sistema
  o el elegido en los ajustes y cambia al instante. La mayoría son traducciones automáticas que aún no han revisado
  hablantes nativos: las correcciones son bienvenidas
- Ágil con **unidades lentas y de red** (caché de listados, nada bloquea la ventana)

La lista completa con todos los detalles está en [docs/es/features.md](docs/es/features.md).

## Instalación

**La versión 1.22.0** está disponible en la [página de lanzamientos de GitHub](https://github.com/krocon/files-and-folders-tauri/releases);
también puedes compilar la aplicación tú mismo (véase [Desarrollo](#desarrollo)):

| SO      | Mínimo                                                | Paquete                                     |
| ------- | ----------------------------------------------------- | ------------------------------------------- |
| macOS   | 12 Monterey (Apple Silicon e Intel)                   | `.dmg` (universal)                          |
| Windows | 10 / 11 (x64)                                         | `-setup.exe` (sin administrador) o `.msi`   |
| Linux   | WebKitGTK 4.1 – Ubuntu 22.04+, Debian 12+, Fedora 36+ | `.deb`, `.rpm`, `.AppImage`                 |

La aplicación de macOS está firmada con un Apple Developer ID y notarizada por Apple. Los instaladores de Windows
**todavía no están firmados**: en SmartScreen elige _Más información_ → _Ejecutar de todas formas_.

### En un servidor (Unraid, Docker)

El mismo gestor de archivos para los recursos compartidos de un NAS, en el navegador: `ghcr.io/krocon/files-and-folders`
(amd64, arm64), se publica con cada versión. El recurso del sistema está bloqueado, los discos individuales están
ocultos, se pueden bloquear más carpetas, lo eliminado va a un `.Recycle.Bin` de su recurso y la contraseña es
obligatoria. Guía: [docs/unraid.md](docs/unraid.md), todos los ajustes: [docs/server.md](docs/server.md) (en inglés).

## Atajos de teclado (selección)

Todos los atajos se pueden cambiar en **Atajos de teclado…** (`Ctrl+Mayús+K` / `⌘⇧K`); la paleta de comandos
(`Ctrl+Mayús+P` / `⌘⇧P`) enumera cada acción.

| Acción                                            | Windows / Linux                       | macOS                   |
| ------------------------------------------------- | ------------------------------------- | ----------------------- |
| Ver                                               | `F3`                                  | `F3`                    |
| Editar (herramienta `edit`)                       | `F4`                                  | `F4`                    |
| Editar en el editor integrado                     | `Ctrl+F4`                             | `⌘F4`                   |
| Copiar / Mover                                    | `F5` / `F6`                           | `F5` / `F6`             |
| Crear carpeta                                     | `F7`                                  | `F7`                    |
| Eliminar (papelera) / eliminar permanentemente    | `F8` / `Mayús+F8`                     | `F8`, `⌘⌫` / `⌘⌥⌫`      |
| Renombrar en lista / diálogo                      | `F2` / `Mayús+F6`                     | `F2` / `⇧F6`            |
| Renombrado múltiple                               | `Ctrl+M`                              | `⌘F6`                   |
| Mostrar metadatos                                 | `Alt+F3`                              | `⌥F3`                   |
| Paleta de comandos – acciones, carpetas, archivos | `Ctrl+Mayús+P`                        | `⌘⇧P`                   |
| Menú Acciones ▴ / menú Inicio ▴                   | `Alt+A` / `Alt+S`                     | `⌥A` / `⌥S`             |
| Buscar                                            | `Alt+F7`                              | `⌥F7`                   |
| Buscar carpeta (cambiar directorio)               | `Alt+F10`                             | `⌥F10`                  |
| Comparar carpetas (marcar) / sincronizar carpetas | `Mayús+F2` / `Ctrl+Mayús+S`           | `⇧F2` / `⌘⇧S`           |
| Vista plana (todos los archivos debajo)           | `Ctrl+B`                              | `⌘B`                    |
| Vista general de imágenes (mosaico, vista grande) | `Ctrl+Mayús+I`                        | `⌘⇧I`                   |
| Vista completa / breve / miniaturas de la pestaña | `Ctrl+F2`, `Ctrl+F1`, `Ctrl+Mayús+F1` | `⌘1`, `⌘2`, `⌘3`        |
| Marcar / desmarcar                                | `Espacio`, `Ins`                      | `Espacio`               |
| Seleccionar si… (selección condicional)           | `Ctrl+Alt+S`                          | `⌘⌥S`                   |
| Cambiar de panel                                  | `Tab`                                 | `Tab`                   |
| Nueva pestaña / cerrar pestaña                    | `Ctrl+T` / `Ctrl+W`                   | `⌘⌥T` / `⌘⌥W`           |
| Intercambiar paneles (con todas las pestañas)     | `Ctrl+U` (`Ctrl+Mayús+U`)             | `⌘U` (`⌘⇧U`)            |
| Destino = origen / abrir en el otro panel         | `Ctrl+Alt+O` / `Ctrl+←`, `Ctrl+→`     | `⌘⌥O` / `⌘⌥←`, `⌘⌥→`    |
| Mover pestaña a izquierda / derecha               | `Ctrl+Mayús+RePág` / `Ctrl+Mayús+AvPág` | `⌃⇧PgUp` / `⌃⇧PgDn`   |
| Crear enlace                                      | `Ctrl+Mayús+F5`                       | `⌘⇧F5`                  |
| Ir a la ruta                                      | `Ctrl+L`                              | `⌘L`                    |
| Mostrar / ocultar archivos ocultos                | `Ctrl+H`                              | `⌘⇧.`                   |
| Vista rápida                                      | `Ctrl+Q`                              | `⌃Q`                    |
| Comprimir / extraer                               | `Alt+F5` / `Alt+F9`                   | `⌥F5` / `⌥F9`           |
| Agrupar series por temporada                      | `Alt+Mayús+G`                         | `⌥⇧G`                   |
| Buscar duplicados / grupo siguiente, anterior     | `Alt+Mayús+F7` / `Alt+↓`, `Alt+↑`     | `⌥⇧F7` / `⌥↓`, `⌥↑`     |
| Propiedades / cambiar atributos                   | `Alt+Intro` / `Ctrl+Mayús+F2`         | `⌘I` / `⌘⇧F2`           |
| Abrir terminal aquí                               | `Ctrl+Mayús+C`                        | `⌘⇧C`                   |
| Conectar a servidor                               | `Ctrl+K`, `Ctrl+N`                    | `⌘K`, `⌘N`              |
| Línea de comandos                                 | `Mayús+F11`                           | `⇧F11`                  |
| Terminal / lista ↔ terminal                       | `Ctrl+J` / `Ctrl+Mayús+J`             | `⌘J` / `⌘⇧J`            |
| Pantalla completa                                 | `F11`                                 | `⌃⌘F` (menú _Ventana_)  |
| Configuración                                     | `Ctrl+,`                              | `⌘,`                    |

La tabla completa está en [docs/es/features.md](docs/es/features.md).

## Personalización

Todo se guarda como JSON en la carpeta de configuración de la aplicación y puede editarse desde la propia interfaz:

- **Colores** – diálogo _Esquemas de colores…_ con vista previa en vivo; los esquemas pueden exportarse como
  `<name>.theme.json` y volver a importarse (también se entiende el antiguo formato `--fnf-*` de versiones previas).
- **Atajos** – por SO (`macos`, `windows`, `linux`), sobrescrituras en `keymap.json`. Una acción puede tener varios
  atajos y son posibles secuencias como `⌃K F6`.
- **Herramientas externas** – `tools.json`: `program` + array `args` con marcadores como `{file}`, `{files}`, `{dir}`,
  `{targetDir}`; `shortcut` opcional. Ejemplo:

  ```json
  { "id": "edit", "label": "Edit", "program": "code", "args": ["{files}"] }
  ```

- **Acciones de doble clic** – menú _Configuración_ o menú _Acciones_ → _Acciones de doble clic…_: reglas con un patrón
  de archivo, una pregunta opcional sí/no y un comando (`*.js` → `node %N`) deciden qué hace un doble clic sobre un
  archivo coincidente en vez de abrirlo – con o sin teclas pulsadas, de modo que Mayús+doble clic puede ejecutar
  `node %N` mientras un doble clic normal sigue abriendo el archivo (cada regla exige exactamente sus teclas; las marcas
  del primer clic se restauran). El programa se ejecuta en la carpeta del archivo, en segundo plano o en una ventana de
  terminal que muestra su salida y permanece abierta; los nombres de archivo nunca pasan a ser sintaxis de shell. Cada
  regla coincidente aparece también en el menú contextual del archivo (_Ejecutar: node %N_) y en la paleta de comandos.
  Preinstalada: `node %N` para `*.js *.mjs *.cjs` en una ventana de terminal (⌘/Ctrl+doble clic). El diálogo tiene su
  propia ayuda. Se guarda en `file-actions.json`.
- **Menú Inicio** – menú _Inicio_, botón _Inicio ▴_ junto a _Acciones ▴_ o `Alt+S`: tus propias entradas de inicio rápido
  (programas, scripts, carpetas, submenús), editadas con _Editar menú Inicio…_ y guardadas en `starter.json`. Parámetros
  como en Total Commander – `%P%N` archivo bajo el cursor, `%N` nombre, `%O`/`%E` nombre sin/solo extensión, `%P`/`%T`
  carpeta del lado activo/otro, `%S` todas las entradas marcadas; cada palabra es un argumento, nada pasa por un shell.
  Cada entrada puede tener su propio atajo.
- **Botones** – _Configuración de botones…_ (menú _Configuración_): por juego de modificadores (ninguno, `Mayús`,
  `Ctrl`/`⌘`, `Alt`), las acciones de la barra inferior; los juegos modificados se guardan en `buttons.json`.
- **Tipos de archivo** – _Tipos de archivo…_: categorías con extensiones, icono y color; controlan los iconos de archivo
  y los preajustes de _Marcar por patrón_ (`filetypes.json`, también lee el formato antiguo `[{label, extensions}]`).
- **Configuración** – `settings.json` (tamaños, formato de fecha, altura de fila, papelera, carpeta inicial, idioma,
  plantillas de búsqueda propias…); toda la configuración puede exportarse e importarse en un único archivo.
- **Migración desde la versión anterior** – _Importar desde Files and Folders (anterior)…_ (menú _Configuración_,
  _Configuración ▸ Datos_) lee la carpeta `assets` de _files-and-folders-mr_ (basta la carpeta del repositorio), muestra
  por área qué se importaría, qué entra en conflicto y qué no se puede transferir, y guarda un `.bak` de cada archivo
  que modifica.

## Desarrollo

Requisitos: **Node.js** `^22.22.3` / `^24.15.0` / `>=26`, **pnpm** 10 (`corepack enable`), **Rust** estable ≥ 1.90 y
los [requisitos previos de Tauri](https://v2.tauri.app/start/prerequisites/) para tu SO
(macOS: Xcode Command Line Tools; Windows: herramientas de compilación C++ + WebView2; Linux: `libwebkit2gtk-4.1-dev` y
dependencias).

```bash
git clone https://github.com/krocon/files-and-folders-tauri.git
cd files-and-folders-tauri
pnpm install
pnpm tauri dev        # Servidor de desarrollo Angular (puerto 1420) + ventana de escritorio
```

| Tarea                                                       | Comando                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| Todas las comprobaciones (formato, lint, tests, build, Rust)| `pnpm check`                                                    |
| Pruebas de frontend (Vitest)                                | `pnpm test`                                                     |
| Pruebas de Rust / Clippy                                    | `pnpm rust:test` / `pnpm rust:lint`                             |
| Compilación de lanzamiento (paquetes por SO)                | `pnpm tauri build`                                              |
| Capturas de cada esquema de color × cada diálogo            | `pnpm screenshots` ([docs/screenshots.md](docs/screenshots.md)) |
| Las imágenes de este README                                 | `pnpm screenshots:readme`                                       |

Arquitectura y reglas: [docs/es/architecture.md](docs/es/architecture.md) y [CLAUDE.md](CLAUDE.md);
proceso de lanzamiento: [docs/es/release.md](docs/es/release.md); qué está hecho y qué viene después:
[docs/roadmap.md](docs/roadmap.md) y [docs/feature-parity.md](docs/feature-parity.md).

### Pila tecnológica

- **Tauri 2** – envoltura nativa ligera, comandos acotados y validados, CSP estricta, sin plugins amplios de sistema de archivos o shell
- **Rust** – listados, operaciones de archivo, motor de trabajos, búsqueda, archivos comprimidos, observador, código de plataforma
- **Angular 22** – componentes standalone, signals, zoneless, CSS puro con tokens de diseño
- **[GuiExpert Table](https://github.com/guiexperttable/mono)** – la lista de archivos y todas las tablas de vista previa
- **Font Awesome 4.5** – iconos

## Historia

FnF empezó en 2016 como mi campo de pruebas para tecnologías web: un gestor de archivos que funcionaba en el navegador,
con un servidor Node.js encargándose de los archivos. En 2025 lo reconstruí con NestJS y Angular, y en 2026 se convirtió
en una aplicación de escritorio real – un pequeño programa nativo, sin servidor web local ni pestaña de navegador.

| Año  | Proyecto                                                               | Stack                                                 |
| ---- | ---------------------------------------------------------------------- | ----------------------------------------------------- |
| 2016 | [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) | Node.js, Socket.IO, AngularJS – corre en el navegador |
| 2025 | [files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) | NestJS, Angular 20 – corre en el navegador            |
| 2026 | **files-and-folders-tauri** (este repositorio)                         | Tauri 2, Rust, Angular 22 – aplicación de escritorio  |

## Contribuir

Los informes de errores e ideas son bienvenidos en [GitHub](https://github.com/krocon/files-and-folders-tauri/issues).
Como la aplicación sigue avanzando rápido, abre por favor una issue antes de empezar una pull request grande.

## Licencia

[MIT](LICENSE) © Marc Kronberg

Licencias de terceros: [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (textos completos incluidos con la aplicación), resumen en [docs/licenses.md](docs/licenses.md).
