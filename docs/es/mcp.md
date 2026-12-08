[English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · **Español** · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

# Interfaz MCP

Files and Folders incluye un **servidor MCP** ([Model Context Protocol](https://modelcontextprotocol.io)): un agente de
IA (Claude Desktop, Claude Code u otros clientes MCP) trabaja con la **aplicación en ejecución**. Ve lo mismo que tú
(paneles, pestañas, cursor, archivos marcados), utiliza los motores de la aplicación (búsqueda, índice de nombres, uso
de disco, duplicados, comparación de carpetas, sumas de verificación) y **propone** operaciones sobre archivos – nada
se ejecuta hasta que lo confirmas en el diálogo habitual de la aplicación.

> Un cliente MCP no puede hacer nada que un usuario con ratón y teclado no pueda hacer también – y nada que modifique
> archivos sin confirmación en la ventana.

Diseño, decisiones y modelo de amenazas: [`prompts/done/071-mcp-schnittstelle.design.md`](../../prompts/done/071-mcp-schnittstelle.design.md).
Estado: macOS y Linux. Windows: aún sin transporte (el ajuste muestra «aún no disponible en esta plataforma»).

## Activación

MCP está **desactivado** hasta que lo enciendes: **Configuración → MCP (agentes de IA)**.

| Ajuste | Por defecto | Significado |
| --- | --- | --- |
| `mcp.enabled` – Permitir que agentes de IA trabajen con esta app | desactivado | Desactivado: nada escucha, el socket no existe. Activado: los clientes locales pueden conectarse. |
| `mcp.allowContent` – Permitir el contenido de archivos | desactivado | `read_text` y la búsqueda por contenido. Desactivado: solo nombres, tamaños y fechas. Incluso activado: nunca archivos con credenciales, ni nada de la parte privada de la carpeta personal (véase Modelo de seguridad 7). |
| `mcp.roots` – Carpetas que los agentes pueden ver | vacío = carpeta personal | Una carpeta por línea. Todo lo que quede fuera se rechaza (`out_of_scope`), incluso mediante un enlace simbólico. Una carpeta incluida aquí dentro de la parte privada del directorio personal (`~/.config/miproyecto`) queda también abierta para contenido. |
| `mcp.clients` – Clientes permitidos siempre | vacío | Nombres a los que respondiste «Permitir siempre». Borrar la línea = revocar. |

La aplicación debe estar en ejecución. El puente nunca la inicia.

## Configurar un cliente

El cliente arranca el **puente**: el mismo ejecutable de la aplicación con el argumento `--mcp`. No abre ninguna
ventana, habla MCP por stdin/stdout y reenvía las llamadas a la aplicación en ejecución mediante un socket local.

Ruta del ejecutable:

- macOS: `/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri`
- Linux (deb/rpm): `/usr/bin/files-and-folders-tauri`, AppImage: la ruta del archivo AppImage

**Claude Code**

```bash
claude mcp add files-and-folders -- "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "files-and-folders": {
      "command": "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri",
      "args": ["--mcp"]
    }
  }
}
```

En la primera llamada a una herramienta, la aplicación pregunta en la ventana: **Denegar / Permitir siempre / Permitir
una vez**. Permitir solo funciona con clic (los botones quedan bloqueados un instante); Esc deniega. Tras cada rechazo
la siguiente pregunta espera más tiempo (30 s, 1 min, 2 min, 4 min – sin importar el nombre); tras cinco rechazos deja
de preguntar hasta que apagues y vuelvas a encender MCP. Una conexión que nunca fue permitida se desconecta a los cinco
minutos. Mientras haya un cliente conectado aparece en la barra de botones (`⇄ MCP: Claude Code`); un clic (o la acción
«MCP: Conexiones y registro…») muestra las conexiones con «Desconectar» y el registro de llamadas.

Si la aplicación no está en marcha o MCP está desactivado, el puente responde a cada llamada con el error `mcp_disabled`
(«Files and Folders is not running or MCP is switched off …»). Cuando arranques la aplicación o actives MCP, se
reconecta automáticamente en la siguiente llamada – no hace falta reiniciar el cliente.

## Herramientas

Tres niveles. **No existe un nivel 3.**

### Nivel 0 – lectura

| Herramienta | Propósito |
| --- | --- |
| `get_workspace` | ambos lados: lado activo, pestañas (tipo, título, carpeta) |
| `get_selection` | carpeta, entrada bajo el cursor y entradas marcadas de un lado (`side`: `active`/`other`/`left`/`right`) |
| `list_directory` | entradas de una carpeta (`showHidden`, `offset`, `limit`); archivos comprimidos solo si están abiertos en una pestaña; servidores solo con conexión existente |
| `get_properties` | propiedades (tipo, tamaño, fechas, permisos, destino de enlace, formato detectado) – sin contenidos |
| `search` | búsqueda recursiva (nombre como glob/regex/texto, tamaño, fecha, contenido opcional); `showAsTab` abre además una pestaña de resultados |
| `find_files` | índice de nombres de la paleta de comandos |
| `disk_usage` | tamaño de una carpeta, subcarpetas y archivos más grandes |
| `find_duplicates` | grupos de archivos idénticos (`content`) o imágenes similares (`similarImages`), bytes desperdiciados |
| `compare_folders` | comparar dos árboles de carpetas (`date`/`size`/`content`) |
| `checksum` | calcular MD5/SHA-1/SHA-256/SHA-512 – no escribe nada |
| `read_text` | inicio de un archivo de texto – solo con `mcp.allowContent` |
| `list_jobs`, `get_job` | trabajos de este cliente: estado, progreso y, en trabajos de lectura, el resultado |

Las herramientas largas se ejecutan como trabajos normales (visibles en «Tareas»). Una herramienta espera hasta 30 s;
pasado ese plazo responde `status: "running"` con `jobId`, y `get_job` devuelve el resultado. Si el cliente cancela la
llamada, el trabajo termina.

### Nivel 1 – controlar la vista (visible, no cambia ningún archivo)

`navigate`, `open_tab` (`activate` desactivado por defecto), `set_cursor`, `mark` (`replace`/`add`/`remove`, solo
entradas de la carpeta mostrada), `quick_view` (entrada en la carpeta del lado activo), `show_results` (pestaña de
resultados con exactamente esas rutas, en el otro lado si falta `side`), `cancel_job` (solo trabajos de esta conexión).

Navegar nunca abre un archivo: `navigate` y `open_tab` solo aceptan carpetas (`not_a_directory` para una ruta de
archivo; la petición ni siquiera llega a la ventana). Que una ruta de archivo **escrita** en el campo de ruta abra el
archivo (diseño 079) depende de la tecla Intro del usuario en ese campo – «abrir» sería nivel 3 y no existe.

Estas herramientas no modifican archivos – pero cambian sobre qué actuará tu siguiente pulsación. Por ello:

- MCP nunca roba el foco del teclado (sin cambio de panel mediante `show_results`/`open_tab`).
- Tras cada cambio de vista de un cliente, las acciones que alteran archivos (F5, F6, F8…), herramientas, Intro sobre
  un archivo e Intro en la línea de comandos no hacen **nada durante 1,5 s**.
- Mientras las marcas sigan siendo las del cliente (hasta que las cambies) o el cursor/carpeta (hasta que muevas el
  cursor o hagas clic en el panel), la barra de botones muestra «MCP: ‹Cliente› cambió la vista», y Copiar, Mover y
  Eliminar piden confirmación **como una propuesta**: aviso, lista completa, sin Intro – incluso si está activado
  «Papelera sin confirmación».

### Nivel 2 – proponer (tú confirmas)

`propose_copy`, `propose_move`, `propose_delete`, `propose_rename` (pares antiguo → nuevo en el diálogo de renombrado
múltiple, modo «Lista»), `propose_mkdir`.

Cada una de estas herramientas abre el **diálogo normal**, prerrellenado, con el aviso «Propuesta de ‘…’». El diálogo:

- muestra **todas** las entradas (desplazables) con ruta, no solo una cifra,
- arranca con el foco en «Cancelar»,
- **nunca** confirma con Intro – solo con clic o Ctrl/⌘+Intro,
- permanece bloqueado hasta que no se haya pulsado **ninguna tecla** durante 0,8 s (una tecla que estabas a punto de
  pulsar reinicia la espera en vez de confirmar),
- no tiene atajo para «Eliminar permanentemente» (solo clic),
- envía a la papelera (aunque «eliminar permanentemente» sea el valor predeterminado en Configuración).

La herramienta responde al cerrarse el diálogo: `{ "outcome": "confirmed", "jobId": "…" }` o
`{ "outcome": "cancelled" }`. La operación en sí es un trabajo normal con progreso, preguntas de conflicto (que
respondes tú), cancelación y – al renombrar – deshacer.

### Nivel 3 – no existe

No hay herramienta para: shell, herramientas externas, menú Inicio, acciones de doble clic, abrir/ejecutar archivos,
terminal, atributos/permisos, contraseñas de archivos comprimidos, conectar a servidores, perfiles/llavero,
configuración/atajos/colores/botones, importar configuración antigua, cerrar la aplicación, responder conflictos.
Llamar a cualquiera de esos nombres falla con `Unknown tool` (prueba `mcp::tools::tests::tier_3_does_not_exist`).

Aún pendientes (no registradas): `propose_pack`, `propose_extract`, `propose_dedupe`.

## Códigos de error

Un error de herramienta llega como `isError: true` con `{ "error": { "code", "message" } }`.

| Código | Significado |
| --- | --- |
| `mcp_disabled` | la aplicación no está en marcha o MCP está desactivado |
| `not_paired` | denegaste el cliente (o no respondiste) |
| `busy` | hay un diálogo abierto en la aplicación u otra propuesta en espera |
| `timeout` | la propuesta quedó 10 minutos sin respuesta |
| `cancelled` | el cliente canceló la llamada |
| `out_of_scope` | ruta fuera de `mcp.roots`, dentro de la carpeta de la aplicación, o archivo comprimido no abierto en una pestaña |
| `content_not_allowed` | `mcp.allowContent` está desactivado, no es un archivo de texto, archivo con credenciales o dentro de la parte privada de la carpeta personal |
| `not_connected` | ruta de servidor sin conexión activa – la aplicación nunca conecta por un agente |
| `limit_exceeded`, `rate_limited` | límite alcanzado (véase abajo) |
| `invalid_arguments`, `not_available`, `not_found` | argumentos no conformes al esquema / ventana no lista / ningún trabajo de este cliente |
| `invalid_path`, `not_found`, `permission_denied`, `not_a_directory`, `invalid_name`, `invalid_pattern` … | igual que los comandos de la aplicación (códigos `FsError`). `invalid_name` también para nombres propuestos con caracteres de control o invisibles (bidi, ancho cero, selectores de variación) |

Los mensajes del sistema operativo nunca se reenvían (pueden revelar rutas), solo el código.

## Límites

| | |
| --- | --- |
| Mensaje | 1 MiB por línea |
| Conexiones | 4 |
| Llamadas por conexión | 4 simultáneas, 20 por segundo (ráfaga 40) |
| Trabajos en curso por conexión | 2 |
| Lectura de respuestas | El cliente debe leer: si la aplicación no puede escribir durante 10 s, cierra la conexión |
| Listas | 200 por defecto, máximo 2000 entradas – `truncated` indica que hay más |
| Rutas por llamada | 100–2000 según herramienta, una propuesta como máximo 5000 entradas |
| `read_text` | 64 KiB por defecto, máximo 256 KiB |
| Propuestas abiertas | una |

## Modelo de seguridad

1. **Desactivado por defecto.** Sin `mcp.enabled` no existe ningún socket; al apagarlo se desconectan de inmediato
   todas las conexiones.
2. **Solo local, solo tú.** Socket de dominio Unix `…/io.github.krocon.filesandfolders/mcp/fnf.sock` en la carpeta de
   datos de la aplicación: carpeta `0700`, socket `0600`, y en cada conexión se comprueba el ID de usuario del par. Sin
   puerto de red – ninguna página web del navegador ni otro equipo puede alcanzarlo.
3. **Emparejamiento visible.** Pregunta en la primera llamada, indicador mientras esté conectado, registro,
   «Desconectar». El nombre de un cliente no es verificable (lo declara él mismo) – la pregunta lo advierte.
4. **Nada destructivo sin la ventana.** Rust solo inicia trabajos de lectura para un cliente (`search`, `duplicates`,
   `compare`, `diskUsage`, `checksum` con salida «solo mostrar»). Todo lo demás lo inicia la ventana tras tu
   confirmación – a través de los mismos stores y las mismas validaciones (`JobManager::start`) que desde el teclado.
5. **Las entradas son datos.** Los nombres y contenidos de archivos pueden llevar instrucciones dirigidas al agente
   (inyección de prompt). La aplicación no confía en que el agente las ignore: la protección son los niveles, la
   validación en Rust y tu confirmación. Las descripciones de herramientas marcan nombres y contenidos como datos; los
   resultados son JSON; en la interfaz, los nombres nunca se insertan como HTML.
6. **Mismas comprobaciones que la interfaz.** Toda ruta: absoluta, sin `..`, sin NUL, resuelta físicamente (enlaces
   simbólicos resueltos) dentro de una raíz permitida.
7. **Los secretos se quedan dentro.** Las carpetas de la aplicación (configuración, `connections.json`, cachés) nunca
   son visibles – ni siquiera en resultados de búsqueda, filas de comparación o uso de disco. Todo lo que inspecciona
   **contenidos** (`read_text`, `checksum`, búsqueda en contenido, duplicados, comparación por contenido) aplica una
   regla de rutas:
   - siempre bloqueado: `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gcloud`, `~/.config/gh`,
     `~/.password-store`, `~/Library/Keychains`, `~/Library/Cookies`, y en cualquier parte `.env*`, `.netrc`, `.npmrc`,
     `.pypirc`, `.git-credentials`;
   - bloqueado por defecto: todas las entradas con punto directamente en la carpeta personal (`~/.zsh_history`,
     `~/.claude.json`, `~/.config/…`) y `~/Library` – salvo que añadas explícitamente una carpeta allí en `mcp.roots`.

   Los nombres, tamaños y fechas de esos archivos siguen siendo visibles (como en la lista de archivos), pero no su
   contenido. No hay herramienta para contraseñas, perfiles ni conexiones. Importar la configuración nunca modifica los
   valores `mcp.*`.
8. **Acotado.** Véase «Límites».
9. **Registro sin rutas.** Herramienta, hora, cliente, cantidad, resultado – solo en memoria, se borra al desactivar o
   salir.
10. **Hilos dedicados.** El servidor nunca bloquea la ventana.

**Qué no impide MCP:** Un programa que se ejecute con tu propia cuenta de usuario puede hacerse pasar por un cliente
permitido. Sin embargo, también podría leer y modificar tus archivos sin MCP – mediante MCP solo obtiene además la
vista de tu selección y cursor, y sigue necesitando tu clic para cada cambio.

## Para desarrolladores

- Rust: `src-tauri/src/mcp/` (std puro, sin Tauri; resumen en `mod.rs`), comandos `commands/mcp.rs`.
- Frontend: `src/app/core/mcp/` (API, DTOs, `ProposalService`), `src/app/features/mcp/` (`McpStore`, diálogos).
- Cada nueva herramienta exige decidir su nivel; la prueba `the_list_is_exactly_this` fija la lista.
- Extremo a extremo en proceso: `cargo test --lib mcp::` (socket real en carpeta temporal, cliente de prueba, ventana
  simulada).
- `FNF_MCP_SOCKET=<ruta>` reubica el socket: siempre para el puente, solo en compilaciones debug para la aplicación.
- Probar el puente sin la aplicación: `node scripts/mcp-bridge-check.mjs [ruta-al-binario]`.
