import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importálás a Files and Folders régi verziójából',
  intro:
    'Átveszi, amit a régi verzióban (files-and-folders-mr) módosított: gyorsbillentyűk, gombok, fájltípusok, keresési minták, eszközök, színsémák és két beállítás.',
  folder: 'A régi telepítés mappája',
  folderHelp: 'A tároló mappája, az apps/fnf-api/src/assets vagy a benne lévő assets mappa.',
  search: 'Keresés',
  searching: 'Keresés…',
  found: (root: string) => `Megtalálva: ${root}`,
  notFound: (path: string) => `Itt nem található a régi verzió konfigurációja: ${path}.`,
  areasLegend: 'Mi legyen importálva',
  areaNames: {
    shortcuts: 'Gyorsbillentyűk',
    buttons: 'Gombok',
    fileTypes: 'Fájltípusok',
    search: 'Keresési minták',
    tools: 'Eszközök',
    colors: 'Színsémák',
    setup: 'Beállítások',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Gyorsbillentyűk (${os})`,
  toImport: (n: number) => `${n} importálandó`,
  conflicts: (n: number) => `${n} ütközés`,
  skipped: (n: number) => `${n} nem kerül át`,
  unchanged: (n: number) => `${n} változatlan`,
  nothingNew: 'nincs új',
  notFoundArea: 'nem található',
  details: 'Részletek',
  conflictsHeading: 'Ütközések',
  skippedHeading: 'Nem kerül át',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – a saját bejegyzése lecserélődik`,
  copied: (name: string) => `${name} – már létezik, másolatként lesz hozzáadva`,
  changedSetting: (name: string) => `${name} – a saját értéke lecserélődik`,
  reasons: {
    table_navigation: 'a navigációs billentyűk már a fájllistához tartoznak',
    no_equivalent: 'ez a funkció már nem létezik',
    unknown_action: 'ismeretlen művelet',
    never_fired: 'a régi verzióban soha nem működött',
    meta_key: 'a Windows billentyűt használja',
    unknown_key: 'ismeretlen billentyű',
    removed: 'a régi verzióban eltávolítva – marad, ahogy van',
    too_many: 'túl sok bejegyzés',
    old_script: 'a régi verzió egyik szkriptjét használja',
    invalid: 'érvénytelen bejegyzés',
    not_applicable: 'nem szükséges – a párbeszédablakok a főablakban nyílnak meg',
    too_big: 'a fájl túl nagy',
    broken: 'a fájl érvénytelen',
    unreadable: 'a fájl nem olvasható',
    invalid_shortcut: 'érvénytelen gyorsbillentyű',
    reserved: 'foglalt gyorsbillentyű',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Az eszközök programokat indítanak – ellenőrizze őket az importálás után.',
  modeLegend: 'Ütközés esetén',
  merge: 'Egyesítés – az importált érték nyer',
  replace: 'A saját bejegyzéseim lecserélése a kiválasztott területeken',
  modeHelp:
    'A színsémák mindig hozzáadódnak. Eszközök: a lecserélés megtartja a terminál beállítását.',
  backupsNote: 'Minden módosuló fájl mellett biztonsági másolat (.bak) marad.',
  importButton: 'Importálás',
  close: 'Bezárás',
  confirmTitle: 'Importálja a régi konfigurációt?',
  confirmConflicts: (n: number) =>
    `${n} meglévő bejegyzés megváltozik (lásd: „Részletek”). A fájlok mellett biztonsági másolat marad.`,
  confirmReplace:
    'Lecserélés: a kiválasztott területeken a saját bejegyzései elvesznek. A fájlok mellett biztonsági másolat marad.',
  importing: 'Importálás…',
  done: (areas: string) => `Importálva: ${areas}.`,
  doneNothing: 'Semmi sem lett importálva.',
  backups: (n: number) => `${n} biztonsági másolat készült.`,
  partFailed: (part: string, path: string) => `Nem sikerült kiírni: ${part} (${path}).`,
  partSkipped: (part: string) =>
    `Kihagyva: ${part} – a meglévő fájl nem olvasható, vagy újabb verzióhoz tartozik.`,
  sourceChanged:
    'Az eszközök nem lettek importálva: a régi verzió fájlja az előnézet után megváltozott – keressen újra.',
  tooManyTools: 'Az eszközök nem lettek importálva: túl sok eszköz lenne (legfeljebb 200).',
  valueRefused: (key: string) =>
    `${key}: nem módosult, mert az importált érték túl nagy vagy érvénytelen.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} már foglalt (${owner}) – az eszköz nem kap gyorsbillentyűt`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Az importálás nem sikerült: ${reason}`,
};
