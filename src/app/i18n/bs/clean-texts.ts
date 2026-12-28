import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form, links } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Čišćenje fascikli – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} u ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Samo prazne fascikle',
    release: 'Ostaci izdanja',
    custom: 'Prilagođeno',
  },
  profileHelp: {
    empty: 'Fascikle u kojima nema ničega – ili samo .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Fascikla u kojoj su samo ostaci izdanja (.nfo, .sfv, probni isječci …) briše se cijela. Sve ostalo je sadržaj i ostaje.',
    custom: 'Vaša vlastita imena i uzorci.',
  },
  rules: 'Pravila',
  extras: (names: string) => `Dodaci: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Probni isječci: ${shapes} – samo video (${endings})`,
  loosened: 'šire od zadanih vrijednosti',
  junkMax: 'Dodaci po uzorku do (MiB)',
  sampleMax: 'Probni isječci do (MiB)',
  junkDirs: 'I fascikle koje sadrže samo dodatke, a nalaze se uz sadržaj (Sample/ pored filma)',
  emptyDirs: 'Izbriši prazne fascikle',
  junk: 'Smatraj praznim fascikle koje sadrže samo',
  junkField: 'Imena nepotrebnih datoteka ili uzorci poput *.nfo (odvojeni znakom ;)',
  patterns: 'Izbriši datoteke koje odgovaraju uzorku',
  patternsField: 'Uzorci imena datoteka (* i ?, odvojeni znakom ;)',
  listLabel: 'Fascikle',
  colFolder: 'Fascikla',
  colVerdict: 'Ocjena',
  colRemoves: 'Briše se',
  colKeeps: 'Ostaje',
  verdict: {
    residue: 'ostatak',
    partial: 'djelimično',
    keep: 'ostaje',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `probni isječak veći od ${limit}`
      : `${n} ${form(n, {
          one: 'probni isječak veći',
          few: 'probna isječka veća',
          other: 'probnih isječaka većih',
        })} od ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${n} ${form(n, { one: 'dodatak veći', few: 'dodatka veća', other: 'dodataka većih' })} od ${limit}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, {
      one: 'skrivena stavka',
      few: 'skrivene stavke',
      other: 'skrivenih stavki',
    })}`,
  links: (n: number) => links(n),
  blocked: (n: number) =>
    `${n} ${form(n, {
      one: 'stavka koja se ne može provjeriti',
      few: 'stavke koje se ne mogu provjeriti',
      other: 'stavki koje se ne mogu provjeriti',
    })}`,
  junkKept: (n: number) =>
    `${n} ${form(n, {
      one: 'dodatak ostaje uz sadržaj',
      few: 'dodatka ostaju uz sadržaj',
      other: 'dodataka ostaje uz sadržaj',
    })}`,
  onlyExtras: (n: number) =>
    `samo ${n} ${form(n, { one: 'dodatak', few: 'dodatka', other: 'dodataka' })}`,
  danger: {
    root: 'korijen diska ili volumena nikada se ne briše',
    home: 'vaša lična fascikla nikada se ne briše',
    system: 'sistemska fascikla nikada se ne briše',
  },
  linkedRoot: 'dostupno preko linka – nikada se ne briše u cijelosti',
  ownFolder: 'sama fascikla panela ostaje',
  incomplete: 'nije potpuno pretraženo',
  empty: 'prazno',
  details: (name: string) => `Detalji – ${name}`,
  detailsNone: 'Detalji',
  colWhat: 'Šta',
  colEntry: 'Stavka',
  colInfo: 'Razlog',
  goes: 'briše se',
  stays: 'ostaje',
  wholeFolder: '(sama fascikla)',
  kindDir: 'fascikla',
  kindFile: 'datoteka',
  emptyDir: 'prazna fascikla',
  matchesPattern: 'odgovara uzorku za brisanje',
  junkInside: (n: number, size: string) =>
    `sadrži ${n} ${form(n, { one: 'dodatak', few: 'dodatka', other: 'dodataka' })} (${size})`,
  keepReason: {
    content: 'sadržaj',
    tooLarge: (limit: string) => `dodatak veći od ${limit}`,
    sampleTooLarge: (limit: string) => `probni isječak veći od ${limit}`,
    hidden: 'skriveno – nikada se ne dira',
    link: 'link – nikada se ne prati',
    unreadable: 'nije čitljivo',
    otherFs: 'drugi sistem datoteka',
    special: 'posebna datoteka',
    package: 'paket – nikada se ne otvara',
  },
  moreKept: (n: number) => `… i još ${entries(n)}`,
  keysHelp: 'Space uključuje ili isključuje fasciklu · ↑ ↓ pomjeranje · Enter čisti',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', izabrano' : ''}`,
  scanning: 'Traženje…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Za čišćenje: ${dirs(roots)} · briše se: ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, {
      one: 'označena datoteka se zanemaruje',
      few: 'označene datoteke se zanemaruju',
      other: 'označenih datoteka se zanemaruje',
    })}`,
  unreadable: (n: number) =>
    `${dirs(n)} ${form(n, {
      one: 'nije čitljiva',
      few: 'nisu čitljive',
      other: 'nije čitljivo',
    })}`,
  truncated: 'Pretraga je stala na svojoj granici – za ostatak izaberite manju fasciklu',
  nothing: 'Nema ničega za brisanje',
  noneSelected: 'Nijedna fascikla nije izabrana',
  tryRelease:
    'Fascikle nisu prazne. Ako su u njima samo ostaci poput .nfo datoteka ili probnih isječaka, pokušajte s profilom „Ostaci izdanja”.',
  tryReleaseButton: 'Ostaci izdanja',
  mode: 'Brisanje',
  trash: 'u smeće',
  permanent: 'trajno',
  cancel: 'Otkaži',
  delete: 'Očisti',
  deletePermanent: 'Izbriši trajno',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  failed: (msg: string) => `Čišćenje nije uspjelo: ${msg}`,
  withErrors: (n: number) => `Čišćenje završeno – nije izbrisano: ${entries(n)}`,
  doneTrash: (n: number, size: string) => `Očišćeno: ${entries(n)} – u smeće premješteno ${size}`,
  donePermanent: (n: number, size: string) => `Očišćeno: ${entries(n)} – oslobođeno ${size}`,
};
