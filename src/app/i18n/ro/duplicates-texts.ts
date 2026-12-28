import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  counted,
  files as countFiles,
  folders,
  form,
  groups as countGroups,
  markedFolders,
} from './words';

const copies = counted('copie', 'copii');

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Caută duplicate',
  searchIn: 'Caută în',
  markedFolders: (n: number) => markedFolders(n),
  folders: (n: number) => folders(n),
  compare: 'Egal înseamnă',
  compareContent: 'același conținut (dimensiune, apoi SHA-256)',
  compareSize: 'doar aceeași dimensiune (rapid, doar orientativ)',
  sameName: 'și același nume',
  minSize: 'Ignoră fișierele mai mici de',
  hidden: 'Elemente ascunse',
  excludes: 'Exclude',
  maxFiles: 'Nr. max. de fișiere de comparat',
  find: 'Caută',
  cancel: 'Anulează',
  invalidNumber: 'Introduceți un număr.',
  tooLarge: (max: number) => `Cel mult ${formatCount(max)}.`,
  noFolder: 'Nu există niciun dosar în care să se caute.',
  header: 'Duplicate',
  summary: (groups: number, files: number, redundant: string) =>
    `${countGroups(groups, formatCount(groups))}, ${countFiles(files, formatCount(files))}, ${redundant} în plus`,
  scanning: (files: number) => `se scanează… ${countFiles(files, formatCount(files))}`,
  hashing: (done: string, total: string) => `se compară conținutul… ${done} din ${total}`,
  keep: 'Păstrează:',
  keepNewest: 'cel mai nou',
  keepOldest: 'cel mai vechi',
  keepFirst: 'primul',
  keepTitle:
    'Selectează toate fișierele din fiecare grup în afară de unul – ștergeți fișierele selectate cu F8 (coșul de gunoi)',
  groupColumn: 'Grup',
  sizeOnlyHeader:
    'doar aceeași dimensiune – conținutul nu a fost comparat, fără ajutor la păstrare',
  sizeOnlyDelete:
    'Aceste fișiere au doar aceeași dimensiune – conținutul lor nu a fost comparat și poate fi diferit.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Toate fișierele din 1 grup de duplicate sunt selectate – nu ar mai rămâne nicio copie.'
      : `Toate fișierele din ${countGroups(n)} de duplicate sunt selectate – nu ar mai rămâne nicio copie a lor.`,
  mode: 'Caută',
  modeExact: 'duplicate exacte (același conținut)',
  modeImages: 'imagini similare',
  modeComics: 'benzi desenate similare (.cbz, .cbr, .cb7)',
  names: 'Modele de nume de fișiere',
  namesHint: 'de ex. *.jpg;*.png – gol = toate',
  paranoid: 'compară și octet cu octet (mai lent)',
  similarity: 'Similaritate',
  strict: 'strictă',
  loose: 'permisivă',
  thresholdValue: (n: number) =>
    `${n} din 64 de biți ${form(n, { one: 'poate diferi', other: 'pot diferi' })}`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC și AVIF nu sunt acceptate',
  ruleSet: 'Apoi selectează cu',
  ruleSetHint: 'doar selectează – nimic nu se șterge înainte să confirmați',
  noRules: 'fără reguli (nu selectează nimic)',
  builtIn: {
    copyNamesThenOldest: 'Elimină fișierele cu nume de copie, altfel păstrează cel mai vechi',
    oldest: 'Păstrează cel mai vechi',
    newest: 'Păstrează cel mai nou',
    shortestPath: 'Păstrează calea cea mai scurtă',
    resolution: 'Păstrează cea mai mare rezoluție, apoi cel mai mare fișier',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'imagini similare'
      : mode === 'comics'
        ? 'benzi desenate similare'
        : 'exacte',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'nimic selectat'
      : `de șters ${countFiles(files, formatCount(files))}, se eliberează ${bytes}`,
  undecided: (n: number) => counted('grup nedecis', 'grupuri nedecise')(n, formatCount(n)),
  withoutKeep: (n: number) =>
    counted('grup fără un fișier de păstrat', 'grupuri fără un fișier de păstrat')(
      n,
      formatCount(n),
    ),
  imaging: (done: number, total: number) =>
    `se citesc imaginile… ${formatCount(done)} din ${formatCount(total)}`,
  unsupported: (n: number) =>
    `${formatCount(n)} HEIC/AVIF ${form(n, { one: 'omis', other: 'omise' })}`,
  apply: 'Aplică',
  applyTitle: 'Selectează copiile după regulile alese (înlocuiește selecția)',
  rulesButton: 'Reguli…',
  deleteButton: 'Șterge…',
  deleteTitle: 'Șterge copiile selectate – mai întâi confirmați (F8)',
  ruleSetLabel: 'Set de reguli',
  replaceManual: 'Aplicați regulile și înlocuiți selecția făcută de dvs.?',
  decisionColumn: 'Decizie',
  decision: {
    keep: 'păstrează',
    delete: 'șterge',
    same: 'același fișier',
    spare: 'legătură dură',
    undecided: 'nedecis',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Alt nume (legătură dură) al unui fișier din acest grup – același fișier, nu se șterge niciodată',
    spare:
      'Acest fișier are și alte nume (legături dure) – ștergerea acestuia nu ar elibera spațiu',
    undecided: 'Nicio regulă nu a deosebit aceste fișiere – nimic nu este selectat',
  } as Record<string, string>,
  reasonManual: 'de dvs.',
  reasonLinks: 'are legături dure',
  sameFileNoMark:
    'Același fișier ca un altul din grup (legătură dură) – ștergerea lui nu eliberează spațiu.',
  resolutionColumn: 'Pixeli',
  pages: (n: number) => counted('pagină', 'pagini')(n, formatCount(n)),
  distance: (n: number) =>
    n === 0 ? 'aspect identic' : `${counted('bit diferă', 'biți diferă')(n)}`,
  groupOf: (g: number, n: number) => `Grupul ${formatCount(g)} din ${formatCount(n)}`,
  groupRegion: 'Fișierele din grupul de duplicate de sub cursor',
  keepThis: 'Păstrează-l pe acesta (Enter)',
  noGroup: 'Puneți cursorul pe un duplicat pentru a-i vedea grupul aici.',
  rule: {
    oldest: 'cel mai vechi fișier (modificat)',
    newest: 'cel mai nou fișier (modificat)',
    shortestName: 'cel mai scurt nume',
    longestName: 'cel mai lung nume',
    shortestPath: 'cea mai scurtă cale',
    longestPath: 'cea mai lungă cale',
    pathPattern: 'calea se potrivește cu un model',
    inFolder: 'se află într-un dosar',
    noCopySuffix: 'nume fără „copie” (Kopie, copy, (1) …)',
    largerResolution: 'rezoluție mai mare',
    largerFile: 'fișier mai mare',
    firstFound: 'găsit primul',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'cel mai vechi',
    newest: 'cel mai nou',
    shortestName: 'cel mai scurt nume',
    longestName: 'cel mai lung nume',
    shortestPath: 'cea mai scurtă cale',
    longestPath: 'cea mai lungă cale',
    pathPattern: 'model',
    inFolder: 'dosar',
    noCopySuffix: 'fără nume de copie',
    largerResolution: 'rezoluție',
    largerFile: 'fișier mai mare',
    firstFound: 'găsit primul',
  } as Record<string, string>,
  preferKeep: 'păstrează-le pe acestea',
  preferDelete: 'șterge-le pe acestea',
  glob: 'Glob',
  regex: 'Expresie regulată',
  caseSensitive: 'Diferențiază majusculele',
  pattern: 'Model',
  folder: 'Dosar',
  folderFromOther: 'Dosarul din celălalt panou',
  ruleErrors: {
    emptyPattern: 'Regula {n}: introduceți un model.',
    badRegex: 'Regula {n}: expresia regulată nu este validă.',
    noFolder: 'Regula {n}: alegeți un dosar.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regula {n} nu este validă.').replace('{n}', String(n)),
  rulesTitle: 'Care fișier rămâne?',
  rulesIntro:
    'Regulile se aplică în ordine; decide prima care deosebește fișierele unui grup, iar următoarele rezolvă egalitățile. Dacă nu reușește niciuna, grupul rămâne neselectat.',
  addRule: 'Adaugă o regulă',
  removeRule: 'Elimină',
  moveUp: 'Sus',
  moveDown: 'Jos',
  rulesPreview: (decided: number, undecided: number) =>
    `${counted('grup decis', 'grupuri decise')(decided, formatCount(decided))}, ${formatCount(undecided)} ${form(undecided, { one: 'nedecis', other: 'nedecise' })}`,
  presetName: 'Salvează ca',
  save: 'Salvează',
  deletePreset: 'Șterge setul',
  applyAndClose: 'Aplică',
  close: 'Închide',
  rulesList: 'Reguli',
  dedupeTitle: 'Șterge duplicatele',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${copies(files, formatCount(files))} din ${countGroups(groups, formatCount(groups))} · se eliberează ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – de acolo nu se șterge nimic` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Ce se întâmplă cu copiile',
  actionTrash: 'În coșul de gunoi',
  actionPermanent: 'Șterge definitiv',
  actionMove: 'Mută într-un dosar',
  moveTarget: (path: string) => `În: ${path}`,
  noMoveTarget: 'Celălalt panou nu afișează niciun dosar.',
  verifyContent:
    'Chiar înainte, fiecare copie este comparată octet cu octet cu fișierul care rămâne.',
  verifyUnchanged:
    'Chiar înainte, se verifică dacă fiecare fișier a rămas neschimbat de la căutare. Fișierele similare nu sunt identice – priviți imaginile.',
  groupsTitle: 'Grupuri',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} din ${n}`,
  previous: 'Înapoi',
  next: 'Înainte',
  stays: 'rămâne',
  goes: 'se elimină',
  confirm: (n: number) => `Șterge ${copies(n, formatCount(n))}`,
  confirmMove: (n: number) => `Mută ${copies(n, formatCount(n))}`,
  confirmPermanent: 'Sigur ștergeți definitiv?',
  nothingMarked: 'Nicio copie nu este selectată – aplicați mai întâi reguli sau selectați copii.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${countFiles(n, formatCount(n))} ${form(n, { one: 'a rămas neatins', other: 'au rămas neatinse' })} – vedeți Activități.`,
};
