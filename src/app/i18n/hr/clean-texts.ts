import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders as dirs, form, unreadableFolders } from './words';

/** "2 popratne datoteke" */
const extras = (n: number) =>
  `${n} ${form(n, { one: 'popratna datoteka', few: 'popratne datoteke', other: 'popratnih datoteka' })}`;

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Očisti mape – ${where}`,
  folders: (n) => dirs(n),
  foldersIn: (n, where) => `${dirs(n)} u ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Samo prazne mape',
    release: 'Ostaci izdanja',
    custom: 'Prilagođeno',
  },
  profileHelp: {
    empty: 'Mape u kojima nema ničega – ili su samo .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Mapa u kojoj su samo ostaci izdanja (.nfo, .sfv, ogledni isječci …) briše se cijela. Sve ostalo je sadržaj i ostaje.',
    custom: 'Vaši vlastiti nazivi i uzorci.',
  },
  rules: 'Pravila',
  extras: (names) => `Popratne datoteke: ${names}`,
  samples: (shapes, endings) => `Ogledni isječci: ${shapes} – samo videozapisi (${endings})`,
  loosened: 'šire od zadanih vrijednosti',
  junkMax: 'Popratne datoteke po uzorku do (MiB)',
  sampleMax: 'Ogledni isječci do (MiB)',
  junkDirs:
    'I mape koje sadrže samo popratne datoteke, a nalaze se uz sadržaj (Sample/ pokraj filma)',
  emptyDirs: 'Izbriši prazne mape',
  junk: 'Smatraj praznima mape koje sadrže samo',
  junkField: 'Nazivi suvišnih datoteka ili uzorci kao što je *.nfo (odvojeni znakom ;)',
  patterns: 'Izbriši datoteke koje odgovaraju',
  patternsField: 'Uzorci naziva datoteka (* i ?, odvojeni znakom ;)',
  listLabel: 'Mape',
  colFolder: 'Mapa',
  colVerdict: 'Ocjena',
  colRemoves: 'Briše se',
  colKeeps: 'Ostaje',
  verdict: {
    residue: 'ostatak',
    partial: 'djelomično',
    keep: 'ostaje',
  },
  counts: (d, f, size) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    `${n} ${form(n, { one: 'ogledni isječak veći', few: 'ogledna isječka veća', other: 'oglednih isječaka većih' })} od ${limit}`,
  tooLarge: (n, limit) =>
    `${n} ${form(n, { one: 'popratna datoteka veća', few: 'popratne datoteke veće', other: 'popratnih datoteka većih' })} od ${limit}`,
  hiddenFiles: (n) =>
    `${n} ${form(n, { one: 'skrivena stavka', few: 'skrivene stavke', other: 'skrivenih stavki' })}`,
  links: (n) => `${n} ${form(n, { one: 'poveznica', few: 'poveznice', other: 'poveznica' })}`,
  blocked: (n) =>
    `${n} ${form(n, { one: 'stavka koja se ne može provjeriti', few: 'stavke koje se ne mogu provjeriti', other: 'stavki koje se ne mogu provjeriti' })}`,
  junkKept: (n) =>
    `${extras(n)} ${form(n, { one: 'ostaje', few: 'ostaju', other: 'ostaje' })} uz sadržaj`,
  onlyExtras: (n) => `samo ${extras(n)}`,
  danger: {
    root: 'korijen pogona ili volumena nikad se ne briše',
    home: 'vaša osobna mapa nikad se ne briše',
    system: 'mapa sustava nikad se ne briše',
  },
  linkedRoot: 'dostupno putem poveznice – nikad se ne briše u cijelosti',
  ownFolder: 'sama mapa panela ostaje',
  incomplete: 'nije potpuno pretraženo',
  empty: 'prazno',
  details: (name) => `Pojedinosti – ${name}`,
  detailsNone: 'Pojedinosti',
  colWhat: 'Što',
  colEntry: 'Stavka',
  colInfo: 'Zašto',
  goes: 'briše se',
  stays: 'ostaje',
  wholeFolder: '(sama mapa)',
  kindDir: 'mapa',
  kindFile: 'datoteka',
  emptyDir: 'prazna mapa',
  matchesPattern: 'odgovara uzorku za brisanje',
  junkInside: (n, size) => `popratne datoteke: ${n} (${size})`,
  keepReason: {
    content: 'sadržaj',
    tooLarge: (limit) => `popratna datoteka veća od ${limit}`,
    sampleTooLarge: (limit) => `ogledni isječak veći od ${limit}`,
    hidden: 'skriveno – nikad se ne dira',
    link: 'poveznica – nikad se ne slijedi',
    unreadable: 'nečitljivo',
    otherFs: 'drugi datotečni sustav',
    special: 'posebna datoteka',
    package: 'paket – nikad se ne otvara',
  },
  moreKept: (n) => `… i još ${entries(n)}`,
  keysHelp: 'Razmaknica odabire mapu ili poništava odabir · ↑ ↓ pomiče · Enter čisti',
  activeRow: (name, verdict, selected) => `${name}: ${verdict}${selected ? ', odabrano' : ''}`,
  scanning: 'Traženje…',
  sum: (roots, d, f, size) =>
    `${form(roots, { one: 'Čisti se', few: 'Čiste se', other: 'Čisti se' })} ${dirs(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    `${n} ${form(n, { one: 'označena datoteka se zanemaruje', few: 'označene datoteke se zanemaruju', other: 'označenih datoteka se zanemaruje' })}`,
  unreadable: (n) => unreadableFolders(n),
  truncated: 'Traženje je stalo na ograničenju – za ostatak odaberite manju mapu',
  nothing: 'Nema se što izbrisati',
  noneSelected: 'Nijedna mapa nije odabrana',
  tryRelease:
    'Mape nisu prazne. Ako su u njima samo ostaci poput datoteka .nfo ili oglednih isječaka, isprobajte profil „Ostaci izdanja”.',
  tryReleaseButton: 'Ostaci izdanja',
  mode: 'Izbriši',
  trash: 'u smeće',
  permanent: 'trajno',
  cancel: 'Odustani',
  delete: 'Očisti',
  deletePermanent: 'Izbriši trajno',
  noFolder: 'Ova strana ne prikazuje mapu',
  failed: (msg) => `Čišćenje nije uspjelo: ${msg}`,
  withErrors: (n) => `Čišćenje je završeno – nije izbrisano: ${entries(n)}`,
  doneTrash: (n, size) => `Očišćeno: ${entries(n)} – ${size} premješteno u smeće`,
  donePermanent: (n, size) => `Očišćeno: ${entries(n)} – oslobođeno ${size}`,
};
