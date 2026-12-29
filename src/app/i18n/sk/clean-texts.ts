import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders, form } from './words';

/** Files that come along with the content (.nfo, .sfv …). */
const sideFiles = (n: number) =>
  `${n} ${form(n, {
    one: 'sprievodný súbor',
    few: 'sprievodné súbory',
    other: 'sprievodných súborov',
  })}`;

const sideFilesWith = (n: number) =>
  n === 1 ? '1 sprievodným súborom' : `${n} sprievodnými súbormi`;

const bigger = (n: number, limit: string) =>
  `${form(n, { one: 'väčší', few: 'väčšie', other: 'väčších' })} ako ${limit}`;

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Upratať priečinky – ${where}`,
  folders: (n: number) => folders(n),
  foldersIn: (n: number, where: string) => `${folders(n)} v ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Iba prázdne priečinky',
    release: 'Zvyšky releasov',
    custom: 'Vlastný',
  },
  profileHelp: {
    empty: 'Priečinky, v ktorých nič nie je – alebo iba .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Priečinok, ktorý obsahuje iba zvyšky releasu (.nfo, .sfv, ukážky …), sa odstráni celý. Všetko ostatné je obsah a zostane.',
    custom: 'Vaše vlastné názvy a vzory.',
  },
  rules: 'Pravidlá',
  extras: (names: string) => `Sprievodné súbory: ${names}`,
  samples: (shapes: string, endings: string) => `Ukážky: ${shapes} – iba videá (${endings})`,
  loosened: 'širšie ako predvolené hodnoty',
  junkMax: 'Sprievodné súbory podľa vzoru do (MiB)',
  sampleMax: 'Ukážky do (MiB)',
  junkDirs:
    'Aj priečinky, ktoré obsahujú iba sprievodné súbory a sú vedľa obsahu (Sample/ vedľa filmu)',
  emptyDirs: 'Odstrániť prázdne priečinky',
  junk: 'Za prázdne považovať priečinky, ktoré obsahujú iba',
  junkField: 'Názvy alebo vzory nepotrebných súborov, napr. *.nfo (oddelené znakom ;)',
  patterns: 'Odstrániť súbory zodpovedajúce',
  patternsField: 'Vzory názvov súborov (* a ?, oddelené znakom ;)',
  listLabel: 'Priečinky',
  colFolder: 'Priečinok',
  colVerdict: 'Posúdenie',
  colRemoves: 'Odstráni sa',
  colKeeps: 'Zostane',
  verdict: {
    residue: 'zvyšok',
    partial: 'čiastočne',
    keep: 'zostane',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `ukážka väčšia ako ${limit}`
      : `${n} ${form(n, { one: 'ukážka väčšia', few: 'ukážky väčšie', other: 'ukážok väčších' })} ako ${limit}`,
  tooLarge: (n: number, limit: string) => `${sideFiles(n)} ${bigger(n, limit)}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, { one: 'skrytá položka', few: 'skryté položky', other: 'skrytých položiek' })}`,
  links: (n: number) => `${n} ${form(n, { one: 'odkaz', few: 'odkazy', other: 'odkazov' })}`,
  blocked: (n: number) => `${entries(n)}, ${n === 1 ? 'ktorú' : 'ktoré'} nemožno skontrolovať`,
  junkKept: (n: number) =>
    `${sideFiles(n)} ${form(n, { one: 'zostane', few: 'zostanú', other: 'zostane' })} vedľa obsahu`,
  onlyExtras: (n: number) => `iba ${sideFiles(n)}`,
  danger: {
    root: 'koreň disku alebo zväzku sa nikdy neodstráni',
    home: 'váš domovský priečinok sa nikdy neodstráni',
    system: 'systémový priečinok sa nikdy neodstráni',
  },
  linkedRoot: 'dostupný cez odkaz – nikdy sa neodstráni celý',
  ownFolder: 'samotný priečinok panela zostane',
  incomplete: 'neprehľadaný úplne',
  empty: 'prázdny',
  details: (name: string) => `Podrobnosti – ${name}`,
  detailsNone: 'Podrobnosti',
  colWhat: 'Čo',
  colEntry: 'Položka',
  colInfo: 'Prečo',
  goes: 'odstráni sa',
  stays: 'zostane',
  wholeFolder: '(samotný priečinok)',
  kindDir: 'priečinok',
  kindFile: 'súbor',
  emptyDir: 'prázdny priečinok',
  matchesPattern: 'zodpovedá vzoru na odstránenie',
  junkInside: (n: number, size: string) => `s ${sideFilesWith(n)} (${size})`,
  keepReason: {
    content: 'obsah',
    tooLarge: (limit: string) => `sprievodný súbor väčší ako ${limit}`,
    sampleTooLarge: (limit: string) => `ukážka väčšia ako ${limit}`,
    hidden: 'skryté – nikdy sa toho nedotkne',
    link: 'odkaz – nikdy sa nenasleduje',
    unreadable: 'nedá sa prečítať',
    otherFs: 'iný súborový systém',
    special: 'špeciálny súbor',
    package: 'balík – nikdy sa neotvára',
  },
  moreKept: (n: number) => `… a ešte ${entries(n)}`,
  keysHelp: 'Medzerník vyberie priečinok alebo zruší výber · ↑ ↓ posun · Enter uprace',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', vybraný' : ''}`,
  scanning: 'Hľadá sa…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${form(roots, { one: 'Uprace sa', few: 'Upracú sa', other: 'Uprace sa' })} ${folders(roots)} · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    form(n, {
      one: `${n} označený súbor sa ignoruje`,
      few: `${n} označené súbory sa ignorujú`,
      other: `${n} označených súborov sa ignoruje`,
    }),
  unreadable: (n: number) =>
    form(n, {
      one: `${n} priečinok sa nedá prečítať`,
      few: `${n} priečinky sa nedajú prečítať`,
      other: `${n} priečinkov sa nedá prečítať`,
    }),
  truncated: 'Hľadanie sa zastavilo na svojom limite – na zvyšok vyberte menší priečinok',
  nothing: 'Nie je čo odstrániť',
  noneSelected: 'Nie je vybraný žiadny priečinok',
  tryRelease:
    'Priečinky nie sú prázdne. Ak sú v nich iba zvyšky, napríklad súbory .nfo alebo ukážky, skúste profil „Zvyšky releasov“.',
  tryReleaseButton: 'Zvyšky releasov',
  mode: 'Odstrániť',
  trash: 'do koša',
  permanent: 'natrvalo',
  cancel: 'Zrušiť',
  delete: 'Upratať',
  deletePermanent: 'Odstrániť natrvalo',
  noFolder: 'Táto strana nezobrazuje žiadny priečinok',
  failed: (msg: string) => `Upratovanie zlyhalo: ${msg}`,
  withErrors: (n: number) =>
    `Upratovanie dokončené – na mieste ${form(n, { one: 'zostala', few: 'zostali', other: 'zostalo' })} ${entries(n)}`,
  doneTrash: (n: number, size: string) => `Upratané: ${entries(n)} – ${size} presunuté do koša`,
  donePermanent: (n: number, size: string) => `Upratané: ${entries(n)} – uvoľnené ${size}`,
};
