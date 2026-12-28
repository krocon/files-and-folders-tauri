import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  copies,
  counted,
  files as filesOf,
  folders,
  groups as groupsOf,
  markedFolders,
} from './words';

const undecidedGroups = counted('grupp mhux deċiż', 'gruppi mhux deċiżi');
const pagesOf = counted('paġna', 'paġni');
const bitsOf = counted('bit', 'bits');

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Sib id-duplikati',
  searchIn: 'Fittex fi',
  markedFolders: (n: number) => markedFolders(n),
  folders: (n: number) => folders(n),
  compare: 'Ugwali jfisser',
  compareContent: 'l-istess kontenut (daqs, imbagħad SHA-256)',
  compareSize: 'l-istess daqs biss (mgħaġġel, indikazzjoni biss)',
  sameName: 'u l-istess isem',
  minSize: 'Injora fajls iżgħar minn',
  hidden: 'Elementi moħbija',
  excludes: 'Eskludi',
  maxFiles: 'Mass. ta’ fajls x’jitqabblu',
  find: 'Fittex',
  cancel: 'Ikkanċella',
  invalidNumber: 'Jekk jogħġbok daħħal numru.',
  tooLarge: (max: number) => `L-iktar ${formatCount(max)}.`,
  noFolder: 'M’hemm l-ebda folder fejn tfittex.',
  // result tab
  header: 'Duplikati',
  summary: (groups: number, files: number, redundant: string) =>
    `${groupsOf(groups, formatCount(groups))}, ${filesOf(files, formatCount(files))}, ${redundant} żejda`,
  scanning: (files: number) => `qed jiskennja… ${filesOf(files, formatCount(files))}`,
  hashing: (done: string, total: string) => `qed iqabbel il-kontenut… ${done} minn ${total}`,
  keep: 'Żomm:',
  keepNewest: 'l-aktar riċenti',
  keepOldest: 'l-eqdem',
  keepFirst: 'l-ewwel',
  keepTitle:
    'Jimmarka l-fajls kollha ta’ kull grupp ħlief wieħed – F8 imbagħad iħassar il-fajls immarkati (fil-landa taż-żibel)',
  groupColumn: 'Grupp',
  sizeOnlyHeader:
    'l-istess daqs biss – il-kontenut ma tqabbilx, mingħajr għajnuna biex tagħżel x’iżżomm',
  sizeOnlyDelete:
    'Dawn il-fajls għandhom biss l-istess daqs – il-kontenut tagħhom ma tqabbilx u jista’ jkun differenti.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Il-fajls kollha ta’ 1 grupp ta’ duplikati huma mmarkati – ma tibqa’ l-ebda kopja tagħhom.'
      : `Il-fajls kollha ta’ ${groupsOf(n)} ta’ duplikati huma mmarkati – ma tibqa’ l-ebda kopja tagħhom.`,
  // design 042: modes, filter, rules
  mode: 'Fittex',
  modeExact: 'duplikati eżatti (l-istess kontenut)',
  modeImages: 'immaġnijiet simili',
  modeComics: 'komiks simili (.cbz, .cbr, .cb7)',
  names: 'Mudelli tal-ismijiet tal-fajls',
  namesHint: 'eż. *.jpg;*.png – vojt = kollox',
  paranoid: 'qabbel ukoll byte b’byte (aktar bil-mod)',
  similarity: 'Xebh',
  strict: 'strett',
  loose: 'laxk',
  thresholdValue: (n: number) => `${n} minn 64 bit jistgħu jkunu differenti`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC u AVIF mhumiex appoġġjati',
  ruleSet: 'Imbagħad immarka b’',
  ruleSetHint: 'jimmarka biss – ma jitħassar xejn qabel ma tikkonferma',
  noRules: 'mingħajr regoli (ma timmarka xejn)',
  builtIn: {
    copyNamesThenOldest: 'Ħassar il-fajls b’isem li jixbah lil dak ta’ kopja, inkella żomm l-eqdem',
    oldest: 'Żomm l-eqdem',
    newest: 'Żomm l-aktar riċenti',
    shortestPath: 'Żomm l-iqsar mogħdija',
    resolution: 'Żomm l-ogħla riżoluzzjoni, imbagħad l-akbar fajl',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'immaġnijiet simili'
      : mode === 'comics'
        ? 'komiks simili'
        : 'eżatti',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'xejn immarkat'
      : `ħassar ${filesOf(files, formatCount(files))}, jinħelsu ${bytes}`,
  undecided: (n: number) => undecidedGroups(n, formatCount(n)),
  withoutKeep: (n: number) => `${groupsOf(n, formatCount(n))} mingħajr fajl x’jinżamm`,
  imaging: (done: number, total: number) =>
    `qed jinqraw l-immaġnijiet… ${formatCount(done)} minn ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF maqbuża`,
  apply: 'Applika',
  applyTitle: 'Immarka l-kopji skont ir-regoli magħżula (jissostitwixxi l-marki)',
  rulesButton: 'Regoli…',
  deleteButton: 'Ħassar…',
  deleteTitle: 'Ħassar il-kopji mmarkati – l-ewwel tikkonferma (F8)',
  ruleSetLabel: 'Sett ta’ regoli',
  replaceManual: 'Tapplika r-regoli u tissostitwixxi l-marki tiegħek?',
  // decisions (column and group view)
  decisionColumn: 'Deċiżjoni',
  decision: {
    keep: 'żomm',
    delete: 'ħassar',
    same: 'l-istess fajl',
    spare: 'hard link',
    undecided: 'mhux deċiż',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Isem ieħor (hard link) ta’ fajl f’dan il-grupp – l-istess fajl, qatt ma jitħassar',
    spare: 'Dan il-fajl għandu ismijiet oħra (hard links) – jekk tħassar dan ma jinħeles xejn',
    undecided: 'L-ebda regola ma għażlet bejn dawn il-fajls – xejn mhu mmarkat',
  } as Record<string, string>,
  reasonManual: 'minnek',
  reasonLinks: 'għandu hard links',
  sameFileNoMark: 'L-istess fajl bħal ieħor fil-grupp (hard link) – jekk tħassru ma jinħeles xejn.',
  resolutionColumn: 'Pixels',
  pages: (n: number) => pagesOf(n, formatCount(n)),
  distance: (n: number) =>
    n === 0 ? 'jidhru identiċi' : n === 1 ? '1 bit differenti' : `${bitsOf(n)} differenti`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Grupp ${formatCount(g)} minn ${formatCount(n)}`,
  groupRegion: 'Fajls tal-grupp ta’ duplikati taħt il-kursur',
  keepThis: 'Żomm dan (Enter)',
  noGroup: 'Poġġi l-kursur fuq duplikat biex tara l-grupp tiegħu hawn.',
  // rules
  rule: {
    oldest: 'l-eqdem fajl (immodifikat)',
    newest: 'l-aktar fajl riċenti (immodifikat)',
    shortestName: 'l-iqsar isem',
    longestName: 'l-itwal isem',
    shortestPath: 'l-iqsar mogħdija',
    longestPath: 'l-itwal mogħdija',
    pathPattern: 'il-mogħdija taqbel ma’ mudell',
    inFolder: 'jinsab f’folder',
    noCopySuffix: 'isem mingħajr “copy” (Kopie, copy, (1) …)',
    largerResolution: 'riżoluzzjoni ogħla',
    largerFile: 'fajl akbar',
    firstFound: 'instab l-ewwel',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'l-eqdem',
    newest: 'l-aktar riċenti',
    shortestName: 'l-iqsar isem',
    longestName: 'l-itwal isem',
    shortestPath: 'l-iqsar mogħdija',
    longestPath: 'l-itwal mogħdija',
    pathPattern: 'mudell',
    inFolder: 'folder',
    noCopySuffix: 'mhux isem ta’ kopja',
    largerResolution: 'riżoluzzjoni',
    largerFile: 'fajl akbar',
    firstFound: 'instab l-ewwel',
  } as Record<string, string>,
  preferKeep: 'żomm dawn',
  preferDelete: 'ħassar dawn',
  glob: 'Glob',
  regex: 'Espressjoni regolari',
  caseSensitive: 'Iddistingwi l-ittri kbar/żgħar',
  pattern: 'Mudell',
  folder: 'Folder',
  folderFromOther: 'Folder tan-naħa l-oħra',
  ruleErrors: {
    emptyPattern: 'Regola {n}: daħħal mudell.',
    badRegex: 'Regola {n}: l-espressjoni regolari mhijiex valida.',
    noFolder: 'Regola {n}: agħżel folder.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Ir-regola {n} mhijiex valida.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Liema fajl jibqa’?',
  rulesIntro:
    'Ir-regoli jaħdmu fl-ordni; tiddeċiedi l-ewwel waħda li tagħżel bejn il-fajls ta’ grupp, u dawk ta’ wara jaqtgħu l-każijiet indaqs. Jekk l-ebda waħda ma tiddeċiedi, il-grupp jibqa’ mhux immarkat.',
  addRule: 'Żid regola',
  removeRule: 'Neħħi',
  moveUp: '’Il fuq',
  moveDown: '’L isfel',
  rulesPreview: (decided: number, undecided: number) =>
    `${groupsOf(decided, formatCount(decided))} ${decided === 1 ? 'deċiż' : 'deċiżi'}, ${formatCount(undecided)} mhux deċiżi`,
  presetName: 'Issejvja bħala',
  save: 'Issejvja',
  deletePreset: 'Ħassar is-sett',
  applyAndClose: 'Applika',
  close: 'Agħlaq',
  rulesList: 'Regoli',
  // delete confirmation
  dedupeTitle: 'Ħassar id-duplikati',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${copies(files, formatCount(files))} minn ${groupsOf(groups, formatCount(groups))} · jinħelsu ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – minnhom ma jitħassar xejn` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'X’jiġri mill-kopji',
  actionTrash: 'Fil-landa taż-żibel',
  actionPermanent: 'Ħassar b’mod permanenti',
  actionMove: 'Mexxi f’folder',
  moveTarget: (path: string) => `Fi: ${path}`,
  noMoveTarget: 'In-naħa l-oħra ma turi l-ebda folder.',
  verifyContent: 'Eżatt qabel, kull kopja titqabbel byte b’byte mal-fajl li jibqa’.',
  verifyUnchanged:
    'Eżatt qabel, jiġi ċċekkjat li kull fajl ma nbidilx mit-tiftix ’l hawn. Fajls simili mhumiex l-istess – ħares lejn l-immaġnijiet.',
  groupsTitle: 'Gruppi',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} minn ${n}`,
  previous: 'Preċedenti',
  next: 'Li jmiss',
  stays: 'jibqa’',
  goes: 'jitneħħa',
  confirm: (n: number) => `Ħassar ${copies(n, formatCount(n))}`,
  confirmMove: (n: number) => `Mexxi ${copies(n, formatCount(n))}`,
  confirmPermanent: 'Żgur trid tħassar b’mod permanenti?',
  nothingMarked: 'L-ebda kopja mhi mmarkata – l-ewwel applika r-regoli jew immarka l-kopji.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 fajl tħalla kif kien' : `${filesOf(n, formatCount(n))} tħallew kif kienu`} – ara Kompiti.`,
};
