import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? 'karpeta 1' : `${n} karpeta`);

const files = (n: number) => (n === 1 ? 'fitxategi 1' : `${n} fitxategi`);

const entries = (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`);

const are = (n: number) => (n === 1 ? 'da' : 'dira');

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Garbitu karpetak – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} hemen: ${where}`,
  profile: 'Profila',
  profiles: {
    empty: 'Karpeta hutsak bakarrik',
    release: 'Release-hondakinak',
    custom: 'Pertsonalizatua',
  },
  profileHelp: {
    empty: 'Barruan ezer ez duten karpetak – edo .DS_Store, Thumbs.db, desktop.ini bakarrik.',
    release:
      'Release baten hondakinak bakarrik dituen karpeta (.nfo, .sfv, laginak …) osorik ezabatzen da. Gainerako guztia edukia da eta geratu egiten da.',
    custom: 'Zure izen eta eredu propioak.',
  },
  rules: 'Arauak',
  extras: (names: string) => `Gehigarriak: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Laginak: ${shapes} – bideoak bakarrik (${endings})`,
  loosened: 'lehenetsitakoa baino zabalagoa',
  junkMax: 'Ereduaren araberako gehigarriak, gehienez (MiB)',
  sampleMax: 'Laginak, gehienez (MiB)',
  junkDirs:
    'Baita gehigarriak bakarrik dituzten karpetak ere, edukiaren ondoan badaude (Sample/ filmaren ondoan)',
  emptyDirs: 'Ezabatu karpeta hutsak',
  junk: 'Hartu hutsiktzat hauek bakarrik dituzten karpetak',
  junkField: 'Zabor-fitxategien izenak edo ereduak, adibidez *.nfo (; bidez bereizita)',
  patterns: 'Ezabatu eredu hauekin bat datozen fitxategiak',
  patternsField: 'Fitxategi-izenen ereduak (* eta ?, ; bidez bereizita)',
  listLabel: 'Karpetak',
  colFolder: 'Karpeta',
  colVerdict: 'Erabakia',
  colRemoves: 'Ezabatzen da',
  colKeeps: 'Geratzen da',
  verdict: {
    residue: 'hondakina',
    partial: 'zati batean',
    keep: 'geratzen da',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `${limit} baino handiagoa den lagina` : `${limit} baino handiagoak diren ${n} lagin`,
  tooLarge: (n: number, limit: string) =>
    n === 1
      ? `${limit} baino handiagoa den gehigarri 1`
      : `${limit} baino handiagoak diren ${n} gehigarri`,
  hiddenFiles: (n: number) => (n === 1 ? 'ezkutuko sarrera 1' : `ezkutuko ${n} sarrera`),
  links: (n: number) => (n === 1 ? 'esteka 1' : `${n} esteka`),
  blocked: (n: number) =>
    n === 1 ? 'egiaztatu ezin den sarrera 1' : `egiaztatu ezin diren ${n} sarrera`,
  junkKept: (n: number) =>
    n === 1
      ? 'gehigarri 1 edukiaren ondoan geratzen da'
      : `${n} gehigarri edukiaren ondoan geratzen dira`,
  onlyExtras: (n: number) => (n === 1 ? 'gehigarri 1 bakarrik' : `${n} gehigarri bakarrik`),
  danger: {
    root: 'unitate edo bolumen baten erroa ez da inoiz ezabatzen',
    home: 'zure karpeta nagusia ez da inoiz ezabatzen',
    system: 'sistemaren karpeta bat ez da inoiz ezabatzen',
  },
  linkedRoot: 'esteka baten bidez iritsita – ez da inoiz osorik ezabatzen',
  ownFolder: 'panelaren beraren karpeta geratu egiten da',
  incomplete: 'ez da osorik arakatu',
  empty: 'hutsik',
  details: (name: string) => `Xehetasunak – ${name}`,
  detailsNone: 'Xehetasunak',
  colWhat: 'Zer',
  colEntry: 'Sarrera',
  colInfo: 'Zergatik',
  goes: 'ezabatzen da',
  stays: 'geratzen da',
  wholeFolder: '(karpeta bera)',
  kindDir: 'karpeta',
  kindFile: 'fitxategia',
  emptyDir: 'karpeta hutsa',
  matchesPattern: 'ezabatzeko ereduarekin bat dator',
  junkInside: (n: number, size: string) =>
    n === 1 ? `barruan gehigarri 1 (${size})` : `barruan ${n} gehigarri (${size})`,
  keepReason: {
    content: 'edukia',
    tooLarge: (limit: string) => `${limit} baino handiagoa den gehigarria`,
    sampleTooLarge: (limit: string) => `${limit} baino handiagoa den lagina`,
    hidden: 'ezkutukoa – ez da inoiz ukitzen',
    link: 'esteka – ez zaio inoiz jarraitzen',
    unreadable: 'ezin da irakurri',
    otherFs: 'beste fitxategi-sistema bat',
    special: 'fitxategi berezia',
    package: 'paketea – ez da inoiz irekitzen',
  },
  moreKept: (n: number) => `… eta beste ${entries(n)}`,
  keysHelp:
    'Zuriune-teklak karpeta hautatzen du edo hautapena kentzen dio · ↑ ↓ mugitu · Enter teklak garbitzen du',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', hautatuta' : ''}`,
  scanning: 'Bilatzen…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${dirs(roots)} garbituko ${are(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1
      ? 'markatutako fitxategi 1 ez da kontuan hartzen'
      : `markatutako ${n} fitxategi ez dira kontuan hartzen`,
  unreadable: (n: number) => `${dirs(n)} ezin ${are(n)} irakurri`,
  truncated: 'Bilaketa bere mugan gelditu da – aukeratu karpeta txikiago bat gainerakoetarako',
  nothing: 'Ez dago ezer ezabatzeko',
  noneSelected: 'Ez da karpetarik hautatu',
  tryRelease:
    'Karpetak ez daude hutsik. Barruan hondakinak bakarrik badaude, hala nola .nfo fitxategiak edo laginak, probatu “Release-hondakinak” profila.',
  tryReleaseButton: 'Release-hondakinak',
  mode: 'Ezabatu',
  trash: 'zakarrontzira',
  permanent: 'betiko',
  cancel: 'Utzi',
  delete: 'Garbitu',
  deletePermanent: 'Ezabatu betiko',
  noFolder: 'Panel honek ez du karpetarik erakusten',
  failed: (msg: string) => `Garbiketak huts egin du: ${msg}`,
  withErrors: (n: number) => `Garbiketa amaitu da – ${entries(n)} bere lekuan utzi ${are(n)}`,
  doneTrash: (n: number, size: string) =>
    `Garbituta: ${entries(n)} (${size}) zakarrontzira eraman ${are(n)}`,
  donePermanent: (n: number, size: string) =>
    `Garbituta: ${entries(n)} ezabatu ${are(n)} – ${size} libratu dira`,
};
