import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, folders, form } from './words';

const groupWord = (n: number) => form(n, { one: 'skupina', few: 'skupiny', other: 'skupin' });
/** Accusative: "smazat 1 kopii". */
const copyWord = (n: number) => form(n, { one: 'kopii', few: 'kopie', other: 'kopií' });

/** Texty hledání duplikátů. */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Najít duplikáty',
  searchIn: 'Hledat v',
  markedFolders: (n: number) =>
    `${n} ${form(n, { one: 'označená složka', few: 'označené složky', other: 'označených složek' })}`,
  folders,
  compare: 'Shodné znamená',
  compareContent: 'stejný obsah (velikost, pak SHA-256)',
  compareSize: 'jen stejná velikost (rychlé, pouze vodítko)',
  sameName: 'a stejný název',
  minSize: 'Ignorovat soubory menší než',
  hidden: 'Skryté položky',
  excludes: 'Vyloučit',
  maxFiles: 'Max. počet porovnávaných souborů',
  find: 'Najít',
  cancel: 'Zrušit',
  invalidNumber: 'Zadejte číslo.',
  tooLarge: (max: number) => `Nejvýše ${formatCount(max)}.`,
  noFolder: 'Není k dispozici žádná složka k prohledání.',
  // result tab
  header: 'Duplikáty',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groupWord(groups)}, ${formatCount(files)} ${fileWord(files)}, nadbytečné: ${redundant}`,
  scanning: (files: number) => `prohledávání… ${formatCount(files)} ${fileWord(files)}`,
  hashing: (done: string, total: string) => `porovnávání obsahu… ${done} z ${total}`,
  keep: 'Ponechat:',
  keepNewest: 'nejnovější',
  keepOldest: 'nejstarší',
  keepFirst: 'první',
  keepTitle:
    'Označí v každé skupině všechny soubory kromě jednoho – označené smažete klávesou F8 (do koše)',
  groupColumn: 'Skupina',
  sizeOnlyHeader: 'jen stejná velikost – obsah neporovnán, bez pomůcek pro ponechání',
  sizeOnlyDelete:
    'Tyto soubory mají jen stejnou velikost – jejich obsah nebyl porovnán, klidně se mohou lišit.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'V 1 skupině duplikátů jsou označeny všechny soubory – nezůstala by z ní žádná kopie.'
      : `Jsou označeny všechny soubory ${n} skupin duplikátů – nezůstala by z nich žádná kopie.`,
  // design 042: modes, filter, rules
  mode: 'Hledat',
  modeExact: 'přesné duplikáty (stejný obsah)',
  modeImages: 'podobné obrázky',
  modeComics: 'podobné komiksy (.cbz, .cbr, .cb7)',
  names: 'Vzory názvů souborů',
  namesHint: 'např. *.jpg;*.png – prázdné = všechny',
  paranoid: 'porovnat navíc bajt po bajtu (pomalejší)',
  similarity: 'Podobnost',
  strict: 'přísná',
  loose: 'volná',
  thresholdValue: (n: number) => `lišit se smí ${n} z 64 bitů`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC a AVIF nejsou podporovány',
  ruleSet: 'Potom označit podle',
  ruleSetHint: 'jen označuje – nic se nesmaže, dokud to nepotvrdíte',
  noRules: 'bez pravidel (nic neoznačovat)',
  builtIn: {
    copyNamesThenOldest: 'Smazat soubory s názvem kopie, jinak ponechat nejstarší',
    oldest: 'Ponechat nejstarší',
    newest: 'Ponechat nejnovější',
    shortestPath: 'Ponechat nejkratší cestu',
    resolution: 'Ponechat nejvyšší rozlišení, pak největší soubor',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'podobné obrázky' : mode === 'comics' ? 'podobné komiksy' : 'přesné',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'nic není označeno'
      : `smazat ${formatCount(files)} ${fileWord(files)}, uvolní se ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'nerozhodnutá skupina', few: 'nerozhodnuté skupiny', other: 'nerozhodnutých skupin' })}`,
  withoutKeep: (n: number) => `${formatCount(n)} ${groupWord(n)} bez souboru k ponechání`,
  imaging: (done: number, total: number) =>
    `načítání obrázků… ${formatCount(done)} z ${formatCount(total)}`,
  unsupported: (n: number) =>
    `${form(n, { one: 'přeskočen', few: 'přeskočeny', other: 'přeskočeno' })} ${formatCount(n)} HEIC/AVIF`,
  apply: 'Použít',
  applyTitle: 'Označí kopie podle zvolených pravidel (nahradí současná označení)',
  rulesButton: 'Pravidla…',
  deleteButton: 'Smazat…',
  deleteTitle: 'Smaže označené kopie – nejprve to potvrdíte (F8)',
  ruleSetLabel: 'Sada pravidel',
  replaceManual: 'Použít pravidla a nahradit vaše vlastní označení?',
  // decisions (column and group view)
  decisionColumn: 'Rozhodnutí',
  decision: {
    keep: 'ponechat',
    delete: 'smazat',
    same: 'tentýž soubor',
    spare: 'pevný odkaz',
    undecided: 'nerozhodnuto',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Další název (pevný odkaz) souboru z této skupiny – tentýž soubor, nikdy se nemaže',
    spare: 'Tento soubor má další názvy (pevné odkazy) – jeho smazáním by se nic neuvolnilo',
    undecided: 'Žádné pravidlo tyto soubory nerozlišilo – nic není označeno',
  } as Record<string, string>,
  reasonManual: 'určeno vámi',
  reasonLinks: 'má pevné odkazy',
  sameFileNoMark:
    'Tentýž soubor jako jiný ve skupině (pevný odkaz) – jeho smazáním se nic neuvolní.',
  resolutionColumn: 'Pixely',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'stránka', few: 'stránky', other: 'stránek' })}`,
  distance: (n: number) =>
    n === 0
      ? 'stejný vzhled'
      : `liší se ${n} ${form(n, { one: 'bit', few: 'bity', other: 'bitů' })}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Skupina ${formatCount(g)} z ${formatCount(n)}`,
  groupRegion: 'Soubory skupiny duplikátů pod kurzorem',
  keepThis: 'Ponechat tento (Enter)',
  noGroup: 'Umístěte kurzor na duplikát a zde uvidíte jeho skupinu.',
  // rules
  rule: {
    oldest: 'nejstarší soubor (podle změny)',
    newest: 'nejnovější soubor (podle změny)',
    shortestName: 'nejkratší název',
    longestName: 'nejdelší název',
    shortestPath: 'nejkratší cesta',
    longestPath: 'nejdelší cesta',
    pathPattern: 'cesta odpovídá vzoru',
    inFolder: 'leží ve složce',
    noCopySuffix: 'název bez „kopie“ (kopie, copy, (1) …)',
    largerResolution: 'vyšší rozlišení',
    largerFile: 'větší soubor',
    firstFound: 'nalezen jako první',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'nejstarší',
    newest: 'nejnovější',
    shortestName: 'nejkratší název',
    longestName: 'nejdelší název',
    shortestPath: 'nejkratší cesta',
    longestPath: 'nejdelší cesta',
    pathPattern: 'vzor',
    inFolder: 'složka',
    noCopySuffix: 'bez názvu kopie',
    largerResolution: 'rozlišení',
    largerFile: 'větší soubor',
    firstFound: 'první nalezený',
  } as Record<string, string>,
  preferKeep: 'tyto ponechat',
  preferDelete: 'tyto smazat',
  glob: 'Glob',
  regex: 'Regulární výraz',
  caseSensitive: 'Rozlišovat velikost písmen',
  pattern: 'Vzor',
  folder: 'Složka',
  folderFromOther: 'Složka druhé strany',
  ruleErrors: {
    emptyPattern: 'Pravidlo {n}: zadejte vzor.',
    badRegex: 'Pravidlo {n}: regulární výraz je neplatný.',
    noFolder: 'Pravidlo {n}: vyberte složku.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Pravidlo {n} je neplatné.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Který soubor zůstane?',
  rulesIntro:
    'Pravidla se používají popořadě; rozhodne první, které soubory ve skupině rozliší, další rozhodují při rovnosti. Pokud je nerozliší žádné, zůstane skupina neoznačená.',
  addRule: 'Přidat pravidlo',
  removeRule: 'Odebrat',
  moveUp: 'Nahoru',
  moveDown: 'Dolů',
  rulesPreview: (decided: number, undecided: number) =>
    `rozhodnuto: ${formatCount(decided)} ${groupWord(decided)}, nerozhodnuto: ${formatCount(undecided)}`,
  presetName: 'Uložit jako',
  save: 'Uložit',
  deletePreset: 'Smazat sadu',
  applyAndClose: 'Použít',
  close: 'Zavřít',
  rulesList: 'Pravidla',
  // delete confirmation
  dedupeTitle: 'Smazat duplikáty',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${form(files, { one: 'kopie', few: 'kopie', other: 'kopií' })} z ${formatCount(groups)} ${form(groups, { one: 'skupiny', other: 'skupin' })} · uvolní se ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – nic z nich se nesmaže` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Co se s kopiemi stane',
  actionTrash: 'Do koše',
  actionPermanent: 'Trvale smazat',
  actionMove: 'Přesunout do složky',
  moveTarget: (path: string) => `Do: ${path}`,
  noMoveTarget: 'Druhá strana nezobrazuje žádnou složku.',
  verifyContent:
    'Bezprostředně předtím se každá kopie porovná bajt po bajtu se souborem, který zůstane.',
  verifyUnchanged:
    'Bezprostředně předtím se u každého souboru ověří, že se od hledání nezměnil. Podobné soubory nejsou stejné – obrázky si prohlédněte.',
  groupsTitle: 'Skupiny',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} z ${n}`,
  previous: 'Předchozí',
  next: 'Další',
  stays: 'zůstane',
  goes: 'odstraní se',
  confirm: (n: number) => `Smazat ${formatCount(n)} ${copyWord(n)}`,
  confirmMove: (n: number) => `Přesunout ${formatCount(n)} ${copyWord(n)}`,
  confirmPermanent: 'Opravdu trvale smazat?',
  nothingMarked: 'Žádné kopie nejsou označeny – nejprve použijte pravidla nebo kopie označte.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${form(n, { one: 'soubor zůstal', few: 'soubory zůstaly', other: 'souborů zůstalo' })} beze změny – viz Úlohy.`,
};
