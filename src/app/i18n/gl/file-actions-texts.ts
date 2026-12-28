import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Accións do dobre clic',
  intro:
    'Que fai un dobre clic nun ficheiro que coincide, en lugar de abrilo, con ou sen teclas premidas (Shift, ⌘/Ctrl, Alt). Vale a primeira regra desde arriba coas mesmas teclas e un patrón que coincida. Nada pasa por un shell: cada palabra da orde é un argumento. Execútase en segundo plano, agás que escolla unha xanela de terminal. As regras que coinciden tamén están no menú contextual do ficheiro (clic dereito).',
  rules: 'Regras',
  noRules: 'Aínda non hai regras: engada unha co botón de abaixo.',
  listHelp: 'Alt+↑/↓ move, Supr retira.',
  add: 'Engadir',
  remove: 'Retirar',
  moveUp: 'Subir',
  moveDown: 'Baixar',
  newPattern: '(sen patrón)',
  noSelection: 'Escolla unha regra á esquerda ou engada unha.',
  trigger: 'Desencadeante',
  triggers: { doubleClick: 'Dobre clic' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Teclas premidas (ningunha marcada = sen tecla)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} en ${pattern || '(sen patrón)'}`,
  shadowed: 'Non se executa nunca: a mesma regra está máis arriba.',
  shadowedHint:
    'Unha regra de máis arriba ten o mesmo desencadeante, as mesmas teclas e o mesmo patrón, así que esta non se executa nunca. Cambie as teclas ou o patrón, ou retírea.',
  pattern: 'Patrón de ficheiro',
  patternHelp:
    'Por exemplo *.js; varios separados por ; ou espazos, as maiúsculas e minúsculas non importan.',
  confirm: 'Preguntar antes de executar',
  terminal: 'Executar nunha xanela de terminal',
  command: 'Orde',
  commandHelp:
    'Por exemplo node %N – execútase no cartafol do ficheiro. %N ou %name nome do ficheiro · %P%N ruta completa · %O nome sen extensión · %E extensión · %T cartafol do outro panel · %% un signo de porcentaxe. As comiñas agrupan palabras.',
  problems: {
    trigger:
      'Esta versión non coñece este desencadeante ou unha das súas teclas: escolla de novo un desencadeante e as teclas.',
    pattern: 'O patrón de ficheiro está baleiro.',
    program: 'A orde ten que comezar cun nome de programa ou unha ruta absoluta, sen marcadores.',
    params_quote: 'Hai unhas comiñas sen pechar na orde.',
    params_files: '%S ten que ser unha palabra propia.',
    too_long: 'A orde ten palabras de máis.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Corrixa primeiro as regras sinaladas.',
  help: 'Axuda',
  cancel: 'Cancelar',
  save: 'Gardar',
  saveFailed: (reason: string) => `Non se puido gardar: ${reason}`,
  loadFailed: (reason: string) => `Non se puideron cargar as accións do dobre clic: ${reason}`,
  confirmTitle: 'Executar a orde?',
  confirmRun: 'Executar',
  started: (command: string, name: string) => `Iniciouse ${command} para ${name}`,
  menuRun: (command: string) => `Executar: ${command}`,
  helpContent: {
    title: 'Axuda: accións do dobre clic',
    close: 'Pechar',
    howHeading: 'Como funciona',
    how: 'Un dobre clic nun ficheiro percorre as regras desde arriba. A primeira coas mesmas teclas premidas e un patrón que coincida executa a súa orde en lugar de abrir o ficheiro. Se ningunha coincide, o ficheiro ábrese como de costume, tamén cunha tecla premida. Os cartafoles, os arquivos comprimidos, os cartafoles de servidor e a vista de duplicados non se ven afectados nunca, e Enter sempre abre o ficheiro normalmente.',
    fieldsHeading: 'Campos',
    fields: [
      {
        term: 'Desencadeante',
        text: 'O que activa a regra. Polo de agora é o dobre clic.',
      },
      {
        term: 'Teclas premidas',
        text: 'As teclas que hai que manter premidas durante o dobre clic, exactamente estas: unha regra para Shift+dobre clic non se executa cun dobre clic simple, e unha regra sen teclas non se executa con Shift+dobre clic. ⌘ en macOS é Ctrl en Windows e Linux. Ctrl en macOS abre o menú contextual e por iso non se ofrece. Algúns escritorios de Linux moven a xanela con Alt+arrastrar; alí Alt+dobre clic pode non chegar á aplicación.',
      },
      {
        term: 'Patrón de ficheiro',
        text: 'Compárase co nome do ficheiro: * vale por calquera texto, ? por un carácter. Varios patróns: *.js;*.mjs. As maiúsculas e minúsculas non importan.',
      },
      {
        term: 'Preguntar antes de executar',
        text: 'Mostra antes a orde e o ficheiro. Aí Enter significa Cancelar: só se executa co botón vermello.',
      },
      {
        term: 'Executar nunha xanela de terminal',
        text: 'Abre Terminal (macOS), cmd (Windows) ou o seu programa de terminal (Linux; $TERMINAL ten prioridade). Vese a saída e pódese responder a preguntas; despois a xanela queda aberta cun indicador de ordes no cartafol do ficheiro. Sen esta opción o programa execútase de forma invisible e só se avisa se non se puido iniciar.',
      },
      {
        term: 'Orde',
        text: 'Primeiro o programa, despois os seus argumentos. O programa é un nome que se atope no PATH ou unha ruta completa; ~ é o seu cartafol persoal. Execútase no cartafol do ficheiro.',
      },
    ],
    placeholdersHeading: 'Marcadores',
    placeholdersIntro:
      'Para o ficheiro /home/marc/docs/report final.js con /backup no outro panel:',
    placeholders: [
      'Nome do ficheiro',
      'Ruta completa',
      'Nome sen extensión',
      'Extensión sen o punto',
      'Cartafol do ficheiro',
      'Cartafol do outro panel',
      'Un signo de porcentaxe',
    ],
    placeholdersNote:
      'Un nome con espazos segue sendo un só argumento, así que non precisa comiñas.',
    examplesHeading: 'Exemplos',
    examples: [
      'Executa un script; cunha xanela de terminal vese o que escribe.',
      'Un argumento fixo despois do ficheiro.',
      'Crea report final.mp3 a carón do ficheiro.',
      'Copia o ficheiro no outro panel.',
    ],
    limitsHeading: 'Límites',
    keysHeading: 'Teclas premidas',
    keysExample:
      'Exemplo: dúas regras para *.js – Shift+dobre clic executa node %N nunha xanela de terminal, ⌘/Ctrl+dobre clic executa code %N. Un dobre clic sen tecla non ten regra e abre o ficheiro como de costume.',
    keysNote:
      'Un clic con ⌘/Ctrl ou Shift marca ficheiros. Cando unha regra colle o dobre clic, as marcas volven quedar como estaban antes do primeiro clic; poden verse un instante.',
    limits:
      'As ordes non pasan por un shell, así que |, && e > transmítense como simple texto. Para iso, escriba un pequeno script e execute o script. As comiñas dobres agrupan varias palabras nun argumento. En Windows non se poden transmitir comiñas dobres nunha xanela de terminal.',
  },
};
