// Made from ../sr/duplicates-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form, groups } from './words';

const copies = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'kopiju', few: 'kopije', other: 'kopija' })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Pronađi duplikate',
  searchIn: 'Traži u',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'označena fascikla',
      few: 'označene fascikle',
      other: 'označenih fascikli',
    })}`,
  folders: (n: number) => dirs(n),
  compare: 'Jednako znači',
  compareContent: 'isti sadržaj (veličina, zatim SHA-256)',
  compareSize: 'samo ista veličina (brzo, samo kao naznaka)',
  sameName: 'i isto ime',
  minSize: 'Zanemari datoteke manje od',
  hidden: 'Skrivene stavke',
  excludes: 'Izuzmi',
  maxFiles: 'Najviše datoteka za upoređivanje',
  find: 'Pronađi',
  cancel: 'Otkaži',
  invalidNumber: 'Unesite broj.',
  tooLarge: (max: number) => `Najviše ${formatCount(max)}.`,
  noFolder: 'Nema fascikle u kojoj bi se tražilo.',
  header: 'Duplikati',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, ${redundant} suvišno`,
  scanning: (f: number) => `skeniranje… ${files(f, formatCount(f))}`,
  hashing: (done: string, total: string) => `upoređivanje sadržaja… ${done} od ${total}`,
  keep: 'Zadrži:',
  keepNewest: 'najnoviju',
  keepOldest: 'najstariju',
  keepFirst: 'prvu',
  keepTitle:
    'Označava sve datoteke svake grupe osim jedne – označene izbrišite tasterom F8 (korpa za otpatke)',
  groupColumn: 'Grupa',
  sizeOnlyHeader:
    'samo ista veličina – sadržaji nisu upoređeni, nema pomoći pri izboru šta se zadržava',
  sizeOnlyDelete:
    'Ove datoteke imaju samo istu veličinu – njihovi sadržaji nisu upoređeni i lako mogu da se razlikuju.',
  wholeGroups: (n: number) =>
    `Označene su sve datoteke u ${n} ${form(n, {
      one: 'grupi',
      few: 'grupe',
      other: 'grupa',
    })} duplikata – ne bi ostala nijedna njihova kopija.`,
  mode: 'Pronađi',
  modeExact: 'tačne duplikate (isti sadržaj)',
  modeImages: 'slične slike',
  modeComics: 'slične stripove (.cbz, .cbr, .cb7)',
  names: 'Obrasci imena datoteka',
  namesHint: 'npr. *.jpg;*.png – prazno = sve',
  paranoid: 'uporedi i bajt po bajt (sporije)',
  similarity: 'Sličnost',
  strict: 'strogo',
  loose: 'slobodno',
  thresholdValue: (n: number) => `dozvoljena razlika: ${n} od 64 bita`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC i AVIF nisu podržani',
  ruleSet: 'Zatim označi pomoću',
  ruleSetHint: 'samo označava – ništa se ne briše dok ne potvrdite',
  noRules: 'bez pravila (ne označavaj ništa)',
  builtIn: {
    copyNamesThenOldest: 'Brišu se datoteke sa imenom kopije, inače se zadržava najstarija',
    oldest: 'Zadrži najstariju',
    newest: 'Zadrži najnoviju',
    shortestPath: 'Zadrži najkraću putanju',
    resolution: 'Zadrži najveću rezoluciju, zatim najveću datoteku',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'slične slike' : mode === 'comics' ? 'slični stripovi' : 'tačni',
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
  apply: 'Primeni',
  applyTitle: 'Označava kopije po izabranim pravilima (zamenjuje postojeće oznake)',
  rulesButton: 'Pravila…',
  deleteButton: 'Izbriši…',
  deleteTitle: 'Briše označene kopije – najpre potvrđujete (F8)',
  ruleSetLabel: 'Skup pravila',
  replaceManual: 'Primeniti pravila i zameniti vaše oznake?',
  decisionColumn: 'Odluka',
  decision: {
    keep: 'zadrži',
    delete: 'izbriši',
    same: 'ista datoteka',
    spare: 'čvrsta veza',
    undecided: 'neodlučeno',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Drugo ime (čvrsta veza) datoteke iz ove grupe – ista datoteka, nikada se ne briše',
    spare:
      'Ova datoteka ima i druga imena (čvrste veze) – brisanjem ovog imena ništa se ne bi oslobodilo',
    undecided: 'Nijedno pravilo nije razdvojilo ove datoteke – ništa nije označeno',
  } as Record<string, string>,
  reasonManual: 'vaš izbor',
  reasonLinks: 'ima čvrste veze',
  sameFileNoMark:
    'Ista datoteka kao druga u grupi (čvrsta veza) – njenim brisanjem se ništa ne oslobađa.',
  resolutionColumn: 'Pikseli',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'stranica', few: 'stranice', other: 'stranica' })}`,
  distance: (n: number) =>
    n === 0
      ? 'istovetan izgled'
      : `${n} ${form(n, {
          one: 'bit se razlikuje',
          few: 'bita se razlikuju',
          other: 'bitova se razlikuje',
        })}`,
  groupOf: (g: number, n: number) => `Grupa ${formatCount(g)} od ${formatCount(n)}`,
  groupRegion: 'Datoteke grupe duplikata pod kursorom',
  keepThis: 'Zadrži ovu (Enter)',
  noGroup: 'Postavite kursor na duplikat da biste ovde videli njegovu grupu.',
  rule: {
    oldest: 'najstarija datoteka (po izmeni)',
    newest: 'najnovija datoteka (po izmeni)',
    shortestName: 'najkraće ime',
    longestName: 'najduže ime',
    shortestPath: 'najkraća putanja',
    longestPath: 'najduža putanja',
    pathPattern: 'putanja odgovara obrascu',
    inFolder: 'nalazi se u fascikli',
    noCopySuffix: 'ime bez „copy“ (Kopie, copy, (1) …)',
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
    pathPattern: 'obrazac',
    inFolder: 'fascikla',
    noCopySuffix: 'nije ime kopije',
    largerResolution: 'rezolucija',
    largerFile: 'veća datoteka',
    firstFound: 'prva pronađena',
  } as Record<string, string>,
  preferKeep: 'zadrži ove',
  preferDelete: 'izbriši ove',
  glob: 'Glob',
  regex: 'Regularni izraz',
  caseSensitive: 'Razlikuj velika i mala slova',
  pattern: 'Obrazac',
  folder: 'Fascikla',
  folderFromOther: 'Fascikla druge strane',
  ruleErrors: {
    emptyPattern: 'Pravilo {n}: unesite obrazac.',
    badRegex: 'Pravilo {n}: regularni izraz nije ispravan.',
    noFolder: 'Pravilo {n}: izaberite fasciklu.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravilo {n} nije ispravno.').replace('{n}', String(n)),
  rulesTitle: 'Koja datoteka ostaje?',
  rulesIntro:
    'Pravila se primenjuju redom; odlučuje prvo koje razdvaja datoteke grupe, a sledeća rešavaju nerešeno. Ako nijedno ne odluči, grupa ostaje neoznačena.',
  addRule: 'Dodaj pravilo',
  removeRule: 'Ukloni',
  moveUp: 'Nagore',
  moveDown: 'Nadole',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${form(decided, {
      one: 'grupa odlučena',
      few: 'grupe odlučene',
      other: 'grupa odlučeno',
    })}, neodlučeno: ${formatCount(undecided)}`,
  presetName: 'Sačuvaj kao',
  save: 'Sačuvaj',
  deletePreset: 'Izbriši skup',
  applyAndClose: 'Primeni',
  close: 'Zatvori',
  rulesList: 'Pravila',
  dedupeTitle: 'Izbriši duplikate',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${formatCount(f)} ${form(f, { one: 'kopija', few: 'kopije', other: 'kopija' })} iz ${formatCount(g)} ${form(
      g,
      { one: 'grupe', few: 'grupe', other: 'grupa' },
    )} · oslobađa se ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – odatle se ništa ne briše` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Šta se dešava sa kopijama',
  actionTrash: 'U korpu za otpatke',
  actionPermanent: 'Trajno izbriši',
  actionMove: 'Premesti u fasciklu',
  moveTarget: (path: string) => `U: ${path}`,
  noMoveTarget: 'Druga strana ne prikazuje fasciklu.',
  verifyContent:
    'Neposredno pre toga, svaka kopija se bajt po bajt upoređuje sa datotekom koja ostaje.',
  verifyUnchanged:
    'Neposredno pre toga, za svaku datoteku se proverava da nije izmenjena od pretrage. Slične datoteke nisu iste – pogledajte slike.',
  groupsTitle: 'Grupe',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} od ${n}`,
  previous: 'Prethodne',
  next: 'Sledeće',
  stays: 'ostaje',
  goes: 'uklanja se',
  confirm: (n: number) => `Izbriši ${copies(n)}`,
  confirmMove: (n: number) => `Premesti ${copies(n)}`,
  confirmPermanent: 'Zaista trajno izbrisati?',
  nothingMarked: 'Nijedna kopija nije označena – najpre primenite pravila ili označite kopije.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${form(n, {
      one: 'datoteka nije dirana',
      few: 'datoteke nisu dirane',
      other: 'datoteka nije dirano',
    })} – pogledajte „Zadaci“.`,
};
