import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 kaust' : `${n} kausta`);

const files = (n: number) => (n === 1 ? '1 fail' : `${n} faili`);

const entries = (n: number) => (n === 1 ? '1 kirje' : `${n} kirjet`);

const extras = (n: number) => (n === 1 ? '1 lisafail' : `${n} lisafaili`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Kaustade korrastamine – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} asukohas ${where}`,
  profile: 'Profiil',
  profiles: {
    empty: 'Ainult tühjad kaustad',
    release: 'Reliisi jäägid',
    custom: 'Kohandatud',
  },
  profileHelp: {
    empty: 'Kaustad, milles pole midagi – või on ainult .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Kaust, milles on ainult reliisi jäägid (.nfo, .sfv, näidisvideod …), kustutatakse tervikuna. Kõik muu on sisu ja jääb alles.',
    custom: 'Teie enda nimed ja mustrid.',
  },
  rules: 'Reeglid',
  extras: (names: string) => `Lisafailid: ${names}`,
  samples: (shapes: string, endings: string) => `Näidised: ${shapes} – ainult videod (${endings})`,
  loosened: 'laiem kui vaikeväärtused',
  junkMax: 'Mustrile vastavad lisafailid kuni (MiB)',
  sampleMax: 'Näidised kuni (MiB)',
  junkDirs:
    'Ka kaustad, milles on ainult lisafailid ja mis asuvad sisu kõrval (Sample/ filmi kõrval)',
  emptyDirs: 'Kustuta tühjad kaustad',
  junk: 'Loe tühjaks kaustad, milles on ainult',
  junkField: 'Rämpsfailide nimed või mustrid, nt *.nfo (eraldaja ;)',
  patterns: 'Kustuta failid, mis vastavad mustrile',
  patternsField: 'Failinime mustrid (* ja ?, eraldaja ;)',
  listLabel: 'Kaustad',
  colFolder: 'Kaust',
  colVerdict: 'Hinnang',
  colRemoves: 'Kustutab',
  colKeeps: 'Jääb alles',
  verdict: {
    residue: 'jääk',
    partial: 'osaliselt',
    keep: 'jääb alles',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `näidis on suurem kui ${limit}` : `näidiseid, mis on suuremad kui ${limit}: ${n}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 lisafail on suurem kui ${limit}` : `lisafaile, mis on suuremad kui ${limit}: ${n}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 peidetud kirje' : `${n} peidetud kirjet`),
  links: (n: number) => (n === 1 ? '1 link' : `${n} linki`),
  blocked: (n: number) =>
    n === 1 ? '1 kirje, mida ei saa kontrollida' : `${n} kirjet, mida ei saa kontrollida`,
  junkKept: (n: number) => `${extras(n)} jääb sisu kõrvale alles`,
  onlyExtras: (n: number) => `ainult ${extras(n)}`,
  danger: {
    root: 'draivi või köite juurkausta ei kustutata kunagi',
    home: 'teie kodukausta ei kustutata kunagi',
    system: 'süsteemikausta ei kustutata kunagi',
  },
  linkedRoot: 'jõuti lingi kaudu – ei kustutata kunagi tervikuna',
  ownFolder: 'paneeli kaust ise jääb alles',
  incomplete: 'pole täielikult läbi otsitud',
  empty: 'tühi',
  details: (name: string) => `Üksikasjad – ${name}`,
  detailsNone: 'Üksikasjad',
  colWhat: 'Mis juhtub',
  colEntry: 'Kirje',
  colInfo: 'Põhjus',
  goes: 'kustutatakse',
  stays: 'jääb alles',
  wholeFolder: '(kaust ise)',
  kindDir: 'kaust',
  kindFile: 'fail',
  emptyDir: 'tühi kaust',
  matchesPattern: 'vastab kustutamismustrile',
  junkInside: (n: number, size: string) => `sisaldab: ${extras(n)} (${size})`,
  keepReason: {
    content: 'sisu',
    tooLarge: (limit: string) => `lisafail on suurem kui ${limit}`,
    sampleTooLarge: (limit: string) => `näidis on suurem kui ${limit}`,
    hidden: 'peidetud – ei puututa kunagi',
    link: 'link – ei järgita kunagi',
    unreadable: 'pole loetav',
    otherFs: 'teine failisüsteem',
    special: 'erifail',
    package: 'pakett – ei avata kunagi',
  },
  moreKept: (n: number) => `… ja veel ${entries(n)}`,
  keysHelp: 'Tühik valib kausta või tühistab valiku · ↑ ↓ liigub · Enter korrastab',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', valitud' : ''}`,
  scanning: 'Otsimine…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Korrastatakse ${dirs(roots)} · kustutatakse ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 märgitud faili eiratakse' : `${n} märgitud faili eiratakse`,
  unreadable: (n: number) => `loetamatuid kaustu: ${n}`,
  truncated: 'Otsing peatus piirangu juures – ülejäänu jaoks valige väiksem kaust',
  nothing: 'Pole midagi kustutada',
  noneSelected: 'Ühtegi kausta pole valitud',
  tryRelease:
    'Kaustad ei ole tühjad. Kui neis on ainult jäägid, nagu .nfo-failid või näidised, proovige profiili „Reliisi jäägid”.',
  tryReleaseButton: 'Reliisi jäägid',
  mode: 'Kustutamine',
  trash: 'prügikasti',
  permanent: 'jäädavalt',
  cancel: 'Loobu',
  delete: 'Korrasta',
  deletePermanent: 'Kustuta jäädavalt',
  noFolder: 'See pool ei näita ühtegi kausta',
  failed: (msg: string) => `Korrastamine nurjus: ${msg}`,
  withErrors: (n: number) => `Korrastamine lõppes – eemaldamata jäi ${entries(n)}`,
  doneTrash: (n: number, size: string) =>
    `Korrastatud: ${entries(n)} – prügikasti teisaldati ${size}`,
  donePermanent: (n: number, size: string) => `Korrastatud: ${entries(n)} – vabanes ${size}`,
};
