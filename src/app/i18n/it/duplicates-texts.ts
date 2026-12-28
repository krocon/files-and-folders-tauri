import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Trova duplicati',
  searchIn: 'Cerca in',
  markedFolders: (n: number) => (n === 1 ? '1 cartella selezionata' : `${n} cartelle selezionate`),
  folders: (n: number) => (n === 1 ? '1 cartella' : `${n} cartelle`),
  compare: 'Uguale significa',
  compareContent: 'stesso contenuto (dimensione, poi SHA-256)',
  compareSize: 'solo stessa dimensione (veloce, solo un indizio)',
  sameName: 'e stesso nome',
  minSize: 'Ignora file più piccoli di',
  hidden: 'Elementi nascosti',
  excludes: 'Escludi',
  maxFiles: 'Max. file da confrontare',
  find: 'Trova',
  cancel: 'Annulla',
  invalidNumber: 'Inserisci un numero.',
  tooLarge: (max: number) => `Al massimo ${formatCount(max)}.`,
  noFolder: 'Non c’è nessuna cartella in cui cercare.',
  // result tab
  header: 'Duplicati',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'gruppo' : 'gruppi'}, ${formatCount(files)} file, ${redundant} superflui`,
  scanning: (files: number) => `scansione… ${formatCount(files)} file`,
  hashing: (done: string, total: string) => `confronto dei contenuti… ${done} di ${total}`,
  keep: 'Conserva:',
  keepNewest: 'più recente',
  keepOldest: 'meno recente',
  keepFirst: 'primo',
  keepTitle:
    'Seleziona tutti i file di ogni gruppo tranne uno – elimina quelli selezionati con F8 (Cestino)',
  groupColumn: 'Gruppo',
  sizeOnlyHeader:
    'solo stessa dimensione – contenuti non confrontati, nessun aiuto per scegliere cosa conservare',
  sizeOnlyDelete:
    'Questi file hanno solo la stessa dimensione – i loro contenuti non sono stati confrontati e potrebbero essere diversi.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'In 1 gruppo di duplicati sono selezionati tutti i file – non ne resterebbe nessuna copia.'
      : `In ${n} gruppi di duplicati sono selezionati tutti i file – non ne resterebbe nessuna copia.`,
  // design 042: modes, filter, rules
  mode: 'Trova',
  modeExact: 'duplicati esatti (stesso contenuto)',
  modeImages: 'immagini simili',
  modeComics: 'fumetti simili (.cbz, .cbr, .cb7)',
  names: 'Criteri per i nomi dei file',
  namesHint: 'ad es. *.jpg;*.png – vuoto = tutti',
  paranoid: 'confronta anche byte per byte (più lento)',
  similarity: 'Somiglianza',
  strict: 'rigorosa',
  loose: 'ampia',
  thresholdValue: (n: number) =>
    n === 1 ? 'può differire 1 bit su 64' : `possono differire ${n} bit su 64`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC e AVIF non sono supportati',
  ruleSet: 'Poi seleziona con',
  ruleSetHint: 'seleziona soltanto – non viene eliminato nulla prima della tua conferma',
  noRules: 'nessuna regola (non selezionare nulla)',
  builtIn: {
    copyNamesThenOldest: 'Elimina i file con un nome di copia, altrimenti conserva il meno recente',
    oldest: 'Conserva il meno recente',
    newest: 'Conserva il più recente',
    shortestPath: 'Conserva il percorso più breve',
    resolution: 'Conserva la risoluzione più alta, poi il file più grande',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'immagini simili' : mode === 'comics' ? 'fumetti simili' : 'esatti',
  toDelete: (files: number, bytes: string) =>
    files === 0 ? 'nessuna selezione' : `elimina ${formatCount(files)} file, ${bytes} liberati`,
  undecided: (n: number) =>
    n === 1 ? '1 gruppo non deciso' : `${formatCount(n)} gruppi non decisi`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 gruppo senza un file da conservare'
      : `${formatCount(n)} gruppi senza un file da conservare`,
  imaging: (done: number, total: number) =>
    `lettura delle immagini… ${formatCount(done)} di ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF ${n === 1 ? 'saltato' : 'saltati'}`,
  apply: 'Applica',
  applyTitle: 'Seleziona le copie secondo le regole scelte (sostituisce la selezione)',
  rulesButton: 'Regole…',
  deleteButton: 'Elimina…',
  deleteTitle: 'Elimina le copie selezionate – prima devi confermare (F8)',
  ruleSetLabel: 'Set di regole',
  replaceManual: 'Applicare le regole e sostituire la tua selezione?',
  // decisions (column and group view)
  decisionColumn: 'Decisione',
  decision: {
    keep: 'conserva',
    delete: 'elimina',
    same: 'stesso file',
    spare: 'collegamento fisico',
    undecided: 'non deciso',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Un altro nome (collegamento fisico) di un file di questo gruppo – lo stesso file, mai eliminato',
    spare:
      'Questo file ha altri nomi (collegamenti fisici) – eliminando questo non si libererebbe spazio',
    undecided: 'Nessuna regola ha distinto questi file – non è selezionato nulla',
  } as Record<string, string>,
  reasonManual: 'da te',
  reasonLinks: 'ha collegamenti fisici',
  sameFileNoMark:
    'Lo stesso file di un altro nel gruppo (collegamento fisico) – eliminarlo non libera spazio.',
  resolutionColumn: 'Pixel',
  pages: (n: number) => (n === 1 ? '1 pagina' : `${formatCount(n)} pagine`),
  distance: (n: number) =>
    n === 0 ? 'aspetto identico' : n === 1 ? '1 bit diverso' : `${n} bit diversi`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Gruppo ${formatCount(g)} di ${formatCount(n)}`,
  groupRegion: 'File del gruppo di duplicati sotto il cursore',
  keepThis: 'Conserva questo (Invio)',
  noGroup: 'Posiziona il cursore su un duplicato per vedere qui il suo gruppo.',
  // rules
  rule: {
    oldest: 'file meno recente (data di modifica)',
    newest: 'file più recente (data di modifica)',
    shortestName: 'nome più breve',
    longestName: 'nome più lungo',
    shortestPath: 'percorso più breve',
    longestPath: 'percorso più lungo',
    pathPattern: 'il percorso corrisponde a un criterio',
    inFolder: 'si trova in una cartella',
    noCopySuffix: 'nome senza «copia» (Kopie, copy, (1) …)',
    largerResolution: 'risoluzione più alta',
    largerFile: 'file più grande',
    firstFound: 'trovato per primo',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'meno recente',
    newest: 'più recente',
    shortestName: 'nome più breve',
    longestName: 'nome più lungo',
    shortestPath: 'percorso più breve',
    longestPath: 'percorso più lungo',
    pathPattern: 'criterio',
    inFolder: 'cartella',
    noCopySuffix: 'nessun nome di copia',
    largerResolution: 'risoluzione',
    largerFile: 'file più grande',
    firstFound: 'trovato per primo',
  } as Record<string, string>,
  preferKeep: 'conserva questi',
  preferDelete: 'elimina questi',
  glob: 'Glob',
  regex: 'Espressione regolare',
  caseSensitive: 'Distingui maiuscole/minuscole',
  pattern: 'Criterio',
  folder: 'Cartella',
  folderFromOther: 'Cartella dell’altro pannello',
  ruleErrors: {
    emptyPattern: 'Regola {n}: inserisci un criterio.',
    badRegex: 'Regola {n}: l’espressione regolare non è valida.',
    noFolder: 'Regola {n}: scegli una cartella.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'La regola {n} non è valida.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Quale file resta?',
  rulesIntro:
    'Le regole vengono applicate in ordine; decide la prima che distingue i file di un gruppo, le successive risolvono le parità. Se nessuna lo fa, nel gruppo non viene selezionato nulla.',
  addRule: 'Aggiungi regola',
  removeRule: 'Rimuovi',
  moveUp: 'Su',
  moveDown: 'Giù',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'gruppo deciso' : 'gruppi decisi'}, ${formatCount(undecided)} non ${undecided === 1 ? 'deciso' : 'decisi'}`,
  presetName: 'Salva come',
  save: 'Salva',
  deletePreset: 'Elimina set',
  applyAndClose: 'Applica',
  close: 'Chiudi',
  rulesList: 'Regole',
  // delete confirmation
  dedupeTitle: 'Elimina duplicati',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'copia' : 'copie'} da ${formatCount(groups)} ${groups === 1 ? 'gruppo' : 'gruppi'} · si liberano ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – qui non viene eliminato nulla`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Cosa succede alle copie',
  actionTrash: 'Sposta nel Cestino',
  actionPermanent: 'Elimina definitivamente',
  actionMove: 'Sposta in una cartella',
  moveTarget: (path: string) => `In: ${path}`,
  noMoveTarget: 'L’altro pannello non mostra una cartella.',
  verifyContent: 'Subito prima, ogni copia viene confrontata byte per byte con il file che resta.',
  verifyUnchanged:
    'Subito prima si verifica che ogni file sia invariato rispetto alla ricerca. File simili non sono uguali – guarda le immagini.',
  groupsTitle: 'Gruppi',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} di ${n}`,
  previous: 'Precedenti',
  next: 'Successivi',
  stays: 'resta',
  goes: 'eliminato',
  confirm: (n: number) => (n === 1 ? 'Elimina 1 copia' : `Elimina ${formatCount(n)} copie`),
  confirmMove: (n: number) => (n === 1 ? 'Sposta 1 copia' : `Sposta ${formatCount(n)} copie`),
  confirmPermanent: 'Eliminare davvero definitivamente?',
  nothingMarked: 'Nessuna copia selezionata – applica prima le regole o seleziona delle copie.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 file non è stato toccato' : `${formatCount(n)} file non sono stati toccati`} – vedi Attività.`,
};
