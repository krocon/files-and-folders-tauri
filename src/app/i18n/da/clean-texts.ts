import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elementer`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Ryd op i mapper – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} i ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Kun tomme mapper',
    release: 'Release-rester',
    custom: 'Tilpasset',
  },
  profileHelp: {
    empty: 'Mapper uden indhold – eller kun med .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'En mappe, der kun indeholder rester af en release (.nfo, .sfv, samples …), slettes som helhed. Alt andet er indhold og bliver.',
    custom: 'Dine egne navne og mønstre.',
  },
  rules: 'Regler',
  extras: (names: string) => `Ekstrafiler: ${names}`,
  samples: (shapes: string, endings: string) => `Samples: ${shapes} – kun videoer (${endings})`,
  loosened: 'bredere end standarderne',
  junkMax: 'Ekstrafiler efter mønster op til (MiB)',
  sampleMax: 'Samples op til (MiB)',
  junkDirs:
    'Også mapper, der kun har ekstrafiler, ved siden af indhold (Sample/ ved siden af filmen)',
  emptyDirs: 'Slet tomme mapper',
  junk: 'Behandl mapper som tomme, hvis de kun indeholder',
  junkField: 'Navne eller mønstre for overflødige filer, f.eks. *.nfo (adskilt af ;)',
  patterns: 'Slet filer, der passer til',
  patternsField: 'Filnavnemønstre (* og ?, adskilt af ;)',
  listLabel: 'Mapper',
  colFolder: 'Mappe',
  colVerdict: 'Vurdering',
  colRemoves: 'Sletter',
  colKeeps: 'Bliver',
  verdict: {
    residue: 'rest',
    partial: 'delvist',
    keep: 'bliver',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `sample større end ${limit}` : `${n} samples større end ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 ekstrafil større end ${limit}` : `${n} ekstrafiler større end ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 skjult element' : `${n} skjulte elementer`),
  links: (n: number) => (n === 1 ? '1 link' : `${n} links`),
  blocked: (n: number) =>
    n === 1 ? '1 element, der ikke kan kontrolleres' : `${n} elementer, der ikke kan kontrolleres`,
  junkKept: (n: number) =>
    n === 1
      ? '1 ekstrafil bliver ved siden af indhold'
      : `${n} ekstrafiler bliver ved siden af indhold`,
  onlyExtras: (n: number) => (n === 1 ? 'kun 1 ekstrafil' : `kun ${n} ekstrafiler`),
  danger: {
    root: 'roden af et drev eller en diskenhed slettes aldrig',
    home: 'din hjemmemappe slettes aldrig',
    system: 'en systemmappe slettes aldrig',
  },
  linkedRoot: 'nået via et link – slettes aldrig som helhed',
  ownFolder: 'selve panelets mappe bliver',
  incomplete: 'ikke gennemsøgt helt',
  empty: 'tom',
  details: (name: string) => `Detaljer – ${name}`,
  detailsNone: 'Detaljer',
  colWhat: 'Hvad',
  colEntry: 'Element',
  colInfo: 'Hvorfor',
  goes: 'slettes',
  stays: 'bliver',
  wholeFolder: '(selve mappen)',
  kindDir: 'mappe',
  kindFile: 'fil',
  emptyDir: 'tom mappe',
  matchesPattern: 'passer til slettemønsteret',
  junkInside: (n: number, size: string) =>
    n === 1 ? `med 1 ekstrafil (${size})` : `med ${n} ekstrafiler (${size})`,
  keepReason: {
    content: 'indhold',
    tooLarge: (limit: string) => `ekstrafil større end ${limit}`,
    sampleTooLarge: (limit: string) => `sample større end ${limit}`,
    hidden: 'skjult – røres aldrig',
    link: 'link – følges aldrig',
    unreadable: 'kan ikke læses',
    otherFs: 'et andet filsystem',
    special: 'specialfil',
    package: 'pakke – åbnes aldrig',
  },
  moreKept: (n: number) => `… og ${entries(n)} mere`,
  keysHelp: 'Mellemrum vælger mappen til eller fra · ↑ ↓ flytter · Enter rydder op',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', valgt' : ''}`,
  scanning: 'Søger…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Der ryddes op i 1 mappe' : `Der ryddes op i ${roots} mapper`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 markeret fil ignoreres' : `${n} markerede filer ignoreres`,
  unreadable: (n: number) => (n === 1 ? '1 mappe kan ikke læses' : `${n} mapper kan ikke læses`),
  truncated: 'Søgningen stoppede ved sin grænse – vælg en mindre mappe til resten',
  nothing: 'Intet at slette',
  noneSelected: 'Ingen mappe er valgt',
  tryRelease:
    'Mapperne er ikke tomme. Hvis der kun er rester som .nfo-filer eller samples i dem, så prøv profilen ”Release-rester”.',
  tryReleaseButton: 'Release-rester',
  mode: 'Slet',
  trash: 'til papirkurven',
  permanent: 'permanent',
  cancel: 'Annullér',
  delete: 'Ryd op',
  deletePermanent: 'Slet permanent',
  noFolder: 'Denne side viser ingen mappe',
  failed: (msg: string) => `Oprydningen mislykkedes: ${msg}`,
  withErrors: (n: number) => `Oprydningen er færdig – ${entries(n)} blev ikke fjernet`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} ryddet op – ${size} flyttet til papirkurven`,
  donePermanent: (n: number, size: string) => `${entries(n)} ryddet op – ${size} frigjort`,
};
