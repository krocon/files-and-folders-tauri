import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the double-click actions (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Aktioune beim Duebelklick',
  intro:
    'Wat en Duebelklick op e passende Fichier mécht, amplaz en opzemaachen – mat oder ouni gedréckt Tasten (Shift, ⌘/Ctrl, Alt). Déi éischt Reegel vun uewe mat deene selwechten Tasten an engem passende Muster gëllt. Näischt leeft iwwer eng Shell – all Wuert vum Kommando ass een Argument. E leeft am Hannergrond, ausser Dir wielt eng Terminalfënster. Passend Reegele stinn och am Kontextmenü vum Fichier (riets Maustast).',
  rules: 'Reegelen',
  noRules: 'Nach keng Reegelen – setzt eng mam Knapp hei drënner dobäi.',
  listHelp: 'Alt+↑/↓ réckelt, Delete hëlt ewech.',
  add: 'Dobäisetzen',
  remove: 'Ewechhuelen',
  moveUp: 'Erop',
  moveDown: 'Erof',
  newPattern: '(kee Muster)',
  noSelection: 'Wielt lénks eng Reegel oder setzt eng dobäi.',
  trigger: 'Ausléiser',
  triggers: { doubleClick: 'Duebelklick' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Gedréckt Tasten (keng ugekräizt = ouni Tast)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} op ${pattern || '(kee Muster)'}`,
  shadowed: 'Leeft ni: déi selwecht Reegel steet méi uewen.',
  shadowedHint:
    'Eng Reegel méi uewen huet dee selwechten Ausléiser, déi selwecht Tasten an dat selwecht Muster, dofir leeft dës ni. Ännert d’Tasten oder d’Muster, oder huelt se ewech.',
  pattern: 'Fichiersmuster',
  patternHelp:
    'Zum Beispill *.js – méi Mustere mat ; oder Espacen trennen, Grouss-/Klengschreiwung ass egal.',
  confirm: 'Froen, ier et leeft',
  terminal: 'An enger Terminalfënster ausféieren',
  command: 'Kommando',
  commandHelp:
    'Zum Beispill node %N – leeft am Dossier vum Fichier. %N oder %name Numm vum Fichier · %P%N komplette Pad · %O Numm ouni Extensioun · %E Extensioun · %T Dossier vun der anerer Säit · %% e Prozentzeechen. Gänseféisschen hale Wierder zesummen.',
  problems: {
    trigger:
      'Dësen Ausléiser oder eng vu sengen Tasten ass dëser Versioun onbekannt – wielt den Ausléiser an d’Tasten nei.',
    pattern: 'D’Fichiersmuster ass eidel.',
    program:
      'De Kommando muss mat engem Programmnumm oder engem absolutte Pad ufänken, ouni Platzhalter.',
    params_quote: 'E Gänseféisschen am Kommando ass net zougemaach.',
    params_files: '%S muss e Wuert fir sech sinn.',
    too_long: 'De Kommando huet ze vill Wierder.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Verbessert w.e.g. fir d’éischt déi markéiert Reegelen.',
  help: 'Hëllef',
  cancel: 'Ofbriechen',
  save: 'Späicheren',
  saveFailed: (reason: string) => `D’Späicheren ass feelgeschloen: ${reason}`,
  loadFailed: (reason: string) => `D’Aktioune beim Duebelklick konnten net geluede ginn: ${reason}`,
  confirmTitle: 'Kommando ausféieren?',
  confirmRun: 'Ausféieren',
  started: (command: string, name: string) => `${command} fir ${name} gestart`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Ausféieren: ${command}`,
  helpContent: {
    title: 'Hëllef: Aktioune beim Duebelklick',
    close: 'Zoumaachen',
    howHeading: 'Wéi et fonctionnéiert',
    how: 'En Duebelklick op e Fichier geet d’Reegele vun uewen un duerch. Déi éischt mat deene selwechte gedréckten Tasten an engem passende Muster féiert hire Kommando aus, amplaz de Fichier opzemaachen. Wa keng passt, geet de Fichier op wéi ëmmer – och mat enger gedréckter Tast. Dossieren, Archiven, Dossieren op engem Server an d’Usiicht vun den Duplikater sinn ni betraff, an Enter mécht de Fichier ëmmer normal op.',
    fieldsHeading: 'Felder',
    fields: [
      {
        term: 'Ausléiser',
        text: 'Wat d’Reegel ausléist. Am Moment ass dat den Duebelklick.',
      },
      {
        term: 'Gedréckt Tasten',
        text: 'D’Tasten, déi beim Duebelklick gedréckt musse sinn – genee dës: eng Reegel fir Shift+Duebelklick leeft net bei engem einfachen Duebelklick, an eng Reegel ouni Taste leeft net bei Shift+Duebelklick. ⌘ op macOS ass Ctrl op Windows a Linux. Ctrl op macOS mécht de Kontextmenü op a gëtt dofir net ugebueden. Op verschiddene Linux-Desktoppe réckelt Alt+Zéien d’Fënster; do kënnt Alt+Duebelklick vläicht net bei der App un.',
      },
      {
        term: 'Fichiersmuster',
        text: 'Gëtt mam Numm vum Fichier verglach: * steet fir all méiglechen Text, ? fir een Zeechen. Méi Musteren: *.js;*.mjs. Grouss- a Klengschreiwung ass egal.',
      },
      {
        term: 'Froen, ier et leeft',
        text: 'Weist fir d’éischt de Kommando an de Fichier. Enter heescht do Ofbriechen: e leeft nëmmen iwwer de roude Knapp.',
      },
      {
        term: 'An enger Terminalfënster ausféieren',
        text: 'Mécht Terminal (macOS), cmd (Windows) oder Ären Terminalprogramm (Linux; $TERMINAL geet vir) op. Dir gesitt d’Ausgab a kënnt op Froen äntweren; duerno bleift d’Fënster mat engem Prompt am Dossier vum Fichier op. Ouni dës Optioun leeft de Programm onsiichtbar, an et gëtt nëmme gemellt, wann en net starte konnt.',
      },
      {
        term: 'Kommando',
        text: 'Fir d’éischt de Programm, duerno seng Argumenter. De Programm ass en Numm, deen am PATH fonnt gëtt, oder e komplette Pad; ~ ass Ären Home-Dossier. Et leeft am Dossier vum Fichier.',
      },
    ],
    placeholdersHeading: 'Platzhalter',
    placeholdersIntro:
      'Fir de Fichier /home/marc/docs/report final.js mat /backup op der anerer Säit:',
    placeholders: [
      'Numm vum Fichier',
      'Komplette Pad',
      'Numm ouni Extensioun',
      'Extensioun ouni de Punkt',
      'Dossier vum Fichier',
      'Dossier vun der anerer Säit',
      'E Prozentzeechen',
    ],
    placeholdersNote: 'En Numm mat Espace bleift een Argument, e brauch also keng Gänseféisschen.',
    examplesHeading: 'Beispiller',
    examples: [
      'Féiert e Skript aus; mat enger Terminalfënster gesitt Dir, wat et ausgëtt.',
      'E fest Argument nom Fichier.',
      'Leet report final.mp3 nieft dem Fichier un.',
      'Kopéiert de Fichier op déi aner Säit.',
    ],
    limitsHeading: 'Grenzen',
    keysHeading: 'Gedréckt Tasten',
    keysExample:
      'Beispill: zwou Reegele fir *.js – Shift+Duebelklick féiert node %N an enger Terminalfënster aus, ⌘/Ctrl+Duebelklick féiert code %N aus. En Duebelklick ouni Tast huet keng Reegel a mécht de Fichier op wéi ëmmer.',
    keysNote:
      'E Klick mat ⌘/Ctrl oder Shift markéiert Fichieren. Wann eng Reegel den Duebelklick iwwerhëlt, ginn d’Markéierungen erëm esou gesat, wéi se virum éischte Klick waren – si kënne kuerz ze gesi sinn.',
    limits:
      'Kommandoe lafen net iwwer eng Shell, dofir ginn |, && an > als normalen Text weiderginn. Schreift dofir e klengt Skript a féiert dat aus. Duebel Gänseféisschen hale méi Wierder als een Argument zesummen. Op Windows kann en duebelt Gänseféisschen net un eng Terminalfënster weidergi ginn.',
  },
};
