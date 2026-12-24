[English](../themes.md) · [Deutsch](../de/themes.md) · [Français](../fr/themes.md) · **Español** · [Polski](../pl/themes.md) · [Русский](../ru/themes.md)

# Esquemas de colores integrados – origen

Además de los esquemas base `light`/`dark` (= `src/styles.css`), Crimson y los ocho diseños clásicos de la versión
anterior (`legacy/`, diseño 019), la aplicación incluye esquemas inspirados en temas de editor muy conocidos
(`src/app/core/theme/themes/*.json`, registrados en `EXTRA_THEMES` de `builtin-themes.ts`).

- Solo se toman los **valores de color** y se asignan manualmente a nuestros tokens; ningún archivo de los originales
  forma parte de la compilación. Los valores de color no son obras protegidas por derechos de autor, por lo que no se
  requiere texto de licencia en `THIRD-PARTY-NOTICES.txt`; el origen se indica aquí por cortesía.
- Cada esquema define todos los tokens y supera todos los `CONTRAST_PAIRS` (WCAG AA) **sin** la corrección automática
  de los diseños clásicos: cuando un color original resulta demasiado débil para su función aquí, se emplea un paso más
  claro u oscuro (detallado abajo).
- Las plantillas (archivos de tema, capturas) se quedan en `prompts/done/<NNN>-…/` únicamente como referencia.

| Id | Nombre | Original | Licencia del original | Prompt |
|---|---|---|---|---|
| `combat-2` | Combat 2 | esquema propio, monocromo rojo basado en el «combat» clásico | – | – |
| `g-man` | G-Man | esquema claro propio basado en «cypress» y una captura de Gmail (colores medidos de la imagen) | – | – |
| `one-dark` | One Dark | Plugin de JetBrains «One Dark theme» de Mark Skelton (basado en Atom One Dark) | MIT | 062 |
| `one-dark-vivid` | One Dark Vivid | el mismo, variante «Vivid» | MIT | 062 |
| `true-dark` | True Dark | Tema de JetBrains «True Dark» de Ahmed Elshaer (`ahmed3elshaer/IntelliJ-True-Black-Theme`) | MIT (README del repo) | 063 |
| `true-black` | True Black | el mismo, «True Black» | MIT | 063 |
| `true-light` | True Light | el mismo, «True Light» | MIT | 063 |
| `matrix` | Matrix | esquema propio a partir de una captura de un tema verde de VS Code (colores medidos de la imagen, sin archivo de tema) | – | 064 |
| `amber` | Amber | esquema propio «Amber» del editor *editlicious* de Marc (mismo autor), monitor monocromo ámbar | MIT | – |
| `solarized-light` | Solarized Light | «Solarized (light)» integrado en VS Code (`microsoft/vscode`, `extensions/theme-solarized-light`), paleta de Ethan Schoonover | MIT (ambos) | 065 |
| `mystico-c64` | Mystico – C64 | Tema de VS Code «Mystico C64» de chibanti (`chibanti/mystico-c64-vscode-theme`); colores medidos de capturas. El port de Notepad++ `MysticoNpp_C64.xml` (luk3Z, GPL-2) solo se miró, no se copió nada | MIT | 066 |
| `rainglow-bold` | Bold (Rainglow) | Rainglow «bold» de Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-earthsong` | Earthsong (Rainglow) | Rainglow «earthsong» de Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-legacy` | Legacy (Rainglow) | Rainglow «legacy» de Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-heroku` | Heroku (Rainglow) | Rainglow «heroku» de Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-piggy` | Piggy (Rainglow) | Rainglow «piggy» de Dayle Rees | MIT | 068 |

## Desviaciones respecto a los originales (contraste)

**Combat 2**

- Un único eje de rojo (tono OKLCH ≈ 25°) para todos los rojos, graduado solo por luminosidad y saturación (carmesí
  `#860815` para cursor, selección, botón principal e insignia con `#eca098` / `#e8d8cc`).
- El negro, las superficies (`#0a0607`, `#140e0f`, `#1b1314`) y los bordes (`#32201e`, `#462826`, `#66322f`) llevan un
  ligero tinte rojo, nunca azul.
- Lo destacado (entradas marcadas, estrella de favoritos, teclas de atajo, valores marcados de la línea de estado) usa
  blanco cálido `#e8d8cc` (bajo el cursor `#f2e6dc`), no blanco papel.
- El ámbar (`#e8a64c`, panel de error `#2b1a04` con `#ebc082`) es el único segundo color y se reserva para avisos,
  errores y peligro.
