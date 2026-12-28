import type { PartialTranslation } from '../../core/i18n/i18n';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';

/** Textos en español de las acciones de doble clic (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Acciones de doble clic',
  intro:
    'Qué hace un doble clic sobre un archivo coincidente en lugar de abrirlo – con o sin teclas pulsadas (Mayús, ⌘/Ctrl, Alt). Gana la primera regla desde arriba con las mismas teclas y un patrón coincidente. Nada pasa por un shell – cada palabra del comando es un argumento. Se ejecuta en segundo plano salvo que elijas una ventana de terminal. Las reglas coincidentes también aparecen en el menú contextual del archivo (clic derecho).',
  rules: 'Reglas',
  noRules: 'Todavía no hay reglas – añade una con el botón de abajo.',
  listHelp: 'Alt+↑/↓ mueve, Supr elimina.',
  add: 'Añadir',
  remove: 'Quitar',
  moveUp: 'Subir',
  moveDown: 'Bajar',
  newPattern: '(sin patrón)',
  noSelection: 'Elige una regla a la izquierda o añade una.',
  trigger: 'Disparador',
  triggers: { doubleClick: 'Doble clic' },
  keysHeld: 'Teclas pulsadas (ninguna marcada = sin tecla)',
  modifierNames: {
    macos: { mod: 'Comando', alt: 'Opción', shift: 'Mayús' },
    other: { mod: '', alt: '', shift: '' },
  },
  ruleHeading: (keys, kind, pattern) =>
    `${keys ? `${keys} ` : ''}${kind} en ${pattern || '(sin patrón)'}`,
  shadowed: 'Nunca se ejecuta: la misma regla está arriba.',
  shadowedHint:
    'Una regla superior tiene el mismo disparador, las mismas teclas y el mismo patrón, por lo que esta nunca se ejecuta. Cambia las teclas o el patrón, o elimínala.',
  pattern: 'Patrón de archivo',
  patternHelp:
    'Por ejemplo *.js – varios separados por ; o espacios, sin distinguir mayúsculas ni minúsculas.',
  confirm: 'Preguntar antes de ejecutar',
  terminal: 'Ejecutar en una ventana de terminal',
  command: 'Comando',
  commandHelp:
    'Por ejemplo node %N – se ejecuta en la carpeta del archivo. %N o %name nombre del archivo · %P%N ruta completa · %O nombre sin extensión · %E extensión · %T carpeta del otro panel · %% un signo de porcentaje. Las comillas agrupan palabras.',
  problems: {
    trigger:
      'Este disparador o una de sus teclas es desconocido en esta versión – vuelve a elegir un disparador y las teclas.',
    pattern: 'El patrón de archivo está vacío.',
    program:
      'El comando debe empezar por un nombre de programa o una ruta absoluta, sin marcadores.',
    params_quote: 'Hay una comilla sin cerrar en el comando.',
    params_files: '%S debe ir como una palabra propia.',
    too_long: 'El comando tiene demasiadas palabras.',
  },
  fixProblems: 'Corrige primero las reglas marcadas.',
  help: 'Ayuda',
  cancel: 'Cancelar',
  save: 'Guardar',
  saveFailed: (reason) => `Error al guardar: ${reason}`,
  loadFailed: (reason) => `No se pudieron cargar las acciones de doble clic: ${reason}`,
  confirmTitle: '¿Ejecutar comando?',
  confirmRun: 'Ejecutar',
  started: (command, name) => `${command} iniciado para ${name}`,
  menuRun: (command) => `Ejecutar: ${command}`,
  helpContent: {
    title: 'Ayuda: acciones de doble clic',
    close: 'Cerrar',
    howHeading: 'Cómo funciona',
    how: 'Un doble clic sobre un archivo recorre las reglas desde arriba. La primera con las mismas teclas pulsadas y un patrón coincidente ejecuta su comando en lugar de abrir el archivo. Si ninguna coincide, el archivo se abre como siempre – también con una tecla pulsada. Las carpetas, archivos comprimidos, carpetas de servidor y la vista de duplicados nunca se ven afectados, e Intro siempre abre el archivo normalmente.',
    fieldsHeading: 'Campos',
    fields: [
      {
        term: 'Disparador',
        text: 'Qué activa la regla. Por ahora es el doble clic.',
      },
      {
        term: 'Teclas pulsadas',
        text: 'Las teclas que deben mantenerse pulsadas durante el doble clic – exactamente estas: una regla para Mayús+doble clic no se ejecuta con un doble clic normal, y una regla sin teclas no se ejecuta con Mayús+doble clic. ⌘ en macOS equivale a Ctrl en Windows y Linux. Ctrl en macOS abre el menú contextual y por ello no se ofrece. Algunos escritorios de Linux mueven la ventana con Alt+arrastrar; allí Alt+doble clic puede no llegar a la aplicación.',
      },
      {
        term: 'Patrón de archivo',
        text: 'Se compara con el nombre del archivo: * representa cualquier texto y ? un carácter. Varios patrones: *.js;*.mjs. No importan las mayúsculas ni las minúsculas.',
      },
      {
        term: 'Preguntar antes de ejecutar',
        text: 'Muestra primero el comando y el archivo. Intro significa Cancelar: solo se ejecuta mediante el botón rojo.',
      },
      {
        term: 'Ejecutar en una ventana de terminal',
        text: 'Abre Terminal (macOS), cmd (Windows) o tu programa de terminal (Linux; $TERMINAL tiene prioridad). Verás la salida y podrás responder preguntas; después la ventana permanece abierta con un símbolo del sistema en la carpeta del archivo. Sin esta opción el programa se ejecuta de forma invisible y solo se informa si falla al iniciar.',
      },
      {
        term: 'Comando',
        text: 'Primero el programa y luego sus argumentos. El programa es un nombre presente en PATH o una ruta completa; ~ es tu carpeta personal. Se ejecuta en la carpeta del archivo.',
      },
    ],
    placeholdersHeading: 'Marcadores',
    placeholdersIntro:
      'Para el archivo /home/marc/docs/report final.js con /backup en el otro panel:',
    placeholders: [
      'Nombre del archivo',
      'Ruta completa',
      'Nombre sin extensión',
      'Extensión sin el punto',
      'Carpeta del archivo',
      'Carpeta del otro panel',
      'Un signo de porcentaje',
    ],
    placeholdersNote:
      'Un nombre con espacios sigue siendo un solo argumento, así que no necesita comillas.',
    examplesHeading: 'Ejemplos',
    examples: [
      'Ejecuta un script; con ventana de terminal ves lo que imprime.',
      'Un argumento fijo después del archivo.',
      'Crea report final.mp3 junto al archivo.',
      'Copia el archivo al otro panel.',
    ],
    limitsHeading: 'Límites',
    keysHeading: 'Teclas pulsadas',
    keysExample:
      'Ejemplo: dos reglas para *.js – Mayús+doble clic ejecuta node %N en una ventana de terminal, ⌘/Ctrl+doble clic ejecuta code %N. Un doble clic sin tecla no tiene regla y abre el archivo como siempre.',
    keysNote:
      'Un clic con ⌘/Ctrl o Mayús marca archivos. Cuando una regla toma el doble clic, las marcas se restauran tal como estaban antes del primer clic – pueden verse un instante.',
    limits:
      'Los comandos no pasan por un shell, así que |, && y > se pasan como texto literal. Para eso escribe un pequeño script y ejecútalo. Las comillas dobles agrupan varias palabras en un solo argumento. En Windows no se puede pasar una comilla doble en una ventana de terminal.',
  },
};
