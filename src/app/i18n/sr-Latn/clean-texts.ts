// Made from ../sr/clean-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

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
      'Fascikla u kojoj nema ničega osim ostataka izdanja (.nfo, .sfv, uzorci …) briše se cela. Sve ostalo je sadržaj i ostaje.',
    custom: 'Vaša imena i obrasci.',
  },
  rules: 'Pravila',
  extras: (names: string) => `Dodaci: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Uzorci: ${shapes} – samo video-snimci (${endings})`,
  loosened: 'šire od podrazumevanog',
  junkMax: 'Dodaci po obrascu do (MiB)',
  sampleMax: 'Uzorci do (MiB)',
  junkDirs: 'I fascikle koje sadrže samo dodatke, a nalaze se pored sadržaja (Sample/ pored filma)',
  emptyDirs: 'Izbriši prazne fascikle',
  junk: 'Smatraj praznim i fascikle koje sadrže samo',
  junkField: 'Imena nepotrebnih datoteka ili obrasci kao *.nfo (razdvojeni znakom ;)',
  patterns: 'Izbriši datoteke koje odgovaraju obrascu',
  patternsField: 'Obrasci imena datoteka (* i ?, razdvojeni znakom ;)',
  listLabel: 'Fascikle',
  colFolder: 'Fascikla',
  colVerdict: 'Procena',
  colRemoves: 'Briše se',
  colKeeps: 'Ostaje',
  verdict: {
    residue: 'ostatak',
    partial: 'delimično',
    keep: 'ostaje',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `uzorak veći od ${limit}`
      : `${n} ${form(n, { one: 'uzorak veći', few: 'uzorka veća', other: 'uzoraka većih' })} od ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${n} ${form(n, { one: 'dodatak veći', few: 'dodatka veća', other: 'dodataka većih' })} od ${limit}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, { one: 'skrivena stavka', few: 'skrivene stavke', other: 'skrivenih stavki' })}`,
  links: (n: number) => `${n} ${form(n, { one: 'veza', few: 'veze', other: 'veza' })}`,
  blocked: (n: number) =>
    `${n} ${form(n, {
      one: 'stavka koja ne može da se proveri',
      few: 'stavke koje ne mogu da se provere',
      other: 'stavki koje ne mogu da se provere',
    })}`,
  junkKept: (n: number) =>
    `${n} ${form(n, {
      one: 'dodatak ostaje',
      few: 'dodatka ostaju',
      other: 'dodataka ostaje',
    })} pored sadržaja`,
  onlyExtras: (n: number) =>
    `samo ${n} ${form(n, { one: 'dodatak', few: 'dodatka', other: 'dodataka' })}`,
  danger: {
    root: 'koren diska ili volumena nikada se ne briše',
    home: 'vaša lična fascikla nikada se ne briše',
    system: 'sistemska fascikla nikada se ne briše',
  },
  linkedRoot: 'dostupna preko veze – nikada se ne briše cela',
  ownFolder: 'sama fascikla panela ostaje',
  incomplete: 'nije potpuno pretraženo',
  empty: 'prazno',
  details: (name: string) => `Detalji – ${name}`,
  detailsNone: 'Detalji',
  colWhat: 'Šta',
  colEntry: 'Stavka',
  colInfo: 'Zašto',
  goes: 'briše se',
  stays: 'ostaje',
  wholeFolder: '(sama fascikla)',
  kindDir: 'fascikla',
  kindFile: 'datoteka',
  emptyDir: 'prazna fascikla',
  matchesPattern: 'odgovara obrascu za brisanje',
  junkInside: (n: number, size: string) =>
    `sa ${n} ${form(n, { one: 'dodatkom', few: 'dodatka', other: 'dodataka' })} (${size})`,
  keepReason: {
    content: 'sadržaj',
    tooLarge: (limit: string) => `dodatak veći od ${limit}`,
    sampleTooLarge: (limit: string) => `uzorak veći od ${limit}`,
    hidden: 'skriveno – nikada se ne dira',
    link: 'veza – nikada se ne prati',
    unreadable: 'nije čitljivo',
    otherFs: 'drugi sistem datoteka',
    special: 'posebna datoteka',
    package: 'paket – nikada se ne otvara',
  },
  moreKept: (n: number) => `… i još ${entries(n)}`,
  keysHelp: 'Razmaknica bira fasciklu ili poništava izbor · ↑ ↓ kretanje · Enter pokreće čišćenje',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', izabrano' : ''}`,
  scanning: 'Pretraživanje…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${form(roots, {
      one: `Čisti se ${roots} fascikla`,
      few: `Čiste se ${roots} fascikle`,
      other: `Čisti se ${roots} fascikli`,
    })} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, {
      one: 'označena datoteka se zanemaruje',
      few: 'označene datoteke se zanemaruju',
      other: 'označenih datoteka se zanemaruje',
    })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'nečitljiva fascikla',
      few: 'nečitljive fascikle',
      other: 'nečitljivih fascikli',
    })}`,
  truncated: 'Pretraga je stala na svom ograničenju – za ostatak izaberite manju fasciklu',
  nothing: 'Nema šta da se izbriše',
  noneSelected: 'Nijedna fascikla nije izabrana',
  tryRelease:
    'Fascikle nisu prazne. Ako su u njima samo ostaci kao što su .nfo datoteke ili uzorci, probajte profil „Ostaci izdanja“.',
  tryReleaseButton: 'Ostaci izdanja',
  mode: 'Brisanje',
  trash: 'u korpu za otpatke',
  permanent: 'trajno',
  cancel: 'Otkaži',
  delete: 'Počisti',
  deletePermanent: 'Trajno izbriši',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  failed: (msg: string) => `Čišćenje nije uspelo: ${msg}`,
  withErrors: (n: number) =>
    `Čišćenje je završeno – ${n} ${form(n, {
      one: 'stavka je ostala',
      few: 'stavke su ostale',
      other: 'stavki je ostalo',
    })} na mestu`,
  doneTrash: (n: number, size: string) =>
    `Počišćeno: ${entries(n)} – ${size} premešteno u korpu za otpatke`,
  donePermanent: (n: number, size: string) => `Počišćeno: ${entries(n)} – oslobođeno ${size}`,
};