- El panel activo es el fondo más oscuro (`#0a0607`) con el texto más claro (`#d85757`); el panel inactivo es un paso
  más claro en el fondo (`#140e0f`) y un paso más oscuro en el texto (`#c65c5d`), con cursor inactivo rojo oscuro
  (`#220b0b`).
- El marco (cabeceras de columna, pestañas no seleccionadas, línea de estado, texto atenuado/oculto) se mantiene
  atenuado (`#a96b69`) para que mande la lista; todos los pares pasan WCAG AA sin corrección automática.

**G-Man**

- Esquema claro que sigue la estructura de paneles de Cypress con los colores Material 3 de Gmail medidos de la
  captura: marco blanco hielo (`#f8fafd`) para cabecera y barra de estado, gris azulado de barra de búsqueda
  (`#e9eef6`) para entradas y hover.
- El panel activo es blanco puro (`#ffffff`, texto `#1f1f1f`) como los mensajes no leídos, mientras que el inactivo
  retrocede al tono de los leídos (`#f2f5fc`, texto `#3c4043`) sin barra de cursor (`transparent`).
- Las entradas marcadas en el panel activo llevan el resalte de filas seleccionadas (`#c3dbff` con texto `#000000` e
  icono de marca rojo `#cc0100`), como la banda tintada de Cypress, y permanecen transparentes en el panel inactivo
  (`#0842a0`).
- El cursor activo y los botones principales usan azul Google (`#0b57d0` con blanco; marcado bajo el cursor en
  amarillo cálido `#ffe066`); las teclas de atajo toman el celeste del botón «Redactar» (`#c2e7ff` con `#001d35`); la
  estrella de favoritos es ámbar dorado (`#d47b00`, oscurecido desde `#ffae45` hasta 3:1 sobre `#f8fafd`).
- Los avisos y errores usan rojo Gmail (`#c5221f`, insignia `#d93025`, panel de error `#fce8e6` con `#a50e0e`); todos
  los pares pasan WCAG AA sin corrección automática.

**One Dark / One Dark Vivid (062)**

- Texto atenuado `#8f96a2` en lugar de `#7e8491` (3,7:1 sobre la lista `#282c34`; comentarios `#5c6370` solo 2,3:1).
- Cursor `#3d63b0` en lugar de la selección de árbol `#4d78cc`: el blanco sobre `#4d78cc` da 4,3:1, y el amarillo de
  una entrada marcada bajo el cursor (`#ffe599`) necesita ese azul más oscuro (4,7:1).
- Botón principal `#4269b9` con texto blanco (el acento `#568af2` solo da 3,3:1 con blanco); el acento se mantiene para
  líneas, anillos de foco y el panel activo.
- Texto de error `#e8848c` (Vivid `#f47a8b`) en lugar de `#e06c75`/`#ef596f` (4,4:1 / 4,2:1 sobre la lista).
- Se omiten las variantes «Islands»: difieren de One Dark sobre todo en la forma (islas redondeadas sobre un marco más
  oscuro); sus colores (marco `#202329`, lista `#282c34`) ya son los de One Dark.
- Iconos de carpeta en amarillo `#e5c07b` (color de clase), no azul.

**True Dark / True Black / True Light (063)**

- True Dark: cursor y botón principal `#6d28d9` con texto blanco (el acento `#8b5cf6` solo da 4,2:1 con blanco); el
  acento para líneas/texto es `#9469f7` (`#8b5cf6` como texto sobre `#121212`: 4,4:1). Texto atenuado `#8a96a2`
  (números de línea `#5a6577`: 3:1). Paneles, cabecera y línea de estado un paso más claros (`#1f1f1f`) para separar
  las áreas. Marcado = naranja `#ffa14f`, bajo el cursor `#ffd9a8`.
- True Black: sin acento de color – foco, línea del panel activo y botón principal en blanco; bordes y divisor
  `#353535` (el `#1c1c1c` original desaparece sobre negro); cursor `#505050`, inactivo `#353535`; marcado ámbar
  `#fbbf24`.
- True Light: acento `#2a62dc` en lugar de `#2d69eb` (4,4:1 sobre `#f2f4fe`), texto atenuado `#566180`
  (`#7f8aaa`/`#677290` demasiado débiles), marcado `#96287e` (color de cadenas `#ae3a93`, oscurecido para el cursor
  inactivo `#d0d0d0`), errores `#c4002a`. El botón principal es tinta oscura `#1c1a1a` con texto claro – no se puede
  expresar el botón claro con contorno del original (el borde del botón sigue su fondo).
- Variantes «Islands» omitidas (mismos colores, solo formas redondeadas); sus valores de hover pasaron al hover de fila.
- *Seguir al sistema* puede emparejar True Light con True Dark/Black (se puede elegir cualquier esquema claro y oscuro).

