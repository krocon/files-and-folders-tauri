import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders as dirs, form } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Sakopt mapes – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} vietā ${where}`,
  profile: 'Profils',
  profiles: {
    empty: 'Tikai tukšas mapes',
    release: 'Laidiena pārpalikumi',
    custom: 'Pielāgots',
  },
  profileHelp: {
    empty: 'Mapes, kurās nav nekā – vai ir tikai .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Mape, kurā ir tikai laidiena pārpalikumi (.nfo, .sfv, paraugi …), tiek dzēsta visa. Viss pārējais ir saturs un paliek.',
    custom: 'Jūsu pašu nosaukumi un šabloni.',
  },
  rules: 'Kārtulas',
  extras: (names: string) => `Papildfaili: ${names}`,
  samples: (shapes: string, endings: string) => `Paraugi: ${shapes} – tikai video (${endings})`,
  loosened: 'plašāk nekā pēc noklusējuma',
  junkMax: 'Papildfaili pēc šablona līdz (MiB)',
  sampleMax: 'Paraugi līdz (MiB)',
  junkDirs:
    'Arī mapes, kurās ir tikai papildfaili un kuras atrodas blakus saturam (Sample/ līdzās filmai)',
  emptyDirs: 'Dzēst tukšas mapes',
  junk: 'Uzskatīt par tukšām mapes, kurās ir tikai',
  junkField: 'Lieko failu nosaukumi vai šabloni, piem., *.nfo (atdalīti ar ;)',
  patterns: 'Dzēst failus, kas atbilst',
  patternsField: 'Failu nosaukumu šabloni (* un ?, atdalīti ar ;)',
  listLabel: 'Mapes',
  colFolder: 'Mape',
  colVerdict: 'Vērtējums',
  colRemoves: 'Dzēš',
  colKeeps: 'Paliek',
  verdict: {
    residue: 'pārpalikums',
    partial: 'daļēji',
    keep: 'paliek',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    form(n, {
      one: `${n} paraugs ir lielāks par ${limit}`,
      other: `${n} paraugi ir lielāki par ${limit}`,
    }),
  tooLarge: (n: number, limit: string) =>
    form(n, {
      one: `${n} papildfails ir lielāks par ${limit}`,
      other: `${n} papildfaili ir lielāki par ${limit}`,
    }),
  hiddenFiles: (n: number) =>
    `${n} ${form(n, { zero: 'slēptu vienumu', one: 'slēpts vienums', other: 'slēpti vienumi' })}`,
  links: (n: number) => `${n} ${form(n, { zero: 'saišu', one: 'saite', other: 'saites' })}`,
  blocked: (n: number) =>
    form(n, {
      one: `${n} vienums, ko nevar pārbaudīt`,
      other: `${n} vienumi, ko nevar pārbaudīt`,
    }),
  junkKept: (n: number) =>
    form(n, {
      one: `${n} papildfails paliek blakus saturam`,
      other: `${n} papildfaili paliek blakus saturam`,
    }),
  onlyExtras: (n: number) =>
    `tikai ${n} ${form(n, { zero: 'papildfailu', one: 'papildfails', other: 'papildfaili' })}`,
  danger: {
    root: 'diska vai sējuma sakne nekad netiek dzēsta',
    home: 'jūsu mājas mape nekad netiek dzēsta',
    system: 'sistēmas mape nekad netiek dzēsta',
  },
  linkedRoot: 'sasniegta caur saiti – nekad netiek dzēsta visa mape',
  ownFolder: 'paneļa mape pati paliek',
  incomplete: 'nav pārmeklēta pilnībā',
  empty: 'tukša',
  details: (name: string) => `Detaļas – ${name}`,
  detailsNone: 'Detaļas',
  colWhat: 'Kas notiek',
  colEntry: 'Vienums',
  colInfo: 'Kāpēc',
  goes: 'dzēš',
  stays: 'paliek',
  wholeFolder: '(pati mape)',
  kindDir: 'mape',
  kindFile: 'fails',
  emptyDir: 'tukša mape',
  matchesPattern: 'atbilst dzēšanas šablonam',
  junkInside: (n: number, size: string) =>
    form(n, {
      one: `ar ${n} papildfailu (${size})`,
      other: `ar ${n} papildfailiem (${size})`,
    }),
  keepReason: {
    content: 'saturs',
    tooLarge: (limit: string) => `papildfails lielāks par ${limit}`,
    sampleTooLarge: (limit: string) => `paraugs lielāks par ${limit}`,
    hidden: 'slēpts – nekad netiek aiztikts',
    link: 'saite – tai nekad neseko',
    unreadable: 'nav nolasāms',
    otherFs: 'cita failu sistēma',
    special: 'īpašs fails',
    package: 'pakotne – nekad netiek atvērta',
  },
  moreKept: (n: number) => `… un vēl ${entries(n)}`,
  keysHelp: 'Atstarpe izvēlas mapi vai atceļ izvēli · ↑ ↓ pārvieto kursoru · Enter sakopj',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', izvēlēta' : ''}`,
  scanning: 'Meklē…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${form(roots, {
      one: `Tiks sakopta ${roots} mape`,
      other: `Tiks sakoptas ${roots} mapes`,
    })} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    form(n, {
      one: `${n} atzīmētais fails tiek ignorēts`,
      other: `${n} atzīmētie faili tiek ignorēti`,
    }),
  unreadable: (n: number) =>
    form(n, { one: `${n} mape nav nolasāma`, other: `${n} mapes nav nolasāmas` }),
  truncated: 'Meklēšana apstājās pie ierobežojuma – pārējam izvēlieties mazāku mapi',
  nothing: 'Nav ko dzēst',
  noneSelected: 'Nav izvēlēta neviena mape',
  tryRelease:
    'Mapes nav tukšas. Ja tajās ir tikai pārpalikumi, piemēram, .nfo faili vai paraugi, izmēģiniet profilu „Laidiena pārpalikumi”.',
  tryReleaseButton: 'Laidiena pārpalikumi',
  mode: 'Dzēst',
  trash: 'pārvietojot uz atkritni',
  permanent: 'neatgriezeniski',
  cancel: 'Atcelt',
  delete: 'Sakopt',
  deletePermanent: 'Dzēst neatgriezeniski',
  noFolder: 'Šajā pusē nav parādīta mape',
  failed: (msg: string) => `Sakopšana neizdevās: ${msg}`,
  withErrors: (n: number) => `Sakopšana pabeigta – uz vietas palika ${entries(n)}`,
  doneTrash: (n: number, size: string) => `Sakopts: ${entries(n)} – uz atkritni pārvietots ${size}`,
  donePermanent: (n: number, size: string) => `Sakopts: ${entries(n)} – atbrīvots ${size}`,
};
