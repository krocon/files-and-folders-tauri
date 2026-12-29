import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, folders, form } from './words';

const groupWord = (n: number) => form(n, { one: 'skupina', few: 'skupiny', other: 'skupín' });
const copyWord = (n: number) => form(n, { one: 'kópia', few: 'kópie', other: 'kópií' });
const copyWordAcc = (n: number) => form(n, { one: 'kópiu', few: 'kópie', other: 'kópií' });

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Nájsť duplikáty',
  searchIn: 'Hľadať v',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'označený priečinok',
      few: 'označené priečinky',
      other: 'označených priečinkov',
    })}`,
  folders: (n: number) => folders(n),
  compare: 'Rovnaké znamená',
  compareContent: 'rovnaký obsah (veľkosť, potom SHA-256)',
  compareSize: 'iba rovnaká veľkosť (rýchle, iba orientačné)',
  sameName: 'a rovnaký názov',
  minSize: 'Ignorovať súbory menšie ako',
  hidden: 'Skryté položky',
  excludes: 'Vylúčiť',
  maxFiles: 'Max. počet porovnávaných súborov',
  find: 'Hľadať',
  cancel: 'Zrušiť',
  invalidNumber: 'Zadajte číslo.',
  tooLarge: (max: number) => `Najviac ${formatCount(max)}.`,
  noFolder: 'Nie je k dispozícii priečinok, v ktorom by sa dalo hľadať.',
  // result tab
  header: 'Duplikáty',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groupWord(groups)}, ${formatCount(files)} ${fileWord(files)}, nadbytočné: ${redundant}`,
  scanning: (files: number) => `prehľadáva sa… ${formatCount(files)} ${fileWord(files)}`,
  hashing: (done: string, total: string) => `porovnáva sa obsah… ${done} z ${total}`,
  keep: 'Ponechať:',
  keepNewest: 'najnovší',
  keepOldest: 'najstarší',
  keepFirst: 'prvý',
  keepTitle:
    'Označí v každej skupine všetky súbory okrem jedného – označené odstránite klávesom F8 (kôš)',
  groupColumn: 'Skupina',
  sizeOnlyHeader: 'iba rovnaká veľkosť – obsah sa neporovnával, bez pomôcok na ponechanie',
  sizeOnlyDelete:
    'Tieto súbory majú iba rovnakú veľkosť – ich obsah sa neporovnával a môže sa líšiť.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'V 1 skupine duplikátov sú označené všetky súbory – nezostala by z nej žiadna kópia.'
      : `V ${n} skupinách duplikátov sú označené všetky súbory – nezostala by z nich žiadna kópia.`,
  // design 042: modes, filter, rules
  mode: 'Hľadať',
  modeExact: 'presné duplikáty (rovnaký obsah)',
  modeImages: 'podobné obrázky',
  modeComics: 'podobné komiksy (.cbz, .cbr, .cb7)',
  names: 'Vzory názvov súborov',
  namesHint: 'napr. *.jpg;*.png – prázdne = všetky',
  paranoid: 'porovnať aj bajt po bajte (pomalšie)',
  similarity: 'Podobnosť',
  strict: 'prísna',
  loose: 'voľná',
  thresholdValue: (n: number) =>
    `${form(n, { one: 'môže sa líšiť', few: 'môžu sa líšiť', other: 'môže sa líšiť' })} ${n} zo 64 bitov`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC a AVIF nie sú podporované',
  ruleSet: 'Potom označiť podľa',
  ruleSetHint: 'iba označí – nič sa neodstráni, kým to nepotvrdíte',
  noRules: 'bez pravidiel (nič neoznačiť)',
  builtIn: {
    copyNamesThenOldest: 'Odstrániť súbory s názvom kópie, inak ponechať najstarší',
    oldest: 'Ponechať najstarší',
    newest: 'Ponechať najnovší',
    shortestPath: 'Ponechať najkratšiu cestu',
    resolution: 'Ponechať najvyššie rozlíšenie, potom najväčší súbor',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'podobné obrázky' : mode === 'comics' ? 'podobné komiksy' : 'presné',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'nič nie je označené'
      : `odstrániť ${formatCount(files)} ${fileWord(files)}, uvoľní sa ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'nerozhodnutá skupina',
      few: 'nerozhodnuté skupiny',
      other: 'nerozhodnutých skupín',
    })}`,
  withoutKeep: (n: number) => `${formatCount(n)} ${groupWord(n)} bez súboru na ponechanie`,
  imaging: (done: number, total: number) =>
    `načítavajú sa obrázky… ${formatCount(done)} z ${formatCount(total)}`,
  unsupported: (n: number) =>
    `${formatCount(n)} HEIC/AVIF ${form(n, { one: 'preskočený', few: 'preskočené', other: 'preskočených' })}`,
  apply: 'Použiť',
  applyTitle: 'Označiť kópie podľa vybraných pravidiel (nahradí označenia)',
  rulesButton: 'Pravidlá…',
  deleteButton: 'Odstrániť…',
  deleteTitle: 'Odstrániť označené kópie – najprv to potvrdíte (F8)',
  ruleSetLabel: 'Sada pravidiel',
  replaceManual: 'Použiť pravidlá a nahradiť vaše vlastné označenia?',
  // decisions (column and group view)
  decisionColumn: 'Rozhodnutie',
  decision: {
    keep: 'ponechať',
    delete: 'odstrániť',
    same: 'ten istý súbor',
    spare: 'pevný odkaz',
    undecided: 'nerozhodnuté',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Ďalší názov (pevný odkaz) súboru z tejto skupiny – ten istý súbor, nikdy sa neodstráni',
    spare: 'Tento súbor má ďalšie názvy (pevné odkazy) – odstránením tohto by sa nič neuvoľnilo',
    undecided: 'Žiadne pravidlo tieto súbory nerozlíšilo – nič nie je označené',
  } as Record<string, string>,
  reasonManual: 'určené vami',
  reasonLinks: 'má pevné odkazy',
  sameFileNoMark:
    'Ten istý súbor ako iný v skupine (pevný odkaz) – jeho odstránením sa nič neuvoľní.',
  resolutionColumn: 'Pixely',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'strana', few: 'strany', other: 'strán' })}`,
  distance: (n: number) =>
    n === 0
      ? 'rovnaký vzhľad'
      : form(n, {
          one: `líši sa ${n} bit`,
          few: `líšia sa ${n} bity`,
          other: `líši sa ${n} bitov`,
        }),
  // group view (other side)
  groupOf: (g: number, n: number) => `Skupina ${formatCount(g)} z ${formatCount(n)}`,
  groupRegion: 'Súbory skupiny duplikátov pod kurzorom',
  keepThis: 'Ponechať tento (Enter)',
  noGroup: 'Umiestnite kurzor na duplikát a tu uvidíte jeho skupinu.',
  // rules
  rule: {
    oldest: 'najstarší súbor (zmenený)',
    newest: 'najnovší súbor (zmenený)',
    shortestName: 'najkratší názov',
    longestName: 'najdlhší názov',
    shortestPath: 'najkratšia cesta',
    longestPath: 'najdlhšia cesta',
    pathPattern: 'cesta zodpovedá vzoru',
    inFolder: 'nachádza sa v priečinku',
    noCopySuffix: 'názov bez „kópia“ (Kopie, copy, (1) …)',
    largerResolution: 'vyššie rozlíšenie',
    largerFile: 'väčší súbor',
    firstFound: 'nájdený ako prvý',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'najstarší',
    newest: 'najnovší',
    shortestName: 'najkratší názov',
    longestName: 'najdlhší názov',
    shortestPath: 'najkratšia cesta',
    longestPath: 'najdlhšia cesta',
    pathPattern: 'vzor',
    inFolder: 'priečinok',
    noCopySuffix: 'nie názov kópie',
    largerResolution: 'rozlíšenie',
    largerFile: 'väčší súbor',
    firstFound: 'nájdený ako prvý',
  } as Record<string, string>,
  preferKeep: 'tieto ponechať',
  preferDelete: 'tieto odstrániť',
  glob: 'Glob',
  regex: 'Regulárny výraz',
  caseSensitive: 'Rozlišovať veľkosť písmen',
  pattern: 'Vzor',
  folder: 'Priečinok',
  folderFromOther: 'Priečinok druhej strany',
  ruleErrors: {
    emptyPattern: 'Pravidlo {n}: zadajte vzor.',
    badRegex: 'Pravidlo {n}: regulárny výraz je neplatný.',
    noFolder: 'Pravidlo {n}: vyberte priečinok.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravidlo {n} je neplatné.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Ktorý súbor zostane?',
  rulesIntro:
    'Pravidlá sa uplatňujú postupne; rozhodne prvé, ktoré rozlíši súbory v skupine, ďalšie riešia zhodu. Ak ich nerozlíši žiadne, skupina zostane neoznačená.',
  addRule: 'Pridať pravidlo',
  removeRule: 'Odobrať',
  moveUp: 'Nahor',
  moveDown: 'Nadol',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${form(decided, {
      one: 'rozhodnutá skupina',
      few: 'rozhodnuté skupiny',
      other: 'rozhodnutých skupín',
    })}, ${formatCount(undecided)} ${form(undecided, {
      one: 'nerozhodnutá',
      few: 'nerozhodnuté',
      other: 'nerozhodnutých',
    })}`,
  presetName: 'Uložiť ako',
  save: 'Uložiť',
  deletePreset: 'Odstrániť sadu',
  applyAndClose: 'Použiť',
  close: 'Zavrieť',
  rulesList: 'Pravidlá',
  // delete confirmation
  dedupeTitle: 'Odstrániť duplikáty',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${copyWord(files)} z ${formatCount(groups)} ${form(groups, {
      one: 'skupiny',
      other: 'skupín',
    })} · uvoľní sa ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – nič z nich sa neodstráni` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Čo sa stane s kópiami',
  actionTrash: 'Do koša',
  actionPermanent: 'Odstrániť natrvalo',
  actionMove: 'Presunúť do priečinka',
  moveTarget: (path: string) => `Do: ${path}`,
  noMoveTarget: 'Druhá strana nezobrazuje žiadny priečinok.',
  verifyContent:
    'Bezprostredne predtým sa každá kópia porovná bajt po bajte so súborom, ktorý zostane.',
  verifyUnchanged:
    'Bezprostredne predtým sa pri každom súbore overí, že sa od hľadania nezmenil. Podobné súbory nie sú rovnaké – pozrite si obrázky.',
  groupsTitle: 'Skupiny',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} z ${n}`,
  previous: 'Späť',
  next: 'Ďalej',
  stays: 'zostane',
  goes: 'odstráni sa',
  confirm: (n: number) => `Odstrániť ${formatCount(n)} ${copyWordAcc(n)}`,
  confirmMove: (n: number) => `Presunúť ${formatCount(n)} ${copyWordAcc(n)}`,
  confirmPermanent: 'Naozaj odstrániť natrvalo?',
  nothingMarked: 'Nie sú označené žiadne kópie – najprv použite pravidlá alebo označte kópie.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${form(n, {
      one: `${formatCount(n)} súbor zostal nedotknutý`,
      few: `${formatCount(n)} súbory zostali nedotknuté`,
      other: `${formatCount(n)} súborov zostalo nedotknutých`,
    })} – pozrite Úlohy.`,
};