**Matrix (064)**

- Texto atenuado/oculto `#00a000` (los verdes oscuros de la imagen `#006600`/`#008800` solo alcanzan 2,7:1/4,2:1; se
  quedan para bordes, divisor e icono de archivo comprimido). Errores y peligro en magenta claro `#ff5fa8` (el `#c70067`
  de la imagen da 3,4:1 como texto; se mantiene como fondo de insignia con texto blanco).
- Cursor invertido como un terminal: `#00cc00` con texto negro; marcado = dorado `#e6b422`, bajo el cursor marrón
  oscuro `#4a3200`; cursor inactivo `#0f3d0f` con `#88ff88`.
- La lista usa una pila monoespaciada `ui-monospace, Menlo, Consolas, monospace` (solo un valor de token de este
  esquema).
- Iconos de archivo en tonos de verde (ejecutables en dorado) – la forma del icono distingue el tipo.

**Amber (editlicious)**

- Colores tomados del esquema `amber` de editlicious: ventana `#0b0804`/`#120d06`, lista = editor `#0f0b05`, texto
  `#ffb000`, atenuado `#b07a1a`, bordes `#3a2a10`/`#5c4210` (margen), foco `#ffc640`, acentos de los colores de
  sintaxis.
- Como Matrix, un terminal monocromo: lista monoespaciada, cursor invertido (`#ffb000` con texto negro), cursor
  inactivo `#3a2a10` con `#ffcc33`. Marcado = ámbar pálido `#ffe0a0`, bajo el cursor óxido oscuro `#7a2e00`.
- Errores/peligro en rojo anaranjado `#ff5a1f` (`--syn-invalid`), insignias naranjas `#ff8c1a` con texto oscuro; todos
  los pares pasan sin corrección.

**Solarized Light (065)**

- Texto sobre las áreas crema/beige: marco `#4a5d63`, lista `#586e75` (base00 `#657b83` da 4,1:1 sobre `#fdf6e3`);
  atenuado `#56676b`. Comentarios `#93a1a1` solo como decoración (gráfico de uso).
- Cursor `#dfca88` con `#073642` en lugar de `#6c6c6c` (3,2:1); cursor inactivo `#d1cbb8`.
- Marcado = rojo Solarized oscuro `#a3221a` sobre `#f6e3c8` (`#dc322f` da 4,3:1 y es ilegible sobre el cursor dorado).
- Botón principal `#ac9d57` con `#002b36` (blanco: 2,7:1); campos/botones `#ddd6c1` con `#3f5157`.
- Línea del panel activo dorada `#a07800` (= `#b58900` oscurecido a 3:1 sobre la lista; dorado como insignia y
  progreso, el azul se mantiene para iconos de carpeta); anillo de foco `#8f6f4c` (focusBorder `#b49471` da 2,3:1);
  acento como texto `#7a5c00`.
- Iconos de la paleta, cian/verde oscurecidos (`#1f8a82`, `#738500`) para 3:1; zonas de diff más claras que lo sugerido
  (`#fce9e2`, `#fbecdb`) para que el texto de la lista mantenga 4,5:1.
- *Seguir al sistema* lo ofrece como esquema claro; un «Solarized Dark» sería su pareja natural (prompt aparte).

**Mystico – C64 (066)**

- Cabecera, pestañas y línea de estado `#695ece` en lugar del azul claro C64 `#7a70d3` (blanco encima: 4,1:1); `#7a70d3`
  se mantiene para el divisor entre paneles, bordes, barra de desplazamiento y marcos de diálogo – el «borde alrededor
  de la pantalla».
- Cursor en vídeo inverso C64: blanco con azul C64 `#3c319c`; marcado amarillo `#d2dc7f`, bajo el cursor oliva oscuro
  `#6b5a00`; cursor inactivo `#554ab2` con blanco.
- Texto atenuado/oculto `#c2bee0` (el color de variables `#8e85da` da 3,1:1, comentarios `#808080` 2,5:1). Pestaña
  seleccionada del panel activo `#8e85da` con `#1a1450` oscuro (blanco encima 3,2:1).
- Errores rosa claro `#ffa8b8`; zona de peligro `#7a2f5e`; el aviso de la línea de estado `#ffeef2` es casi blanco (la
  línea de estado no deja margen para un color con 4,5:1).
- Botón principal verde C64 `#b9e893` con azul oscuro `#2a2270`. Iconos de la paleta C64, verde/marrón/cian aclarados
  para 3:1 (`#86c95c`, `#d9a39a`, `#8fc4d0`). Sin fuente C64, sin textos `READY.`.

**Rainglow: Bold, Earthsong, Legacy, Heroku (067)**

