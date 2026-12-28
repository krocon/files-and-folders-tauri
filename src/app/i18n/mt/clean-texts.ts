import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders, links as linksOf } from './words';

const samples = counted('kampjun', 'kampjuni');
const extras = counted('fajl aċċessorju', 'fajls aċċessorji');
const hidden = counted('element moħbi', 'elementi moħbija');

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Naddaf il-folders – ${where}`,
  folders: (n: number) => folders(n),
  foldersIn: (n: number, where: string) => `${folders(n)} fi ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Folders vojta biss',
    release: 'Fdalijiet ta’ releases',
    custom: 'Personalizzat',
  },
  profileHelp: {
    empty: 'Folders li ma fihom xejn – jew .DS_Store, Thumbs.db u desktop.ini biss.',
    release:
      'Folder li fih biss fdalijiet ta’ release (.nfo, .sfv, kampjuni …) jitneħħa kollu kemm hu. Kull ħaġa oħra hija kontenut u tibqa’.',
    custom: 'Ismijiet u mudelli tiegħek.',
  },
  rules: 'Regoli',
  extras: (names: string) => `Fajls aċċessorji: ${names}`,
  samples: (shapes: string, endings: string) => `Kampjuni: ${shapes} – vidjows biss (${endings})`,
  loosened: 'usa’ mill-valuri predefiniti',
  junkMax: 'Fajls aċċessorji skont mudell sa (MiB)',
  sampleMax: 'Kampjuni sa (MiB)',
  junkDirs:
    'Ukoll folders li fihom biss fajls aċċessorji ħdejn il-kontenut (Sample/ ħdejn il-film)',
  emptyDirs: 'Ħassar il-folders vojta',
  junk: 'Qis bħala vojta l-folders li fihom biss',
  junkField: 'Ismijiet jew mudelli ta’ fajls żejda bħal *.nfo (separati b’;)',
  patterns: 'Ħassar il-fajls li jaqblu ma’',
  patternsField: 'Mudelli tal-ismijiet tal-fajls (* u ?, separati b’;)',
  listLabel: 'Folders',
  colFolder: 'Folder',
  colVerdict: 'Riżultat',
  colRemoves: 'Jitħassar',
  colKeeps: 'Jibqa’',
  verdict: {
    residue: 'fdal',
    partial: 'parzjali',
    keep: 'jibqa’',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `kampjun akbar minn ${limit}` : `${samples(n)} akbar minn ${limit}`,
  tooLarge: (n: number, limit: string) => `${extras(n)} akbar minn ${limit}`,
  hiddenFiles: (n: number) => hidden(n),
  links: (n: number) => linksOf(n),
  blocked: (n: number) =>
    n === 1
      ? '1 element li ma jistax jiġi ċċekkjat'
      : `${entries(n)} li ma jistgħux jiġu ċċekkjati`,
  junkKept: (n: number) =>
    n === 1
      ? '1 fajl aċċessorju jibqa’ ħdejn il-kontenut'
      : `${extras(n)} jibqgħu ħdejn il-kontenut`,
  onlyExtras: (n: number) => `${extras(n)} biss`,
  danger: {
    root: 'l-għerq ta’ drive jew volum qatt ma jitħassar',
    home: 'il-folder personali tiegħek qatt ma jitħassar',
    system: 'folder tas-sistema qatt ma jitħassar',
  },
  linkedRoot: 'milħuq permezz ta’ link – qatt ma jitħassar kollu kemm hu',
  ownFolder: 'il-folder tal-pannell innifsu jibqa’',
  incomplete: 'it-tiftix ma sarx b’mod komplut',
  empty: 'vojt',
  details: (name: string) => `Dettalji – ${name}`,
  detailsNone: 'Dettalji',
  colWhat: 'X’jiġri',
  colEntry: 'Element',
  colInfo: 'Għaliex',
  goes: 'jitħassar',
  stays: 'jibqa’',
  wholeFolder: '(il-folder innifsu)',
  kindDir: 'folder',
  kindFile: 'fajl',
  emptyDir: 'folder vojt',
  matchesPattern: 'jaqbel mal-mudell tat-tħassir',
  junkInside: (n: number, size: string) => `b’${extras(n)} (${size})`,
  keepReason: {
    content: 'kontenut',
    tooLarge: (limit: string) => `fajl aċċessorju akbar minn ${limit}`,
    sampleTooLarge: (limit: string) => `kampjun akbar minn ${limit}`,
    hidden: 'moħbi – qatt ma jintmess',
    link: 'link – qatt ma jiġi segwit',
    unreadable: 'ma jinqarax',
    otherFs: 'sistema oħra ta’ fajls',
    special: 'fajl speċjali',
    package: 'pakkett – qatt ma jinfetaħ',
  },
  moreKept: (n: number) => `… u ${entries(n)} ${n === 1 ? 'ieħor' : 'oħra'}`,
  keysHelp: 'Space jagħżel il-folder jew ineħħi l-għażla tiegħu · ↑ ↓ jiċċaqalqu · Enter inaddaf',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', magħżul' : ''}`,
  scanning: 'Qed ifittex…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? '1 folder jitnaddaf' : `${folders(roots)} jitnaddfu`} · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 fajl immarkat jiġi injorat' : `${files(n)} immarkati jiġu injorati`,
  unreadable: (n: number) => (n === 1 ? '1 folder ma jinqarax' : `${folders(n)} ma jinqrawx`),
  truncated: 'It-tiftix waqaf fil-limitu tiegħu – għall-bqija agħżel folder iżgħar',
  nothing: 'M’hemm xejn x’jitħassar',
  noneSelected: 'L-ebda folder magħżul',
  tryRelease:
    'Il-folders mhumiex vojta. Jekk fihom biss fdalijiet bħal fajls .nfo jew kampjuni, ipprova l-profil “Fdalijiet ta’ releases”.',
  tryReleaseButton: 'Fdalijiet ta’ releases',
  mode: 'Ħassar',
  trash: 'fil-landa taż-żibel',
  permanent: 'b’mod permanenti',
  cancel: 'Ikkanċella',
  delete: 'Naddaf',
  deletePermanent: 'Ħassar b’mod permanenti',
  noFolder: 'Din in-naħa ma turi l-ebda folder',
  failed: (msg: string) => `It-tindif falla: ${msg}`,
  withErrors: (n: number) =>
    `It-tindif lest – ${n === 1 ? '1 element tħalla' : `${entries(n)} tħallew`} f’posthom`,
  doneTrash: (n: number, size: string) =>
    `${n === 1 ? 'Tnaddaf 1 element' : `Tnaddfu ${entries(n)}`} – ${size} tmexxew fil-landa taż-żibel`,
  donePermanent: (n: number, size: string) =>
    `${n === 1 ? 'Tnaddaf 1 element' : `Tnaddfu ${entries(n)}`} – ${size} meħlusa`,
};
