import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  copiesAcc,
  files as fileCount,
  folders as folderCount,
  form,
  groups as groupCount,
  groupsGen,
  markedFolders,
} from './words';

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Pronađi duplikate',
  searchIn: 'Traži u',
  markedFolders: (n) => markedFolders(n),
  folders: (n) => folderCount(n),
  compare: 'Jednako znači',
  compareContent: 'isti sadržaj (veličina, zatim SHA-256)',
  compareSize: 'samo ista veličina (brzo, samo naznaka)',
  sameName: 'i isti naziv',
  minSize: 'Zanemari datoteke manje od',
  hidden: 'Skrivene stavke',
  excludes: 'Izostavi',
  maxFiles: 'Najviše datoteka za usporedbu',
  find: 'Traži',
  cancel: 'Odustani',
  invalidNumber: 'Unesite broj.',
  tooLarge: (max) => `Najviše ${formatCount(max)}.`,
  noFolder: 'Nema mape u kojoj bi se tražilo.',
  // result tab
  header: 'Duplikati',
  summary: (groups, files, redundant) =>
    `${groupCount(groups, formatCount(groups))}, ${fileCount(files, formatCount(files))}, suvišno ${redundant}`,
  scanning: (files) => `skeniranje… ${fileCount(files, formatCount(files))}`,
  hashing: (done, total) => `uspoređivanje sadržaja… ${done} od ${total}`,
  keep: 'Zadrži:',
  keepNewest: 'najnoviju',
  keepOldest: 'najstariju',
  keepFirst: 'prvu',
  keepTitle: 'Označava sve datoteke svake grupe osim jedne – označene izbrišite tipkom F8 (smeće)',
  groupColumn: 'Grupa',
  sizeOnlyHeader:
    'samo ista veličina – sadržaji nisu uspoređeni, bez pomoći pri odabiru datoteke koja ostaje',
  sizeOnlyDelete:
    'Ove datoteke imaju samo istu veličinu – njihovi sadržaji nisu uspoređeni i mogu se razlikovati.',
  wholeGroups: (n) =>
    n === 1
      ? 'Označene su sve datoteke 1 grupe duplikata – ne bi ostala nijedna njezina kopija.'
      : `Označene su sve datoteke u ${n} ${form(n, { one: 'grupi', few: 'grupe', other: 'grupa' })} duplikata – ne bi ostala nijedna njihova kopija.`,
  // design 042: modes, filter, rules
  mode: 'Traži',
  modeExact: 'potpuni duplikati (isti sadržaj)',
  modeImages: 'slične slike',
  modeComics: 'slični stripovi (.cbz, .cbr, .cb7)',
  names: 'Uzorci naziva datoteka',
  namesHint: 'npr. *.jpg;*.png – prazno = sve',
  paranoid: 'usporedi i bajt po bajt (sporije)',
  similarity: 'Sličnost',
  strict: 'strogo',
  loose: 'labavo',
  thresholdValue: (n) => `smije se razlikovati ${n} od 64 bita`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC i AVIF nisu podržani',
  ruleSet: 'Zatim označi pomoću',
  ruleSetHint: 'samo označava – ništa se ne briše dok ne potvrdite',
  noRules: 'bez pravila (ne označava ništa)',
  builtIn: {
    copyNamesThenOldest: 'Datoteke s nazivom kopije se brišu, inače zadrži najstariju',
    oldest: 'Zadrži najstariju',
    newest: 'Zadrži najnoviju',
    shortestPath: 'Zadrži najkraću putanju',
    resolution: 'Zadrži najveću razlučivost, zatim najveću datoteku',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode) =>
    mode === 'similarImages' ? 'slične slike' : mode === 'comics' ? 'slični stripovi' : 'potpuni',
  toDelete: (files, bytes) =>
    files === 0
      ? 'ništa nije označeno'
      : `za brisanje: ${fileCount(files, formatCount(files))}, oslobađa se ${bytes}`,
  undecided: (n) =>
    `${formatCount(n)} ${form(n, { one: 'neodlučena grupa', few: 'neodlučene grupe', other: 'neodlučenih grupa' })}`,
  withoutKeep: (n) => `${groupCount(n, formatCount(n))} bez datoteke koja ostaje`,
  imaging: (done, total) => `čitanje slika… ${formatCount(done)} od ${formatCount(total)}`,
  unsupported: (n) => `preskočeno HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Primijeni',
  applyTitle: 'Označi kopije prema odabranim pravilima (zamjenjuje postojeće oznake)',
  rulesButton: 'Pravila…',
  deleteButton: 'Izbriši…',
  deleteTitle: 'Izbriši označene kopije – najprije potvrđujete (F8)',
  ruleSetLabel: 'Skup pravila',
  replaceManual: 'Primijeniti pravila i zamijeniti vaše vlastite oznake?',
  // decisions (column and group view)
  decisionColumn: 'Odluka',
  decision: {
    keep: 'zadrži',
    delete: 'izbriši',
    same: 'ista datoteka',
    spare: 'čvrsta poveznica',
    undecided: 'neodlučeno',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Drugi naziv (čvrsta poveznica) datoteke iz ove grupe – ista datoteka, nikad se ne briše',
    spare:
      'Ova datoteka ima i druge nazive (čvrste poveznice) – brisanjem ovoga ne bi se oslobodio prostor',
    undecided: 'Nijedno pravilo nije razlikovalo ove datoteke – ništa nije označeno',
  } as Record<string, string>,
  reasonManual: 'vaš odabir',
  reasonLinks: 'ima čvrste poveznice',
  sameFileNoMark:
    'Ista datoteka kao druga u grupi (čvrsta poveznica) – brisanjem se ne oslobađa prostor.',
  resolutionColumn: 'Pikseli',
  pages: (n) =>
    `${formatCount(n)} ${form(n, { one: 'stranica', few: 'stranice', other: 'stranica' })}`,
  distance: (n) =>
    n === 0
      ? 'jednak izgled'
      : `${n} ${form(n, { one: 'bit se razlikuje', few: 'bita se razlikuju', other: 'bitova se razlikuje' })}`,
  // group view (other side)
  groupOf: (g, n) => `Grupa ${formatCount(g)} od ${formatCount(n)}`,
  groupRegion: 'Datoteke grupe duplikata pod kursorom',
  keepThis: 'Zadrži ovu (Enter)',
  noGroup: 'Postavite kursor na duplikat da biste ovdje vidjeli njegovu grupu.',
  // rules
  rule: {
    oldest: 'najstarija datoteka (izmijenjeno)',
    newest: 'najnovija datoteka (izmijenjeno)',
    shortestName: 'najkraći naziv',
    longestName: 'najdulji naziv',
    shortestPath: 'najkraća putanja',
    longestPath: 'najdulja putanja',
    pathPattern: 'putanja odgovara uzorku',
    inFolder: 'nalazi se u mapi',
    noCopySuffix: 'naziv bez „kopija” (Kopie, copy, (1) …)',
    largerResolution: 'veća razlučivost',
    largerFile: 'veća datoteka',
    firstFound: 'prva pronađena',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'najstarija',
    newest: 'najnovija',
    shortestName: 'najkraći naziv',
    longestName: 'najdulji naziv',
    shortestPath: 'najkraća putanja',
    longestPath: 'najdulja putanja',
    pathPattern: 'uzorak',
    inFolder: 'mapa',
    noCopySuffix: 'nije naziv kopije',
    largerResolution: 'razlučivost',
    largerFile: 'veća datoteka',
    firstFound: 'prva pronađena',
  } as Record<string, string>,
  preferKeep: 'zadrži ove',
  preferDelete: 'izbriši ove',
  glob: 'Glob',
  regex: 'Regularni izraz',
  caseSensitive: 'Razlikuj velika i mala slova',
  pattern: 'Uzorak',
  folder: 'Mapa',
  folderFromOther: 'Mapa druge strane',
  ruleErrors: {
    emptyPattern: 'Pravilo {n}: unesite uzorak.',
    badRegex: 'Pravilo {n}: regularni izraz nije valjan.',
    noFolder: 'Pravilo {n}: odaberite mapu.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravilo {n} nije valjano.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Koja datoteka ostaje?',
  rulesIntro:
    'Pravila se primjenjuju redom; odlučuje prvo koje razlikuje datoteke grupe, a sljedeća rješavaju izjednačenost. Ako nijedno ne odluči, grupa ostaje neoznačena.',
  addRule: 'Dodaj pravilo',
  removeRule: 'Ukloni',
  moveUp: 'Gore',
  moveDown: 'Dolje',
  rulesPreview: (decided, undecided) =>
    `odlučeno: ${groupCount(decided, formatCount(decided))}, neodlučeno: ${formatCount(undecided)}`,
  presetName: 'Spremi kao',
  save: 'Spremi',
  deletePreset: 'Izbriši skup',
  applyAndClose: 'Primijeni',
  close: 'Zatvori',
  rulesList: 'Pravila',
  // delete confirmation
  dedupeTitle: 'Izbriši duplikate',
  dedupeSummary: (files, groups, bytes) =>
    `${formatCount(files)} ${form(files, { one: 'kopija', few: 'kopije', other: 'kopija' })} iz ${groupsGen(groups, formatCount(groups))} · oslobađa se ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – iz njih se ništa ne briše` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Što se događa s kopijama',
  actionTrash: 'U smeće',
  actionPermanent: 'Izbriši trajno',
  actionMove: 'Premjesti u mapu',
  moveTarget: (path) => `U: ${path}`,
  noMoveTarget: 'Druga strana ne prikazuje mapu.',
  verifyContent:
    'Neposredno prije toga svaka se kopija bajt po bajt uspoređuje s datotekom koja ostaje.',
  verifyUnchanged:
    'Neposredno prije toga za svaku se datoteku provjerava je li nepromijenjena od traženja. Slične datoteke nisu iste – pogledajte slike.',
  groupsTitle: 'Grupe',
  groupPage: (from, to, n) => `${from}–${to} od ${n}`,
  previous: 'Prethodne',
  next: 'Sljedeće',
  stays: 'ostaje',
  goes: 'uklanja se',
  confirm: (n) => `Izbriši ${copiesAcc(n, formatCount(n))}`,
  confirmMove: (n) => `Premjesti ${copiesAcc(n, formatCount(n))}`,
  confirmPermanent: 'Stvarno trajno izbrisati?',
  nothingMarked: 'Nijedna kopija nije označena – najprije primijenite pravila ili označite kopije.',
  dedupeFinished: (title, n) =>
    `${title}: ${formatCount(n)} ${form(n, { one: 'datoteka ostavljena je netaknuta', few: 'datoteke ostavljene su netaknute', other: 'datoteka ostavljeno je netaknuto' })} – pogledajte Zadatke.`,
};
