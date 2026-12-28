import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Accions del doble clic',
  intro:
    'Què fa un doble clic en un fitxer que coincideix, en lloc d’obrir-lo, amb tecles premudes o sense (Shift, ⌘/Ctrl, Alt). Val la primera regla començant per dalt que té les mateixes tecles i un patró que coincideix. Res no s’executa a través d’un shell: cada paraula de l’ordre és un argument. S’executa en segon pla, tret que trieu una finestra de terminal. Les regles que coincideixen també són al menú contextual del fitxer (clic dret).',
  rules: 'Regles',
  noRules: 'Encara no hi ha cap regla: afegiu-ne una amb el botó de sota.',
  listHelp: 'Alt+↑/↓ mou, Supr elimina.',
  add: 'Afegeix',
  remove: 'Elimina',
  moveUp: 'Amunt',
  moveDown: 'Avall',
  newPattern: '(sense patró)',
  noSelection: 'Trieu una regla a l’esquerra o afegiu-ne una.',
  trigger: 'Activador',
  triggers: { doubleClick: 'Doble clic' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Tecles premudes (cap de marcada = sense tecla)',
  modifierNames: {
    macos: { mod: 'Ordre', alt: 'Opció', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} en ${pattern || '(sense patró)'}`,
  shadowed: 'No s’executa mai: la mateixa regla ja és més amunt.',
  shadowedHint:
    'Una regla de més amunt té el mateix activador, les mateixes tecles i el mateix patró; per això aquesta no s’executa mai. Canvieu-ne les tecles o el patró, o elimineu-la.',
  pattern: 'Patró de fitxer',
  patternHelp:
    'Per exemple *.js – diversos separats per ; o espais, sense distingir majúscules i minúscules.',
  confirm: 'Pregunta abans d’executar',
  terminal: 'Executa en una finestra de terminal',
  command: 'Ordre',
  commandHelp:
    'Per exemple node %N – s’executa a la carpeta del fitxer. %N o %name nom del fitxer · %P%N camí complet · %O nom sense extensió · %E extensió · %T carpeta de l’altre panell · %% un signe de percentatge. Les cometes agrupen paraules.',
  problems: {
    trigger:
      'Aquesta versió no coneix aquest activador o una de les seves tecles: torneu a triar l’activador i les tecles.',
    pattern: 'El patró de fitxer és buit.',
    program: 'L’ordre ha de començar amb el nom d’un programa o un camí absolut, sense variables.',
    params_quote: 'Hi ha unes cometes sense tancar a l’ordre.',
    params_files: '%S ha de ser una paraula independent.',
    too_long: 'L’ordre té massa paraules.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Corregiu primer les regles assenyalades.',
  help: 'Ajuda',
  cancel: 'Cancel·la',
  save: 'Desa',
  saveFailed: (reason: string) => `No s’ha pogut desar: ${reason}`,
  loadFailed: (reason: string) => `No s’han pogut carregar les accions del doble clic: ${reason}`,
  confirmTitle: 'Voleu executar l’ordre?',
  confirmRun: 'Executa',
  started: (command: string, name: string) => `S’ha iniciat ${command} per a ${name}`,
  menuRun: (command: string) => `Executa: ${command}`,
  helpContent: {
    title: 'Ajuda: accions del doble clic',
    close: 'Tanca',
    howHeading: 'Com funciona',
    how: 'Un doble clic en un fitxer recorre les regles des de dalt. La primera que té les mateixes tecles premudes i un patró que coincideix executa la seva ordre en lloc d’obrir el fitxer. Si no en coincideix cap, el fitxer s’obre com sempre, també amb una tecla premuda. Les carpetes, els arxius, les carpetes de servidor i la vista de duplicats no hi queden mai afectats, i Enter sempre obre el fitxer normalment.',
    fieldsHeading: 'Camps',
    fields: [
      {
        term: 'Activador',
        text: 'Què posa en marxa la regla. De moment és el doble clic.',
      },
      {
        term: 'Tecles premudes',
        text: 'Les tecles que s’han de mantenir premudes durant el doble clic, exactament aquestes: una regla per a Shift+doble clic no s’executa amb un doble clic sol, i una regla sense tecles no s’executa amb Shift+doble clic. La ⌘ del macOS és Ctrl al Windows i al Linux. Al macOS, Ctrl obre el menú contextual i per això no s’ofereix. Alguns escriptoris de Linux mouen la finestra amb Alt+arrossegar; allà Alt+doble clic potser no arriba a l’aplicació.',
      },
      {
        term: 'Patró de fitxer',
        text: 'Es compara amb el nom del fitxer: * representa qualsevol text, ? un sol caràcter. Diversos patrons: *.js;*.mjs. No es distingeixen majúscules i minúscules.',
      },
      {
        term: 'Pregunta abans d’executar',
        text: 'Mostra primer l’ordre i el fitxer. Allà Enter vol dir Cancel·la: només s’executa amb el botó vermell.',
      },
      {
        term: 'Executa en una finestra de terminal',
        text: 'Obre el Terminal (macOS), el cmd (Windows) o el vostre programa de terminal (Linux; $TERMINAL té prioritat). Veieu la sortida i podeu respondre preguntes; després la finestra es queda oberta amb un indicador a la carpeta del fitxer. Sense aquesta opció el programa s’executa de manera invisible i només s’informa si no s’ha pogut iniciar.',
      },
      {
        term: 'Ordre',
        text: 'Primer el programa i després els seus arguments. El programa és un nom que es troba al PATH o un camí complet; ~ és la vostra carpeta personal. S’executa a la carpeta del fitxer.',
      },
    ],
    placeholdersHeading: 'Variables',
    placeholdersIntro:
      'Per al fitxer /home/marc/docs/report final.js amb /backup a l’altre panell:',
    placeholders: [
      'Nom del fitxer',
      'Camí complet',
      'Nom sense extensió',
      'Extensió sense el punt',
      'Carpeta del fitxer',
      'Carpeta de l’altre panell',
      'Un signe de percentatge',
    ],
    placeholdersNote:
      'Un nom amb espais continua sent un sol argument; per tant, no calen cometes.',
    examplesHeading: 'Exemples',
    examples: [
      'Executa un script; amb una finestra de terminal veieu què escriu.',
      'Un argument fix després del fitxer.',
      'Crea report final.mp3 al costat del fitxer.',
      'Copia el fitxer a l’altre panell.',
    ],
    limitsHeading: 'Límits',
    keysHeading: 'Tecles premudes',
    keysExample:
      'Exemple: dues regles per a *.js – Shift+doble clic executa node %N en una finestra de terminal, ⌘/Ctrl+doble clic executa code %N. Un doble clic sense tecla no té cap regla i obre el fitxer com sempre.',
    keysNote:
      'Un clic amb ⌘/Ctrl o Shift marca fitxers. Quan una regla s’ocupa del doble clic, les marques tornen a ser com eren abans del primer clic; es poden veure un moment.',
    limits:
      'Les ordres no s’executen a través d’un shell; per això |, && i > es passen com a text normal. Per a fer-los servir, escriviu un script petit i executeu-lo. Les cometes dobles agrupen diverses paraules en un sol argument. Al Windows no es poden passar cometes dobles a una finestra de terminal.',
  },
};
