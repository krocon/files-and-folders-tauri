import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importuoti iš „Files and Folders“ (senosios versijos)',
  intro:
    'Perima tai, ką pakeitėte senojoje versijoje (files-and-folders-mr): sparčiuosius klavišus, mygtukus, failų tipus, paieškos šablonus, įrankius, spalvų schemas ir du nustatymus.',
  folder: 'Senosios versijos aplankas',
  folderHelp: 'Saugyklos aplankas, apps/fnf-api/src/assets arba jos assets aplankas.',
  search: 'Ieškoti',
  searching: 'Ieškoma…',
  found: (root: string) => `Rasta: ${root}`,
  notFound: (path: string) => `Senosios versijos konfigūracijos nerasta: ${path}.`,
  areasLegend: 'Ką importuoti',
  areaNames: {
    shortcuts: 'Spartieji klavišai',
    buttons: 'Mygtukai',
    fileTypes: 'Failų tipai',
    search: 'Paieškos šablonai',
    tools: 'Įrankiai',
    colors: 'Spalvų schemos',
    setup: 'Nustatymai',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Spartieji klavišai (${os})`,
  toImport: (n: number) => `importuojama: ${n}`,
  conflicts: (n: number) =>
    `${n} ${form(n, { one: 'konfliktas', few: 'konfliktai', other: 'konfliktų' })}`,
  skipped: (n: number) => `neperkeliama: ${n}`,
  unchanged: (n: number) => `nepakeista: ${n}`,
  nothingNew: 'nieko naujo',
  notFoundArea: 'nerasta',
  details: 'Išsamiau',
  conflictsHeading: 'Konfliktai',
  skippedHeading: 'Neperkeliama',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – jūsų įrašas pakeičiamas`,
  copied: (name: string) => `${name} – jau yra, pridedama kaip kopija`,
  changedSetting: (name: string) => `${name} – jūsų reikšmė pakeičiama`,
  reasons: {
    table_navigation: 'naršymo klavišai dabar priklauso failų sąrašui',
    no_equivalent: 'šios funkcijos nebėra',
    unknown_action: 'nežinomas veiksmas',
    never_fired: 'senojoje versijoje niekada neveikė',
    meta_key: 'naudoja „Windows“ klavišą',
    unknown_key: 'nežinomas klavišas',
    removed: 'senojoje versijoje pašalinta – lieka, kaip yra',
    too_many: 'per daug įrašų',
    old_script: 'naudoja senosios versijos scenarijų',
    invalid: 'netinkamas įrašas',
    not_applicable: 'nereikia – dialogai atidaromi pagrindiniame lange',
    too_big: 'failas per didelis',
    broken: 'failas netinkamas',
    unreadable: 'failo perskaityti nepavyko',
    invalid_shortcut: 'netinkamas spartusis klavišas',
    reserved: 'rezervuotas spartusis klavišas',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Įrankiai paleidžia programas – importavę juos patikrinkite.',
  modeLegend: 'Esant konfliktams',
  merge: 'Sujungti – pirmenybė importui',
  replace: 'Pakeisti mano įrašus pasirinktose srityse',
  modeHelp:
    'Spalvų schemos visada pridedamos. Įrankiai: pakeičiant išlaikomas terminalo nustatymas.',
  backupsNote: 'Šalia kiekvieno keičiamo failo paliekama atsarginė kopija (.bak).',
  importButton: 'Importuoti',
  close: 'Uždaryti',
  confirmTitle: 'Importuoti senąją konfigūraciją?',
  confirmConflicts: (n: number) =>
    `Pasikeis ${n} ${form(n, {
      one: 'esamas įrašas',
      few: 'esami įrašai',
      other: 'esamų įrašų',
    })} (žr. „Išsamiau“). Atsarginės kopijos paliekamos šalia failų.`,
  confirmReplace:
    'Pakeitimas: jūsų įrašai pasirinktose srityse bus pašalinti. Atsarginės kopijos paliekamos šalia failų.',
  importing: 'Importuojama…',
  done: (areas: string) => `Importuota: ${areas}.`,
  doneNothing: 'Niekas neimportuota.',
  backups: (n: number) =>
    `${form(n, {
      one: `Sukurta ${n} atsarginė kopija`,
      few: `Sukurtos ${n} atsarginės kopijos`,
      other: `Sukurta ${n} atsarginių kopijų`,
    })}.`,
  partFailed: (part: string, path: string) => `${part}: įrašyti nepavyko (${path}).`,
  partSkipped: (part: string) =>
    `${part}: praleista – esamo failo perskaityti nepavyko arba jis priklauso naujesnei versijai.`,
  sourceChanged:
    'Įrankiai neimportuoti: po peržiūros senosios versijos failas pasikeitė – ieškokite dar kartą.',
  tooManyTools: 'Įrankiai neimportuoti: jų būtų per daug (daugiausia 200).',
  valueRefused: (key: string) =>
    `${key}: nepakeista – importuojama reikšmė per didelė arba netinkama.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} priklauso ${owner} – įrankiui spartusis klavišas nepriskiriamas`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importuoti nepavyko: ${reason}`,
};
