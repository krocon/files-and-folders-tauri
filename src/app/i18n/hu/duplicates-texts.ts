import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Duplikátumok keresése',
  searchIn: 'Keresés helye',
  markedFolders: (n: number) => `${n} kijelölt mappa`,
  folders: (n: number) => `${n} mappa`,
  compare: 'Azonosnak számít',
  compareContent: 'azonos tartalom (méret, majd SHA-256)',
  compareSize: 'csak azonos méret (gyors, csupán támpont)',
  sameName: 'és azonos név',
  minSize: 'Ennél kisebb fájlok kihagyása',
  hidden: 'Rejtett elemek',
  excludes: 'Kizárás',
  maxFiles: 'Összehasonlítandó fájlok max. száma',
  find: 'Keresés',
  cancel: 'Mégse',
  invalidNumber: 'Adjon meg egy számot.',
  tooLarge: (max: number) => `Legfeljebb ${formatCount(max)}.`,
  noFolder: 'Nincs mappa, amelyben keresni lehetne.',
  header: 'Duplikátumok',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} csoport, ${formatCount(files)} fájl, ${redundant} fölösleges`,
  scanning: (files: number) => `átvizsgálás… ${formatCount(files)} fájl`,
  hashing: (done: string, total: string) => `tartalom összehasonlítása… ${done} / ${total}`,
  keep: 'Megtartás:',
  keepNewest: 'legújabb',
  keepOldest: 'legrégebbi',
  keepFirst: 'első',
  keepTitle:
    'Minden csoportban egy kivételével az összes fájlt kijelöli – a kijelöltek az F8 billentyűvel törölhetők (Kuka)',
  groupColumn: 'Csoport',
  sizeOnlyHeader:
    'csak azonos méret – a tartalom nincs összehasonlítva, a megtartási segédgombok nem érhetők el',
  sizeOnlyDelete:
    'Ezeknek a fájloknak csak a mérete azonos – a tartalmuk nem lett összehasonlítva, könnyen eltérhetnek egymástól.',
  wholeGroups: (n: number) =>
    n === 1
      ? '1 duplikátumcsoport minden fájlja ki van jelölve – egyetlen példány sem maradna belőle.'
      : `${n} duplikátumcsoport minden fájlja ki van jelölve – egyetlen példány sem maradna belőlük.`,
  mode: 'Keresés tárgya',
  modeExact: 'pontos duplikátumok (azonos tartalom)',
  modeImages: 'hasonló képek',
  modeComics: 'hasonló képregények (.cbz, .cbr, .cb7)',
  names: 'Fájlnévminták',
  namesHint: 'pl. *.jpg;*.png – üres = mind',
  paranoid: 'bájtonkénti összehasonlítás is (lassabb)',
  similarity: 'Hasonlóság',
  strict: 'szigorú',
  loose: 'laza',
  thresholdValue: (n: number) => `64 bitből ${n} térhet el`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – a HEIC és az AVIF nem támogatott',
  ruleSet: 'Ezután kijelölés ezzel',
  ruleSetHint: 'csak kijelöl – a megerősítése előtt semmi sem törlődik',
  noRules: 'nincsenek szabályok (nincs kijelölés)',
  builtIn: {
    copyNamesThenOldest: 'Másolatnevűek törlése, egyébként a legrégebbi megtartása',
    oldest: 'A legrégebbi megtartása',
    newest: 'A legújabb megtartása',
    shortestPath: 'A legrövidebb útvonal megtartása',
    resolution: 'A legnagyobb felbontás, majd a legnagyobb fájl megtartása',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'hasonló képek'
      : mode === 'comics'
        ? 'hasonló képregények'
        : 'pontos',
  toDelete: (files: number, bytes: string) =>
    files === 0 ? 'nincs kijelölés' : `törlés: ${formatCount(files)} fájl, felszabadul: ${bytes}`,
  undecided: (n: number) => `${formatCount(n)} csoport eldöntetlen`,
  withoutKeep: (n: number) => `${formatCount(n)} csoport megtartandó fájl nélkül`,
  imaging: (done: number, total: number) =>
    `képek beolvasása… ${formatCount(done)} / ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF kihagyva`,
  apply: 'Alkalmazás',
  applyTitle: 'A példányok kijelölése a választott szabályok szerint (felülírja a kijelölést)',
  rulesButton: 'Szabályok…',
  deleteButton: 'Törlés…',
  deleteTitle: 'A kijelölt példányok törlése – előbb megerősítést kér (F8)',
  ruleSetLabel: 'Szabálykészlet',
  replaceManual: 'Alkalmazza a szabályokat, és lecseréli a saját kijelölését?',
  decisionColumn: 'Döntés',
  decision: {
    keep: 'marad',
    delete: 'törlődik',
    same: 'ugyanaz a fájl',
    spare: 'hard link',
    undecided: 'eldöntetlen',
  } as Record<string, string>,
  decisionTitle: {
    same: 'A csoport egyik fájljának másik neve (hard link) – ugyanaz a fájl, soha nem törlődik',
    spare:
      'Ennek a fájlnak más nevei is vannak (hard linkek) – a törlésével nem szabadulna fel hely',
    undecided: 'Egyik szabály sem tett különbséget a fájlok között – semmi sincs kijelölve',
  } as Record<string, string>,
  reasonManual: 'Ön döntött',
  reasonLinks: 'vannak hard linkjei',
  sameFileNoMark:
    'Ugyanaz a fájl, mint a csoport egy másik eleme (hard link) – a törlésével nem szabadul fel hely.',
  resolutionColumn: 'Képpont',
  pages: (n: number) => `${formatCount(n)} oldal`,
  distance: (n: number) => (n === 0 ? 'azonos megjelenés' : `${n} bit eltérés`),
  groupOf: (g: number, n: number) => `Csoport: ${formatCount(g)} / ${formatCount(n)}`,
  groupRegion: 'A kurzornál lévő duplikátumcsoport fájljai',
  keepThis: 'Ennek a megtartása (Enter)',
  noGroup: 'Vigye a kurzort egy duplikátumra, és itt megjelenik a csoportja.',
  rule: {
    oldest: 'legrégebbi fájl (módosítás)',
    newest: 'legújabb fájl (módosítás)',
    shortestName: 'legrövidebb név',
    longestName: 'leghosszabb név',
    shortestPath: 'legrövidebb útvonal',
    longestPath: 'leghosszabb útvonal',
    pathPattern: 'az útvonal illeszkedik egy mintára',
    inFolder: 'egy adott mappában van',
    noCopySuffix: 'a névben nincs másolatra utaló jelölés (Kopie, copy, (1) …)',
    largerResolution: 'nagyobb felbontás',
    largerFile: 'nagyobb fájl',
    firstFound: 'elsőként megtalált',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'legrégebbi',
    newest: 'legújabb',
    shortestName: 'legrövidebb név',
    longestName: 'leghosszabb név',
    shortestPath: 'legrövidebb útvonal',
    longestPath: 'leghosszabb útvonal',
    pathPattern: 'minta',
    inFolder: 'mappa',
    noCopySuffix: 'nem másolatnév',
    largerResolution: 'felbontás',
    largerFile: 'nagyobb fájl',
    firstFound: 'első találat',
  } as Record<string, string>,
  preferKeep: 'ezek megtartása',
  preferDelete: 'ezek törlése',
  glob: 'Glob',
  regex: 'Reguláris kifejezés',
  caseSensitive: 'Kis- és nagybetűk megkülönböztetése',
  pattern: 'Minta',
  folder: 'Mappa',
  folderFromOther: 'A másik panel mappája',
  ruleErrors: {
    emptyPattern: '{n}. szabály: adjon meg egy mintát.',
    badRegex: '{n}. szabály: a reguláris kifejezés érvénytelen.',
    noFolder: '{n}. szabály: válasszon egy mappát.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? '{n}. szabály: érvénytelen.').replace('{n}', String(n)),
  rulesTitle: 'Melyik fájl maradjon?',
  rulesIntro:
    'A szabályok sorrendben futnak le; az első dönt, amelyik különbséget tesz egy csoport fájljai között, a továbbiak a döntetleneket oldják fel. Ha egyik sem dönt, a csoportban nem lesz kijelölés.',
  addRule: 'Szabály hozzáadása',
  removeRule: 'Eltávolítás',
  moveUp: 'Fel',
  moveDown: 'Le',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} csoport eldöntve, ${formatCount(undecided)} eldöntetlen`,
  presetName: 'Mentés másként',
  save: 'Mentés',
  deletePreset: 'Készlet törlése',
  applyAndClose: 'Alkalmazás',
  close: 'Bezárás',
  rulesList: 'Szabályok',
  dedupeTitle: 'Duplikátumok törlése',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} példány, ${formatCount(groups)} csoport · felszabadul: ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ezekből semmi sem törlődik` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Mi történjen a példányokkal',
  actionTrash: 'A Kukába',
  actionPermanent: 'Végleges törlés',
  actionMove: 'Áthelyezés egy mappába',
  moveTarget: (path: string) => `Ide: ${path}`,
  noMoveTarget: 'A másik panel nem mutat mappát.',
  verifyContent:
    'Közvetlenül előtte minden példányt bájtról bájtra összehasonlít a megmaradó fájllal.',
  verifyUnchanged:
    'Közvetlenül előtte minden fájlnál ellenőrzi, hogy a keresés óta nem változott-e. A hasonló fájlok nem azonosak – nézze meg a képeket.',
  groupsTitle: 'Csoportok',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} / ${n}`,
  previous: 'Előző',
  next: 'Következő',
  stays: 'marad',
  goes: 'törlődik',
  confirm: (n: number) => `${formatCount(n)} példány törlése`,
  confirmMove: (n: number) => `${formatCount(n)} példány áthelyezése`,
  confirmPermanent: 'Valóban véglegesen törli?',
  nothingMarked:
    'Nincs kijelölt példány – előbb alkalmazza a szabályokat, vagy jelöljön ki példányokat.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} fájl érintetlen maradt – lásd: Feladatok.`,
};
