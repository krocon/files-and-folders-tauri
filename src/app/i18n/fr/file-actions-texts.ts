import type { PartialTranslation } from '../../core/i18n/i18n';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';

/** Textes français des actions au double-clic (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Actions au double-clic',
  intro:
    'Ce qu’un double-clic sur un fichier correspondant fait au lieu de l’ouvrir – avec ou sans touches maintenues (Maj, ⌘/Ctrl, Alt). La première règle en partant du haut avec les mêmes touches et un motif correspondant s’applique. Rien ne passe par un shell – chaque mot de la commande est un argument. Elle s’exécute en arrière-plan, sauf si vous choisissez une fenêtre de terminal. Les règles correspondantes figurent aussi dans le menu contextuel du fichier (clic droit).',
  rules: 'Règles',
  noRules: 'Aucune règle pour l’instant – ajoutez-en une avec le bouton ci-dessous.',
  listHelp: 'Alt+↑/↓ déplace, Suppr retire.',
  add: 'Ajouter',
  remove: 'Retirer',
  moveUp: 'Monter',
  moveDown: 'Descendre',
  newPattern: '(aucun motif)',
  noSelection: 'Choisissez une règle à gauche ou ajoutez-en une.',
  trigger: 'Déclencheur',
  triggers: { doubleClick: 'Double-clic' },
  keysHeld: 'Touches maintenues (aucune cochée = sans touche)',
  modifierNames: {
    macos: { mod: 'Commande', alt: 'Option', shift: 'Maj' },
    other: { mod: '', alt: '', shift: '' },
  },
  ruleHeading: (keys, kind, pattern) =>
    `${keys ? `${keys} ` : ''}${kind} sur ${pattern || '(aucun motif)'}`,
  shadowed: 'Ne s’exécute jamais : la même règle est au-dessus.',
  shadowedHint:
    'Une règle au-dessus a le même déclencheur, les mêmes touches et le même motif, celle-ci ne s’exécute donc jamais. Modifiez les touches ou le motif, ou supprimez-la.',
  pattern: 'Motif de fichier',
  patternHelp:
    'Par exemple *.js – plusieurs séparés par ; ou des espaces, sans tenir compte de la casse.',
  confirm: 'Demander avant d’exécuter',
  terminal: 'Exécuter dans une fenêtre de terminal',
  command: 'Commande',
  commandHelp:
    'Par exemple node %N – s’exécute dans le dossier du fichier. %N ou %name nom du fichier · %P%N chemin complet · %O nom sans extension · %E extension · %T dossier de l’autre panneau · %% un signe pourcent. Les guillemets regroupent des mots.',
  problems: {
    trigger:
      'Ce déclencheur ou l’une de ses touches est inconnu dans cette version – choisissez à nouveau un déclencheur et les touches.',
    pattern: 'Le motif de fichier est vide.',
    program:
      'La commande doit commencer par un nom de programme ou un chemin absolu, sans marqueurs.',
    params_quote: 'Un guillemet dans la commande n’est pas fermé.',
    params_files: '%S doit être un mot à part entière.',
    too_long: 'La commande comporte trop de mots.',
  },
  fixProblems: 'Veuillez d’abord corriger les règles marquées.',
  help: 'Aide',
  cancel: 'Annuler',
  save: 'Enregistrer',
  saveFailed: (reason) => `Échec de l’enregistrement : ${reason}`,
  loadFailed: (reason) => `Impossible de charger les actions au double-clic : ${reason}`,
  confirmTitle: 'Exécuter la commande ?',
  confirmRun: 'Exécuter',
  started: (command, name) => `${command} lancé pour ${name}`,
  menuRun: (command) => `Exécuter : ${command}`,
  helpContent: {
    title: 'Aide : actions au double-clic',
    close: 'Fermer',
    howHeading: 'Comment ça marche',
    how: 'Un double-clic sur un fichier parcourt les règles depuis le haut. La première avec les mêmes touches maintenues et un motif correspondant exécute sa commande au lieu d’ouvrir le fichier. Si aucune ne correspond, le fichier s’ouvre normalement – même avec une touche maintenue. Les dossiers, archives, dossiers serveur et la vue des doublons ne sont jamais concernés, et Entrée ouvre toujours le fichier normalement.',
    fieldsHeading: 'Champs',
    fields: [
      {
        term: 'Déclencheur',
        text: 'Ce qui déclenche la règle. Pour l’instant, il s’agit du double-clic.',
      },
      {
        term: 'Touches maintenues',
        text: 'Les touches qui doivent être maintenues pendant le double-clic – exactement celles-ci : une règle pour Maj+double-clic ne se déclenche pas sur un simple double-clic, et une règle sans touche ne se déclenche pas sur Maj+double-clic. ⌘ sur macOS correspond à Ctrl sur Windows et Linux. Ctrl sur macOS ouvre le menu contextuel et n’est donc pas proposé. Certains bureaux Linux déplacent la fenêtre avec Alt+glisser ; là, Alt+double-clic peut ne pas parvenir à l’application.',
      },
      {
        term: 'Motif de fichier',
        text: 'Comparé au nom du fichier : * remplace n’importe quel texte, ? un caractère. Plusieurs motifs : *.js;*.mjs. La casse n’a pas d’importance.',
      },
      {
        term: 'Demander avant d’exécuter',
        text: 'Affiche d’abord la commande et le fichier. Entrée signifie Annuler : l’exécution ne se lance que par le bouton rouge.',
      },
      {
        term: 'Exécuter dans une fenêtre de terminal',
        text: 'Ouvre Terminal (macOS), cmd (Windows) ou votre terminal (Linux ; $TERMINAL est prioritaire). Vous voyez la sortie et pouvez répondre aux questions ; ensuite la fenêtre reste ouverte avec une invite dans le dossier du fichier. Sans cette option, le programme s’exécute de façon invisible et seul un échec au démarrage est signalé.',
      },
      {
        term: 'Commande',
        text: 'D’abord le programme, puis ses arguments. Le programme est un nom trouvé dans PATH ou un chemin complet ; ~ désigne votre dossier personnel. Il s’exécute dans le dossier du fichier.',
      },
    ],
    placeholdersHeading: 'Marqueurs',
    placeholdersIntro:
      'Pour le fichier /home/marc/docs/report final.js avec /backup dans l’autre panneau :',
    placeholders: [
      'Nom du fichier',
      'Chemin complet',
      'Nom sans extension',
      'Extension sans le point',
      'Dossier du fichier',
      'Dossier de l’autre panneau',
      'Un signe pourcent',
    ],
    placeholdersNote:
      'Un nom contenant des espaces reste un seul argument, il n’a donc pas besoin de guillemets.',
    examplesHeading: 'Exemples',
    examples: [
      'Exécute un script ; avec une fenêtre de terminal vous voyez ce qu’il affiche.',
      'Un argument fixe après le fichier.',
      'Crée report final.mp3 à côté du fichier.',
      'Copie le fichier dans l’autre panneau.',
    ],
    limitsHeading: 'Limites',
    keysHeading: 'Touches maintenues',
    keysExample:
      'Exemple : deux règles pour *.js – Maj+double-clic exécute node %N dans une fenêtre de terminal, ⌘/Ctrl+double-clic exécute code %N. Un double-clic sans touche n’a pas de règle et ouvre le fichier comme d’habitude.',
    keysNote:
      'Un clic avec ⌘/Ctrl ou Maj marque les fichiers. Lorsqu’une règle prend en charge le double-clic, les marques sont remises telles qu’avant le premier clic – elles peuvent apparaître un bref instant.',
    limits:
      'Les commandes ne passent pas par un shell, donc |, && et > sont transmis comme du texte brut. Pour cela, écrivez un petit script et exécutez-le. Les guillemets doubles regroupent plusieurs mots en un seul argument. Sous Windows, un guillemet double ne peut pas être transmis dans une fenêtre de terminal.',
  },
};
