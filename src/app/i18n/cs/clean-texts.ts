import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entryWord, files, folders, form } from './words';

const sideFiles = (n: number) =>
  `${n} ${form(n, { one: 'vedlejší soubor', few: 'vedlejší soubory', other: 'vedlejších souborů' })}`;

/** Texty dialogu Uklidit složky. */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Uklidit složky – ${where}`,
  folders,
  foldersIn: (n: number, where: string) => `${folders(n)} v ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Jen prázdné složky',
    release: 'Zbytky releasů',
    custom: 'Vlastní',
  },
  profileHelp: {
    empty: 'Složky, ve kterých nic není – nebo jen .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Složka, ve které jsou jen zbytky releasu (.nfo, .sfv, ukázky …), se smaže celá. Vše ostatní je obsah a zůstane.',
    custom: 'Vaše vlastní názvy a vzory.',
  },
  rules: 'Pravidla',
  extras: (names: string) => `Vedlejší soubory: ${names}`,
  samples: (shapes: string, endings: string) => `Ukázky: ${shapes} – jen videa (${endings})`,
  loosened: 'širší než výchozí hodnoty',
  junkMax: 'Vedlejší soubory podle vzoru do (MiB)',
  sampleMax: 'Ukázky do (MiB)',
  junkDirs: 'I složky, které obsahují jen vedlejší soubory, vedle obsahu (Sample/ vedle filmu)',
  emptyDirs: 'Mazat prázdné složky',
  junk: 'Považovat za prázdné složky, které obsahují jen',
  junkField: 'Názvy nebo vzory zbytečných souborů, např. *.nfo (oddělené ;)',
  patterns: 'Mazat soubory odpovídající',
  patternsField: 'Vzory názvů souborů (* a ?, oddělené ;)',
  listLabel: 'Složky',
  colFolder: 'Složka',
  colVerdict: 'Posouzení',
  colRemoves: 'Smaže se',
  colKeeps: 'Zůstane',
  verdict: {
    residue: 'zbytek',
    partial: 'zčásti',
    keep: 'zůstane',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `ukázka větší než ${limit}`
      : `${n} ${form(n, { one: 'ukázka větší', few: 'ukázky větší', other: 'ukázek větších' })} než ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${sideFiles(n)} ${form(n, { one: 'větší', few: 'větší', other: 'větších' })} než ${limit}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, { one: 'skrytá', few: 'skryté', other: 'skrytých' })} ${entryWord(n)}`,
  links: (n: number) => `${n} ${form(n, { one: 'odkaz', few: 'odkazy', other: 'odkazů' })}`,
  blocked: (n: number) => `${entries(n)}, ${n === 1 ? 'kterou' : 'které'} nelze zkontrolovat`,
  junkKept: (n: number) =>
    `${sideFiles(n)} ${form(n, { one: 'zůstane', few: 'zůstanou', other: 'zůstane' })} vedle obsahu`,
  onlyExtras: (n: number) => `jen ${sideFiles(n)}`,
  danger: {
    root: 'kořen disku nebo svazku se nikdy nemaže',
    home: 'vaše domovská složka se nikdy nemaže',
    system: 'systémová složka se nikdy nemaže',
  },
  linkedRoot: 'dostupná přes odkaz – nikdy se nemaže celá',
  ownFolder: 'samotná složka panelu zůstane',
  incomplete: 'neprohledáno úplně',
  empty: 'prázdná',
  details: (name: string) => `Podrobnosti – ${name}`,
  detailsNone: 'Podrobnosti',
  colWhat: 'Co',
  colEntry: 'Položka',
  colInfo: 'Proč',
  goes: 'smaže se',
  stays: 'zůstane',
  wholeFolder: '(samotná složka)',
  kindDir: 'složka',
  kindFile: 'soubor',
  emptyDir: 'prázdná složka',
  matchesPattern: 'odpovídá vzoru pro mazání',
  junkInside: (n: number, size: string) =>
    `včetně ${n} ${form(n, { one: 'vedlejšího souboru', other: 'vedlejších souborů' })} (${size})`,
  keepReason: {
    content: 'obsah',
    tooLarge: (limit: string) => `vedlejší soubor větší než ${limit}`,
    sampleTooLarge: (limit: string) => `ukázka větší než ${limit}`,
    hidden: 'skryté – nikdy se nemění',
    link: 'odkaz – nikdy se nenásleduje',
    unreadable: 'nelze přečíst',
    otherFs: 'jiný souborový systém',
    special: 'speciální soubor',
    package: 'balík – nikdy se neotevírá',
  },
  moreKept: (n: number) =>
    `… a ${n} ${form(n, { one: 'další', few: 'další', other: 'dalších' })} ${entryWord(n)}`,
  keysHelp: 'Mezerník vybere složku nebo výběr zruší · ↑ ↓ posun · Enter uklidí',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', vybráno' : ''}`,
  scanning: 'Hledání…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${folders(roots)} se uklidí · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, { one: 'označený soubor se ignoruje', few: 'označené soubory se ignorují', other: 'označených souborů se ignoruje' })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'složku', few: 'složky', other: 'složek' })} nelze přečíst`,
  truncated: 'Hledání dosáhlo svého limitu – pro zbytek vyberte menší složku',
  nothing: 'Není co smazat',
  noneSelected: 'Není vybrána žádná složka',
  tryRelease:
    'Složky nejsou prázdné. Pokud jsou v nich jen zbytky, jako soubory .nfo nebo ukázky, zkuste profil „Zbytky releasů“.',
  tryReleaseButton: 'Zbytky releasů',
  mode: 'Smazat',
  trash: 'do koše',
  permanent: 'trvale',
  cancel: 'Zrušit',
  delete: 'Uklidit',
  deletePermanent: 'Trvale smazat',
  noFolder: 'Tato strana nezobrazuje žádnou složku',
  failed: (msg: string) => `Úklid se nezdařil: ${msg}`,
  withErrors: (n: number) =>
    `Úklid dokončen – ${entries(n)} ${form(n, { one: 'zůstala', few: 'zůstaly', other: 'zůstalo' })} na místě`,
  doneTrash: (n: number, size: string) => `Uklizeno: ${entries(n)} – ${size} přesunuto do koše`,
  donePermanent: (n: number, size: string) => `Uklizeno: ${entries(n)} – ${size} uvolněno`,
};
