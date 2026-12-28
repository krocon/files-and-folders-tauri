import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Import rakendusest Files and Folders (vana versioon)',
  intro:
    'Võtab üle selle, mida vanas versioonis (files-and-folders-mr) muutsite: kiirklahvid, nupud, failitüübid, otsingumustrid, tööriistad, värviskeemid ja kaks sätet.',
  folder: 'Vana installatsiooni kaust',
  folderHelp: 'Repositooriumi kaust, apps/fnf-api/src/assets või selle assets-kaust.',
  search: 'Otsi',
  searching: 'Otsimine…',
  found: (root: string) => `Leitud: ${root}`,
  notFound: (path: string) => `Vana versiooni seadistust ei leitud kaustast ${path}.`,
  areasLegend: 'Mida importida',
  areaNames: {
    shortcuts: 'Kiirklahvid',
    buttons: 'Nupud',
    fileTypes: 'Failitüübid',
    search: 'Otsingumustrid',
    tools: 'Tööriistad',
    colors: 'Värviskeemid',
    setup: 'Sätted',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Kiirklahvid (${os})`,
  toImport: (n: number) => `importida: ${n}`,
  conflicts: (n: number) => (n === 1 ? '1 konflikt' : `${n} konflikti`),
  skipped: (n: number) => `üle võtmata: ${n}`,
  unchanged: (n: number) => `muutmata: ${n}`,
  nothingNew: 'midagi uut pole',
  notFoundArea: 'ei leitud',
  details: 'Üksikasjad',
  conflictsHeading: 'Konfliktid',
  skippedHeading: 'Üle võtmata',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – teie enda kirje asendatakse`,
  copied: (name: string) => `${name} – on juba olemas, lisatakse koopiana`,
  changedSetting: (name: string) => `${name} – teie enda väärtus asendatakse`,
  reasons: {
    table_navigation: 'liikumisklahvid kuuluvad nüüd faililoendile',
    no_equivalent: 'seda funktsiooni enam pole',
    unknown_action: 'tundmatu toiming',
    never_fired: 'ei töötanud vanas versioonis kunagi',
    meta_key: 'kasutab Windowsi klahvi',
    unknown_key: 'tundmatu klahv',
    removed: 'vanas versioonis eemaldatud – jääb nii, nagu on',
    too_many: 'liiga palju kirjeid',
    old_script: 'kasutab vana versiooni skripti',
    invalid: 'vigane kirje',
    not_applicable: 'pole vajalik – dialoogid avanevad põhiaknas',
    too_big: 'fail on liiga suur',
    broken: 'fail on vigane',
    unreadable: 'faili ei saanud lugeda',
    invalid_shortcut: 'vigane kiirklahv',
    reserved: 'reserveeritud kiirklahv',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Tööriistad käivitavad programme – kontrollige need pärast importi üle.',
  modeLegend: 'Konfliktide korral',
  merge: 'Ühenda – jääb kehtima imporditav',
  replace: 'Asenda minu enda kirjed valitud valdkondades',
  modeHelp: 'Värviskeemid lisatakse alati. Tööriistad: asendamisel jääb terminali säte alles.',
  backupsNote: 'Iga muudetava faili kõrvale jäetakse varukoopia (.bak).',
  importButton: 'Impordi',
  close: 'Sule',
  confirmTitle: 'Kas importida vana seadistus?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Muutub 1 olemasolev kirje' : `Muutub ${n} olemasolevat kirjet`} (vt „Üksikasjad”). Varukoopiad jäävad failide kõrvale.`,
  confirmReplace:
    'Asendamine: teie enda kirjed valitud valdkondades eemaldatakse. Varukoopiad jäävad failide kõrvale.',
  importing: 'Importimine…',
  done: (areas: string) => `Imporditud: ${areas}.`,
  doneNothing: 'Midagi ei imporditud.',
  backups: (n: number) => (n === 1 ? 'Tehti 1 varukoopia.' : `Tehti ${n} varukoopiat.`),
  partFailed: (part: string, path: string) => `${part}: kirjutamine ei õnnestunud (${path}).`,
  partSkipped: (part: string) =>
    `${part}: jäeti vahele, sest olemasolevat faili ei saanud lugeda või kuulub see uuemale versioonile.`,
  sourceChanged:
    'Tööriistu ei imporditud: vana versiooni fail muutus pärast eelvaadet – otsige uuesti.',
  tooManyTools: 'Tööriistu ei imporditud: neid oleks liiga palju (kuni 200).',
  valueRefused: (key: string) =>
    `Sätet ${key} ei muudetud: imporditud väärtus on liiga suur või vigane.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: kiirklahv ${shortcut} on juba kasutusel (${owner}) – tööriist jääb kiirklahvita`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Import nurjus: ${reason}`,
};
