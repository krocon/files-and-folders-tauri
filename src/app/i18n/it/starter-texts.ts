import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menu Avvio',
  title: 'Modifica menu Avvio',
  intro:
    'Il tuo menu di avvio rapido (menu Avvio, Alt+S): programmi e script con parametri, cartelle da raggiungere, sottomenu. Nulla passa per una shell – ogni parola dei parametri è un argomento.',
  entries: 'Voci',
  noEntries: 'Ancora nessuna voce – aggiungine una con i pulsanti qui sotto.',
  listHelp: 'Alt+↑/↓ sposta, Alt+→/← dentro / fuori dal sottomenu precedente, Canc rimuove.',
  kinds: {
    program: 'Programma',
    folder: 'Cartella',
    submenu: 'Sottomenu',
    separator: 'Separatore',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Cartella',
  addSubmenu: 'Sottomenu',
  addSeparator: 'Separatore',
  addCurrentFolder: 'Cartella attuale',
  addCursorFile: 'File sotto il cursore',
  addGroup: 'Aggiungi',
  arrangeGroup: 'Disponi',
  moveUp: 'Su',
  moveDown: 'Giù',
  indent: 'Nel sottomenu',
  outdent: 'Fuori dal sottomenu',
  remove: 'Rimuovi',
  details: 'Voce',
  noSelection: 'Scegli una voce a sinistra o aggiungine una.',
  label: 'Titolo',
  program: 'Comando (programma o script)',
  programHelp:
    'Il nome di un programma che si trova nel PATH (code, notepad.exe) o un percorso assoluto; ~ è la tua cartella home. Su macOS anche una .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N file sotto il cursore (percorso completo) · %N il suo nome · %O nome senza estensione · %E estensione · %P / %T cartella del pannello attivo / dell’altro pannello · %S tutti gli elementi selezionati · %% un segno di percentuale. Le virgolette raggruppano parole.',
  workingDir: 'Cartella iniziale',
  workingDirHelp: 'Vuoto = cartella del pannello attivo. Sono consentiti %P, %T e ~.',
  terminal: 'Esegui in una finestra di terminale',
  terminalHelp: 'Mostra l’output; poi la finestra resta aperta.',
  folder: 'Cartella',
  folderHelp: 'Percorso assoluto o ~/… – il pannello attivo ci va.',
  shortcut: 'Scorciatoia',
  shortcutHelp:
    'Facoltativa, nella notazione della mappa dei tasti, come Alt+Shift+1 o Mod+Shift+E.',
  shortcutInvalid: 'Non è una scorciatoia valida.',
  shortcutTaken: (owner: string) => `Già usata da «${owner}».`,
  separatorInfo: 'Una linea di separazione tra le voci.',
  submenuInfo: 'Le voci sottostanti con un rientro maggiore appartengono a questo sottomenu.',
  newProgram: 'Nuovo programma',
  newFolder: 'Nuova cartella',
  newSubmenu: 'Nuovo sottomenu',
  problems: {
    label: 'Il titolo è vuoto.',
    program:
      'Il comando deve essere il nome di un programma o un percorso assoluto, senza segnaposto.',
    folder: 'La cartella deve essere un percorso assoluto (o iniziare con ~).',
    params_quote: 'Nei parametri ci sono virgolette non chiuse.',
    params_files: '%S deve essere una parola a sé tra i parametri.',
    working_dir: 'La cartella iniziale deve essere assoluta (o iniziare con %P, %T o ~).',
    too_deep: 'Troppi sottomenu annidati.',
    too_long: 'Troppi parametri.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1 ? '1 voce va corretta prima di salvare.' : `${n} voci vanno corrette prima di salvare.`,
  file: (path: string) => `Salvato in ${path}`,
  cancel: 'Annulla',
  save: 'Salva',
  saveFailed: (reason: string) => `Salvataggio non riuscito: ${reason}`,
  loadFailed: (reason: string) => `Impossibile caricare il menu Avvio: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} avviato` : `${label} avviato ${n} volte`,
  noFolder: 'Nel pannello attivo non c’è una cartella.',
  tooMany: (max: number) => `Al massimo ${max} voci.`,
};
