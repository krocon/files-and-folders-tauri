import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders, form } from './words';

const extras = (n: number) =>
  `${n} ${form(n, { one: 'priedas', few: 'priedai', other: 'priedų' })}`;

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Sutvarkyti aplankus – ${where}`,
  folders: (n: number) => folders(n),
  foldersIn: (n: number, where: string) => `${folders(n)}, vieta: ${where}`,
  profile: 'Profilis',
  profiles: {
    empty: 'Tik tušti aplankai',
    release: 'Relizo likučiai',
    custom: 'Pasirinktinis',
  },
  profileHelp: {
    empty: 'Aplankai, kuriuose nieko nėra – arba yra tik .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Aplankas, kuriame yra tik relizo likučiai (.nfo, .sfv, ištraukos…), ištrinamas visas. Visa kita yra turinys ir lieka.',
    custom: 'Jūsų pačių pavadinimai ir šablonai.',
  },
  rules: 'Taisyklės',
  extras: (names: string) => `Priedai: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Ištraukos (sample): ${shapes} – tik vaizdo įrašai (${endings})`,
  loosened: 'plačiau, nei numatyta',
  junkMax: 'Priedai pagal šabloną iki (MiB)',
  sampleMax: 'Ištraukos iki (MiB)',
  junkDirs:
    'Taip pat greta turinio esantys aplankai, kuriuose yra tik priedai (Sample/ šalia filmo)',
  emptyDirs: 'Ištrinti tuščius aplankus',
  junk: 'Tuščiais laikyti aplankus, kuriuose yra tik',
  junkField: 'Nereikalingų failų pavadinimai arba šablonai, pavyzdžiui, *.nfo (skiriami ;)',
  patterns: 'Ištrinti failus, atitinkančius',
  patternsField: 'Failų pavadinimų šablonai (* ir ?, skiriami ;)',
  listLabel: 'Aplankai',
  colFolder: 'Aplankas',
  colVerdict: 'Išvada',
  colRemoves: 'Ištrinama',
  colKeeps: 'Lieka',
  verdict: {
    residue: 'likutis',
    partial: 'iš dalies',
    keep: 'lieka',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `ištrauka, didesnė nei ${limit}`
      : `${n} ${form(n, {
          one: 'ištrauka, didesnė',
          few: 'ištraukos, didesnės',
          other: 'ištraukų, didesnių',
        })} nei ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${n} ${form(n, {
      one: 'priedas, didesnis',
      few: 'priedai, didesni',
      other: 'priedų, didesnių',
    })} nei ${limit}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, {
      one: 'paslėptas elementas',
      few: 'paslėpti elementai',
      other: 'paslėptų elementų',
    })}`,
  links: (n: number) => `${n} ${form(n, { one: 'nuoroda', few: 'nuorodos', other: 'nuorodų' })}`,
  blocked: (n: number) =>
    `${n} ${form(n, {
      one: 'elementas, kurio',
      few: 'elementai, kurių',
      other: 'elementų, kurių',
    })} patikrinti negalima`,
  junkKept: (n: number) => `${extras(n)} lieka greta turinio`,
  onlyExtras: (n: number) => `tik ${extras(n)}`,
  danger: {
    root: 'disko arba tomo šaknis niekada neištrinama',
    home: 'jūsų namų aplankas niekada neištrinamas',
    system: 'sistemos aplankas niekada neištrinamas',
  },
  linkedRoot: 'pasiekta per nuorodą – visas aplankas niekada neištrinamas',
  ownFolder: 'pats skydelio aplankas lieka',
  incomplete: 'ieškota ne iki galo',
  empty: 'tuščias',
  details: (name: string) => `Išsamiau – ${name}`,
  detailsNone: 'Išsamiau',
  colWhat: 'Kas',
  colEntry: 'Elementas',
  colInfo: 'Kodėl',
  goes: 'ištrinama',
  stays: 'lieka',
  wholeFolder: '(pats aplankas)',
  kindDir: 'aplankas',
  kindFile: 'failas',
  emptyDir: 'tuščias aplankas',
  matchesPattern: 'atitinka trynimo šabloną',
  junkInside: (n: number, size: string) =>
    `su ${n} ${form(n, { one: 'priedu', few: 'priedais', other: 'priedų' })} (${size})`,
  keepReason: {
    content: 'turinys',
    tooLarge: (limit: string) => `priedas, didesnis nei ${limit}`,
    sampleTooLarge: (limit: string) => `ištrauka, didesnė nei ${limit}`,
    hidden: 'paslėpta – niekada neliečiama',
    link: 'nuoroda – niekada nesekama',
    unreadable: 'neperskaitoma',
    otherFs: 'kita failų sistema',
    special: 'specialusis failas',
    package: 'paketas – niekada neatidaromas',
  },
  moreKept: (n: number) => `… ir dar ${entries(n)}`,
  keysHelp:
    'Tarpas – pasirinkti aplanką arba panaikinti pasirinkimą · ↑ ↓ – judėti · Enter – sutvarkyti',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', pasirinkta' : ''}`,
  scanning: 'Ieškoma…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `bus ${form(roots, { one: 'sutvarkytas', few: 'sutvarkyti', other: 'sutvarkyta' })} ${folders(roots)} · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `nepaisoma ${n} ${form(n, { one: 'pažymėto failo', other: 'pažymėtų failų' })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'neperskaitomas aplankas',
      few: 'neperskaitomi aplankai',
      other: 'neperskaitomų aplankų',
    })}`,
  truncated: 'Paieška pasiekė ribą ir sustojo – likusiai daliai pasirinkite mažesnį aplanką',
  nothing: 'Nėra ko ištrinti',
  noneSelected: 'Nepasirinktas joks aplankas',
  tryRelease:
    'Aplankai nėra tušti. Jei juose yra tik likučiai, pavyzdžiui, .nfo failai arba ištraukos, išbandykite profilį „Relizo likučiai“.',
  tryReleaseButton: 'Relizo likučiai',
  mode: 'Ištrinti',
  trash: 'į šiukšlinę',
  permanent: 'visam laikui',
  cancel: 'Atšaukti',
  delete: 'Sutvarkyti',
  deletePermanent: 'Ištrinti visam laikui',
  noFolder: 'Šioje pusėje nerodomas joks aplankas',
  failed: (msg: string) => `Sutvarkyti nepavyko: ${msg}`,
  withErrors: (n: number) => `Tvarkymas baigtas – vietoje liko ${entries(n)}`,
  doneTrash: (n: number, size: string) =>
    `Sutvarkyta: ${entries(n)} – ${size} perkelta į šiukšlinę`,
  donePermanent: (n: number, size: string) => `Sutvarkyta: ${entries(n)} – atlaisvinta ${size}`,
};
