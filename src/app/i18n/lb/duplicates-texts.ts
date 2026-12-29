import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Duplikater sichen',
  searchIn: 'Sichen an',
  markedFolders: (n: number) => (n === 1 ? '1 markéierten Dossier' : `${n} markéiert Dossieren`),
  folders: (n: number) => `${n} Dossieren`,
  compare: 'Gläich heescht',
  compareContent: 'selwechten Inhalt (Gréisst, duerno SHA-256)',
  compareSize: 'nëmmen déi selwecht Gréisst (séier, just en Hiweis)',
  sameName: 'an dee selwechten Numm',
  minSize: 'Fichieren ignoréieren, déi méi kleng si wéi',
  hidden: 'Verstoppt Elementer',
  excludes: 'Ausschléissen',
  maxFiles: 'Max. Fichiere fir ze vergläichen',
  find: 'Sichen',
  cancel: 'Ofbriechen',
  invalidNumber: 'Gitt w.e.g. eng Zuel an.',
  tooLarge: (max: number) => `Héchstens ${formatCount(max)}.`,
  noFolder: 'Et gëtt keen Dossier, an deem gesicht ka ginn.',
  // result tab
  header: 'Duplikater',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'Grupp' : 'Gruppen'}, ${formatCount(files)} Fichieren, ${redundant} iwwerflësseg`,
  scanning: (files: number) => `Sich leeft… ${formatCount(files)} Fichieren`,
  hashing: (done: string, total: string) => `Inhalter gi verglach… ${done} vun ${total}`,
  keep: 'Behalen:',
  keepNewest: 'neisten',
  keepOldest: 'eelsten',
  keepFirst: 'éischten',
  keepTitle:
    'Markéiert an all Grupp all d’Fichieren ausser engem – F8 läscht dann déi markéiert Fichieren (an de Pabeierkuerf)',
  groupColumn: 'Grupp',
  sizeOnlyHeader: 'nëmmen déi selwecht Gréisst – Inhalter net verglach, keng Hëllef beim Behalen',
  sizeOnlyDelete:
    'Dës Fichieren hunn nëmmen déi selwecht Gréisst – hir Inhalter goufen net verglach a kënne gutt ënnerschiddlech sinn.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'All d’Fichiere vun 1 Grupp vun Duplikater si markéiert – et géif keng Kopie dovun iwwreg bleiwen.'
      : `All d’Fichiere vun ${n} Gruppe vun Duplikater si markéiert – et géif keng Kopie dovun iwwreg bleiwen.`,
  // design 042: modes, filter, rules
  mode: 'Sichen no',
  modeExact: 'genee Duplikater (selwechten Inhalt)',
  modeImages: 'änlech Biller',
  modeComics: 'änlech Comics (.cbz, .cbr, .cb7)',
  names: 'Mustere fir Fichiersnimm',
  namesHint: 'z. B. *.jpg;*.png – eidel = all',
  paranoid: 'och Byte fir Byte vergläichen (méi lues)',
  similarity: 'Änlechkeet',
  strict: 'streng',
  loose: 'locker',
  thresholdValue: (n: number) => `${n} vu 64 Bits däerfen ënnerschiddlech sinn`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC an AVIF ginn net ënnerstëtzt',
  ruleSet: 'Duerno markéiere mat',
  ruleSetHint: 'markéiert nëmmen – näischt gëtt geläscht, ier Dir confirméiert',
  noRules: 'keng Reegelen (näischt markéieren)',
  builtIn: {
    copyNamesThenOldest: 'Fichieren ewech, déi wéi eng Kopie heeschen, soss deen eelste behalen',
    oldest: 'Deen eelste behalen',
    newest: 'Deen neiste behalen',
    shortestPath: 'De kierzte Pad behalen',
    resolution: 'Déi héchst Opléisung behalen, duerno dee gréisste Fichier',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'änlech Biller' : mode === 'comics' ? 'änlech Comics' : 'genee',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'näischt markéiert'
      : `${formatCount(files)} ${files === 1 ? 'Fichier' : 'Fichiere'} läschen, ${bytes} fräi`,
  undecided: (n: number) =>
    n === 1 ? '1 Grupp net entscheet' : `${formatCount(n)} Gruppen net entscheet`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 Grupp ouni Fichier, dee behale gëtt'
      : `${formatCount(n)} Gruppen ouni Fichier, dee behale gëtt`,
  imaging: (done: number, total: number) =>
    `Biller gi gelies… ${formatCount(done)} vun ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF iwwersprongen`,
  apply: 'Uwenden',
  applyTitle: 'D’Kopien no de gewielte Reegele markéieren (ersetzt d’Markéierungen)',
  rulesButton: 'Reegelen…',
  deleteButton: 'Läschen…',
  deleteTitle: 'Déi markéiert Kopië läschen – Dir confirméiert fir d’éischt (F8)',
  ruleSetLabel: 'Set vu Reegelen',
  replaceManual: 'D’Reegelen uwenden an Är eege Markéierungen ersetzen?',
  // decisions (column and group view)
  decisionColumn: 'Entscheedung',
  decision: {
    keep: 'behalen',
    delete: 'läschen',
    same: 'selwechte Fichier',
    spare: 'Hardlink',
    undecided: 'net entscheet',
  } as Record<string, string>,
  decisionTitle: {
    same: 'En aneren Numm (Hardlink) vun engem Fichier an dëser Grupp – dee selwechte Fichier, gëtt ni geläscht',
    spare:
      'Dëse Fichier huet nach aner Nimm (Hardlinken) – wann een dësen hei läscht, gëtt keng Plaz fräi',
    undecided: 'Keng Reegel konnt dës Fichieren ënnerscheeden – näischt ass markéiert',
  } as Record<string, string>,
  reasonManual: 'vun Iech',
  reasonLinks: 'huet Hardlinken',
  sameFileNoMark:
    'Dee selwechte Fichier wéi en aneren an der Grupp (Hardlink) – wann een e läscht, gëtt keng Plaz fräi.',
  resolutionColumn: 'Pixelen',
  pages: (n: number) => (n === 1 ? '1 Säit' : `${formatCount(n)} Säiten`),
  distance: (n: number) =>
    n === 0
      ? 'gesäit identesch aus'
      : n === 1
        ? '1 Bit ënnerschiddlech'
        : `${n} Bits ënnerschiddlech`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Grupp ${formatCount(g)} vun ${formatCount(n)}`,
  groupRegion: 'Fichiere vun der Duplikater-Grupp ënnert dem Cursor',
  keepThis: 'Dësen hei behalen (Enter)',
  noGroup: 'Setzt de Cursor op en Duplikat, fir hei seng Grupp ze gesinn.',
  // rules
  rule: {
    oldest: 'eelste Fichier (Ännerungsdatum)',
    newest: 'neiste Fichier (Ännerungsdatum)',
    shortestName: 'kierzten Numm',
    longestName: 'längsten Numm',
    shortestPath: 'kierzte Pad',
    longestPath: 'längste Pad',
    pathPattern: 'Pad passt op e Muster',
    inFolder: 'läit an engem Dossier',
    noCopySuffix: 'Numm ouni „Kopie“ (Kopie, copy, (1) …)',
    largerResolution: 'méi héich Opléisung',
    largerFile: 'méi grousse Fichier',
    firstFound: 'als éischte fonnt',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'eelsten',
    newest: 'neisten',
    shortestName: 'kierzten Numm',
    longestName: 'längsten Numm',
    shortestPath: 'kierzte Pad',
    longestPath: 'längste Pad',
    pathPattern: 'Muster',
    inFolder: 'Dossier',
    noCopySuffix: 'keng Kopie am Numm',
    largerResolution: 'Opléisung',
    largerFile: 'méi grousse Fichier',
    firstFound: 'als éischte fonnt',
  } as Record<string, string>,
  preferKeep: 'dës behalen',
  preferDelete: 'dës läschen',
  glob: 'Glob',
  regex: 'Regulären Ausdrock',
  caseSensitive: 'Grouss-/Klengschreiwung beuechten',
  pattern: 'Muster',
  folder: 'Dossier',
  folderFromOther: 'Dossier vun der anerer Säit',
  ruleErrors: {
    emptyPattern: 'Reegel {n}: gitt e Muster an.',
    badRegex: 'Reegel {n}: de regulären Ausdrock ass net valabel.',
    noFolder: 'Reegel {n}: wielt en Dossier.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Reegel {n} ass net valabel.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Wéi ee Fichier bleift?',
  rulesIntro:
    'D’Reegele ginn der Rei no ugewannt; déi éischt, déi d’Fichiere vun enger Grupp ënnerscheet, entscheet, déi nächst gëllen, wann et gläich steet. Wa keng entscheet, bleift d’Grupp ouni Markéierung.',
  addRule: 'Reegel dobäisetzen',
  removeRule: 'Ewechhuelen',
  moveUp: 'Erop',
  moveDown: 'Erof',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'Grupp' : 'Gruppen'} entscheet, ${formatCount(undecided)} net entscheet`,
  presetName: 'Späicheren als',
  save: 'Späicheren',
  deletePreset: 'Set läschen',
  applyAndClose: 'Uwenden',
  close: 'Zoumaachen',
  rulesList: 'Reegelen',
  // delete confirmation
  dedupeTitle: 'Duplikater läschen',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'Kopie' : 'Kopien'} aus ${formatCount(groups)} ${groups === 1 ? 'Grupp' : 'Gruppen'} · ${bytes} gi fräi`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – dovu gëtt näischt geläscht` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Wat mat de Kopië geschitt',
  actionTrash: 'An de Pabeierkuerf',
  actionPermanent: 'Definitiv läschen',
  actionMove: 'An en Dossier réckelen',
  moveTarget: (path: string) => `An: ${path}`,
  noMoveTarget: 'Déi aner Säit weist keen Dossier.',
  verifyContent:
    'Direkt virdru gëtt all Kopie Byte fir Byte mat deem Fichier verglach, dee bleift.',
  verifyUnchanged:
    'Direkt virdru gëtt fir all Fichier kontrolléiert, datt en zanter der Sich net geännert gouf. Änlech Fichiere sinn net déi selwecht – kuckt Iech d’Biller un.',
  groupsTitle: 'Gruppen',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} vun ${n}`,
  previous: 'Vireg',
  next: 'Nächst',
  stays: 'bleift',
  goes: 'kënnt ewech',
  confirm: (n: number) => (n === 1 ? '1 Kopie läschen' : `${formatCount(n)} Kopië läschen`),
  confirmMove: (n: number) => (n === 1 ? '1 Kopie réckelen' : `${formatCount(n)} Kopië réckelen`),
  confirmPermanent: 'Wierklech definitiv läschen?',
  nothingMarked: 'Keng Kopië si markéiert – wennt Reegelen un oder markéiert fir d’éischt Kopien.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${n === 1 ? 'Fichier gouf' : 'Fichiere goufen'} net ugeréiert – kuckt bei „Aufgaben“.`,
};
