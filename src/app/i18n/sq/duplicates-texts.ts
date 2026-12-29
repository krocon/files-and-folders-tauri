import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'skedar' : 'skedarë'}`;

const groups = (n: number) => `${formatCount(n)} ${n === 1 ? 'grup' : 'grupe'}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Gjej dublikatat',
  searchIn: 'Kërko në',
  markedFolders: (n: number) => (n === 1 ? '1 dosje e shënuar' : `${n} dosje të shënuara`),
  folders: (n: number) => `${n} dosje`,
  compare: 'Të njëjtë do të thotë',
  compareContent: 'e njëjta përmbajtje (madhësia, pastaj SHA-256)',
  compareSize: 'vetëm e njëjta madhësi (shpejt, vetëm një shenjë)',
  sameName: 'dhe i njëjti emër',
  minSize: 'Shpërfill skedarët më të vegjël se',
  hidden: 'Elementet e fshehura',
  excludes: 'Përjashto',
  maxFiles: 'Maks. i skedarëve për krahasim',
  find: 'Gjej',
  cancel: 'Anulo',
  invalidNumber: 'Shkruani një numër.',
  tooLarge: (max: number) => `Të shumtën ${formatCount(max)}.`,
  noFolder: 'Nuk ka dosje ku të kërkohet.',
  header: 'Dublikatat',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g)}, ${files(f)}, ${redundant} të tepërta`,
  scanning: (f: number) => `po skanohet… ${files(f)}`,
  hashing: (done: string, total: string) => `po krahasohen përmbajtjet… ${done} nga ${total}`,
  keep: 'Mbaj:',
  keepNewest: 'më të riun',
  keepOldest: 'më të vjetrin',
  keepFirst: 'të parin',
  keepTitle:
    'Shënon të gjithë skedarët e çdo grupi përveç njërit – F8 i fshin të shënuarit (në kosh)',
  groupColumn: 'Grupi',
  sizeOnlyHeader:
    'vetëm e njëjta madhësi – përmbajtjet nuk u krahasuan, pa ndihmë për zgjedhjen e skedarit që mbahet',
  sizeOnlyDelete:
    'Këta skedarë kanë vetëm të njëjtën madhësi – përmbajtjet e tyre nuk u krahasuan dhe mund të jenë krejt të ndryshme.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Të gjithë skedarët e 1 grupi dublikatash janë të shënuar – prej tij nuk do të mbetej asnjë kopje.'
      : `Të gjithë skedarët e ${n} grupeve me dublikata janë të shënuar – prej tyre nuk do të mbetej asnjë kopje.`,
  mode: 'Gjej',
  modeExact: 'dublikata të sakta (e njëjta përmbajtje)',
  modeImages: 'imazhe të ngjashme',
  modeComics: 'komikse të ngjashme (.cbz, .cbr, .cb7)',
  names: 'Modele emrash skedarësh',
  namesHint: 'p.sh. *.jpg;*.png – bosh = të gjithë',
  paranoid: 'krahaso edhe bajt për bajt (më ngadalë)',
  similarity: 'Ngjashmëria',
  strict: 'e rreptë',
  loose: 'e lirshme',
  thresholdValue: (n: number) =>
    n === 1 ? '1 nga 64 bite mund të ndryshojë' : `${n} nga 64 bite mund të ndryshojnë`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC dhe AVIF nuk mbështeten',
  ruleSet: 'Pastaj shëno me',
  ruleSetHint: 'vetëm shënon – asnjë fshirje para se ta konfirmoni',
  noRules: 'pa rregulla (mos shëno asgjë)',
  builtIn: {
    copyNamesThenOldest: 'Hiqen skedarët me emër kopjeje, përndryshe mbaj më të vjetrin',
    oldest: 'Mbaj më të vjetrin',
    newest: 'Mbaj më të riun',
    shortestPath: 'Mbaj shtegun më të shkurtër',
    resolution: 'Mbaj rezolucionin më të lartë, pastaj skedarin më të madh',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'imazhe të ngjashme'
      : mode === 'comics'
        ? 'komikse të ngjashme'
        : 'të sakta',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'asgjë e shënuar' : `fshi ${files(f)}, lirohen ${bytes}`,
  undecided: (n: number) =>
    n === 1 ? '1 grup i pavendosur' : `${formatCount(n)} grupe të pavendosura`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 grup pa skedar për t’u mbajtur'
      : `${formatCount(n)} grupe pa skedar për t’u mbajtur`,
  imaging: (done: number, total: number) =>
    `po lexohen imazhet… ${formatCount(done)} nga ${formatCount(total)}`,
  unsupported: (n: number) =>
    n === 1 ? '1 HEIC/AVIF u kapërcye' : `${formatCount(n)} HEIC/AVIF u kapërcyen`,
  apply: 'Zbato',
  applyTitle: 'Shëno kopjet sipas rregullave të zgjedhura (zëvendëson shënimet)',
  rulesButton: 'Rregullat…',
  deleteButton: 'Fshi…',
  deleteTitle: 'Fshi kopjet e shënuara – më parë kërkohet konfirmimi juaj (F8)',
  ruleSetLabel: 'Grupi i rregullave',
  replaceManual: 'Të zbatohen rregullat dhe të zëvendësohen shënimet tuaja?',
  decisionColumn: 'Vendimi',
  decision: {
    keep: 'mbaj',
    delete: 'fshi',
    same: 'i njëjti skedar',
    spare: 'lidhje e fortë',
    undecided: 'pa vendosur',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Një emër tjetër (lidhje e fortë, hard link) i një skedari në këtë grup – i njëjti skedar, programi nuk e fshin kurrë',
    spare:
      'Ky skedar ka emra të tjerë (lidhje të forta, hard links) – fshirja e këtij nuk do të lironte hapësirë',
    undecided: 'Asnjë rregull nuk i dalloi këta skedarë – asgjë nuk është shënuar',
  } as Record<string, string>,
  reasonManual: 'nga ju',
  reasonLinks: 'ka lidhje të forta',
  sameFileNoMark:
    'I njëjti skedar si një tjetër në grup (lidhje e fortë) – fshirja e tij nuk liron hapësirë.',
  resolutionColumn: 'Piksele',
  pages: (n: number) => (n === 1 ? '1 faqe' : `${formatCount(n)} faqe`),
  distance: (n: number) =>
    n === 0 ? 'pamje identike' : n === 1 ? '1 bit i ndryshëm' : `${n} bite të ndryshme`,
  groupOf: (g: number, n: number) => `Grupi ${formatCount(g)} nga ${formatCount(n)}`,
  groupRegion: 'Skedarët e grupit të dublikatave nën kursor',
  keepThis: 'Mbaje këtë (Enter)',
  noGroup: 'Vendosni kursorin te një dublikatë për të parë këtu grupin e saj.',
  rule: {
    oldest: 'skedari më i vjetër (ndryshuar)',
    newest: 'skedari më i ri (ndryshuar)',
    shortestName: 'emri më i shkurtër',
    longestName: 'emri më i gjatë',
    shortestPath: 'shtegu më i shkurtër',
    longestPath: 'shtegu më i gjatë',
    pathPattern: 'shtegu përputhet me një model',
    inFolder: 'ndodhet në një dosje',
    noCopySuffix: 'emri pa „kopje“ (Kopie, copy, (1) …)',
    largerResolution: 'rezolucioni më i lartë',
    largerFile: 'skedari më i madh',
    firstFound: 'i gjetur i pari',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'më i vjetri',
    newest: 'më i riu',
    shortestName: 'emri më i shkurtër',
    longestName: 'emri më i gjatë',
    shortestPath: 'shtegu më i shkurtër',
    longestPath: 'shtegu më i gjatë',
    pathPattern: 'modeli',
    inFolder: 'dosja',
    noCopySuffix: 'pa emër kopjeje',
    largerResolution: 'rezolucioni',
    largerFile: 'skedari më i madh',
    firstFound: 'i gjetur i pari',
  } as Record<string, string>,
  preferKeep: 'mbaji këta',
  preferDelete: 'fshiji këta',
  glob: 'Glob',
  regex: 'Shprehje e rregullt',
  caseSensitive: 'Dallo shkronjat e mëdha/të vogla',
  pattern: 'Modeli',
  folder: 'Dosja',
  folderFromOther: 'Dosja e anës tjetër',
  ruleErrors: {
    emptyPattern: 'Rregulli {n}: shkruani një model.',
    badRegex: 'Rregulli {n}: shprehja e rregullt është e pavlefshme.',
    noFolder: 'Rregulli {n}: zgjidhni një dosje.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Rregulli {n} është i pavlefshëm.').replace('{n}', String(n)),
  rulesTitle: 'Cili skedar mbetet?',
  rulesIntro:
    'Rregullat zbatohen me radhë; vendos i pari që i dallon skedarët e një grupi, të tjerët zgjidhin barazimet. Nëse asnjë nuk i dallon, grupi mbetet pa shënim.',
  addRule: 'Shto rregull',
  removeRule: 'Hiq',
  moveUp: 'Lart',
  moveDown: 'Poshtë',
  rulesPreview: (decided: number, undecided: number) =>
    `${decided === 1 ? '1 grup i vendosur' : `${formatCount(decided)} grupe të vendosura`}, ${formatCount(undecided)} pa vendosur`,
  presetName: 'Ruaj si',
  save: 'Ruaj',
  deletePreset: 'Fshi grupin e rregullave',
  applyAndClose: 'Zbato',
  close: 'Mbyll',
  rulesList: 'Rregullat',
  dedupeTitle: 'Fshi dublikatat',
  dedupeSummary: (copies: number, g: number, bytes: string) =>
    `${formatCount(copies)} kopje nga ${groups(g)} · lirohen ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – prej tyre nuk do të ketë asnjë fshirje`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Çfarë ndodh me kopjet',
  actionTrash: 'Në kosh',
  actionPermanent: 'Fshi përgjithmonë',
  actionMove: 'Zhvendos në një dosje',
  moveTarget: (path: string) => `Në: ${path}`,
  noMoveTarget: 'Ana tjetër nuk shfaq asnjë dosje.',
  verifyContent: 'Pak para kësaj, çdo kopje krahasohet bajt për bajt me skedarin që mbetet.',
  verifyUnchanged:
    'Pak para kësaj kontrollohet që asnjë skedar të mos ketë ndryshuar që nga kërkimi. Skedarët e ngjashëm nuk janë të njëjtë – shikojini imazhet.',
  groupsTitle: 'Grupet',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} nga ${n}`,
  previous: 'I mëparshmi',
  next: 'Tjetri',
  stays: 'mbetet',
  goes: 'hiqet',
  confirm: (n: number) => (n === 1 ? 'Fshi 1 kopje' : `Fshi ${formatCount(n)} kopje`),
  confirmMove: (n: number) => (n === 1 ? 'Zhvendos 1 kopje' : `Zhvendos ${formatCount(n)} kopje`),
  confirmPermanent: 'Vërtet t’i fshij përgjithmonë?',
  nothingMarked: 'Nuk është shënuar asnjë kopje – më parë zbatoni rregulla ose shënoni kopje.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 skedar u la i paprekur' : `${formatCount(n)} skedarë u lanë të paprekur`} – shihni Detyrat.`,
};
