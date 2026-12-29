import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { counted, files as countFiles, folders as countFolders, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Panoul stâng' : 'Panoul drept'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Cale, panoul stâng' : 'Cale, panoul drept',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'File, panoul stâng' : 'File, panoul drept',
  homeFolder: 'dosar personal',
  homeTitle: 'Acasă',
  favoriteAdd: 'Adaugă la favorite',
  favoriteRemove: 'Elimină din favorite',
  newTab: 'Duplică fila',
  closeTab: 'Închide fila',
  tabMenu: {
    reload: 'Reîncarcă',
    close: 'Închide fila',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Mută fila în panoul drept' : 'Mută fila în panoul stâng',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Duplică fila în panoul drept' : 'Duplică fila în panoul stâng',
    moveLeft: 'Mută fila la stânga',
    moveRight: 'Mută fila la dreapta',
    history: 'Istoric',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copiază' : 'Mută'} fila ${title} → ${side === 'left' ? 'stânga' : 'dreapta'}, poziția ${position}`,
    noTarget: (title: string) => `Fila ${title} – aici nu poate fi plasată`,
    lastTab: (isMac: boolean) =>
      `Ultima filă a unui panou rămâne – ${isMac ? '⌥' : 'Ctrl'}: o copiază`,
    full: 'Acel panou are deja numărul maxim de file',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copiază · Esc: anulează`,
  },
  splitter: 'Separatorul panourilor (dublu clic: 50 / 50)',
  dismiss: 'Închide',
  missing: {
    volume: (name: string) => `Unitatea „${name}” nu este conectată.`,
    network:
      'Dosarul nu a fost găsit pe unitatea de rețea – poate că este doar indisponibil momentan.',
    removeFavorite: 'Elimină din favorite',
    goTo: (name: string) => `Mergi la „${name}”`,
    retry: 'Reîncearcă',
  },
  sessionLoadFailed: 'Sesiunea salvată nu a putut fi încărcată.',
  sessionSaveFailed: 'Sesiunea nu a putut fi salvată:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Memoria dosarelor (folder-memory.json) nu era validă și a fost păstrată ca ${bad}; se începe cu una goală.`
      : 'Memoria dosarelor (folder-memory.json) nu era validă; se începe cu una goală, care nu se salvează în această sesiune.',
  folderMemoryUnreadable:
    'Memoria dosarelor (folder-memory.json) nu a putut fi citită; ea nu se salvează în această sesiune.',
  folderMemorySaveFailed: 'Memoria dosarelor nu a putut fi salvată:',
  folderReplaced: (from: string, to: string) =>
    `Dosarul nu mai există: ${from} – în schimb se afișează ${to}.`,
  comingIn: (prompt: string) => `Disponibil cu promptul ${prompt}`,
  loading: 'Se încarcă…',
  slowFolder: 'Dosarul răspunde lent…',
  cancelLoading: 'Anulează',
  cancelHint: 'Esc',
  openCancelled: 'Deschiderea dosarului a fost anulată.',
  retry: 'Reîncearcă',
  refreshing: 'se actualizează…',
  cachedAt: (at: Date) =>
    `starea de la ${at.toLocaleTimeString(localeFor('ro'), { hour: '2-digit', minute: '2-digit' })} · se verifică…`,
  cachedTitle: (at: Date) =>
    `Afișat din memorie (${at.toLocaleString(localeFor('ro'))}) – dosarul se citește din nou. Până atunci, ștergerea, mutarea și redenumirea așteaptă.`,
  cachedAnnounce: 'Afișat din memorie, dosarul se verifică.',
  unchecked: 'dosarul este încă în curs de verificare – încercați din nou peste câteva momente',
  unreadable: (n: number) => `${n} ${form(n, { one: 'necitibil', other: 'necitibile' })}`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'fără actualizare automată (unitate de rețea)'
      : 'fără actualizare automată',
  slowWatched: 'actualizare automată prin interogare periodică',
  watchHint: 'Reîncărcați cu acțiunea Reîncarcă (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Se calculează dimensiunea dosarului…'
      : `Se calculează dimensiunea pentru ${countFolders(n)}…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, { one: 'selectat, dar ascuns', other: 'selectate, dar ascunse' })} de filtru`,
  removing: 'Se elimină…',
  arriving: {
    row: 'Se descarcă – încă nu este un fișier',
    processing: 'Descărcat – se procesează…',
    of: (done: string, total: string) => `${done} din ${total}`,
    sofar: (done: string) => `${done} până acum`,
  },
  runProgramTitle: 'Rulați programul?',
  runProgramMessage: 'Acest fișier este un program. Rulați-l doar dacă aveți încredere în el.',
  runProgramConfirm: 'Rulează',
  pathInput: 'Mergi la calea',
  pathPlaceholder: 'Dosar sau fișier – un fișier se deschide (Shift+Enter: doar navigare)',
  pathFieldHint:
    'Enter: merge la dosar; la calea unui fișier deschide și fișierul, ca un dublu clic.\nShift+Enter: doar navigare, nu se deschide nimic.\nEsc: anulează.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Faceți clic pentru a introduce o cale (${shortcut})`
      : 'Faceți clic pentru a introduce o cale') + ' – calea unui fișier deschide fișierul',
  folderMenu: 'Dosare: acasă, unități, filele celuilalt panou, favorite, recente',
  showHidden: 'Afișează fișierele ascunse',
  filter: 'Filtru',
  filterPlaceholder: '*.txt -ciornă',
  quickSearch: {
    label: 'Căutare rapidă',
    placeholder: 'Căutare rapidă…',
    prevMatch: 'Potrivirea anterioară (↑)',
    nextMatch: 'Potrivirea următoare (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrează vizualizarea (Ctrl+S / ⌘S)' : 'Filtrează vizualizarea (Ctrl+S)',
    close: 'Închide căutarea rapidă (Esc)',
    noMatch: 'Nicio potrivire',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrează dosarele…',
  folderMenuNoMatch: 'Nicio potrivire',
  menuHome: 'Acasă',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Filele panoului stâng' : 'Filele panoului drept',
  menuFavorites: 'Favorite',
  menuRecent: 'Recente',
  menuConnected: 'conectat',
  menuUnreachable: 'inaccesibil',
  menuEmpty: '(nimic)',
  emptyFolder: 'Acest dosar este gol.',
  noHits: 'Niciun rezultat (încă).',
  marked: 'selectat, ',
  lossyName: 'Numele conține caractere nevalide – navigarea nu este încă posibilă',
  columns: {
    name: 'Nume',
    ext: 'Ext',
    size: 'Dimensiune',
    modified: 'Modificat',
    folder: 'Dosar',
    path: 'Cale',
    group: 'Grup',
    created: 'Creat',
    accessed: 'Accesat',
    attrs: 'Atr',
    type: 'Tip',
  },
  types: { folder: 'Dosar', link: 'Legătură', file: 'Fișier' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${counted('octet', 'octeți')(total, formatCount(total))}`,
  status: {
    in: 'în',
    files: (n: number) => countFiles(n),
    folders: (n: number) => countFolders(n),
  },
};
