import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? 'cartella' : 'cartelle');

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copia',
  move: 'Sposta',
  entries: (n: number) => (n === 1 ? '1 elemento' : `${n} elementi`),
  counting: 'conteggio…',
  counted: (files: number, folders: number, size: string) =>
    `${files} file, ${folders} ${dirs(folders)}, ${size}`,
  unreadable: (n: number) => ` (${n} non ${n === 1 ? 'leggibile' : 'leggibili'})`,
  to: 'Nella cartella',
  suggestions: 'Suggerimenti',
  newName: 'Nome nella cartella di destinazione',
  ifExists: 'Se un file esiste già',
  conflictDefaults: {
    ask: 'Chiedi',
    overwrite: 'Sovrascrivi',
    skip: 'Salta',
    overwriteIfNewer: 'Sovrascrivi se più recente',
    rename: 'Conserva entrambi (nuovo nome)',
  },
  background: 'Esegui in background (insieme ad altre attività)',
  sameNames: (names: readonly string[]) =>
    `Elementi di cartelle diverse hanno lo stesso nome (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – nella cartella di destinazione entrano in conflitto.`,
  sameNamesOverwrite:
    'Con «Sovrascrivi» un elemento successivo sostituisce senza chiedere uno precedente con lo stesso nome.',
  cancel: 'Annulla',
  ctrlEnter: 'Ctrl/⌘+Invio avvia · Esc annulla',
  targetIsFile: 'La destinazione è un file – scegli una cartella.',
  sameFolder:
    'La cartella di origine e quella di destinazione sono la stessa – scegli un’altra cartella o un nuovo nome.',
  sameFolderMulti:
    'La cartella di origine e quella di destinazione sono la stessa – scegli un’altra cartella.',
  emptyTarget: 'Inserisci una cartella di destinazione.',

  deleteTitle: 'Elimina',
  deletePermanentTitle: 'Elimina definitivamente',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Spostare 1 elemento nel Cestino?' : `Spostare ${n} elementi nel Cestino?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Eliminare definitivamente ${n === 1 ? '1 elemento' : `${num(n)} elementi`}${detail ? ` (${detail})` : ''}? L’operazione non può essere annullata.`,
  filesAndSize: (files: number, size: string) => `${num(files)} file, ${size}`,
  sizeUnknown: 'sconosciuta – conteggio non riuscito',
  noCountInArchive: 'non conteggiata all’interno degli archivi',
  trashHint: (n: number) =>
    n === 1 ? 'Puoi ripristinarlo dal Cestino.' : 'Puoi ripristinarli dal Cestino.',
  moreEntries: (n: number) => (n === 1 ? '… e 1 altro' : `… e altri ${n}`),
  deleteSize: 'Dimensione',
  sizeAtLeast: (size: string) => `almeno ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'elemento conteggiato' : 'elementi conteggiati'} finora – il conteggio continua, puoi eliminare comunque`,
  filesAndDirs: (files: number, folders: number) =>
    `${num(files)} file, ${num(folders)} ${dirs(folders)}`,
  toTrash: 'Sposta nel Cestino',
  deletePermanent: 'Elimina definitivamente',

  dangerTitle: 'Attenzione',
  danger: (d: Danger) =>
    d === 'root'
      ? 'radice di un’unità o di un volume'
      : d === 'home'
        ? 'la tua cartella home'
        : 'cartella di sistema',
  dangerConfirm: 'So cosa sto facendo – includi questi percorsi',

  mkdirTitle: 'Crea cartella',
  mkdirLabel: 'Nome della cartella',
  mkdirHelp: 'a/b/c crea cartelle annidate.',
  mkdirConfirm: 'Crea',
  createFileTitle: 'Crea file',
  createFileLabel: 'Nome del file',
  createFileConfirm: 'Crea',
  renameTitle: 'Rinomina',
  renameLabel: 'Nuovo nome',
  renameConfirm: 'Rinomina',
  renameAnyway: 'Rinomina comunque',
  currentName: 'Nome attuale',
  emptyName: 'Inserisci un nome.',

  nothingSelected:
    'Nessun elemento selezionato – seleziona degli elementi o posiziona il cursore su uno.',
  noFolder: 'Questo pannello non mostra una cartella.',
  oneEntry: 'Per rinominare serve esattamente un elemento.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 errore' : `${n} errori`} – dettagli in Attività.`,
  failed: (title: string, message: string) => `${title}: operazione non riuscita – ${message}`,
  otherPanel: 'Altro pannello',
  thisPanel: 'Questo pannello',
  tabGroup: 'Scheda',
  favouriteGroup: 'Preferito',
  recentGroup: 'Recente',
  /** Links (design 031 E8). */
  link: 'Crea collegamento',
  linkConfirm: 'Crea collegamento',
  linkName: 'Nome del collegamento',
  relative:
    'Collegamento relativo (resta valido se origine e collegamento vengono spostati insieme)',
  ifLinkExists: 'Se il nome esiste già',
  linkExists: {
    fail: 'Segnala un errore (non sostituire mai)',
    keepBoth: 'Conserva entrambi (nuovo nome)',
  },
  linkFromArchive:
    'Non è possibile creare collegamenti a elementi all’interno di un archivio – decomprimili prima.',
};
