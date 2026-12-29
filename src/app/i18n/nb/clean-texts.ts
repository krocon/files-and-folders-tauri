import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elementer`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Rydd i mapper – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} i ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Bare tomme mapper',
    release: 'Rester etter utgivelser',
    custom: 'Egendefinert',
  },
  profileHelp: {
    empty: 'Mapper som ikke inneholder noe – eller bare .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'En mappe som bare inneholder rester etter en utgivelse (.nfo, .sfv, prøveklipp …), slettes i sin helhet. Alt annet er innhold og beholdes.',
    custom: 'Dine egne navn og mønstre.',
  },
  rules: 'Regler',
  extras: (names: string) => `Tilleggsfiler: ${names}`,
  samples: (shapes: string, endings: string) => `Prøveklipp: ${shapes} – bare videoer (${endings})`,
  loosened: 'videre enn standardverdiene',
  junkMax: 'Tilleggsfiler etter mønster opptil (MiB)',
  sampleMax: 'Prøveklipp opptil (MiB)',
  junkDirs:
    'Også mapper som bare inneholder tilleggsfiler ved siden av innhold (Sample/ ved siden av filmen)',
  emptyDirs: 'Slett tomme mapper',
  junk: 'Behandle mapper som tomme hvis de bare inneholder',
  junkField: 'Navn på søppelfiler eller mønstre som *.nfo (skilt med ;)',
  patterns: 'Slett filer som passer til',
  patternsField: 'Filnavnmønstre (* og ?, skilt med ;)',
  listLabel: 'Mapper',
  colFolder: 'Mappe',
  colVerdict: 'Vurdering',
  colRemoves: 'Slettes',
  colKeeps: 'Beholdes',
  verdict: {
    residue: 'rester',
    partial: 'delvis',
    keep: 'beholdes',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `prøveklipp større enn ${limit}` : `${n} prøveklipp større enn ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 tilleggsfil større enn ${limit}` : `${n} tilleggsfiler større enn ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 skjult element' : `${n} skjulte elementer`),
  links: (n: number) => (n === 1 ? '1 lenke' : `${n} lenker`),
  blocked: (n: number) =>
    n === 1 ? '1 element som ikke kan kontrolleres' : `${n} elementer som ikke kan kontrolleres`,
  junkKept: (n: number) =>
    n === 1
      ? '1 tilleggsfil beholdes ved siden av innhold'
      : `${n} tilleggsfiler beholdes ved siden av innhold`,
  onlyExtras: (n: number) => (n === 1 ? 'bare 1 tilleggsfil' : `bare ${n} tilleggsfiler`),
  danger: {
    root: 'roten av en stasjon eller et volum slettes aldri',
    home: 'hjemmemappen din slettes aldri',
    system: 'en systemmappe slettes aldri',
  },
  linkedRoot: 'nådd via en lenke – slettes aldri i sin helhet',
  ownFolder: 'selve mappen i panelet beholdes',
  incomplete: 'ikke fullstendig gjennomsøkt',
  empty: 'tom',
  details: (name: string) => `Detaljer – ${name}`,
  detailsNone: 'Detaljer',
  colWhat: 'Hva',
  colEntry: 'Element',
  colInfo: 'Hvorfor',
  goes: 'slettes',
  stays: 'beholdes',
  wholeFolder: '(selve mappen)',
  kindDir: 'mappe',
  kindFile: 'fil',
  emptyDir: 'tom mappe',
  matchesPattern: 'passer til slettemønsteret',
  junkInside: (n: number, size: string) =>
    n === 1 ? `med 1 tilleggsfil (${size})` : `med ${n} tilleggsfiler (${size})`,
  keepReason: {
    content: 'innhold',
    tooLarge: (limit: string) => `tilleggsfil større enn ${limit}`,
    sampleTooLarge: (limit: string) => `prøveklipp større enn ${limit}`,
    hidden: 'skjult – røres aldri',
    link: 'lenke – følges aldri',
    unreadable: 'kan ikke leses',
    otherFs: 'et annet filsystem',
    special: 'spesialfil',
    package: 'pakke – åpnes aldri',
  },
  moreKept: (n: number) => `… og ${entries(n)} til`,
  keysHelp: 'Mellomrom velger mappen eller fjerner valget · ↑ ↓ flytter · Enter rydder opp',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', valgt' : ''}`,
  scanning: 'Søker…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Det ryddes i 1 mappe' : `Det ryddes i ${roots} mapper`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 merket fil ignoreres' : `${n} merkede filer ignoreres`,
  unreadable: (n: number) => (n === 1 ? '1 mappe kan ikke leses' : `${n} mapper kan ikke leses`),
  truncated: 'Søket stoppet ved grensen – velg en mindre mappe for resten',
  nothing: 'Ingenting å slette',
  noneSelected: 'Ingen mappe er valgt',
  tryRelease:
    'Mappene er ikke tomme. Hvis de bare inneholder rester som .nfo-filer eller prøveklipp, kan du prøve profilen «Rester etter utgivelser».',
  tryReleaseButton: 'Rester etter utgivelser',
  mode: 'Slett',
  trash: 'til papirkurven',
  permanent: 'permanent',
  cancel: 'Avbryt',
  delete: 'Rydd opp',
  deletePermanent: 'Slett permanent',
  noFolder: 'Denne siden viser ingen mappe',
  failed: (msg: string) => `Oppryddingen mislyktes: ${msg}`,
  withErrors: (n: number) => `Oppryddingen er ferdig – ${entries(n)} ble ikke fjernet`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} ryddet opp – ${size} flyttet til papirkurven`,
  donePermanent: (n: number, size: string) => `${entries(n)} ryddet opp – ${size} frigjort`,
};
