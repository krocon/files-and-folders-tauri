import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Palaišanas izvēlne',
  title: 'Mainīt palaišanas izvēlni',
  intro:
    'Jūsu pašu ātrās palaišanas izvēlne (izvēlne „Palaišana”, Alt+S): programmas un skripti ar parametriem, mapes, uz kurām pāriet, apakšizvēlnes. Nekas netiek izpildīts caur čaulu – katrs parametru vārds ir viens arguments.',
  entries: 'Ieraksti',
  noEntries: 'Vēl nav ierakstu – pievienojiet tos ar pogām zemāk.',
  listHelp:
    'Alt+↑/↓ pārvieto, Alt+→/← ievieto augstāk esošajā apakšizvēlnē / izņem no tās, Delete noņem.',
  kinds: {
    program: 'Programma',
    folder: 'Mape',
    submenu: 'Apakšizvēlne',
    separator: 'Atdalītājs',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Mape',
  addSubmenu: 'Apakšizvēlne',
  addSeparator: 'Atdalītājs',
  addCurrentFolder: 'Pašreizējā mape',
  addCursorFile: 'Fails zem kursora',
  addGroup: 'Pievienot',
  arrangeGroup: 'Sakārtot',
  moveUp: 'Augšup',
  moveDown: 'Lejup',
  indent: 'Ievietot apakšizvēlnē',
  outdent: 'Izņemt no apakšizvēlnes',
  remove: 'Noņemt',
  details: 'Ieraksts',
  noSelection: 'Izvēlieties ierakstu kreisajā pusē vai pievienojiet jaunu.',
  label: 'Virsraksts',
  program: 'Komanda (programma vai skripts)',
  programHelp:
    'Programmas nosaukums, kas atrodams PATH (code, notepad.exe), vai absolūts ceļš; ~ ir jūsu mājas mape. Sistēmā macOS arī .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N fails zem kursora (pilns ceļš) · %N tā nosaukums · %O nosaukums bez paplašinājuma · %E paplašinājums · %P / %T aktīvā / otra paneļa mape · %S visi atzīmētie vienumi · %% procentu zīme. Pēdiņas apvieno vārdus.',
  workingDir: 'Sākuma mape',
  workingDirHelp: 'Tukšs = aktīvā paneļa mape. Atļauts %P, %T un ~.',
  terminal: 'Izpildīt termināļa logā',
  terminalHelp: 'Parāda izvadi; pēc tam logs paliek atvērts.',
  folder: 'Mape',
  folderHelp: 'Absolūts ceļš vai ~/… – aktīvais panelis pāriet uz to.',
  shortcut: 'Īsinājumtaustiņš',
  shortcutHelp: 'Nav obligāts; pieraksts kā taustiņu kartē, piem., Alt+Shift+1 vai Mod+Shift+E.',
  shortcutInvalid: 'Tas nav derīgs īsinājumtaustiņš.',
  shortcutTaken: (owner: string) => `Jau izmanto „${owner}”.`,
  separatorInfo: 'Atdalošā līnija starp ierakstiem.',
  submenuInfo: 'Zemāk esošie ieraksti ar lielāku atkāpi pieder šai apakšizvēlnei.',
  newProgram: 'Jauna programma',
  newFolder: 'Jauna mape',
  newSubmenu: 'Jauna apakšizvēlne',
  problems: {
    label: 'Virsraksts ir tukšs.',
    program: 'Komandai jābūt programmas nosaukumam vai absolūtam ceļam bez vietturiem.',
    folder: 'Mapei jābūt absolūtam ceļam (vai jāsākas ar ~).',
    params_quote: 'Parametros nav aizvērtas pēdiņas.',
    params_files: '%S jābūt atsevišķam parametru vārdam.',
    working_dir: 'Sākuma mapei jābūt absolūtam ceļam (vai jāsākas ar %P, %T vai ~).',
    too_deep: 'Pārāk daudz ligzdotu apakšizvēlņu.',
    too_long: 'Pārāk daudz parametru.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    form(n, {
      one: `Pirms saglabāšanas jāizlabo ${n} ieraksts.`,
      other: `Pirms saglabāšanas jāizlabo ${n} ieraksti.`,
    }),
  file: (path: string) => `Saglabāts: ${path}`,
  cancel: 'Atcelt',
  save: 'Saglabāt',
  saveFailed: (reason: string) => `Neizdevās saglabāt: ${reason}`,
  loadFailed: (reason: string) => `Palaišanas izvēlni nevarēja ielādēt: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1
      ? `${label}: palaists`
      : `${label}: palaists ${n} ${form(n, { zero: 'reižu', one: 'reizi', other: 'reizes' })}`,
  noFolder: 'Aktīvajā panelī nav mapes.',
  tooMany: (max: number) =>
    `Ne vairāk kā ${max} ${form(max, { zero: 'ierakstu', one: 'ieraksts', other: 'ieraksti' })}.`,
};
