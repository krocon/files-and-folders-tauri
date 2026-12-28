import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

const seconds = (ms: number) =>
  (ms / 1000).toLocaleString(localeFor('it'), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Ricerca: «${label}»`,
  headerTitle: 'Doppio clic: modifica la ricerca',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `in ${roots[0]}` : `in ${roots.length} cartelle`,
  hits: (n: number) => (n === 1 ? '1 risultato' : `${formatCount(n)} risultati`),
  searching: 'Ricerca…',
  scanned: (dirs: number, ms: number) =>
    `${formatCount(dirs)} ${dirs === 1 ? 'cartella' : 'cartelle'} · ${seconds(ms)} s`,
  truncated: (n: number) => `interrotta a ${formatCount(n)} risultati`,
  unreadable: (n: number) => (n === 1 ? '1 cartella non leggibile' : `${n} cartelle non leggibili`),
  cancelled: 'interrotta',
  stop: 'Interrompi',
  again: 'Cerca di nuovo',
  gotoFile: 'Vai al file',
  finished: (hits: number, unreadable: number) =>
    `Ricerca terminata: ${hits === 1 ? '1 risultato' : `${hits} risultati`}` +
    (unreadable > 0
      ? `, ${unreadable} ${unreadable === 1 ? 'cartella non leggibile' : 'cartelle non leggibili'}`
      : ''),
  failed: (msg: string) => `Ricerca non riuscita: ${msg}`,
  // find dialog
  title: 'Trova file',
  searchIn: 'Cerca in',
  currentFolder: 'Cartella attuale',
  markedFolders: (n: number) => (n === 1 ? '1 cartella selezionata' : `${n} cartelle selezionate`),
  name: 'Nome',
  namePlaceholder: '*.mp3;*.flac  (vuoto = tutti)',
  mode: 'Criterio',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Testo' } as Record<string, string>,
  template: 'Modello',
  templateNone: '– modello –',
  caseSensitive: 'Distingui maiuscole/minuscole',
  wholeName: 'Nome intero',
  kinds: 'Tipi',
  files: 'File',
  folders: 'Cartelle',
  links: 'Collegamenti',
  size: 'Dimensione',
  min: 'min',
  max: 'max',
  modified: 'Ultima modifica',
  anyTime: 'in qualsiasi momento',
  lastDays: 'negli ultimi',
  days: 'giorni',
  between: 'tra',
  and: 'e',
  content: 'Contiene il testo',
  contentPlaceholder: 'testo nel file (facoltativo)',
  maxFileSize: 'dimensione max. del file (MB)',
  hidden: 'Elementi nascosti',
  followLinks: 'Segui i collegamenti',
  depth: 'Profondità max.',
  depthPlaceholder: 'tutte',
  excludes: 'Escludi',
  maxHits: 'Max. risultati',
  newTab: 'Apri in una nuova scheda',
  saveTemplate: 'Salva come modello…',
  templateName: 'Nome del modello',
  deleteTemplate: (label: string) => `Elimina modello «${label}»`,
  templatesFull: (max: number) => `Al massimo ${max} modelli propri – eliminane prima uno.`,
  templateSaved: (label: string) => `Modello «${label}» salvato.`,
  recent: 'Ricerche recenti',
  find: 'Trova',
  cancel: 'Annulla',
  noFolder: 'Non c’è nessuna cartella in cui cercare.',
  tooManyTabs: 'Troppe schede aperte – chiudine prima alcune.',
  invalidNumber: 'Inserisci un numero.',
  tooLarge: (max: number) => `Al massimo ${formatCount(max)}.`,
  noKind: 'Scegli almeno un tipo.',
  // folder finder
  finderTitle: (root: string) => `Trova cartella – ${root}`,
  filter: 'Filtro',
  filterPlaceholder: 'digita per filtrare (approssimativo)',
  folderColumn: 'Cartella',
  open: 'Apri',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} ${all === 1 ? 'cartella' : 'cartelle'}`
      : `${formatCount(shown)} di ${formatCount(all)} cartelle`,
  depthAll: '∞',
  own: 'Personali',
  metaSection: 'Metadati (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operatore',
  metaValue: 'Valore',
  metaOperators: {
    exists: 'esiste',
    missing: 'manca',
    equals: 'è uguale a',
    contains: 'contiene',
    regex: 'corrisponde a (espressione regolare)',
    gt: 'maggiore di',
    lt: 'minore di',
    before: 'prima di',
    after: 'dopo',
  } as Record<string, string>,
  metaDatePlaceholder: 'AAAA-MM-GG',
  metaHelp: 'Solo i file possono corrispondere. Una riga senza tag non viene usata.',
  metaBlocked: 'Queste condizioni richiedono ExifTool. Installalo oppure rimuovile.',
  metaClear: 'Rimuovi condizioni',
  metaSeeSection: 'Vedi «Metadati (ExifTool)» più sopra.',
  metaProblems: {
    invalidKey: 'Inserisci un tag come Artist, EXIF:Model o @taken.',
    barredGroup: 'Questo gruppo non può essere usato in una condizione.',
    emptyValue: 'Inserisci un valore.',
    metaNumber: 'Inserisci un numero.',
    invalidDate: 'Inserisci una data valida nel formato AAAA-MM-GG.',
  },
  metaChecked: (n: number) =>
    n === 1 ? 'metadati verificati in 1 file' : `metadati verificati in ${formatCount(n)} file`,
  metaLimit: (max: number) =>
    `interrotta dopo la verifica dei metadati di ${formatCount(max)} file – restringi la ricerca`,
};
