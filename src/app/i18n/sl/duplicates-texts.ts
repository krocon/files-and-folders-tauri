import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  counted,
  files as fileCount,
  folders,
  form,
  groups as groupCount,
  markedFolders,
} from './words';

const copies = counted({ one: 'kopija', two: 'kopiji', few: 'kopije', other: 'kopij' });
const copiesAcc = counted({ one: 'kopijo', two: 'kopiji', few: 'kopije', other: 'kopij' });

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Najdi dvojnike',
  searchIn: 'Išči v',
  markedFolders: (n) => markedFolders(n),
  folders: (n) => folders(n),
  compare: 'Enako pomeni',
  compareContent: 'enaka vsebina (velikost, nato SHA-256)',
  compareSize: 'samo enaka velikost (hitro, le namig)',
  sameName: 'in enako ime',
  minSize: 'Prezri datoteke, manjše od',
  hidden: 'Skriti elementi',
  excludes: 'Izključi',
  maxFiles: 'Največ datotek za primerjavo',
  find: 'Najdi',
  cancel: 'Prekliči',
  invalidNumber: 'Vnesite število.',
  tooLarge: (max) => `Največ ${formatCount(max)}.`,
  noFolder: 'Ni mape, v kateri bi lahko iskali.',
  header: 'Dvojniki',
  summary: (groups, files, redundant) =>
    `${groupCount(groups, formatCount(groups))}, ${fileCount(files, formatCount(files))}, odveč ${redundant}`,
  scanning: (files) => `pregledovanje… ${fileCount(files, formatCount(files))}`,
  hashing: (done, total) => `primerjanje vsebine… ${done} od ${total}`,
  keep: 'Obdrži:',
  keepNewest: 'najnovejšo',
  keepOldest: 'najstarejšo',
  keepFirst: 'prvo',
  keepTitle: 'V vsaki skupini označi vse datoteke razen ene – označene izbrišite s F8 (v koš)',
  groupColumn: 'Skupina',
  sizeOnlyHeader: 'samo enaka velikost – vsebina ni bila primerjana, brez pomoči pri izbiri',
  sizeOnlyDelete:
    'Te datoteke imajo samo enako velikost – njihova vsebina ni bila primerjana in je lahko povsem različna.',
  wholeGroups: (n) =>
    n === 1
      ? 'V 1 skupini dvojnikov so označene vse datoteke – ne bi ostala nobena kopija.'
      : `V ${n} ${form(n, { one: 'skupini', other: 'skupinah' })} dvojnikov so označene vse datoteke – iz teh skupin ne bi ostala nobena kopija.`,
  mode: 'Najdi',
  modeExact: 'natančne dvojnike (enaka vsebina)',
  modeImages: 'podobne slike',
  modeComics: 'podobne stripe (.cbz, .cbr, .cb7)',
  names: 'Vzorci imen datotek',
  namesHint: 'npr. *.jpg;*.png – prazno = vse',
  paranoid: 'primerjaj tudi bajt za bajtom (počasneje)',
  similarity: 'Podobnost',
  strict: 'strogo',
  loose: 'ohlapno',
  thresholdValue: (n) => `razlikuje se lahko ${n} od 64 bitov`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC in AVIF nista podprta',
  ruleSet: 'Nato označi s pravili',
  ruleSetHint: 'samo označi – nič se ne izbriše, dokler ne potrdite',
  noRules: 'brez pravil (nič se ne označi)',
  builtIn: {
    copyNamesThenOldest: 'Izloči datoteke z imenom kopije, sicer obdrži najstarejšo',
    oldest: 'Obdrži najstarejšo',
    newest: 'Obdrži najnovejšo',
    shortestPath: 'Obdrži najkrajšo pot',
    resolution: 'Obdrži najvišjo ločljivost, nato največjo datoteko',
  },
  modeLabel: (mode) =>
    mode === 'similarImages' ? 'podobne slike' : mode === 'comics' ? 'podobni stripi' : 'natančno',
  toDelete: (files, bytes) =>
    files === 0
      ? 'nič ni označeno'
      : `za izbris ${fileCount(files, formatCount(files))}, sprosti se ${bytes}`,
  undecided: (n) =>
    counted({
      one: 'neodločena skupina',
      two: 'neodločeni skupini',
      few: 'neodločene skupine',
      other: 'neodločenih skupin',
    })(n, formatCount(n)),
  withoutKeep: (n) => `${groupCount(n, formatCount(n))} brez datoteke, ki bi ostala`,
  imaging: (done, total) => `branje slik… ${formatCount(done)} od ${formatCount(total)}`,
  unsupported: (n) => `preskočeno HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Uporabi',
  applyTitle: 'Označi kopije po izbranih pravilih (zamenja obstoječe označitve)',
  rulesButton: 'Pravila…',
  deleteButton: 'Izbriši…',
  deleteTitle: 'Izbriši označene kopije – prej morate potrditi (F8)',
  ruleSetLabel: 'Nabor pravil',
  replaceManual: 'Želite uporabiti pravila in zamenjati svoje označitve?',
  decisionColumn: 'Odločitev',
  decision: {
    keep: 'obdrži',
    delete: 'izbriši',
    same: 'ista datoteka',
    spare: 'trda povezava',
    undecided: 'neodločeno',
  },
  decisionTitle: {
    same: 'Drugo ime (trda povezava) datoteke iz te skupine – ista datoteka, nikoli se ne izbriše',
    spare:
      'Ta datoteka ima še druga imena (trde povezave) – izbris tega imena ne bi sprostil ničesar',
    undecided: 'Nobeno pravilo ni ločilo teh datotek – nič ni označeno',
  },
  reasonManual: 'vaša izbira',
  reasonLinks: 'ima trde povezave',
  sameFileNoMark:
    'Ista datoteka kot druga v skupini (trda povezava) – njen izbris ne sprosti ničesar.',
  resolutionColumn: 'Piksli',
  pages: (n) => counted({ one: 'stran', other: 'strani' })(n, formatCount(n)),
  distance: (n) =>
    n === 0
      ? 'enak videz'
      : counted({
          one: 'bit se razlikuje',
          two: 'bita se razlikujeta',
          few: 'biti se razlikujejo',
          other: 'bitov se razlikuje',
        })(n),
  groupOf: (g, n) => `Skupina ${formatCount(g)} od ${formatCount(n)}`,
  groupRegion: 'Datoteke skupine dvojnikov pod kazalcem',
  keepThis: 'Obdrži to (Enter)',
  noGroup: 'Postavite kazalec na dvojnik, da se tukaj prikaže njegova skupina.',
  rule: {
    oldest: 'najstarejša datoteka (spremenjeno)',
    newest: 'najnovejša datoteka (spremenjeno)',
    shortestName: 'najkrajše ime',
    longestName: 'najdaljše ime',
    shortestPath: 'najkrajša pot',
    longestPath: 'najdaljša pot',
    pathPattern: 'pot ustreza vzorcu',
    inFolder: 'je v mapi',
    noCopySuffix: 'ime brez »copy« (Kopie, copy, (1) …)',
    largerResolution: 'višja ločljivost',
    largerFile: 'večja datoteka',
    firstFound: 'najdena prva',
  },
  ruleShort: {
    oldest: 'najstarejša',
    newest: 'najnovejša',
    shortestName: 'najkrajše ime',
    longestName: 'najdaljše ime',
    shortestPath: 'najkrajša pot',
    longestPath: 'najdaljša pot',
    pathPattern: 'vzorec',
    inFolder: 'mapa',
    noCopySuffix: 'ni ime kopije',
    largerResolution: 'ločljivost',
    largerFile: 'večja datoteka',
    firstFound: 'najdena prva',
  },
  preferKeep: 'te obdrži',
  preferDelete: 'te izbriši',
  glob: 'Glob',
  regex: 'Regularni izraz',
  caseSensitive: 'Razlikuj velike in male črke',
  pattern: 'Vzorec',
  folder: 'Mapa',
  folderFromOther: 'Mapa druge strani',
  ruleErrors: {
    emptyPattern: 'Pravilo {n}: vnesite vzorec.',
    badRegex: 'Pravilo {n}: regularni izraz ni veljaven.',
    noFolder: 'Pravilo {n}: izberite mapo.',
  },
  ruleError: (reason, n) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravilo {n} ni veljavno.').replace('{n}', String(n)),
  rulesTitle: 'Katera datoteka ostane?',
  rulesIntro:
    'Pravila se izvajajo po vrsti; odloči prvo, ki loči datoteke skupine, naslednja razrešijo izenačene. Če jih ne loči nobeno, skupina ostane neoznačena.',
  addRule: 'Dodaj pravilo',
  removeRule: 'Odstrani',
  moveUp: 'Gor',
  moveDown: 'Dol',
  rulesPreview: (decided, undecided) =>
    `${counted({
      one: 'odločena skupina',
      two: 'odločeni skupini',
      few: 'odločene skupine',
      other: 'odločenih skupin',
    })(decided, formatCount(decided))}, neodločenih: ${formatCount(undecided)}`,
  presetName: 'Shrani kot',
  save: 'Shrani',
  deletePreset: 'Izbriši nabor',
  applyAndClose: 'Uporabi',
  close: 'Zapri',
  rulesList: 'Pravila',
  dedupeTitle: 'Izbriši dvojnike',
  dedupeSummary: (files, groups, bytes) =>
    `${copies(files, formatCount(files))} iz ${counted({ one: 'skupine', other: 'skupin' })(groups, formatCount(groups))} · sprosti se ${bytes}`,
  dedupeSkipped: (undecided, withoutKeep) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – iz teh se nič ne izbriše` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Kaj se zgodi s kopijami',
  actionTrash: 'V koš',
  actionPermanent: 'Trajno izbriši',
  actionMove: 'Premakni v mapo',
  moveTarget: (path) => `V: ${path}`,
  noMoveTarget: 'Druga stran ne prikazuje mape.',
  verifyContent: 'Tik pred tem se vsaka kopija bajt za bajtom primerja z datoteko, ki ostane.',
  verifyUnchanged:
    'Tik pred tem se za vsako datoteko preveri, ali je od iskanja ostala nespremenjena. Podobne datoteke niso enake – oglejte si slike.',
  groupsTitle: 'Skupine',
  groupPage: (from, to, n) => `${from}–${to} od ${n}`,
  previous: 'Prejšnja',
  next: 'Naslednja',
  stays: 'ostane',
  goes: 'se odstrani',
  confirm: (n) => `Izbriši ${copiesAcc(n, formatCount(n))}`,
  confirmMove: (n) => `Premakni ${copiesAcc(n, formatCount(n))}`,
  confirmPermanent: 'Želite res trajno izbrisati?',
  nothingMarked: 'Nobena kopija ni označena – najprej uporabite pravila ali označite kopije.',
  dedupeFinished: (title, n) =>
    `${title}: ${counted({
      one: 'datoteka je ostala nespremenjena',
      two: 'datoteki sta ostali nespremenjeni',
      few: 'datoteke so ostale nespremenjene',
      other: 'datotek je ostalo nespremenjenih',
    })(n, formatCount(n))} – glejte Opravila.`,
};
