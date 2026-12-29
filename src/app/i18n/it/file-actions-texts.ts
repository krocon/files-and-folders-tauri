import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Azioni al doppio clic',
  intro:
    'Cosa fa un doppio clic su un file corrispondente invece di aprirlo – con o senza tasti premuti (Shift, ⌘/Ctrl, Alt). Vale la prima regola dall’alto con gli stessi tasti e un criterio corrispondente. Nulla passa per una shell – ogni parola del comando è un argomento. Il comando viene eseguito in background, a meno che tu non scelga una finestra di terminale. Le regole corrispondenti si trovano anche nel menu contestuale del file (clic destro).',
  rules: 'Regole',
  noRules: 'Ancora nessuna regola – aggiungine una con il pulsante qui sotto.',
  listHelp: 'Alt+↑/↓ sposta, Canc rimuove.',
  add: 'Aggiungi',
  remove: 'Rimuovi',
  moveUp: 'Su',
  moveDown: 'Giù',
  newPattern: '(nessun criterio)',
  noSelection: 'Scegli una regola a sinistra o aggiungine una.',
  trigger: 'Evento',
  triggers: { doubleClick: 'Doppio clic' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Tasti premuti (nessuna spunta = senza tasto)',
  modifierNames: {
    macos: { mod: 'Comando', alt: 'Opzione', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} su ${pattern || '(nessun criterio)'}`,
  shadowed: 'Mai eseguita: più in alto c’è la stessa regola.',
  shadowedHint:
    'Una regola più in alto ha lo stesso evento, gli stessi tasti e lo stesso criterio, quindi questa non viene mai eseguita. Cambia i tasti o il criterio, oppure rimuovila.',
  pattern: 'Criterio file',
  patternHelp:
    'Per esempio *.js – più criteri separati da ; o spazi, senza distinzione tra maiuscole e minuscole.',
  confirm: 'Chiedi prima di eseguire',
  terminal: 'Esegui in una finestra di terminale',
  command: 'Comando',
  commandHelp:
    'Per esempio node %N – viene eseguito nella cartella del file. %N o %name nome del file · %P%N percorso completo · %O nome senza estensione · %E estensione · %T cartella dell’altro pannello · %% un segno di percentuale. Le virgolette raggruppano parole.',
  problems: {
    trigger:
      'Questo evento o uno dei suoi tasti è sconosciuto a questa versione – scegli di nuovo un evento e i tasti.',
    pattern: 'Il criterio file è vuoto.',
    program:
      'Il comando deve iniziare con il nome di un programma o un percorso assoluto, senza segnaposto.',
    params_quote: 'Nel comando ci sono virgolette non chiuse.',
    params_files: '%S deve essere una parola a sé.',
    too_long: 'Il comando ha troppe parole.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Correggi prima le regole evidenziate.',
  help: 'Aiuto',
  cancel: 'Annulla',
  save: 'Salva',
  saveFailed: (reason: string) => `Salvataggio non riuscito: ${reason}`,
  loadFailed: (reason: string) => `Impossibile caricare le azioni al doppio clic: ${reason}`,
  confirmTitle: 'Eseguire il comando?',
  confirmRun: 'Esegui',
  started: (command: string, name: string) => `${command} avviato per ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Esegui: ${command}`,
  helpContent: {
    title: 'Aiuto: azioni al doppio clic',
    close: 'Chiudi',
    howHeading: 'Come funziona',
    how: 'Un doppio clic su un file scorre le regole dall’alto. La prima con gli stessi tasti premuti e un criterio corrispondente esegue il suo comando invece di aprire il file. Se nessuna corrisponde, il file si apre come al solito – anche con un tasto premuto. Cartelle, archivi, cartelle su server e la vista dei duplicati non sono mai interessati, e Invio apre sempre il file normalmente.',
    fieldsHeading: 'Campi',
    fields: [
      {
        term: 'Evento',
        text: 'Ciò che fa scattare la regola. Per ora è il doppio clic.',
      },
      {
        term: 'Tasti premuti',
        text: 'I tasti da tenere premuti durante il doppio clic – esattamente questi: una regola per Shift+doppio clic non scatta con un semplice doppio clic, e una regola senza tasti non scatta con Shift+doppio clic. ⌘ su macOS corrisponde a Ctrl su Windows e Linux. Ctrl su macOS apre il menu contestuale e quindi non è disponibile. Alcuni desktop Linux spostano la finestra con Alt+trascinamento; lì Alt+doppio clic potrebbe non arrivare all’app.',
      },
      {
        term: 'Criterio file',
        text: 'Viene confrontato con il nome del file: * sta per qualsiasi testo, ? per un carattere. Più criteri: *.js;*.mjs. Maiuscole e minuscole non contano.',
      },
      {
        term: 'Chiedi prima di eseguire',
        text: 'Mostra prima il comando e il file. Lì Invio significa Annulla: il comando viene eseguito solo con il pulsante rosso.',
      },
      {
        term: 'Esegui in una finestra di terminale',
        text: 'Apre Terminale (macOS), cmd (Windows) o il tuo programma di terminale (Linux; $TERMINAL ha la precedenza). Vedi l’output e puoi rispondere alle domande; poi la finestra resta aperta con un prompt nella cartella del file. Senza questa opzione il programma viene eseguito in modo invisibile e viene segnalato solo un avvio non riuscito.',
      },
      {
        term: 'Comando',
        text: 'Prima il programma, poi i suoi argomenti. Il programma è un nome che si trova nel PATH o un percorso completo; ~ è la tua cartella home. Viene eseguito nella cartella del file.',
      },
    ],
    placeholdersHeading: 'Segnaposto',
    placeholdersIntro:
      'Per il file /home/marc/docs/report final.js con /backup nell’altro pannello:',
    placeholders: [
      'Nome del file',
      'Percorso completo',
      'Nome senza estensione',
      'Estensione senza il punto',
      'Cartella del file',
      'Cartella dell’altro pannello',
      'Un segno di percentuale',
    ],
    placeholdersNote: 'Un nome con spazi resta un solo argomento, quindi non servono virgolette.',
    examplesHeading: 'Esempi',
    examples: [
      'Esegue uno script; con una finestra di terminale vedi cosa stampa.',
      'Un argomento fisso dopo il file.',
      'Crea report final.mp3 accanto al file.',
      'Copia il file nell’altro pannello.',
    ],
    limitsHeading: 'Limiti',
    keysHeading: 'Tasti premuti',
    keysExample:
      'Esempio: due regole per *.js – Shift+doppio clic esegue node %N in una finestra di terminale, ⌘/Ctrl+doppio clic esegue code %N. Un doppio clic senza tasto non ha una regola e apre il file come al solito.',
    keysNote:
      'Un clic con ⌘/Ctrl o Shift seleziona file. Quando una regola intercetta il doppio clic, la selezione viene ripristinata com’era prima del primo clic – può comparire per un istante.',
    limits:
      'I comandi non passano per una shell, quindi |, && e > vengono trasmessi come semplice testo. Per questi scrivi un piccolo script ed esegui lo script. Le virgolette doppie raggruppano più parole in un solo argomento. Su Windows, in una finestra di terminale non è possibile trasmettere le virgolette doppie.',
  },
};