- Generados con `node scripts/rainglow-theme.mjs <rainglow.json> --id rainglow-<name> --name "<Name> (Rainglow)"
  --out src/app/core/theme/themes/rainglow-<name>.json` (prueba: `scripts/rainglow-theme.test.mjs`). El script asigna
  los cinco pasos base y los acentos a todos los tokens (lista = editor, ventana = barra lateral, cabecera = barra de
  pestañas, menús = desplegable, diálogos = panel, entradas = input) y desplaza un primer plano débil hacia blanco o
  negro hasta que el par aprueba – una decisión única al crear el archivo, no una corrección en ejecución. Más temas
  Rainglow (> 100) se añaden del mismo modo; comprobar después las capturas.
- Los nombres llevan «(Rainglow)» para que «Legacy (Rainglow)» no se confunda con los diseños clásicos.
- El color distintivo rellena la **línea de estado y la barra de botones** de ambos paneles (el sello de estos temas,
  como la barra de estado de VS Code) y la pestaña seleccionada del panel activo; la línea del panel activo también lo
  usa. Texto blanco donde alcanza 4,5:1 (Heroku), si no el color oscuro de título (verde Earthsong, azul Legacy); el
  verde azulado `#3d8e91` de Bold se oscurece ligeramente hasta que el blanco es legible.
- Cursor = `list.activeSelection*` (Earthsong/Heroku: color oscuro de título como texto, el primer plano de selección
  no llega a 4,5:1). Marcado = color de cadenas (Bold `#f7a21b`, Earthsong `#f8bb39`, Legacy `#ff410d`, Heroku
  `#a6fa62`), bajo el cursor una mezcla oscura del mismo.
- Rojo `#ba0e2e` solo como insignia/zona; como texto un rojo claro. Texto atenuado a partir del color de números de
  línea, aclarado.

**Piggy (068)**

- `node scripts/rainglow-theme.mjs prompts/done/067-rainglow/piggy.json --id rainglow-piggy --name "Piggy (Rainglow)"
  --marked "#e6db74" --symlink "#8fbe00" --hidden "#92757e"`, luego cuatro ajustes manuales: icono de archivo comprimido
  y uso 6 en amarillo `#e6db74`, icono de ejecutable y uso 8 en verde `#8fbe00` – de lo contrario casi todo es rosa.
- Tono base tomado del JSON actual (marrón rosado `#3d2f34`); la captura de Marc muestra una versión anterior gris
  oscuro neutro. Si se desea el tono neutro: `editor`/`sideBar`, etc. de Bold (`#2a2626` …) con los acentos de Piggy.
- Marcado amarillo `#e6db74`, enlaces simbólicos verdes, ocultos `#92757e` aclarados a `#ad989e`, texto de error rosa
  pálido `#e7acb7` (distinto de los acentos rosas); la línea de estado es rosa Piggy oscurecido a `#dd2958` para que el
  blanco alcance 4,5:1 – por eso los valores marcados ahí son casi blancos. Bajo el cursor (`#fd6a5d`) las entradas
  marcadas son oscuras como el texto del cursor; la marca de verificación en la fila las distingue (ningún amarillo
  alcanza 4,5:1 sobre ese coral).

## Pestaña seleccionada = color de la lista (069)

En todos los esquemas (desde el anexo a 069 también `light`, `dark`, `crimson` y los diseños clásicos), la pestaña
seleccionada y la fila de cabecera de columnas de cada panel comparten el color de fondo de la lista inferior
(`--color-tab-selected-bg` = `var(--color-list-bg)`, `--color-active-panel-tab-bg` = `var(--color-active-list-bg)`) –
pestaña y lista forman una sola pieza (Marc, 02.11.2026). Antes, Mystico – C64, True Dark/Black/Light y los esquemas
Rainglow tenían una pestaña coloreada en el lado activo (color distintivo). El lado activo sigue reconociéndose por la
línea de acento de la pestaña, el cursor y la línea de estado. `scripts/rainglow-theme.mjs` lo genera igual; una regla
en `builtin-themes.spec.ts` lo verifica.

## Crear esquemas propios en vivo

_Ver ▸ Esquema de colores ▸ Editar los colores en vivo…_ abre una pequeña ventana que edita una copia del esquema activo
(diseño 084). Haz clic en una zona con el puntero, cambia su color y observa la aplicación. Muchos colores siguen a otro
(`var(--color-…)`): empieza por el grupo general y cambia un color vinculado solo donde el esquema deba diferir. El filtro de
contraste muestra los pares por debajo de WCAG AA. Las fuentes, las sombras, la importación y la exportación siguen en el
diálogo de esquemas de colores.
