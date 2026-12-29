import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'fail' : 'faili'}`;
const copies = (n: number) => `${formatCount(n)} ${n === 1 ? 'koopia' : 'koopiat'}`;
const groups = (n: number) => `${formatCount(n)} ${n === 1 ? 'rühm' : 'rühma'}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Duplikaatide otsing',
  searchIn: 'Otsi asukohast',
  markedFolders: (n: number) => (n === 1 ? '1 märgitud kaust' : `${n} märgitud kausta`),
  folders: (n: number) => (n === 1 ? '1 kaust' : `${n} kausta`),
  compare: 'Võrdne tähendab',
  compareContent: 'sama sisu (suurus, seejärel SHA-256)',
  compareSize: 'ainult sama suurus (kiire, üksnes vihje)',
  sameName: 'ja sama nimi',
  minSize: 'Eira faile, mis on väiksemad kui',
  hidden: 'Peidetud kirjed',
  excludes: 'Välista',
  maxFiles: 'Võrreldavaid faile kuni',
  find: 'Otsi',
  cancel: 'Loobu',
  invalidNumber: 'Sisestage arv.',
  tooLarge: (max: number) => `Kõige rohkem ${formatCount(max)}.`,
  noFolder: 'Pole kausta, millest otsida.',
  header: 'Duplikaadid',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g)}, ${files(f)}, üleliigne ${redundant}`,
  scanning: (f: number) => `skannimine… ${files(f)}`,
  hashing: (done: string, total: string) => `sisu võrdlemine… ${done} / ${total}`,
  keep: 'Säilita:',
  keepNewest: 'uusim',
  keepOldest: 'vanim',
  keepFirst: 'esimene',
  keepTitle: 'Märgib iga rühma kõik failid peale ühe – F8 kustutab märgitud failid (prügikasti)',
  groupColumn: 'Rühm',
  sizeOnlyHeader: 'ainult sama suurus – sisu pole võrreldud, säilitamise abinupud puuduvad',
  sizeOnlyDelete:
    'Neil failidel on ainult sama suurus – nende sisu ei võrreldud, see võib vabalt erineda.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Märgitud on ühe duplikaadirühma kõik failid – neist ei jääks alles ühtegi koopiat.'
      : `Märgitud on ${n} duplikaadirühma kõik failid – neist ei jääks alles ühtegi koopiat.`,
  mode: 'Mida otsida',
  modeExact: 'täpsed duplikaadid (sama sisu)',
  modeImages: 'sarnased pildid',
  modeComics: 'sarnased koomiksid (.cbz, .cbr, .cb7)',
  names: 'Failinime mustrid',
  namesHint: 'nt *.jpg;*.png – tühi = kõik',
  paranoid: 'võrdle lisaks bait-baidilt (aeglasem)',
  similarity: 'Sarnasus',
  strict: 'range',
  loose: 'leebe',
  thresholdValue: (n: number) => `erineda võib ${n} bitti 64-st`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC-i ja AVIF-i ei toetata',
  ruleSet: 'Seejärel märgi reeglite järgi',
  ruleSetHint: 'ainult märgib – enne teie kinnitust ei kustutata midagi',
  noRules: 'reegliteta (ära märgi midagi)',
  builtIn: {
    copyNamesThenOldest: 'Koopianimega failid ära, muidu säilita vanim',
    oldest: 'Säilita vanim',
    newest: 'Säilita uusim',
    shortestPath: 'Säilita lühim tee',
    resolution: 'Säilita suurim eraldusvõime, seejärel suurim fail',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'sarnased pildid'
      : mode === 'comics'
        ? 'sarnased koomiksid'
        : 'täpsed',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'midagi pole märgitud' : `kustutamiseks ${files(f)}, vabaneb ${bytes}`,
  undecided: (n: number) => `${groups(n)} otsustamata`,
  withoutKeep: (n: number) => `${groups(n)} ilma säilitatava failita`,
  imaging: (done: number, total: number) =>
    `piltide lugemine… ${formatCount(done)} / ${formatCount(total)}`,
  unsupported: (n: number) => `HEIC/AVIF vahele jäetud: ${formatCount(n)}`,
  apply: 'Rakenda',
  applyTitle: 'Märgi koopiad valitud reeglite järgi (asendab senise märgistuse)',
  rulesButton: 'Reeglid…',
  deleteButton: 'Kustuta…',
  deleteTitle: 'Kustuta märgitud koopiad – kõigepealt küsitakse teie kinnitust (F8)',
  ruleSetLabel: 'Reeglikomplekt',
  replaceManual: 'Kas rakendada reeglid ja asendada teie enda märgistus?',
  decisionColumn: 'Otsus',
  decision: {
    keep: 'säilita',
    delete: 'kustuta',
    same: 'sama fail',
    spare: 'kõvalink',
    undecided: 'otsustamata',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Selle rühma ühe faili teine nimi (kõvalink) – sama fail, ei kustutata kunagi',
    spare: 'Sellel failil on veel nimesid (kõvalingid) – selle kustutamine ei vabastaks midagi',
    undecided: 'Ükski reegel ei eristanud neid faile – midagi pole märgitud',
  } as Record<string, string>,
  reasonManual: 'teie valik',
  reasonLinks: 'on kõvalinke',
  sameFileNoMark:
    'Sama fail mis mõni teine selles rühmas (kõvalink) – selle kustutamine ei vabasta midagi.',
  resolutionColumn: 'Pikslid',
  pages: (n: number) => (n === 1 ? '1 lehekülg' : `${formatCount(n)} lehekülge`),
  distance: (n: number) => (n === 0 ? 'sama välimus' : `erineb ${n} ${n === 1 ? 'bitt' : 'bitti'}`),
  groupOf: (g: number, n: number) => `Rühm ${formatCount(g)} / ${formatCount(n)}`,
  groupRegion: 'Kursori all oleva duplikaadirühma failid',
  keepThis: 'Säilita see (Enter)',
  noGroup: 'Viige kursor duplikaadile, et näha siin selle rühma.',
  rule: {
    oldest: 'vanim fail (muutmisaeg)',
    newest: 'uusim fail (muutmisaeg)',
    shortestName: 'lühim nimi',
    longestName: 'pikim nimi',
    shortestPath: 'lühim tee',
    longestPath: 'pikim tee',
    pathPattern: 'tee vastab mustrile',
    inFolder: 'asub kaustas',
    noCopySuffix: 'nimi ilma sõnata „koopia” (Kopie, copy, (1) …)',
    largerResolution: 'suurem eraldusvõime',
    largerFile: 'suurem fail',
    firstFound: 'esimesena leitud',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'vanim',
    newest: 'uusim',
    shortestName: 'lühim nimi',
    longestName: 'pikim nimi',
    shortestPath: 'lühim tee',
    longestPath: 'pikim tee',
    pathPattern: 'muster',
    inFolder: 'kaust',
    noCopySuffix: 'pole koopianimi',
    largerResolution: 'eraldusvõime',
    largerFile: 'suurem fail',
    firstFound: 'esimesena leitud',
  } as Record<string, string>,
  preferKeep: 'säilita need',
  preferDelete: 'kustuta need',
  glob: 'Glob',
  regex: 'Regulaaravaldis',
  caseSensitive: 'Tõstutundlik',
  pattern: 'Muster',
  folder: 'Kaust',
  folderFromOther: 'Teise poole kaust',
  ruleErrors: {
    emptyPattern: 'Reegel {n}: sisestage muster.',
    badRegex: 'Reegel {n}: regulaaravaldis on vigane.',
    noFolder: 'Reegel {n}: valige kaust.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Reegel {n} on vigane.').replace('{n}', String(n)),
  rulesTitle: 'Milline fail jääb alles?',
  rulesIntro:
    'Reegleid rakendatakse järjest; otsustab esimene, mis rühma faile eristab, järgmised lahendavad viigid. Kui ükski ei erista, jääb rühm märkimata.',
  addRule: 'Lisa reegel',
  removeRule: 'Eemalda',
  moveUp: 'Üles',
  moveDown: 'Alla',
  rulesPreview: (decided: number, undecided: number) =>
    `Otsustatud ${groups(decided)}, otsustamata ${formatCount(undecided)}`,
  presetName: 'Salvesta nimega',
  save: 'Salvesta',
  deletePreset: 'Kustuta komplekt',
  applyAndClose: 'Rakenda',
  close: 'Sule',
  rulesList: 'Reeglid',
  dedupeTitle: 'Duplikaatide kustutamine',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${copies(f)} ${formatCount(g)} rühmast · vabaneb ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – neist ei kustutata midagi` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Mis koopiatega tehakse',
  actionTrash: 'Prügikasti',
  actionPermanent: 'Kustuta jäädavalt',
  actionMove: 'Teisalda kausta',
  moveTarget: (path: string) => `Kausta: ${path}`,
  noMoveTarget: 'Teine pool ei näita ühtegi kausta.',
  verifyContent:
    'Vahetult enne toimingut võrreldakse iga koopiat bait-baidilt alles jääva failiga.',
  verifyUnchanged:
    'Vahetult enne toimingut kontrollitakse, et ükski fail pole pärast otsingut muutunud. Sarnased failid ei ole samad – vaadake pildid üle.',
  groupsTitle: 'Rühmad',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} / ${n}`,
  previous: 'Eelmised',
  next: 'Järgmised',
  stays: 'jääb alles',
  goes: 'eemaldatakse',
  confirm: (n: number) => `Kustuta ${copies(n)}`,
  confirmMove: (n: number) => `Teisalda ${copies(n)}`,
  confirmPermanent: 'Kas kustutada tõesti jäädavalt?',
  nothingMarked: 'Ühtegi koopiat pole märgitud – rakendage kõigepealt reeglid või märkige koopiad.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: puutumata jäeti ${files(n)} – vt tegumite loendit.`,
};
