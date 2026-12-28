import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders, unreadableFolders } from './words';

const extras = counted({ one: 'dodatek', two: 'dodatka', few: 'dodatki', other: 'dodatkov' });

/** Texts of the clean-folders dialog (design 008, 077). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Počisti mape – ${where}`,
  folders: (n) => folders(n),
  foldersIn: (n, where) => `${folders(n)} v ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Samo prazne mape',
    release: 'Ostanki izdaj',
    custom: 'Po meri',
  },
  profileHelp: {
    empty: 'Mape, v katerih ni ničesar – ali samo .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Mapa, v kateri so samo še ostanki izdaje (.nfo, .sfv, vzorčni posnetki …), se izbriše v celoti. Vse drugo je vsebina in ostane.',
    custom: 'Vaša lastna imena in vzorci.',
  },
  rules: 'Pravila',
  extras: (names) => `Dodatki: ${names}`,
  samples: (shapes, endings) => `Vzorčni posnetki: ${shapes} – samo videi (${endings})`,
  loosened: 'širše od privzetega',
  junkMax: 'Dodatki po vzorcu do (MiB)',
  sampleMax: 'Vzorčni posnetki do (MiB)',
  junkDirs: 'Tudi mape, ki vsebujejo samo dodatke, poleg vsebine (Sample/ ob filmu)',
  emptyDirs: 'Izbriši prazne mape',
  junk: 'Kot prazne obravnavaj mape, ki vsebujejo samo',
  junkField: 'Imena ali vzorci nepotrebnih datotek, npr. *.nfo (ločeno s ;)',
  patterns: 'Izbriši datoteke, ki ustrezajo',
  patternsField: 'Vzorci imen datotek (* in ?, ločeno s ;)',
  listLabel: 'Mape',
  colFolder: 'Mapa',
  colVerdict: 'Presoja',
  colRemoves: 'Se izbriše',
  colKeeps: 'Ostane',
  verdict: {
    residue: 'ostanek',
    partial: 'delno',
    keep: 'ostane',
  },
  counts: (d, f, size) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    `${counted({
      one: 'vzorčni posnetek, večji',
      two: 'vzorčna posnetka, večja',
      few: 'vzorčni posnetki, večji',
      other: 'vzorčnih posnetkov, večjih',
    })(n)} od ${limit}`,
  tooLarge: (n, limit) =>
    `${counted({
      one: 'dodatek, večji',
      two: 'dodatka, večja',
      few: 'dodatki, večji',
      other: 'dodatkov, večjih',
    })(n)} od ${limit}`,
  hiddenFiles: (n) =>
    counted({
      one: 'skrit element',
      two: 'skrita elementa',
      few: 'skriti elementi',
      other: 'skritih elementov',
    })(n),
  links: (n) => counted({ one: 'povezava', two: 'povezavi', few: 'povezave', other: 'povezav' })(n),
  blocked: (n) =>
    counted({
      one: 'element, ki ga ni mogoče preveriti',
      two: 'elementa, ki ju ni mogoče preveriti',
      few: 'elementi, ki jih ni mogoče preveriti',
      other: 'elementov, ki jih ni mogoče preveriti',
    })(n),
  junkKept: (n) =>
    counted({
      one: 'dodatek ostane ob vsebini',
      two: 'dodatka ostaneta ob vsebini',
      few: 'dodatki ostanejo ob vsebini',
      other: 'dodatkov ostane ob vsebini',
    })(n),
  onlyExtras: (n) => `samo ${extras(n)}`,
  danger: {
    root: 'koren pogona ali nosilca se nikoli ne izbriše',
    home: 'vaša domača mapa se nikoli ne izbriše',
    system: 'sistemska mapa se nikoli ne izbriše',
  },
  linkedRoot: 'doseženo prek povezave – nikoli se ne izbriše v celoti',
  ownFolder: 'mapa samega podokna ostane',
  incomplete: 'ni v celoti preiskano',
  empty: 'prazno',
  details: (name) => `Podrobnosti – ${name}`,
  detailsNone: 'Podrobnosti',
  colWhat: 'Kaj',
  colEntry: 'Element',
  colInfo: 'Zakaj',
  goes: 'se izbriše',
  stays: 'ostane',
  wholeFolder: '(mapa sama)',
  kindDir: 'mapa',
  kindFile: 'datoteka',
  emptyDir: 'prazna mapa',
  matchesPattern: 'ustreza vzorcu za brisanje',
  junkInside: (n, size) =>
    `vsebuje ${counted({ one: 'dodatek', two: 'dodatka', few: 'dodatke', other: 'dodatkov' })(n)} (${size})`,
  keepReason: {
    content: 'vsebina',
    tooLarge: (limit) => `dodatek, večji od ${limit}`,
    sampleTooLarge: (limit) => `vzorčni posnetek, večji od ${limit}`,
    hidden: 'skrito – nikoli se ne spreminja',
    link: 'povezava – nikoli se ji ne sledi',
    unreadable: 'ni berljivo',
    otherFs: 'drug datotečni sistem',
    special: 'posebna datoteka',
    package: 'paket – nikoli se ne odpre',
  },
  moreKept: (n) => `… in še ${entries(n)}`,
  keysHelp: 'Preslednica izbere mapo ali jo izloči · ↑ ↓ premik · Enter počisti',
  activeRow: (name, verdict, selected) => `${name}: ${verdict}${selected ? ', izbrano' : ''}`,
  scanning: 'Iskanje…',
  sum: (roots, d, f, size) =>
    `${counted({
      one: 'mapa bo počiščena',
      two: 'mapi bosta počiščeni',
      few: 'mape bodo počiščene',
      other: 'map bo počiščenih',
    })(roots)} · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    counted({
      one: 'označena datoteka je prezrta',
      two: 'označeni datoteki sta prezrti',
      few: 'označene datoteke so prezrte',
      other: 'označenih datotek je prezrtih',
    })(n),
  unreadable: (n) => unreadableFolders(n),
  truncated: 'Iskanje se je ustavilo pri omejitvi – za preostanek izberite manjšo mapo',
  nothing: 'Ni ničesar za izbrisati',
  noneSelected: 'Nobena mapa ni izbrana',
  tryRelease:
    'Mape niso prazne. Če so v njih samo ostanki, kot so datoteke .nfo ali vzorčni posnetki, poskusite profil »Ostanki izdaj«.',
  tryReleaseButton: 'Ostanki izdaj',
  mode: 'Brisanje',
  trash: 'v koš',
  permanent: 'trajno',
  cancel: 'Prekliči',
  delete: 'Počisti',
  deletePermanent: 'Trajno izbriši',
  noFolder: 'Ta stran ne prikazuje mape',
  failed: (msg) => `Čiščenje ni uspelo: ${msg}`,
  withErrors: (n) =>
    `Čiščenje končano – ${counted({
      one: 'element ni bil odstranjen',
      two: 'elementa nista bila odstranjena',
      few: 'elementi niso bili odstranjeni',
      other: 'elementov ni bilo odstranjenih',
    })(n)}`,
  doneTrash: (n, size) => `Počiščeno: ${entries(n)} – ${size} premaknjeno v koš`,
  donePermanent: (n, size) => `Počiščeno: ${entries(n)} – sproščeno ${size}`,
};
