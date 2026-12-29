import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => `${n} dosje`;

const files = (n: number) => (n === 1 ? '1 skedar' : `${n} skedarë`);

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elemente`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Pastro dosjet – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} në ${where}`,
  profile: 'Profili',
  profiles: {
    empty: 'Vetëm dosjet bosh',
    release: 'Mbetje të release-ve',
    custom: 'I personalizuar',
  },
  profileHelp: {
    empty: 'Dosje që nuk përmbajnë asgjë – ose vetëm .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Një dosje që përmban vetëm mbetje të një release-i (.nfo, .sfv, mostra …) hiqet e tëra. Çdo gjë tjetër është përmbajtje dhe mbetet.',
    custom: 'Emrat dhe modelet tuaja.',
  },
  rules: 'Rregullat',
  extras: (names: string) => `Shtesa: ${names}`,
  samples: (shapes: string, endings: string) => `Mostra: ${shapes} – vetëm video (${endings})`,
  loosened: 'më të gjera se vlerat e parazgjedhura',
  junkMax: 'Shtesa sipas modelit deri në (MiB)',
  sampleMax: 'Mostra deri në (MiB)',
  junkDirs:
    'Edhe dosjet që përmbajnë vetëm shtesa dhe ndodhen pranë përmbajtjes (Sample/ pranë filmit)',
  emptyDirs: 'Fshi dosjet bosh',
  junk: 'Trajto si bosh dosjet që përmbajnë vetëm',
  junkField: 'Emra ose modele skedarësh të panevojshëm si *.nfo (të ndarë me ;)',
  patterns: 'Fshi skedarët që përputhen me',
  patternsField: 'Modele emrash skedarësh (* dhe ?, të ndara me ;)',
  listLabel: 'Dosjet',
  colFolder: 'Dosja',
  colVerdict: 'Vlerësimi',
  colRemoves: 'Fshin',
  colKeeps: 'Mbetet',
  verdict: {
    residue: 'mbetje',
    partial: 'pjesërisht',
    keep: 'mbetet',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `1 mostër më e madhe se ${limit}` : `${n} mostra më të mëdha se ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 shtesë më e madhe se ${limit}` : `${n} shtesa më të mëdha se ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 element i fshehur' : `${n} elemente të fshehura`),
  links: (n: number) => `${n} lidhje`,
  blocked: (n: number) =>
    n === 1 ? '1 element që nuk mund të kontrollohet' : `${n} elemente që nuk mund të kontrollohen`,
  junkKept: (n: number) =>
    n === 1 ? '1 shtesë mbetet pranë përmbajtjes' : `${n} shtesa mbeten pranë përmbajtjes`,
  onlyExtras: (n: number) => (n === 1 ? 'vetëm 1 shtesë' : `vetëm ${n} shtesa`),
  danger: {
    root: 'programi nuk e fshin kurrë rrënjën e një disku ose vëllimi',
    home: 'programi nuk e fshin kurrë dosjen tuaj personale',
    system: 'programi nuk fshin kurrë dosje të sistemit',
  },
  linkedRoot: 'arrihet përmes një lidhjeje – programi nuk e fshin kurrë të tërën',
  ownFolder: 'vetë dosja e panelit mbetet',
  incomplete: 'kërkimi nuk është i plotë',
  empty: 'bosh',
  details: (name: string) => `Detajet – ${name}`,
  detailsNone: 'Detajet',
  colWhat: 'Çfarë',
  colEntry: 'Elementi',
  colInfo: 'Pse',
  goes: 'hiqet',
  stays: 'mbetet',
  wholeFolder: '(vetë dosja)',
  kindDir: 'dosje',
  kindFile: 'skedar',
  emptyDir: 'dosje bosh',
  matchesPattern: 'përputhet me modelin e fshirjes',
  junkInside: (n: number, size: string) =>
    n === 1 ? `me 1 shtesë (${size})` : `me ${n} shtesa (${size})`,
  keepReason: {
    content: 'përmbajtje',
    tooLarge: (limit: string) => `shtesë më e madhe se ${limit}`,
    sampleTooLarge: (limit: string) => `mostër më e madhe se ${limit}`,
    hidden: 'i fshehur – nuk preket kurrë',
    link: 'lidhje – nuk ndiqet kurrë',
    unreadable: 'nuk lexohet',
    otherFs: 'sistem tjetër skedarësh',
    special: 'skedar i veçantë',
    package: 'paketë – nuk hapet kurrë',
  },
  moreKept: (n: number) => (n === 1 ? '… dhe 1 element tjetër' : `… dhe ${n} elemente të tjera`),
  keysHelp: 'Space zgjedh dosjen ose heq zgjedhjen · ↑ ↓ lëviz · Enter pastron',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', e zgjedhur' : ''}`,
  scanning: 'Po kërkohet…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Pastrohet 1 dosje' : `Pastrohen ${roots} dosje`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 skedar i shënuar shpërfillet' : `${n} skedarë të shënuar shpërfillen`,
  unreadable: (n: number) => (n === 1 ? '1 dosje nuk lexohet' : `${n} dosje nuk lexohen`),
  truncated: 'Kërkimi u ndal në kufirin e tij – për pjesën tjetër zgjidhni një dosje më të vogël',
  nothing: 'Nuk ka asgjë për të fshirë',
  noneSelected: 'Nuk është zgjedhur asnjë dosje',
  tryRelease:
    'Dosjet nuk janë bosh. Nëse brenda ka vetëm mbetje, si skedarë .nfo ose mostra, provoni profilin „Mbetje të release-ve“.',
  tryReleaseButton: 'Mbetje të release-ve',
  mode: 'Fshi',
  trash: 'në kosh',
  permanent: 'përgjithmonë',
  cancel: 'Anulo',
  delete: 'Pastro',
  deletePermanent: 'Fshi përgjithmonë',
  noFolder: 'Kjo anë nuk shfaq asnjë dosje',
  failed: (msg: string) => `Pastrimi dështoi: ${msg}`,
  withErrors: (n: number) =>
    `Pastrimi përfundoi – ${n === 1 ? '1 element mbeti në vend' : `${n} elemente mbetën në vend`}`,
  doneTrash: (n: number, size: string) =>
    `${n === 1 ? 'U pastrua' : 'U pastruan'} ${entries(n)} – ${size} u zhvendosën në kosh`,
  donePermanent: (n: number, size: string) =>
    `${n === 1 ? 'U pastrua' : 'U pastruan'} ${entries(n)} – u liruan ${size}`,
};
