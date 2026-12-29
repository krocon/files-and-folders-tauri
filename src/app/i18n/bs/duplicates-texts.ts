import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { copies, copiesAcc, dirs, files, form, groups } from './words';

const markedDirs = (n: number): string =>
  `${n} ${form(n, {
    one: 'označena fascikla',
    few: 'označene fascikle',
    other: 'označenih fascikli',
  })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Pronađi duplikate',
  searchIn: 'Traži u',
  markedFolders: (n: number) => markedDirs(n),
  folders: (n: number) => dirs(n),
  compare: 'Jednako znači',
  compareContent: 'isti sadržaj (veličina, zatim SHA-256)',
  compareSize: 'samo ista veličina (brzo, samo naznaka)',
  sameName: 'i isto ime',
  minSize: 'Zanemari datoteke manje od',
  hidden: 'Skrivene stavke',
  excludes: 'Izuzmi',
  maxFiles: 'Najviše datoteka za poređenje',
  find: 'Pronađi',
  cancel: 'Otkaži',
  invalidNumber: 'Unesite broj.',
  tooLarge: (max: number) => `Najviše ${formatCount(max)}.`,
  noFolder: 'Nema fascikle u kojoj bi se tražilo.',
  // result tab
  header: 'Duplikati',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, suvišno ${redundant}`,
  scanning: (f: number) => `skeniranje… ${files(f, formatCount(f))}`,
  hashing: (done: string, total: string) => `poređenje sadržaja… ${done} od ${total}`,
  keep: 'Zadrži:',
  keepNewest: 'najnoviju',
  keepOldest: 'najstariju',
  keepFirst: 'prvu',
  keepTitle:
    'Označava sve datoteke svake grupe osim jedne – označene izbrišite tipkom F8 (u smeće)',
  groupColumn: 'Grupa',
  sizeOnlyHeader: 'samo ista veličina – sadržaj nije poređen, bez pomoći pri izboru',
  sizeOnlyDelete:
    'Ove datoteke imaju samo istu veličinu – njihov sadržaj nije poređen i može biti sasvim različit.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Označene su sve datoteke 1 grupe duplikata – od nje ne bi ostala nijedna kopija.'
      : `Označene su sve datoteke u ${n} ${form(n, {
          one: 'grupi',
          few: 'grupe',
          other: 'grupa',
        })} duplikata – od njih ne bi ostala nijedna kopija.`,
  // design 042: modes, filter, rules
  mode: 'Pronađi',
  modeExact: 'potpune duplikate (isti sadržaj)',
  modeImages: 'slične slike',
  modeComics: 'slične stripove (.cbz, .cbr, .cb7)',
  names: 'Uzorci imena datoteka',
  namesHint: 'npr. *.jpg;*.png – prazno = sve',
  paranoid: 'uporedi i bajt po bajt (sporije)',
  similarity: 'Sličnost',
  strict: 'strogo',
  loose: 'labavo',
  thresholdValue: (n: number) => `smije se razlikovati ${n} od 64 bita`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC i AVIF nisu podržani',
  ruleSet: 'Zatim označi po pravilima',
  ruleSetHint: 'samo označava – ništa se ne briše prije vaše potvrde',
  noRules: 'bez pravila (ne označavaj ništa)',
  builtIn: {
    copyNamesThenOldest: 'Ukloni datoteke s imenom kopije, inače zadrži najstariju',
    oldest: 'Zadrži najstariju',
    newest: 'Zadrži najnoviju',
    shortestPath: 'Zadrži najkraću putanju',
    resolution: 'Zadrži najveću rezoluciju, zatim najveću datoteku',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'slične slike' : mode === 'comics' ? 'slični stripovi' : 'potpuni',
  toDelete: (f: number, bytes: string) =>
    f === 0
      ? 'ništa nije označeno'
      : `za brisanje: ${files(f, formatCount(f))}, oslobađa se ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'neodlučena grupa',
      few: 'neodlučene grupe',
      other: 'neodlučenih grupa',
    })}`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} bez datoteke koja se zadržava`,
  imaging: (done: number, total: number) =>
    `čitanje slika… ${formatCount(done)} od ${formatCount(total)}`,
  unsupported: (n: number) => `preskočeno HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Primijeni',
  applyTitle: 'Označi kopije po izabranim pravilima (zamjenjuje postojeće oznake)',
  rulesButton: 'Pravila…',
  deleteButton: 'Izbriši…',
  deleteTitle: 'Izbriši označene kopije – prvo potvrđujete (F8)',
  ruleSetLabel: 'Skup pravila',
  replaceManual: 'Primijeniti pravila i zamijeniti vaše vlastite oznake?',
  // decisions (column and group view)
  decisionColumn: 'Odluka',
  decision: {
    keep: 'zadrži',
    delete: 'izbriši',
    same: 'ista datoteka',
    spare: 'čvrsti link',
    undecided: 'neodlučeno',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Drugo ime (čvrsti link, hard link) datoteke iz ove grupe – ista datoteka, nikada se ne briše',
    spare:
      'Ova datoteka ima i druga imena (čvrste linkove, hard links) – brisanjem ovog imena ništa se ne bi oslobodilo',
    undecided: 'Nijedno pravilo nije razlikovalo ove datoteke – ništa nije označeno',
  } as Record<string, string>,
  reasonManual: 'vaš izbor',
  reasonLinks: 'ima čvrste linkove',
  sameFileNoMark:
    'Ista datoteka kao druga u grupi (čvrsti link) – njeno brisanje ništa ne oslobađa.',
  resolutionColumn: 'Pikseli',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'stranica', few: 'stranice', other: 'stranica' })}`,
  distance: (n: number) =>
    n === 0
      ? 'isti izgled'
      : `${n} ${form(n, {
          one: 'bit se razlikuje',
          few: 'bita se razlikuju',
          other: 'bitova se razlikuje',
        })}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Grupa ${formatCount(g)} od ${formatCount(n)}`,
  groupRegion: 'Datoteke grupe duplikata na kojoj je kursor',
  keepThis: 'Zadrži ovu (Enter)',
  noGroup: 'Postavite kursor na duplikat da biste ovdje vidjeli njegovu grupu.',
  // rules
  rule: {
    oldest: 'najstarija datoteka (po izmjeni)',
    newest: 'najnovija datoteka (po izmjeni)',
    shortestName: 'najkraće ime',
    longestName: 'najduže ime',
    shortestPath: 'najkraća putanja',
    longestPath: 'najduža putanja',
    pathPattern: 'putanja odgovara uzorku',
    inFolder: 'nalazi se u fascikli',
    noCopySuffix: 'ime bez oznake kopije (Kopie, copy, (1) …)',
    largerResolution: 'veća rezolucija',
    largerFile: 'veća datoteka',
    firstFound: 'prva pronađena',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'najstarija',
    newest: 'najnovija',
    shortestName: 'najkraće ime',
    longestName: 'najduže ime',
    shortestPath: 'najkraća putanja',
    longestPath: 'najduža putanja',
    pathPattern: 'uzorak',
    inFolder: 'fascikla',
    noCopySuffix: 'bez imena kopije',
    largerResolution: 'rezolucija',
    largerFile: 'veća datoteka',
    firstFound: 'prva pronađena',
  } as Record<string, string>,
  preferKeep: 'ove zadrži',
  preferDelete: 'ove izbriši',
  glob: 'Glob uzorak',
  regex: 'Regularni izraz',
  caseSensitive: 'Razlikuj velika i mala slova',
  pattern: 'Uzorak',
  folder: 'Fascikla',
  folderFromOther: 'Fascikla s druge strane',
  ruleErrors: {
    emptyPattern: 'Pravilo {n}: unesite uzorak.',
    badRegex: 'Pravilo {n}: regularni izraz nije ispravan.',
    noFolder: 'Pravilo {n}: izaberite fasciklu.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravilo {n} nije ispravno.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Koja datoteka ostaje?',
  rulesIntro:
    'Pravila se primjenjuju redom; odlučuje prvo koje razlikuje datoteke grupe, a sljedeća odlučuju kod izjednačenja. Ako nijedno ne odluči, grupa ostaje neoznačena.',
  addRule: 'Dodaj pravilo',
  removeRule: 'Ukloni',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  rulesPreview: (decided: number, undecided: number) =>
    `Odlučeno: ${groups(decided, formatCount(decided))}, neodlučeno: ${formatCount(undecided)}`,
  presetName: 'Sačuvaj kao',
  save: 'Sačuvaj',
  deletePreset: 'Izbriši skup',
  applyAndClose: 'Primijeni',
  close: 'Zatvori',
  rulesList: 'Pravila',
  // delete confirmation
  dedupeTitle: 'Izbriši duplikate',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${copies(f, formatCount(f))} iz ${formatCount(g)} ${form(g, {
      one: 'grupe',
      few: 'grupe',
      other: 'grupa',
    })} · oslobađa se ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – iz njih se ništa ne briše` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Šta se dešava s kopijama',
  actionTrash: 'U smeće',
  actionPermanent: 'Izbriši trajno',
  actionMove: 'Premjesti u fasciklu',
  moveTarget: (path: string) => `U: ${path}`,
  noMoveTarget: 'Druga strana ne prikazuje fasciklu.',
  verifyContent:
    'Neposredno prije toga svaka kopija se poredi bajt po bajt s datotekom koja ostaje.',
  verifyUnchanged:
    'Neposredno prije toga provjerava se da se nijedna datoteka nije promijenila od pretrage. Slične datoteke nisu iste – pogledajte slike.',
  groupsTitle: 'Grupe',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} od ${n}`,
  previous: 'Prethodno',
  next: 'Sljedeće',
  stays: 'ostaje',
  goes: 'uklanja se',
  confirm: (n: number) => `Izbriši ${copiesAcc(n, formatCount(n))}`,
  confirmMove: (n: number) => `Premjesti ${copiesAcc(n, formatCount(n))}`,
  confirmPermanent: 'Zaista izbrisati trajno?',
  nothingMarked: 'Nijedna kopija nije označena – prvo primijenite pravila ili označite kopije.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${files(n, formatCount(n))} ${form(n, {
      one: 'ostavljena je netaknuta',
      few: 'ostavljene su netaknute',
      other: 'ostavljeno je netaknuto',
    })} – pogledajte Zadatke.`,
};
